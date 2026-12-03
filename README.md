# Nucleo - website

Site de uma página só, gerado com [Eleventy (11ty)](https://www.11ty.dev/) a partir de
arquivos pequenos e fáceis de editar. O Eleventy junta tudo e gera o site pronto na pasta
`_site/` (essa pasta não vai para o git; ela é gerada de novo a cada publicação).

## Mapa das pastas

```
src/
  index.njk               ← ordem das seções da página (uma linha por seção)
  _data/site.json         ← textos e contatos usados em vários lugares (título, telefone,
                            endereço, e-mail, Facebook, Formspree)
  _data/categories.json   ← categorias dos projetos (chave → nome na tela)
  _includes/layout.njk    ← <head> (título, descrição, imagem de compartilhamento) e scripts
  _includes/header.njk    ← barra superior
  _includes/menu.njk      ← menu lateral
  _includes/footer.njk    ← rodapé ("voltar ao topo")
  _includes/sections/     ← uma seção por arquivo: main, about, what-we-do,
                            people, contact, portfolio
  projects/<slug>.md      ← um arquivo por projeto do portfolio
  people/<nome>.md        ← um arquivo por pessoa da seção "Pessoas"
  assets/style.css        ← estilos (cores e fontes nas variáveis do topo)
  assets/main.js          ← menu, portfolio, carrossel de pessoas, formulário
  assets/img/             ← imagens (projects/, people/, ...)
  assets/fonts/           ← fontes (Raleway, Bebas Neue)
  projects-data.njk       ← gera assets/projects.js a partir dos projetos (não precisa mexer)
eleventy.config.js        ← configuração do Eleventy (não precisa mexer)
firebase.json             ← configuração do Firebase Hosting
```

Cada arquivo editável tem um comentário no topo explicando o que é e como editar.

## Editar

### Textos

- Título da aba, descrição para o Google e para compartilhamento, telefone, endereço,
  e-mail e Facebook: `src/_data/site.json`.
- Textos de cada seção: o arquivo da seção em `src/_includes/sections/`
  (ex.: "Quem Somos" em `about.njk`, "O que fazemos" em `what-we-do.njk`).
- Itens do menu: `src/_includes/menu.njk`.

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
  adicione lá e dê uma cor a ela em `style.css`, procurando `category_`).
- `thumb`: miniatura da grade, ~800px de largura, mais ou menos 16:9 (ex.: 800x450).
- `image`: imagem grande do detalhe, até 1600px de largura.
- `link`: opcional; se existir, aparece o botão "Ver projeto". Apague a linha se não tiver.
- Depois do segundo `---` vem a descrição, em Markdown: parágrafos separados por uma linha
  em branco, `**negrito**`, `[texto](https://endereço)`.

Coloque as imagens em `src/assets/img/projects/` (sugestão: `slug-thumb.jpg` e `slug.jpg`).

**Editar:** abra o arquivo do projeto e mude o que quiser.
**Remover:** apague o arquivo `.md` (e, se quiser, as imagens dele).
**Reordenar:** mude o `order` dos projetos.

Sem nenhum projeto, o portfolio mostra a mensagem "Em breve".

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

**Adicionar:** copie um arquivo, renomeie (ex.: `maria-silva.md`) e edite.
**Remover:** apague o arquivo.

### Seções da página

A ordem das seções está em `src/index.njk`, uma linha por seção:

```
{% include "sections/about.njk" %}
```

- **Reordenar:** mova a linha para cima ou para baixo.
- **Remover:** apague a linha. Tire também o link para ela no menu (`src/_includes/menu.njk`)
  e em outros lugares que apontem para `#id-da-seção`.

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
