# Nucleo - website

Site estático em HTML + CSS + um pouco de JavaScript puro. Não precisa de build, banco de dados ou Node.

```
site/
  index.html            ← todo o conteúdo (textos, seções, menu, pessoas, contato)
  assets/style.css      ← estilos, separados por seção (cores e fontes nas variáveis do topo)
  assets/main.js        ← menu, portfolio, carrossel de pessoas, formulário
  assets/projects.js    ← lista de projetos do portfolio
  assets/img/           ← imagens
  assets/fonts/         ← fontes (Raleway, Bebas Neue)
firebase.json           ← configuração do Firebase Hosting
```

## Editar

### Textos

Todos os textos estão em `site/index.html`, separados por comentários
(`PRINCIPAL`, `QUEM SOMOS`, `O QUE FAZEMOS`, `PESSOAS`, `CONTATO`...).
Também atualize o `<title>` e as `<meta>` de descrição no topo, se mudar o texto principal.

Cores e fontes: variáveis em `:root` no topo de `site/assets/style.css`.

### Adicionar um projeto ao portfolio

1. Coloque as imagens em `site/assets/img/projects/` (crie a pasta):
   uma miniatura 2:1 (ex.: 800x400) e uma imagem grande (~1080px de largura).
2. Em `site/assets/projects.js`, copie o exemplo comentado para dentro de `PROJECTS`,
   tire as `//` e preencha:

```js
var PROJECTS = [
  {
    slug: 'fut-rank',                 // vira o link: index.html#fut-rank
    name: 'Fut Rank',
    summary: '<p>Texto do projeto.</p>', // pode ter HTML
    categories: ['design', 'mobile'],  // chaves de CATEGORIES
    thumb: 'assets/img/projects/fut-rank-thumb.jpg',
    image: 'assets/img/projects/fut-rank.jpg',
    link: 'https://exemplo.com'        // opcional
  },
];
```

Separe os projetos com vírgula; a ordem da lista é a ordem na tela. As categorias
possíveis estão em `CATEGORIES`, no mesmo arquivo. Com a lista vazia, o portfolio
mostra "Em breve".

Os depoimentos da seção Pessoas já apontam para `#fut-rank`, `#powerburst`,
`#papo-reto`, `#gauss` e `#ofcdesk-connect-website`: usando esses slugs, os links
passam a abrir o projeto direto.

### Adicionar uma pessoa / depoimento

Em `site/index.html`, seção `PESSOAS`, copie um bloco `<li class="customer">…</li>`
inteiro e troque nome, resumo (`summary`) e texto (`bio`).

- `class="partner"` = sócio, `class="customer"` = cliente. A primeira pessoa tem
  também a classe `active` (é a que aparece primeiro).
- Foto: salve em `site/assets/img/` (quadrada, ~200px, de preferência em preto e branco)
  e use `<img src="assets/img/people/nome.png" alt="Nome">` dentro de `.avatar`.
  Sem foto, use `<span class="initials">AB</span>` com as iniciais.

### Formulário de contato (Formspree, plano gratuito)

Sem configurar nada, o botão "Enviar" abre o programa de e-mail do visitante com a
mensagem pronta para `contato@nucleo.house`. Para receber as mensagens direto no
e-mail, sem o visitante sair do site:

1. Crie uma conta em https://formspree.io (o plano gratuito basta: 50 envios/mês).
2. Crie um formulário ("New form") com o e-mail que vai receber as mensagens.
3. Copie o endereço do formulário (algo como `https://formspree.io/f/abcdwxyz`).
4. No topo de `site/assets/main.js`, cole em `FORM_ENDPOINT`:

```js
var FORM_ENDPOINT = 'https://formspree.io/f/abcdwxyz';
```

5. Publique o site e faça um envio de teste (o Formspree pede para confirmar o
   primeiro envio por e-mail).

## Ver localmente

Abra `site/index.html` direto no navegador, ou sirva a pasta:

```bash
npx serve site
```

## Publicar no Firebase Hosting (plano gratuito "Spark")

Só na primeira vez:

```bash
npm install -g firebase-tools
```

```bash
firebase login
```

```bash
firebase use --add
```

(Escolha ou crie um projeto em https://console.firebase.google.com.)

Para publicar:

```bash
firebase deploy --only hosting
```

O domínio próprio se configura em Firebase Console → Hosting → "Adicionar domínio personalizado" (o HTTPS é gratuito).

## Histórico

A versão anterior (Rails 4.2) está no histórico do git, no commit `4e8a4e9`.
