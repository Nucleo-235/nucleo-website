// VERIFICAÇÃO DA /work/ (vitrine do Upwork): a página não pode ter nenhum meio de contato.
// Roda sozinha no fim de todo build (hook em eleventy.config.js) e derruba o build se achar algo.
// Também dá para rodar à parte, depois de um build: npm run check:work
//
// Olha _site/work/index.html e todos os .js e .css que ela carrega. Falha se encontrar:
//   - um dos textos proibidos abaixo (mailto:, tel:, e-mail, agenda, formulário, redes sociais...);
//   - um href/src/action que não seja âncora interna (#...) ou arquivo de /assets/;
//   - um endereço completo (https://...) fora da lista ALLOWED_URLS.
// Um bloco novo com contato na home aparece na /work/ (se não estiver dentro de
// {% if not work %}) e é pego aqui.
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const FORBIDDEN = [
  "mailto:",
  "tel:",
  "@nucleo.house",
  "calendar.app.google",
  "calendly.com",
  "<form",
  "formspree",
  "wa.me",
  "api.whatsapp.com",
  "linkedin.com",
  "instagram.com",
  "facebook.com",
  "upwork.com",
  "malt.",
];

// Qualquer endereço de e-mail (nome@dominio.tld)
const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9-]+(\.[A-Z0-9-]+)*\.[A-Z]{2,}/i;

// Atributos que levam a outro lugar ou carregam um arquivo
const LINK_ATTR = /\s(href|src|action|formaction|srcset|poster|data-url|data-endpoint)\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/gi;
const LOCAL_OK = /^(#[^\s]*|\/assets\/[^\s]+|\/favicon\.ico)$/;

function allowedUrls(siteUrl) {
  return [
    `${siteUrl}/assets/`, // og:image / twitter:image
    `${siteUrl}/work/`, // og:url da própria página
    "https://www.googletagmanager.com/gtag/js", // Google Analytics (só com consentimento)
    "http://www.w3.org/2000/svg", // namespace do ícone SVG em main.js
  ];
}

function lineOf(text, index) {
  return text.slice(0, index).split("\n").length;
}

function scan(file, text, siteUrl, errors) {
  const lower = text.toLowerCase();
  for (const word of FORBIDDEN) {
    let i = lower.indexOf(word);
    while (i >= 0) {
      errors.push(`${file}:${lineOf(text, i)} contém "${word}"`);
      i = lower.indexOf(word, i + 1);
    }
  }
  for (const m of text.matchAll(new RegExp(EMAIL, "gi"))) {
    errors.push(`${file}:${lineOf(text, m.index)} contém um e-mail (${m[0]})`);
  }
  const allowed = allowedUrls(siteUrl);
  for (const m of text.matchAll(/(https?:)?\/\/[a-z0-9.-]+\.[a-z]{2,}[^\s"'<>)]*/gi)) {
    if (m[1] === undefined && text[m.index - 1] === ":") continue;
    const url = m[1] ? m[0] : "https:" + m[0];
    if (!allowed.some((a) => url.startsWith(a))) {
      errors.push(`${file}:${lineOf(text, m.index)} tem um endereço fora da lista permitida (${m[0]})`);
    }
  }
}

export function checkWork(outDir = "_site", siteUrl = "https://nucleo.house") {
  const errors = [];
  const pagePath = join(outDir, "work", "index.html");
  if (!existsSync(pagePath)) return [`${pagePath} não foi gerado`];
  const html = readFileSync(pagePath, "utf8");
  const pageName = "work/index.html";

  scan(pageName, html, siteUrl, errors);

  const assets = new Set();
  for (const m of html.matchAll(LINK_ATTR)) {
    const value = (m[3] ?? m[4] ?? m[5] ?? "").trim();
    if (!LOCAL_OK.test(value)) {
      errors.push(`${pageName}:${lineOf(html, m.index)} ${m[1]}="${value}" não é âncora interna nem arquivo de /assets/`);
    } else if (/\.(js|css)$/.test(value)) {
      assets.add(value);
    }
  }

  // Arquivos de texto que a página carrega (scripts e CSS)
  for (const asset of assets) {
    const path = join(outDir, asset);
    if (!existsSync(path)) {
      errors.push(`${pageName} carrega ${asset}, que não existe em ${outDir}`);
      continue;
    }
    scan(asset.replace(/^\//, ""), readFileSync(path, "utf8"), siteUrl, errors);
  }
  return errors;
}

export function assertWorkClean(outDir, siteUrl) {
  const errors = checkWork(outDir, siteUrl);
  if (errors.length) {
    throw new Error(
      "A /work/ (vitrine do Upwork) tem contato ou link proibido:\n  - " +
        errors.join("\n  - ") +
        "\nColoque o bloco dentro de {% if not work %} (templates) ou entre // @work-strip:start e // @work-strip:end (main.js). Veja o README."
    );
  }
}

// Rodando direto: node scripts/check-work.js
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const site = JSON.parse(readFileSync("src/_data/site.json", "utf8"));
  try {
    assertWorkClean("_site", site.url);
    console.log("check-work: a /work/ está sem contatos.");
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
