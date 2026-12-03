# Nucleo - website

Site estático em HTML + CSS puro. Não precisa de build, banco de dados ou Node.

```
site/
  index.html          ← todo o conteúdo (textos, seções, menu)
  assets/style.css    ← estilos (cores e fontes nas variáveis do topo)
  assets/img/         ← imagens
  assets/fonts/       ← fontes (Raleway, Bebas Neue)
firebase.json         ← configuração do Firebase Hosting
```

## Editar

- **Textos:** edite `site/index.html`.
- **Nova seção:** copie um bloco `<section id="...">…</section>` em `index.html`, troque o `id` e adicione um link `<a href="#id">` no `<nav>`.
- **Cores e fontes:** edite as variáveis em `:root` no topo de `site/assets/style.css`.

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
