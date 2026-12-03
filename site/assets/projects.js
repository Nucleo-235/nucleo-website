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

  {
    slug: "campus-party-app",
    name: "Campus Party App",
    summary: "<p>Criamos um aplicativo em tempo recorde – 2 dias – com a listagem completa de palestras e workshops, baixado por mais e 400 campuseiros (mesmo tendo sido lançado na véspera) com ótimos reviews e nota média de 4.4 de 5 estrelas.</p>",
    categories: ["design", "ux", "development", "mobile"],
    thumb: 'assets/img/projects/campus-party-app-thumb.jpg',
    image: 'assets/img/projects/campus-party-app.jpg'
  },

  {
    slug: "roupa-livre",
    name: "Roupa Livre",
    summary: "<p>A Mari chegou pra nós com um desafio, criar um aplicativo, com um orçamento enxuto, e que funcionasse em plataformas iOS e Android. Um aplicativo para troca de roupas entre usuários, de acordo com geo-localização e perfis.</p>\n<p>Para o projeto decidimos, nucleo e Mari juntos, a criar o projeto usando preceitos de código livre, e por isso usamos uma tecnologia híbrida IONIC para que o projeto fosse desenvolvido de maneira rápida, eficiente e uma vez só, sendo “compilado” para cada uma das plataformas. O resultado é um aplicativo super bonito e funcional que funcionará para diversas plataformas.</p>",
    categories: ["back-end-dev", "mobile"],
    thumb: 'assets/img/projects/roupa-livre-thumb.jpg',
    image: 'assets/img/projects/roupa-livre.jpg'
  },

  {
    slug: "refabrike",
    name: "reFabrike",
    summary: "<p>O desafio era criar um website que mostrasse o portfolio da empresa de design de interiores ao mesmo tempo que tivesse uma maneira amigável de criar um orçamento para um cliente e com cobrança integrada.</p>\n<p>Por isso, criamos um website com design moderno para passar exatamente toda a inovação existente no cliente, assim como uma maneira dinâmica para o cliente orçar o design para diversos cômodos e para pagar, tudo em uma mesma página, de maneira intuitiva através de um passo a passo. Também adicionamos uma área para o portfolio da empresa para que seus clientes possam consultar trabalhos anteriores.</p>",
    categories: ["design", "development", "website"],
    thumb: 'assets/img/projects/refabrike-thumb.jpg',
    image: 'assets/img/projects/refabrike.jpg'
  },

  {
    slug: "powerburst",
    name: "Powerburst",
    summary: "<p>O cliente queria renovar o website que já não mais representava a imagem da empresa, de modo a ser um cartão de visitas digital da empresa.</p>\n<p>Criamos um website com design moderno e dinâmico, de modo que os clientes da Powerburst entendessem como tudo na empresa passa no quesito eficiência e agilidade. Além disso criamos um sistema que permitisse que os funcionários da própria Powerburst possam editar o conteúdo ao site, editando ou adicionando conteúdos, em qualquer idioma do site, e até mesmo na timeline.</p>",
    categories: ["design", "development", "mobile", "website"],
    thumb: 'assets/img/projects/powerburst-thumb.jpg',
    image: 'assets/img/projects/powerburst.jpg'
  },

  {
    slug: "republify",
    name: "Republify",
    summary: "<p>Queríamos atualizar o website Republify com um novo e moderno Design e incluir um sistema de pagamento inovador que possibilitasse os donos de repúblicas a gerenciarem contas e moradores em um único local. Outro grande desafio era adicionar outros idiomas para que o website pudesse ser utilizado em outros países.</p>\n<p>Pra isso, reformulamos completamente o website, não somente foi aplicado o design proposto, como também foram adicionadas mais perguntas para que o match de perfis fosse mais assertivo. Além disso, o sistema foi integrado ao PayPal, propiciando uma configuração de pagamento para donos de republica e moradores mais intuitiva, recorrente e automática para pagamentos.</p>",
    categories: ["development", "back-end-dev"],
    thumb: 'assets/img/projects/republify-thumb.jpg',
    image: 'assets/img/projects/republify.jpg'
  },

  {
    slug: "meu-vizinho-tem-app",
    name: "Meu Vizinho Tem App",
    summary: "<p>A nucleo entrou no projeto com aplicativo já funcionando, procurando em um primeiro momento \"apagar incêndios\", e em seguida desenvolver funcionalidades novas. A parceria para o projeto foi essencial para conseguirmos manter prazos e custos em valores aceitáveis, e ao mesmo tempo criar áreas novas e corrigir problemas antigos.</p>",
    categories: ["development", "mobile"],
    thumb: 'assets/img/projects/meu-vizinho-tem-app-thumb.jpg',
    image: 'assets/img/projects/meu-vizinho-tem-app.jpg'
  },

  {
    slug: "gauss",
    name: "Gauss",
    summary: "<p>A nucleo tinha um grande desafio com a Gauss, desenhar e publicar um website moderno e fluido, que transmitisse a rapidez, eficiência e inteligência com que a empresa trabalha e ao mesmo tempo passar a segurança que a empresa tem em seu dia a dia. Conseguimos isso através de um design com linhas e divisões bem definidas mas com seu conteúdo fluído.</p>",
    categories: ["design", "ux", "development", "website"],
    thumb: 'assets/img/projects/gauss-thumb.jpg',
    image: 'assets/img/projects/gauss.jpg'
  },

  {
    slug: "tsb-b",
    name: "TSB-B",
    summary: "<p>Para a TSB&amp;B criamos um website baseado no design da agência parceira Occapi, o website tem 2 versões diferentes, para desktop e para celular. Além disso introduzimos no website nosso sistema intuitivo de edição (in-place) onde o administrador do website pode adicionar, editar ou remover conteúdo direto do website, sem necessidade de acessar um painel de controle externo.</p>",
    categories: ["development", "front-end-dev", "website"],
    thumb: 'assets/img/projects/tsb-b-thumb.jpg',
    image: 'assets/img/projects/tsb-b.jpg'
  },

  {
    slug: "papo-reto",
    name: "Papo Reto",
    summary: "<p>O projeto do Papo Reto foi um grande desafio, envolveu conhecermos novas tecnologias de Inteligência Artificial, entre elas o Watson, para integrarmos com a proposta do website que utiliza análise lingüística para detectar tipos de tons de texto escrito: emoções, tendências sociais e estilo de escrita, ajudando a melhorar a comunicação de seus clientes.</p>",
    categories: ["back-end-dev", "website"],
    thumb: 'assets/img/projects/papo-reto-thumb.jpg',
    image: 'assets/img/projects/papo-reto.jpg'
  },

  {
    slug: "ofcdesk-connect-website",
    name: "ofcdesk connect website",
    summary: "<p>Acreditando que a web e aplicativos podem ajudar muito seus clientes, a ofcdesk precisava de um website que usasse as tecnologias mais novas existentes para resolver os problemas (orçamentos, renderização e conversão de arquivos) de seus clientes da forma mais simples e intuitiva possível.</p>\n<p>O projeto foi organizado usando um roadmap de funções, para que para cada versão tivéssemos um entregável útil ao cliente. Começamos com um website beta somente com conversões e passamos para os beta testers, em seguida fizemos todo o sistema de assinatura/pagamento, na segunda etapa (atual) o website está recebendo uma nova função de renderização de blocos.</p>",
    categories: ["development", "back-end-dev", "system", "template"],
    thumb: 'assets/img/projects/ofcdesk-connect-website-thumb.jpg',
    image: 'assets/img/projects/ofcdesk-connect-website.jpg'
  },

  {
    slug: "gafor-website",
    name: "Gafor Website",
    summary: "<p>Nosso desafio foi desenvolver um website novo para uma empresa com tradição de mais de 65 anos, que passasse para os clientes, tanto a tradição, quanto a inovação e segurança que a empresa trabalha. Criamos um website one pager, com um layout inovador e impactante, que percorre todas as áreas da empresa, além de mostrar claramente seus diferenciais e soluções.</p>",
    categories: ["design", "development", "website"],
    thumb: 'assets/img/projects/gafor-website-thumb.jpg',
    image: 'assets/img/projects/gafor-website.jpg'
  },

  {
    slug: "fut-rank",
    name: "Fut Rank",
    summary: "<p>O Fut Rank começou do sonho de 3 amigos, que amam futebol e todos seus detalhes, que acredita e sempre vai acreditar,uma empresa que acredita no futebol brasileiro e com a missão de tornar o futebol amador cada vez mais profissional.</p>\n<p>Tinhamos como desafio, criar uma nova plataforma que permita os peladeiros e seus times de futebol amador a registrarem todas suas estatísticas e atividades. Um lugar onde os jogadores pudessem interagir, e disputar para ver quem é o melhor. A plataforma precisava de uma cara bonita, um custo baixo, e ser intuitiva, além de toda gameficação necessária para a dispusta ser divertida.</p>\n<p>Logo de cara dividimos e priorizamos o mais importante para os jogadores, deixando como primeira etapa o ranking e a gameficação. E outras etapas planejadas para novas versões. Com isso conseguimos atingir uma plataforma sólida, rápida e usando com um custo otimizado para encaixar no bolso da Startup.</p>\n<p>A plataforma está em pleno funcionamento e com jogadores aproveitando as conquistas e disputas dentro dela. E em expansão. Como cereja do bolo, e com muita parceria entre fundadores e nucleo, conseguimos entregar um website responsivo para que todos os jogadores possam acessa-lo em qualquer dispositivo.</p>",
    categories: ["development", "front-end-dev", "back-end-dev", "website"],
    thumb: 'assets/img/projects/fut-rank-thumb.jpg',
    image: 'assets/img/projects/fut-rank.jpg'
  },

  {
    slug: "manual-de-cardiologia-app",
    name: "Manual de Cardiologia App",
    summary: "<p>Criamos um aplicativo, primeiramente para iOS, que permitisse que os usuários navegassem pelos capítulos do livro Manual de Cardiologia e pudessem escolher algumas tabelas (ou diagramas) de referência e salvar como favoritos para uso (inclusive offline). Posteriormente também migramos todo o aplicativo para que pudesse ser publicado para Android.</p>",
    categories: ["front-end-dev", "mobile"],
    thumb: 'assets/img/projects/manual-de-cardiologia-app-thumb.jpg',
    image: 'assets/img/projects/manual-de-cardiologia-app.jpg'
  },

  {
    slug: "midega-intranet",
    name: "Midega Intranet",
    summary: "<p>Tínhamos como desafio, organizar dados feitos por levantamentos técnicos da empresa de maneira que pudessem ser vistos por clientes em tempo real. Outro desafio era o fato de os técnicos nem sempre terem acesso a internet para enviar os dados levantados.</p>\n<p>A nucleo pensou em uma solução em 2 frentes, WEB e Aplicativo para Windows, dessa maneira produzimos um website onde todos os usuários possam interagir, clientes podem acessar seus dados e equipe interna pode inputar novos dados. Além disso, no aplicativo para Windows desenvolvemos o aplicativo como uma ferramenta que independe de internet, sendo necessária somente quando o usuário vai enviar novos dados para o servidor.</p>",
    categories: ["development", "system", "intranet"],
    thumb: 'assets/img/projects/midega-intranet-thumb.jpg',
    image: 'assets/img/projects/midega-intranet.jpg'
  },

  {
    slug: "mendonca-elbacha",
    name: "Mendonça Elbachá",
    summary: "<p>O cliente, tinha a necessidade de um website moderno e de fácil atualização e um orçamento apertado pareciam variáveis difíceis de combinar, mas com um plano simples e direto ao ponto a nucleo ajudou o cliente a atingir seus objetivos.</p>\n<p>Com um sistema mundialmente conhecido de CMS e um design clean do modelo escolhido pelo cliente dentre diversas opções indicadas pela nucleo conseguimos trabalhar diretamente as duas variáveis mais importantes do desafio, custo e modernidade.</p>\n<p>Além disso, por ter usado um CMS conhecido e intuitivo, a nucleo acabou por resolver outro problema do cliente: atualização. Usando um painel de administração dentro do próprio website o cliente consegue alterar todas as áreas de seu website, com liberdade para gerenciar sem a necessidade de ficar preso a uma manutenção mensal.</p>",
    categories: ["website", "template"],
    thumb: 'assets/img/projects/mendonca-elbacha-thumb.jpg',
    image: 'assets/img/projects/mendonca-elbacha.jpg'
  },

  {
    slug: "inda-intranet",
    name: "INDA Intranet",
    summary: "<p>Para o INDA criamos uma Intranet que permitisse os clientes comunicarem e receberem informações e avisos sobre crédito, através da própria web usando uma plataforma simples e eficiente, e também através de e-mails disparados automaticamente.</p>",
    categories: ["development", "intranet"],
    thumb: 'assets/img/projects/inda-intranet-thumb.jpg',
    image: 'assets/img/projects/inda-intranet.jpg'
  },

  {
    slug: "declaracao-de-voto",
    name: "Declaração de Voto",
    summary: "<p>Desenvolvemos um website entendendo as necessidades e possbilidades do cliente, em cima de um Tema Pronto, para diminuir o custo do website, onde cada cidadão pode declarar e divulgar seu voto, para que ficasse público e para possibilitar cada cidadão de lembrar do voto posteriormete.</p>",
    categories: ["development", "website", "template"],
    thumb: 'assets/img/projects/declaracao-de-voto-thumb.jpg',
    image: 'assets/img/projects/declaracao-de-voto.jpg'
  },

  {
    slug: "nazare-paulista-app",
    name: "Nazaré Paulista App",
    summary: "<p>Criamos um aplicativo completo em cima de design enviado pelo cliente, com dados sobre localização, marchinhas, pontos turísticos, programação e mais informações sobre o Carnaval 2016 em Nazaré Paulista, e antes do carnaval já estava publicado em ambas lojas de aplicativos (App Store e Play Store)</p>",
    categories: ["development", "mobile", "intranet"],
    thumb: 'assets/img/projects/nazare-paulista-app-thumb.jpg',
    image: 'assets/img/projects/nazare-paulista-app.jpg'
  },

  // {
  //   slug: 'novo-projeto',
  //   name: 'Novo Projeto',
  //   summary: '<p>Descrição do projeto.</p>',
  //   categories: ['design', 'mobile', 'back-end-dev'],
  //   thumb: 'assets/img/projects/novo-projeto-thumb.jpg',
  //   image: 'assets/img/projects/novo-projeto.jpg',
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
