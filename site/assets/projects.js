/* =========================================================
   PORTFOLIO - lista de projetos
   ---------------------------------------------------------
   Para adicionar um projeto, copie o exemplo comentado abaixo
   para dentro de PROJECTS (entre os colchetes [ ]), tire as
   barras "//" e preencha os campos:

     slug        identificador sem espaços/acentos. Vira o link do
                 projeto: index.html#slug (ex.: #fut-rank). Os links
                 da seção "Pessoas" usam estes slugs.
     name        nome do projeto.
     summary     texto do projeto. Pode usar HTML (<p>, <a>, <strong>...).
     categories  lista de chaves de CATEGORIES (mais abaixo).
     thumb       miniatura da grade (proporção 2:1, ex.: 800x400).
     image       imagem grande do detalhe (largura ~1080px).
     link        (opcional) endereço do projeto no ar.

   As imagens ficam em site/assets/img/projects/ (crie a pasta).
   Separe os projetos com vírgula. A ordem aqui é a ordem na tela.
   Com a lista vazia, o portfolio mostra a mensagem "Em breve".
   ========================================================= */

var PROJECTS = [

  // {
  //   slug: 'fut-rank',
  //   name: 'Fut Rank',
  //   summary: '<p>Ranking de futebol amador entre amigos.</p>',
  //   categories: ['design', 'mobile', 'back-end-dev'],
  //   thumb: 'assets/img/projects/fut-rank-thumb.jpg',
  //   image: 'assets/img/projects/fut-rank.jpg',
  //   link: 'https://exemplo.com'
  // },

];


/* Categorias (ícones no detalhe do projeto).
   chave: nome que aparece na tela.
   As cores dos ícones ficam em style.css (procure "category_"). */
var CATEGORIES = {
  'design': 'Design',
  'ux': 'Usabilidade',
  'content': 'Conteúdo',
  'development': 'Programação',
  'front-end-dev': 'Front-End',
  'back-end-dev': 'Back-End',
  'mobile': 'Apps p Celular',
  'website': 'Website',
  'system': 'Sistema',
  'intranet': 'Intranet',
  'template': 'Tema Pronto'
};
