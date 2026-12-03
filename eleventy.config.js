// Configuração do Eleventy (gerador do site). Normalmente não precisa mexer aqui.
// Lê tudo de src/ e gera o site pronto em _site/ (que é o que vai para o Firebase).

export default function (eleventyConfig) {
  // Arquivos copiados como estão (imagens, CSS, JS, fontes, favicon...)
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/favicon.ico");
  eleventyConfig.addPassthroughCopy("src/robots.txt");

  // O campo "categories" de cada projeto substitui (não mistura com) src/_data/categories.json
  eleventyConfig.setDataDeepMerge(false);

  // Ordena projetos/pessoas pelo campo "order" do topo de cada arquivo .md
  eleventyConfig.addFilter("sortByOrder", (items) =>
    [...items].sort((a, b) => (a.data.order ?? 0) - (b.data.order ?? 0))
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
