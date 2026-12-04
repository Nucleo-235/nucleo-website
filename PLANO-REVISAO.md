# Plano de revisão do site da Núcleo

> Estado: **Concluído e commitado. Falta o deploy pelo Henrique.** Decisões na seção 5.1, registro de execução na seção 8, verificação na seção 10.
> Este arquivo guarda o estado da revisão. Uma sessão nova começa lendo este arquivo e o prompt original.

---

## 1. Resumo do estado atual

1. **Stack:** Eleventy 3.1.8 com Nunjucks, sem framework de front, JS puro em `src/assets/main.js`. O deploy é no Firebase Hosting (`firebase deploy --only hosting`, que roda o build antes). O build passa, `npm audit` não aponta vulnerabilidades e há só uma dependência.
2. **Estrutura:** uma única página (one-page), em EN em `/` e PT em `/pt/`, gerada por `src/index.njk` com as seções main, about, what-we-do, people, contact, portfolio e footer. O formulário de contato usa Formspree, com mailto como alternativa. Não há analytics.
3. **Mensagem:** é a de uma agência criativa de 2014–2018, com "Creative Development", "nós" coletivo e a frase "app makers, artists, guitarists…". Não há card nem página de Salesforce, IA ou pacotes. O hero e o formulário já citam Salesforce e IA de passagem.
4. **Prova social:** 18 projetos antigos, 9 deles com nome de cliente real, e um carrossel de 10 "pessoas" que mistura sócios e clientes. Isso passa a ideia de uma equipe que não existe mais. Não há depoimento formal nem números ("50+ clientes", "20 anos").
5. **Técnico e SEO:** `site.url` está vazio, então og:image e hreflang saem relativos e quebram as prévias no LinkedIn e no WhatsApp. O favicon tem 0 bytes. Faltam sitemap, canonical e og:url, e o title em PT não está traduzido. Há um PNG de 1 MB no fundo. Não há suporte a páginas além da home, e o `main.js` quebra numa página sem `#people` ou `#portfolio`.

**Restrições checadas:** não há nenhuma menção a CTO, empregador atual, setor, clientes atuais, Upwork, Malt ou venda por hora em `src/`, `README.md` ou `docs/`. A bio do Henrique (`src/people/henrique-rangel*.md`) traz só um depoimento genérico, sem nada que viole a seção 2.

---

## 2. Tabela de itens

Esforço: P = até 30 min · M = 30–90 min · G = mais de 90 min (tempo de execução, não o seu). Itens marcados com **D#** dependem da decisão de número # na seção 5.

| # | Página / arquivo | Ação | Motivo | Esf. | Risco |
|---|---|---|---|---|---|
| 1 | `src/_includes/layout-page.njk` (novo) | criar | Layout para páginas internas: header simples, sem carrossel e sem portfólio, com o mesmo CSS | M | baixo |
| 2 | `src/assets/main.js` | ajustar | Checar se cada elemento existe antes de usar (menu, portfólio, pessoas), para o JS não quebrar nas páginas novas | P | baixo |
| 3 | `src/_data/packages.js` + `src/package.njk` (novos) | criar | Um template paginado que gera as páginas de oferta nos idiomas escolhidos, a partir de um arquivo de dados com a copy | M | baixo |
| 4 | `src/_data/site.json` | ajustar | Preencher `url` (D6), trocar o Facebook para https ou remover (D9) e incluir links de perfil (LinkedIn, Upwork, Malt) se você quiser | P | baixo |
| 5 | `src/_includes/layout.njk` | ajustar | Incluir canonical, og:url e twitter:image, e ler title e description do front matter de cada página | P | baixo |
| 6 | `src/sitemap.njk` (novo) + `src/robots.txt` | criar / ajustar | Gerar o sitemap.xml e incluir a linha `Sitemap:` | P | baixo |
| 7 | `src/favicon.ico` | ajustar | O arquivo atual tem 0 bytes. Gerar a partir do logo atual. Se eu não conseguir, vai para "depois" | P | baixo |
| 8 | `src/_data/i18n/*.json` → `meta` | ajustar | Novo title e description por idioma (o title PT hoje está em inglês) | P | baixo |
| 9 | `sections/main.njk` + i18n `main` | ajustar | Novo hero (headline e sub da seção 4) e um CTA "Ver pacotes" + "Falar comigo" no lugar de "About Us" | P | baixo |
| 10 | `sections/what-we-do.njk` + i18n `whatWeDo` | ajustar | Trocar os cards Websites, Apps e Sistemas por **Salesforce / Agentes de IA / Sistemas internos**, cada um apontando para a página do pacote. Os ícones antigos ficam por enquanto | M | baixo |
| 11 | `sections/about.njk` + i18n `about` | ajustar | Trocar o texto de coletivo por "Como trabalhamos": estúdio enxuto, AI-first com validação humana, escopo e preço fechados, sem venda por hora, PMEs no BR, no CL e fora. Manter o título "Business first, technology as means" | P | baixo |
| 12 | `sections/people.njk` + `src/people/*` | remover / ajustar **D5** | O carrossel de 10 pessoas passa a ideia de uma equipe. Proposta: trocar por um bloco "Quem conduz", só com o Henrique (foto e bio nova). Os outros 9 arquivos `.md` e `.en.md` vão para `_to_delete/` | M | médio (perde calor humano) |
| 13 | Bio do Henrique (`henrique-rangel*.md`) | ajustar | Bio nova: 20+ anos em tecnologia, 5 com Salesforce hands-on (Sales Cloud, Experience Cloud, Apex, LWC, Flow, integrações) e 50+ clientes da Núcleo. **Sem** citar empregador, cargo atual ou setor | P | baixo |
| 14 | `sections/portfolio.njk` + `src/projects/*` | ajustar **D4** | Manter só os cases autorizados (ou anonimizados) e priorizar sistemas internos: Midega Intranet, INDA Intranet e ofcdesk Connect. Os outros vão para `_to_delete/` | M | médio (permissão) |
| 15 | `src/_data/categories.json` | ajustar | Remover as categorias "Ready-made theme", "Website" e "Mobile" e criar "Sistema interno" e "Automação" | P | baixo |
| 16 | `sections/contact.njk` + i18n `contact` | ajustar **D7** | Tipos de projeto: CRM em 10 dias, Diagnóstico Salesforce, Portal Experience Cloud, Agente de IA / automação, Sistema interno, Outro. Orçamentos e moeda conforme D2/D3. Novo campo "Tamanho da empresa". Assunto do e-mail: "Núcleo: novo contato" | P | baixo |
| 17 | Página **CRM em 10 dias** | criar | Pacote principal para outbound, em 3 níveis | M | baixo |
| 18 | Página **Diagnóstico independente de Salesforce** | criar | Oferta de entrada, que também é a segunda opinião sobre orçamentos de consultoria | M | baixo |
| 19 | Página **Portais Experience Cloud** | criar | Escopo fechado | P | baixo |
| 20 | Página **Agentes de IA e automação** | criar | Um caso de uso por projeto | P | baixo |
| 21 | Página **Sistemas internos** | criar | Aposentar planilhas, com entrega em módulos. Puxa os cases 14 | P | baixo |
| 22 | `README.md` | ajustar | Uma seção curta sobre como editar `packages.js` e as páginas novas | P | baixo |
| 23 | `docs/revisao-traducao.md` | manter | Os itens em aberto perdem sentido depois desta revisão. Fica onde está, não é publicado | — | — |
| 24 | `src/assets/img/weather-no-forecast-bg*.png` | manter | O fundo pesa 1,3 MB e a otimização fica para "depois". Os dois arquivos estão em uso | — | — |

---

## 3. Nova estrutura proposta

```
/                                  Home (EN)            /pt/   Home (PT)
├─ #hero        frase única + CTAs "Ver pacotes" / "Falar comigo"
├─ #ofertas     3 cards → páginas abaixo
├─ #como        Como trabalhamos (AI-first, escopo fechado, sem hora)
├─ #quem        Quem conduz: Henrique (foto e bio)
├─ #cases       Cases autorizados / anonimizados (D4)
└─ #contato     Formulário (Formspree) e/ou agendamento (D7)

/salesforce/crm-in-10-days/        /pt/salesforce/crm-em-10-dias/
/salesforce/diagnostic/            /pt/salesforce/diagnostico/
/salesforce/experience-cloud/      /pt/salesforce/experience-cloud/
/ai-agents/                        /pt/agentes-de-ia/
/internal-systems/                 /pt/sistemas-internos/
(+ /es/... se D1 = incluir ES)
```

Cada página de pacote segue o mesmo esqueleto: título → resumo → para quem é → o que está incluído / níveis → o que **não** está incluído → como funciona (etapas e prazo) → preço (D2) → FAQ curto (3 perguntas) → CTA. Assim um único template atende todas as páginas, e mudar o texto é só editar `packages.js`.

---

## 4. Rascunho de copy (pontos críticos)

### Home

**EN**
- **Headline:** Salesforce, AI agents and internal systems for growing companies, at a fixed scope and price, delivered fast.
- **Sub:** Núcleo is a lean, AI-first studio led by Henrique Rangel: 20+ years building software, 5 of them hands-on in Salesforce. AI speeds up the delivery, and a senior engineer validates every step. No hourly billing.

**PT**
- **Headline:** Salesforce, agentes de IA e sistemas internos para PMEs, com escopo e preço fechados e entrega rápida.
- **Sub:** A Núcleo é um estúdio enxuto e AI-first, conduzido por Henrique Rangel: mais de 20 anos em software, 5 deles hands-on em Salesforce. A IA acelera a entrega e um engenheiro sênior valida cada etapa. Nada de cobrança por hora.

CTAs: **See packages / Ver pacotes** · **Talk to Henrique / Falar com o Henrique**

### Páginas de pacote

| Página | Título (PT / EN) | Resumo (PT) | CTA |
|---|---|---|---|
| CRM em 10 dias | **Seu CRM Salesforce rodando em 10 dias úteis** / *Your Salesforce CRM live in 10 business days* | Sales Cloud configurado para o seu processo comercial, em três níveis: **Essencial** (o padrão bem implantado, com dados importados e equipe treinada), **Sob medida** (campos, automações em Flow e relatórios do seu processo) e **Com portal** (portal de propostas para clientes em Experience Cloud). Preço fechado e prazo definido no primeiro dia. | Quero meu CRM em 10 dias |
| Diagnóstico | **Diagnóstico independente de Salesforce** / *Independent Salesforce health check* | Uma análise de quem não vende licença: uso real, qualidade dos dados, automações, licenças pagas e não usadas, e uma segunda opinião sobre o orçamento que uma consultoria mandou para você. Você recebe um relatório com prioridades e estimativas. | Agendar diagnóstico |
| Experience Cloud | **Portais Experience Cloud com escopo fechado** / *Experience Cloud portals, fixed scope* | Portal de clientes, parceiros ou propostas, ligado ao seu Salesforce. O escopo é definido antes, o preço é fechado e a entrega é por marcos. | Descrever meu portal |
| Agentes de IA | **Um agente de IA, um problema resolvido** / *One AI agent, one problem solved* | Escolhemos um único caso de uso (triagem de leads, atendimento, extração de documentos, relatórios) e colocamos um agente em produção, dentro ou fora do Salesforce, com validação humana e uma métrica de sucesso definida no início. | Propor meu caso de uso |
| Sistemas internos | **Aposente a planilha que segura a sua operação** / *Retire the spreadsheet running your operations* | Sistemas internos e web apps sob medida para PMEs, entregues em módulos: cada módulo entra em uso antes do próximo começar. Mais de 50 empresas atendidas com esse tipo de sistema. | Mostrar minha planilha |

O restante do texto (níveis detalhados, o que não está incluído, FAQ) é escrito na execução, depois das decisões D2 e D3.

---

## 5. Decisões que só você toma

Responda com o número e a letra (ex.: `1b, 2a, ...`).

1. **Idiomas desta rodada:** (a) EN + PT, com ES para depois · (b) EN + PT + ES só nas páginas de pacote, por causa do Chile · (c) EN + PT + ES no site inteiro. *Recomendo (a) ou (b).*
2. **Preços nas páginas de pacote:** (a) valor fixo exibido · (b) "a partir de X" · (c) sem preço, com "proposta em 24 h". *Para (a) ou (b), mande os valores por nível.*
3. **Moeda:** (a) BRL no PT e USD no EN · (b) só USD · (c) BRL, USD e CLP.
4. **Cases antigos:** (a) anonimizar todos ("Intranet para empresa de informações de crédito"), sem nome nem logo · (b) manter com nome só os que você confirmar por escrito com o cliente, e anonimizar o resto até lá · (c) tirar a seção de cases nesta rodada. *Recomendo (a) agora e (b) aos poucos. Para verificar: você manda uma mensagem curta a cada cliente pedindo autorização de uso de nome e imagem e registra o "ok" numa lista; só os cases com "ok" ganham nome.* Os candidatos a manter pela relevância são Midega Intranet, INDA Intranet, ofcdesk Connect e, talvez, Fut Rank e Campus Party.
5. **Pessoas:** (a) só o Henrique e os outros 9 saem · (b) o Henrique e até 2–3 frases de clientes como depoimento, se autorizadas · (c) manter o carrossel como está.
6. **Domínio de produção:** (a) `https://nucleo.house` · (b) outro, qual? E o e-mail de contato continua `contato@nucleo.house`? (s/n; se não, qual.)
7. **CTA de contato:** (a) só o formulário Formspree atual · (b) o formulário e um link de agendamento (Cal.com ou Calendly; mande o link) · (c) só o agendamento.
8. **Disponibilidade:** (a) não mencionar dedicação parcial · (b) dizer "capacidade limitada: poucos projetos por vez", sem detalhe. *Recomendo (b), porque soa como escolha.*
9. **Links sociais:** remover o Facebook? (s/n) Incluir (a) LinkedIn · (b) Upwork · (c) Malt? Mande as URLs.
10. **Identidade visual:** (a) manter logo, cores, fontes e fundo atuais e só mexer em conteúdo · (b) ajustes leves de estilo nas páginas novas. *Recomendo (a).*
11. **Níveis do CRM em 10 dias:** os nomes "Essencial / Sob medida / Com portal" e o escopo de cada um no rascunho estão corretos? Se não, mande os 3 escopos em tópicos.
12. **Analytics:** (a) nenhum agora · (b) incluir um analytics leve e sem cookies (ex.: Plausible ou Cloudflare Web Analytics; você cria a conta e me passa o snippet).

### 5.1 Respostas (03/12/2026)

`1a, 2a, 3a, 4b, 5a, 6 ok, 7b, 8a, 9 sim, 10a, 11 sim, 12b`

Como cada resposta é aplicada:
- **1a:** EN + PT. ES fica para depois.
- **2a:** preço fixo exibido, ancorado em valor. Os valores abaixo são **proposta do Claude, a confirmar antes do deploy**, e ficam todos num único arquivo (`src/_data/packages.js`). A âncora vem de: (i) três níveis, com o do meio marcado como recomendado; (ii) cada preço ao lado do resultado entregue e do prazo, sem horas; (iii) o diagnóstico apresentado como algo que se paga com uma licença ociosa cortada ou um item desnecessário tirado de um orçamento; (iv) "o que não está incluído" explícito, inclusive licenças, que o cliente compra direto da Salesforce.
  | Pacote | PT (BRL) | EN (USD) |
  |---|---|---|
  | CRM em 10 dias: Essencial | R$ 12.900 | US$ 3,900 |
  | CRM em 10 dias: Sob medida (recomendado) | R$ 19.900 | US$ 5,900 |
  | CRM em 10 dias: Com portal | R$ 29.900 | US$ 8,900 |
  | Diagnóstico independente | R$ 4.900 | US$ 1,500 |
  | Portal Experience Cloud (escopo padrão) | R$ 24.900 | US$ 7,400 |
  | Agente de IA (1 caso de uso) | R$ 14.900 | US$ 4,500 |
  | Sistema interno: módulo inicial | R$ 14.900 | US$ 4,500 |
- **3a:** BRL no PT e USD no EN. As faixas de orçamento do formulário seguem a moeda de cada idioma.
- **4b:** mantenho os cases que fazem sentido para a nova oferta, **sem nome de pessoa física**. Nomes de empresa ficam, e você confirma a autorização de cada um antes do deploy (lista no relatório final).
- **5a:** só o Henrique. Os outros 9 arquivos de pessoas vão para `_to_delete/`.
- **6:** `https://nucleo.house` e `contato@nucleo.house`.
- **7b:** formulário e link de agendamento. O link ainda não existe: fica `scheduleUrl` vazio em `site.json` e o botão só aparece quando ele for preenchido.
- **8a:** a dedicação parcial não é mencionada.
- **9:** o Facebook sai. LinkedIn e Malt não foram encontrados (o Chrome não está conectado a esta sessão e o Git e o Gmail não tinham os links): os campos ficam vazios e cada ícone só aparece quando for preenchido. **Upwork: o link NÃO entra por enquanto.** O perfil público cita nominalmente a empresa onde você é CTO, mostra valor por hora e marca disponibilidade full-time, o que contradiz as restrições da seção 2 do prompt. Ajuste o perfil e depois preencha o campo.
- **10a:** a identidade visual fica como está.
- **11:** os níveis do CRM em 10 dias ficam como no rascunho.
- **12b:** Google Analytics 4 (o Firebase Analytics para web é o mesmo GA4). Fica `gaMeasurementId` vazio em `site.json` e o script só carrega quando ele for preenchido.

---

## 6. Lista "depois" (fora desta rodada)

- Otimizar imagens (WebP; o fundo de 1 MB vira cerca de 100 KB) e fazer preload das fontes.
- Versão ES completa, se ficar fora em D1.
- Ícones e ilustrações novos para os 3 cards de oferta.
- Cases novos de Salesforce e IA (anonimizados), conforme os projetos atuais forem fechando.
- Página "Sobre" separada, blog ou artigos para SEO.
- Dados estruturados (JSON-LD de Organization e Service).
- Recriar a imagem de compartilhamento `cover.png` com a nova mensagem.
- Aplicar ou descartar os itens abertos de `docs/revisao-traducao.md`.
- Aviso de cookies e consentimento (LGPD/GDPR) para o GA4, ou configurar o GA4 em consent mode.
- Ajustar o perfil do Upwork (tirar o nome da empresa atual, a taxa por hora e o full-time) e depois colocar o link no site.
- Conferir a viabilidade de "10 dias" com 20–25 h/mês (talvez "10 dias úteis de calendário do projeto", ou só o nível Essencial em 10 dias).
- **Opção separada, não recomendada:** migrar para Astro ou Next ou redesenhar do zero. O Eleventy atual atende bem a multipágina com mudanças pequenas. Uma migração custaria entre 15 e 30 h e não ajuda os testes comerciais de agora.

---

## 7. Estimativa de execução

| Bloco | Itens | Arquivos | Paralelo? | Esforço (agente) |
|---|---|---|---|---|
| **A. Base técnica** | 1, 2, 4, 5, 6, 7 | layout-page, main.js, site.json, layout.njk, sitemap, robots, favicon | Roda primeiro | M |
| **B. Home** | 8, 9, 10, 11, 15, 16 | i18n/*.json, sections/main, what-we-do, about, contact, categories.json | Em paralelo com A | M |
| **C. Páginas de pacote** | 3, 17–21 | packages.js, package.njk (novos) | Depois de A (usa o layout-page) | G |
| **D. Pessoas e cases** | 12, 13, 14 | people/*, projects/*, sections/people e portfolio, index.njk | Depois de B (também mexe em i18n e index) | M |
| **E. README** | 22 | README.md | Ao final | P |
| **F. Verificação** | Fase 4 | — | Ao final, com um subagente independente | M |

Ordem: **A ∥ B → C ∥ D → E → F**. São 4 blocos de tamanho médio a grande, então recomendo começar uma sessão nova (`/clear`) depois de A + B se o contexto passar da metade.

**Seu tempo estimado:** responder as decisões (~20 min), revisar a copy final das páginas (~60 min), pedir autorização dos cases (assíncrono) e fazer o deploy (`firebase deploy --only hosting`, ~10 min). Total de **cerca de 1h30–2h**.

---

## 8. Registro de execução

| # | Status | Observação |
|---|---|---|
| 1 | feito | `layout-page.njk`, `page-header.njk`, `page-footer.njk` e `head.njk` (head compartilhado com a home) |
| 2 | feito | `main.js` não quebra sem algum elemento; `?interest=` pré-seleciona o tipo de projeto; o assunto do e-mail usa o rótulo da opção; `company_size` vai no corpo do mailto |
| 3 | feito | `src/_data/packages.js` (preços no objeto `PRICES` no topo) + `src/package.njk` + `src/assets/page.css` |
| 4 | feito | `site.json`: url, `scheduleUrl` e `gaMeasurementId` vazios, `social` {linkedin, malt, upwork} vazios. Facebook removido |
| 5 | feito | canonical, og:url, twitter:*, og:image e hreflang absolutos, GA4 condicional |
| 6 | feito | `sitemap.xml` (12 URLs) e `robots.txt` com `Sitemap:` |
| 7 | feito | `favicon.ico` e PNGs 32/180 gerados do logo de 34 px (ficam levemente borrados; trocar quando houver um logo maior) |
| 8–11 | feito | Meta, hero, ofertas (`#offers`) e "Como trabalhamos" com a copy aprovada |
| 12–13 | feito | Bloco estático "Quem conduz" só com o Henrique e bio nova, sem empregador |
| 14 | alterado | Ficaram 7 cases (Midega, INDA, ofcdesk, Fut Rank, Republify, Campus Party, Papo Reto), sem nomes de pessoas. **Antes do deploy, confirme que pode exibir os nomes dessas empresas** |
| 15 | feito | Categorias novas: `internal-system` e `automation`. Removidas: website, template e system |
| 16 | feito | Tipos de projeto novos, faixas de orçamento em BRL (PT) e USD (EN), campo de tamanho da empresa, botão de agendamento condicional |
| 17–21 | feito | 5 pacotes × 2 idiomas. **Revisar em `packages.js`:** prazos, escopo padrão do portal (5 objetos, 8 páginas, 1 caso de uso), conteúdo dos níveis, FAQ, "o código é seu" e "acesso somente leitura" |
| 22 | feito | README com a seção "Páginas de pacote" |
| 23–24 | mantido | — |

Fora do plano, anotado e não feito: os rótulos de navegação das páginas de pacote ("Packages", "Home") estão fixos no template, não no i18n; e há um comentário desatualizado no topo de `style.css`.

## 9. Movido para `_to_delete/`

71 arquivos (movidos com `git mv`, aparecem como renomeações *staged*; nada foi commitado), mantendo o caminho relativo dentro de `_to_delete/src/`:
- Pessoas (`.md`, `.en.md` e foto): bruno-bertozzo, edu-polati, fabio-pontes, leandro-aliseda, lucas-cordeiro, marcellus-palma, mariana-pellicciari, ruy-galvao, victor-morganti.
- Projetos (`.md`, `.en.md`, imagem e thumb): declaracao-de-voto, gafor-website, gauss, manual-de-cardiologia-app, mendonca-elbacha, meu-vizinho-tem-app, nazare-paulista-app, powerburst, refabrike, roupa-livre, tsb-b.

## 10. Verificação (Fase 4)

Verificador independente (não participou da execução):
- Confidencialidade: **ok**. Nenhuma menção a empregador atual, CTO, hora, dedicação parcial ou nomes de pessoas além do Henrique.
- Links: **ok**. 43 caminhos internos com 200, âncoras existem, nenhum erro de console nas 12 páginas, `?interest=` funciona.
- Copy aprovada e preços: **ok** nas 12 páginas.
- SEO: o hreflang da home saía errado; **corrigido** em `src/_includes/head.njk` e conferido no build.
- Visual: **ok** em 390 px e 1280 px, sem overflow.

Ficaram para "depois", por serem menores:
- O H1 da home é o logo e a headline é um H2.
- O subtítulo do hero tem contraste baixo.

## 11. Recalibragem de preços (03/12/2026)

A comparação foi feita com a proposta real do Henrique no Upwork: US$ 3.100 para um CRM equivalente ao nível "Sob medida". Sobre essa tabela recalibrada, ele pediu **15% a menos**. Os valores foram arredondados para terminar em 90 e já estão aplicados no objeto `PRICES` de `src/_data/packages.js`:

| Pacote | PT (BRL) | EN (USD) |
|---|---|---|
| CRM Essencial | R$ 7.590 | US$ 1,590 |
| CRM Sob medida (recomendado) | R$ 13.490 | US$ 2,890 |
| CRM Com portal | R$ 21.190 | US$ 4,990 |
| Diagnóstico | R$ 3.290 | US$ 690 |
| Portal Experience Cloud | R$ 16.890 | US$ 4,190 |
| Agente de IA | R$ 10.990 | US$ 2,490 |
| Sistema interno, 1º módulo | R$ 10.990 | US$ 2,490 |

Aplicado depois, com aprovação do Henrique:
- "Passo 0" no CRM e no Experience Cloud: plano pago de US$ 100 / R$ 490 em 3 dias úteis, abatido do projeto.
- "30 dias de correções inclusos" em todos os pacotes (`UI.support`).
- Faixas de orçamento do formulário: EN até US$2k, 2–5k, 5–10k e acima de 10k; PT até R$ 8 mil, 8–15, 15–30 e acima de 30 mil.

Confirmado pelo Henrique:
- Cases: os nomes de empresa podem ser exibidos.
- O prazo de 10 dias é viável.
- O perfil do Upwork será ajustado em outra sessão.

---

## 12. Experiência de pedido dos pacotes (04/12/2026)

Respostas: `1b, 2a, 3b, 4a, 5a, 6b, 7a, 8a, 9a, 10a, 11a, 12a, 13a` (o Henrique aceitou as recomendações; na 6 não havia recomendação e foi escolhido "2 dias úteis").

- **1b:** painel `<dialog>` na própria página do pacote. O botão é um `<a href>` para `home?interest=…&tier=…#contact`, que funciona sem JS.
- **2a:** nome, e-mail e mensagem opcional.
- **3b:** orçamento opcional no formulário da home.
- **4a:** botões para pacotes, os 3 níveis do CRM e o Passo 0 (CRM e Experience Cloud).
- **5a:** "Pedir {item}" / "Request {item}" nos cartões; o CTA do hero continua como está.
- **6b:** "Respondemos em até 2 dias úteis".
- **7a:** banner próprio com Consent Mode v2 básico: o gtag.js só carrega depois do aceite.
- **8a:** `generate_lead` com `value` e `currency`.
- **9a:** UTM, página de entrada e referrer vão em campos ocultos para o Formspree.
- **10a:** o Henrique criou um link de agenda no Google Calendar. Ele entra em `scheduleUrl` quando for enviado. O `schedule_click` é a última etapa visível no GA4, porque a página do Google não avisa a reserva.
- **11a:** 4 envios reais de teste, com "[TESTE]" no nome.
- **12a:** não reverter o `5de1ca8` de novo; o `83d5601` já o desfez e está no master.
- **13a:** a verificação usa o Claude in Chrome.

### Contrato de eventos
`window.nucleoTrack(name, params)` (em `head.njk`) acrescenta `site_lang` e `page_type` e só envia com consentimento.
`window.nucleoAttribution()` devolve `{utm_source, utm_medium, utm_campaign, utm_term, utm_content, landing_page, referrer, interest_param}` (primeiro toque, em sessionStorage).
Cliques genéricos (em `main.js`) em `[data-track]`: `cta` → `cta_click`, `schedule` → `schedule_click`, `email` → `email_click`, com `item_id` (data-item), `tier` (data-tier), `cta_location` (data-loc) e `form_started` (data-form-started).
Formulários: `form_start`, `form_submit`, `generate_lead`, `form_error` (`error_type`, `field`) e `form_abandon` (`last_field`, `fields_filled`), todos com `form_id` (`order_panel` / `contact_home`), `item_id` e `tier`.

### Verificação (04/12/2026)
Feita no Chrome por um subagente que não participou da implementação, em 1280 px e em 390 px (este via iframe). Tudo passou: consentimento, os 10 pacotes, teclado, console e a busca de conteúdo. Foram feitos 4 envios reais "[TESTE] QA". Não foram testados: o `schedule_click` (`scheduleUrl` vazio), o DebugView (precisa do login do Henrique) e a recusa ao vivo (só conferida no código).

### Depois
- Preencher `scheduleUrl` com o link da agenda do Google e testar o `schedule_click`.
- No GA4: registrar as dimensões personalizadas (`item_id`, `tier`, `cta_location`, `form_id`, `error_type`, `last_field`, `site_lang`) e marcar `generate_lead` e `schedule_click` como key events.
- Calendly ou agenda embutida com o item preenchido; Web-to-Lead no Salesforce; versão em ES; teste A/B da copy dos botões.
- Dar estilo aos links "Preferências de cookies" (hoje usam o estilo padrão de link).
