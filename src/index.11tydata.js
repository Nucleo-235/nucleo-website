// Dados de cada versão gerada por src/index.njk (a partir do item "variant" da paginação):
//   lang = idioma dos textos (en/pt)
//   work = true só na /work/ (vitrine do Upwork, sem nenhum contato)
export default {
  eleventyComputed: {
    lang: (data) => data.variant.lang,
    work: (data) => !!data.variant.work,
  },
};
