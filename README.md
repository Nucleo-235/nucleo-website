# Nucleo - website

Site de uma página só, em dois idiomas, gerado com [Eleventy (11ty)](https://www.11ty.dev/)
a partir de arquivos pequenos e fáceis de editar. **O inglês é o idioma principal** (endereço
`/`); o português fica em `/pt/` (veja "Traduções / Inglês" abaixo). O Eleventy junta tudo e gera o site pronto na pasta
`_site/` (essa pasta não vai para o git; ela é gerada de novo a cada publicação).

## Mapa das pastas

```
src/
  index.njk               ← ordem das seções da página (uma linha por seção); gera / e /pt/
  _data/i18n/en.json      ← TODOS os textos fixos do site em inglês (título da aba, seções,
                            menu, formulário, mensagens do main.js)
  _data/i18n/pt.json      ← os mesmos textos em português
  _data/site.json         ← contatos e configurações iguais nos dois idiomas (e-mail,
                            Facebook, Formspree, domínio)
  _data/categories.json   ← categorias dos projetos (chave → nome na tela em en e pt)
  _includes/layout.njk    ← <head> (título, descrição, links de idioma) e scripts
  _includes/header.njk    ← barra superior
  _includes/menu.njk      ← menu lateral
  _includes/footer.njk    ← rodapé ("voltar ao topo")
  _includes/sections/     ← uma seção por arquivo: main, about, what-we-do,
                            people, contact, portfolio
  projects/<slug>.md      ← um arquivo por projeto do portfolio (em português)
  projects/<slug>.en.md   ← texto em inglês do projeto
  people/<nome>.md        ← um arquivo por pessoa da seção "Pessoas" (em português)
  people/<nome>.en.md     ← texto em inglês da pessoa
  assets/style.css        ← estilos (cores e fontes nas variáveis do topo)
  assets/main.js          ← menu, portfolio, carrossel de pessoas, formulário
  assets/img/             ← imagens (projects/, people/, ...)
  assets/fonts/           ← fontes (Raleway, Bebas Neue)
  projects-data.njk       ← gera assets/projects.en.js e projects.pt.js (não precisa mexer)
eleventy.config.js        ← configuração do Eleventy (não precisa mexer)
firebase.json             ← configuração do Firebase Hosting (inclui os redirecionamentos dos
                            endereços antigos /pt-BR, /en e /es)
```

Cada arquivo editável tem um comentário no topo explicando o que é e como editar.

## Editar

### Textos

- Todos os textos fixos (título da aba, descrição para o Google e para compartilhamento,
  textos das seções, menu, formulário, opções das listas, mensagens de envio):
  `src/_data/i18n/en.json` (inglês) e `src/_data/i18n/pt.json` (português). Cada bloco
  tem o nome da parte da página (`about` = "Quem Somos", `whatWeDo` = "O que fazemos"...).
  Ao mudar um texto, mude nos dois arquivos.
- E-mail, Facebook e Formspree: `src/_data/site.json`.
- Itens do menu (quais aparecem): `src/_includes/menu.njk`; o texto deles fica em `i18n/`.

### Projetos do portfolio

Cada projeto é um arquivo em `src/projects/`. O nome do arquivo (sem `.md`) é o *slug*:
vira o link do projeto (`fut-rank.md` → `#fut-rank`). Use só letras minúsculas sem acento,
números e hífens.

**Adicionar:** copie um arquivo existente, renomeie e edite:

```markdown
---
name: Fut Rank
order: 120
categories: [development, front-end-dev, website]
thumb: assets/img/projects/fut-rank-thumb.jpg
image: assets/img/projects/fut-rank.jpg
link: https://exemplo.com
---
Primeiro parágrafo da descrição.

Segundo parágrafo, com [um link](https://exemplo.com) se quiser.
```

- `name`: nome do projeto.
- `order`: posição na grade (menor aparece antes). Os projetos atuais usam 10, 20, 30...;
  para encaixar um entre dois, use um número no meio (ex.: 25).
- `categories`: chaves de `src/_data/categories.json` (para criar uma categoria nova,
  adicione lá com o nome em inglês e em português e dê uma cor a ela em `style.css`,
  procurando `category_`).
- `thumb`: miniatura da grade, ~800px de largura, mais ou menos 16:9 (ex.: 800x450).
- `image`: imagem grande do detalhe, até 1600px de largura.
- `link`: opcional; se existir, aparece o botão "Ver projeto". Apague a linha se não tiver.
- Depois do segundo `---` vem a descrição, em Markdown: parágrafos separados por uma linha
  em branco, `**negrito**`, `[texto](https://endereço)`.

Coloque as imagens em `src/assets/img/projects/` (sugestão: `slug-thumb.jpg` e `slug.jpg`).

Para o texto em inglês, crie também `<slug>.en.md` (veja "Traduções / Inglês").

**Editar:** abra o arquivo do projeto e mude o que quiser.
**Remover:** apague o arquivo `.md` e o `.en.md` (e, se quiser, as imagens dele).
**Reordenar:** mude o `order` dos projetos.

Sem nenhum projeto, o portfolio mostra a mensagem "Coming soon" / "Em breve".

### Pessoas

Cada pessoa é um arquivo em `src/people/`:

```markdown
---
name: Bruno Bertozzo
type: customer
order: 50
summary: Arquiteto, "cientista" de futebol, jogador, amigo, cliente
photo: assets/img/people/bruno-bertozzo.png
---
Texto sobre a pessoa. Link para um projeto do portfolio: [Fut Rank](#fut-rank).
```

- `type`: `partner` (sócio) ou `customer` (cliente).
- `order`: posição no carrossel (menor aparece antes; a primeira é a que aparece ao abrir).
  Hoje os sócios vêm primeiro (10, 20) e depois os clientes (30, 40...).
- `summary`: frase curta abaixo do nome. Se tiver `:` ou começar com aspas, coloque o texto
  todo entre aspas simples: `summary: '"Hacker de vida", gamer'`.
- `photo`: foto quadrada (~250px, de preferência em preto e branco) em
  `src/assets/img/people/`. Deixe vazio (`photo:`) para mostrar as iniciais do nome.
- Depois do segundo `---` vem o texto (pode ficar vazio). Links `[texto](#slug)` abrem o
  projeto no portfolio; links `https://...` abrem em outra aba.

**Adicionar:** copie um arquivo, renomeie (ex.: `maria-silva.md`) e edite. Para o inglês,
crie também `maria-silva.en.md` (veja "Traduções / Inglês").
**Remover:** apague o arquivo e o `.en.md`.
**Ocultar sem apagar:** coloque `eleventyExcludeFromCollections: true` no topo do arquivo
em português (como em `lucas-cordeiro.md`); a pessoa some nos dois idiomas.

### Seções da página

A ordem das seções está em `src/index.njk`, uma linha por seção:

```
{% include "sections/about.njk" %}
```

- **Reordenar:** mova a linha para cima ou para baixo.
- **Remover:** apague a linha. Tire também o link para ela no menu (`src/_includes/menu.njk`)
  e em outros lugares que apontem para `#id-da-seção`.

### Traduções / Inglês

O site tem duas versões com o mesmo layout: **inglês em `/` (principal)** e português em
`/pt/`. Não há redirecionamento automático pelo idioma do navegador; o botão `PT`/`EN` na
barra superior troca de idioma (mantendo o projeto aberto, ex.: `/#fut-rank` → `/pt/#fut-rank`).

- **Textos fixos** (seções, menu, formulário, título da aba, mensagens): em
  `src/_data/i18n/en.json` e `pt.json`, com as mesmas chaves nos dois. As seções em
  `src/_includes/sections/` são uma só para os dois idiomas: não escreva texto direto nelas.
- **Categorias:** em `src/_data/categories.json`, cada chave tem `"en"` e `"pt"`.
- **Projetos e pessoas:** o arquivo em português (`fut-rank.md`) é o principal: nome,
  ordem, categorias, imagens, link, foto, tipo... ficam só nele. O inglês fica num arquivo
  ao lado, com o mesmo nome terminando em `.en.md`, contendo **só o que muda**:

  ```markdown
  ---
  name: Nome em inglês (só se for diferente; senão apague esta linha)
  ---
  Text in English. Links like [Fut Rank](#fut-rank) work the same way.
  ```

  Para pessoas, o campo traduzido é o `summary:` (a frase curta abaixo do nome).
- **Se faltar** o arquivo `.en.md` (ou o texto/campo dentro dele), a versão em inglês mostra
  o texto em português daquele projeto/pessoa, sem dar erro.
- Os arquivos `.en.md` não viram projetos/pessoas novos; aparecem só como texto da versão em
  inglês. Ocultar/remover é sempre no arquivo em português.
- Imagens: use caminhos como `assets/img/...` (o site acerta para `/assets/img/...`
  sozinho, para funcionar em `/` e `/pt/`).
- Domínio: preencha `url` em `src/_data/site.json` (ex.: `"https://nucleo.house"`) para os
  links de idioma do Google (hreflang) e a imagem de compartilhamento usarem o endereço completo.

### Cores e fontes

Variáveis em `:root`, no topo de `src/assets/style.css` (ex.: `--bg-header`, `--blue-greenish`).

### Formulário de contato (Formspree, plano gratuito)

Sem configurar nada, o botão "Enviar" abre o programa de e-mail do visitante com a
mensagem pronta para o `email` de `site.json`. Para receber as mensagens direto no
e-mail, sem o visitante sair do site:

1. Crie uma conta em https://formspree.io (o plano gratuito basta: 50 envios/mês).
2. Crie um formulário ("New form") com o e-mail que vai receber as mensagens.
3. Copie o endereço do formulário (algo como `https://formspree.io/f/abcdwxyz`).
4. Em `src/_data/site.json`, cole em `formEndpoint`:

```json
"formEndpoint": "https://formspree.io/f/abcdwxyz"
```

5. Publique o site e faça um envio de teste (o Formspree pede para confirmar o
   primeiro envio por e-mail).

## Ver localmente

Precisa do [Node.js](https://nodejs.org/) (versão 18 ou mais nova). Só na primeira vez,
na pasta do projeto:

```bash
npm install
```

Depois, para ver o site:

```bash
npm start
```

Abra http://localhost:8080. A página se atualiza sozinha quando você salva um arquivo.
Para parar, aperte `Ctrl+C` no terminal.

Para só gerar a pasta `_site/` (sem abrir o servidor):

```bash
npm run build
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

Para publicar (o site é gerado automaticamente antes de enviar):

```bash
firebase deploy --only hosting
```

O domínio próprio se configura em Firebase Console → Hosting → "Adicionar domínio personalizado" (o HTTPS é gratuito).

## Histórico

A versão anterior (Rails 4.2) está no histórico do git, no commit `4e8a4e9`.

## Páginas de pacote

São 10 páginas (5 pacotes x 2 idiomas), geradas por `src/package.njk` a partir de **um único arquivo**: `src/_data/packages.js`.

- **Textos e preços**: tudo em `src/_data/packages.js`. Os preços ficam no objeto `PRICES` no topo (BRL para PT, USD para EN; a formatação é automática). Os rótulos fixos (títulos de bloco) ficam em `UI`; o texto de cada pacote, em `PACKAGES`.
- **Visual**: `src/assets/page.css` (usa as cores e fontes de `style.css`). Cabeçalho e rodapé: `src/_includes/page-header.njk` e `page-footer.njk`.
- **Adicionar uma página**: copie um bloco de `PACKAGES` em `packages.js`, troque `id`, `interest`, `url` (EN e PT) e os textos. Ela entra sozinha no `sitemap.xml`. Para o botão chegar ao formulário com o tipo marcado, `interest` deve ser um valor existente no select do formulário de contato.
- **Links do site** (`src/_data/site.json`):
  - `scheduleUrl`: link de agenda (ex.: Calendly). Vazio = o botão "Agendar conversa" não aparece.
  - `gaMeasurementId`: ID do Google Analytics 4 (ex.: `G-XXXXXXXXXX`). Vazio = nenhum script de analytics.
  - `social.linkedin`, `social.malt`, `social.upwork`: links de perfis. Só aparecem no rodapé se preenchidos.
- `src/sitemap.njk` gera `/sitemap.xml`; `src/robots.txt` aponta para ele.

## Vitrine do Upwork (/work/)

`/work/` é a home em inglês **sem nenhum meio de contato**, para linkar no portfólio do Upwork. Não é uma cópia: sai do mesmo `src/index.njk` (é a terceira versão da paginação, ao lado de `/` e `/pt/`), com os mesmos textos, CSS, imagens e projetos. Mudou a home, mudou a /work/ no próximo build.

- **O que sai na /work/:** seção Contato, botões do hero (fica só "See past work"), links dos cards para as páginas de pacote, item Contato, lista de pacotes e redes sociais do menu, botão EN/PT, canonical/hreflang e o link externo dos projetos. No lugar do Contato entra uma faixa com o logo e "Cookie settings".
- **Como marcar algo para não aparecer na /work/:**
  - nos templates: coloque dentro de `{% if not work %} ... {% endif %}`;
  - em `src/assets/main.js`: coloque entre as linhas `// @work-strip:start` e `// @work-strip:end`. A /work/ carrega `assets/main.work.js`, gerado a cada build por `src/work-main-js.11ty.js` sem esses trechos (e `assets/projects.work.js`, sem o campo `link`).
- **Verificação automática:** no fim de todo build, `scripts/check-work.js` lê `_site/work/index.html` e os JS/CSS que ela carrega. Se achar `mailto:`, `tel:`, e-mail, `calendar.app.google`, `<form`, Formspree, WhatsApp, LinkedIn, Instagram, Facebook etc., um link que não seja `#âncora` ou `/assets/...`, ou um endereço `https://` fora da lista permitida, **o build falha** e mostra a linha. Rodar à parte: `npm run check:work` (depois de um build).
- **SEO:** `noindex, nofollow` (meta tag e header `X-Robots-Tag` em `firebase.json`), fora do `sitemap.xml`, sem canonical. Nenhuma página do site linka para a /work/.
- **Ver localmente:** `npm start` e abra `http://localhost:8080/work/`.
