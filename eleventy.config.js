// Configuração do Eleventy (gerador do site). Normalmente não precisa mexer aqui.
// Lê tudo de src/ e gera o site pronto em _site/ (que é o que vai para o Firebase).
import { readFileSync } from "node:fs";
import { assertWorkClean } from "./scripts/check-work.js";

export default function (eleventyConfig) {
  // Arquivos copiados como estão (imagens, CSS, JS, fontes, favicon...)
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/favicon.ico");
  eleventyConfig.addPassthroughCopy("src/robots.txt");

  // A /work/ (vitrine do Upwork) é gerada de src/index.njk e não pode ter contato.
  // Depois de cada build, scripts/check-work.js confere e, se achar algo, o build falha.
  eleventyConfig.addWatchTarget("src/assets/main.js");
  eleventyConfig.on("eleventy.after", ({ directories }) => {
    const site = JSON.parse(readFileSync("src/_data/site.json", "utf8"));
    assertWorkClean(directories?.output || "_site", site.url);
  });

  // O campo "categories" de cada projeto substitui (não mistura com) src/_data/categories.json
  eleventyConfig.setDataDeepMerge(false);

  // Projetos e pessoas (src/projects/*.md e src/people/*.md).
  // Os arquivos de tradução (ex.: fut-rank.en.md) ficam FORA dessas listas: eles só
  // guardam o texto em inglês e são usados pelo filtro "localize" logo abaixo.
  // Arquivos com "eleventyExcludeFromCollections: true" (pessoa oculta) também ficam fora.
  const isTranslation = (item) => /\.[a-z]{2}\.md$/.test(item.inputPath);
  for (const name of ["projects", "people"]) {
    eleventyConfig.addCollection(name, (api) =>
      api.getFilteredByGlob(`src/${name}/*.md`).filter((item) => !isTranslation(item))
    );
    eleventyConfig.addCollection(name + "Translations", (api) =>
      api.getFilteredByGlob(`src/${name}/*.md`).filter(isTranslation)
    );
  }

  // Texto de um projeto/pessoa no idioma da página.
  // Português: o próprio arquivo .md. Outro idioma (ex.: "en"): os campos "name" e
  // "summary" e o texto do arquivo <slug>.en.md, quando existirem; o que faltar
  // (ou o arquivo inteiro) continua em português.
  const TRANSLATABLE_FIELDS = ["name", "summary"];
  eleventyConfig.addFilter("localize", (item, lang, translations) => {
    const result = { slug: item.page.fileSlug, data: item.data, content: item.content };
    if (!lang || lang === "pt") return result;
    const path = item.page.inputPath.replace(/\.md$/, `.${lang}.md`);
    const tr = (translations || []).find((t) => t.page.inputPath === path);
    if (!tr) return result;
    result.data = { ...item.data };
    for (const key of TRANSLATABLE_FIELDS) {
      if (tr.data[key]) result.data[key] = tr.data[key];
    }
    if (String(tr.content || "").trim()) result.content = tr.content;
    return result;
  });

  // Caminho absoluto para imagens (assets/img/x.png -> /assets/img/x.png), para que
  // funcionem tanto em / quanto em /pt/. Endereços completos (https://...) ficam iguais.
  eleventyConfig.addFilter("abs", (path) => {
    const p = String(path || "");
    if (!p || /^([a-z]+:)?\/\//i.test(p) || p.startsWith("/")) return p;
    return "/" + p;
  });

  // Ordena projetos/pessoas pelo campo "order" do topo de cada arquivo .md
  eleventyConfig.addFilter("sortByOrder", (items) =>
    [...(items || [])].sort((a, b) => (a.data.order ?? 0) - (b.data.order ?? 0))
  );

  // Iniciais do nome (ex.: "Lucas Cordeiro" -> "LC"), usadas quando a pessoa não tem foto
  eleventyConfig.addFilter("initials", (name) => {
    const words = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!words.length) return "";
    const first = words[0][0];
    const last = words.length > 1 ? words[words.length - 1][0] : "";
    return (first + last).toUpperCase();
  });

  // Links escritos em Markdown:
  //   [texto](#slug-do-projeto) -> abre o projeto no portfolio
  //   [texto](https://...)      -> abre em outra aba
  eleventyConfig.amendLibrary("md", (md) => {
    const defaultRender =
      md.renderer.rules.link_open ||
      ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options));
    md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
      const token = tokens[idx];
      const href = token.attrGet("href") || "";
      if (href.startsWith("#")) {
        token.attrJoin("class", "open-project");
      } else if (/^https?:\/\//.test(href)) {
        token.attrSet("rel", "nofollow");
        token.attrSet("target", "_blank");
      }
      return defaultRender(tokens, idx, options, env, self);
    };
  });
}

export const config = {
  dir: {
    input: "src",
    output: "_site",
  },
  // Markdown puro (sem {{ }} / {% %} dentro dos textos)
  markdownTemplateEngine: false,
  htmlTemplateEngine: "njk",
};
