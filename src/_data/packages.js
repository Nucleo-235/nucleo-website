// =====================================================================
// PÁGINAS DE PACOTE - todo o texto e todos os preços ficam NESTE arquivo.
// Gera 10 páginas (5 pacotes x 2 idiomas) via src/package.njk.
//   1. PRICES   -> preços (BRL para PT, USD para EN). Edite só aqui.
//   2. UI       -> rótulos fixos das páginas (títulos de bloco, botões)
//   3. PACKAGES -> o texto de cada pacote, em PT e EN
// Formato dos números: PT "R$ 12.900"; EN "US$ 3,900" (feito por money()).
// =====================================================================

// ---------- 1. PREÇOS ----------
const PRICES = {
  // Recalibrado em 03/12/2026: tabela ancorada na proposta real do Upwork (US$ 3.100) menos 15%.
  crmEssential: { brl: 7590, usd: 1590 },
  crmTailored: { brl: 13490, usd: 2890 },
  crmPortal: { brl: 21190, usd: 4990 },
  diagnostic: { brl: 3290, usd: 690 },
  experienceCloud: { brl: 16890, usd: 4190 },
  aiAgent: { brl: 10990, usd: 2490 },
  internalFirstModule: { brl: 10990, usd: 2490 },
  step0: { brl: 490, usd: 100 }, // plano pago de uma página, abatido do projeto
};

function money(lang, price) {
  if (lang === "pt") return "R$ " + String(price.brl).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return "US$ " + String(price.usd).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// ---------- 2. RÓTULOS FIXOS ----------
const UI = {
  en: {
    who: "Who it's for",
    included: "What's included",
    notIncluded: "Not included",
    how: "How it works",
    price: "Price",
    faq: "Questions",
    recommended: "Recommended",
    request: "Request",
    requestStep0: "Request Step 0",
    step0Label: "Step 0 (paid one-page plan)",
    panelTitle: "Request:",
    close: "Close",
    choose: "What do you want?",
    yourName: "Your name",
    yourEmail: "Your email",
    message: "In one sentence, what do you need? (optional)",
    send: "Send request",
    sending: "Sending...",
    schedule: "Prefer to talk? Book a call",
    success: "Received. We'll reply within 2 business days with the next step.",
    error: "Couldn't send right now. Try again or write to {email}.",
    subjectPrefix: "Order",
    book: "Book a call",
    home: "/",
    contactNote: "Fixed price. Payment by milestones.",
    licenses:
      "Salesforce licenses are not included. You buy them directly from Salesforce; we do not resell licenses.",
    delivery: "AI-first delivery with senior human review.",
    support: "30 days of bug fixes included after go-live.",
    step0:
      "Step 0: a paid one-page plan for " + money("en", PRICES.step0) + ", with scope, risks and the fixed quote, in 3 business days. It is credited to the project if you go ahead.",
  },
  pt: {
    who: "Para quem é",
    included: "O que está incluído",
    notIncluded: "O que não está incluído",
    how: "Como funciona",
    price: "Preço",
    faq: "Perguntas frequentes",
    recommended: "Recomendado",
    request: "Pedir",
    requestStep0: "Pedir o Passo 0",
    step0Label: "Passo 0 (plano pago de uma página)",
    panelTitle: "Pedido:",
    close: "Fechar",
    choose: "O que você quer?",
    yourName: "Seu nome",
    yourEmail: "Seu e-mail",
    message: "Em uma frase, o que você precisa? (opcional)",
    send: "Enviar pedido",
    sending: "Enviando...",
    schedule: "Prefere conversar? Agende uma conversa",
    success: "Recebido. Respondemos em até 2 dias úteis com o próximo passo.",
    error: "Não foi possível enviar agora. Tente de novo ou escreva para {email}.",
    subjectPrefix: "Pedido",
    book: "Agendar conversa",
    home: "/pt/",
    contactNote: "Preço fechado. Pagamento por marcos.",
    licenses:
      "Licenças Salesforce não estão incluídas. Você compra direto da Salesforce; a Núcleo não revende licenças.",
    delivery: "Entrega AI-first, com revisão humana sênior.",
    support: "30 dias de correções inclusos após a entrega.",
    step0:
      "Passo 0: plano pago de uma página por " + money("pt", PRICES.step0) + ", com escopo, riscos e orçamento fechado, em 3 dias úteis. O valor é abatido do projeto se você seguir.",
  },
};

// ---------- 3. TEXTO DOS PACOTES ----------
// tiers: cartões (só o CRM). items: lista simples. recommended: true marca o cartão do meio.
const PACKAGES = [
  {
    id: "crm",
    interest: "crm-10-days",
    step0: true,
    url: { en: "/salesforce/crm-in-10-days/", pt: "/pt/salesforce/crm-em-10-dias/" },
    licenses: true,
    en: {
      title: "Your Salesforce CRM live in 10 business days",
      metaTitle: "Salesforce CRM in 10 business days, fixed price | Núcleo",
      metaDescription:
        "Sales Cloud set up for your sales process in 10 business days. Three fixed-price tiers, data imported, team trained.",
      summary:
        "Sales Cloud configured for your sales process, in three tiers: Essential (the standard done right, with data imported and your team trained), Tailored (fields, Flow automations and reports built around your process) and With portal (a proposal portal for customers on Experience Cloud). Fixed price and a set deadline on day one.",
      who: [
        "Small and mid-sized companies (up to about 400 people) that sell through a team and still run on spreadsheets, email and memory.",
        "Teams that already bought Salesforce and never got it working.",
        "Owners who want a deadline and a price before anything starts.",
      ],
      tiers: [
        {
          name: "Essential",
          price: money("en", PRICES.crmEssential),
          tagline: "The standard, implemented properly.",
          items: [
            "Sales Cloud configured: leads, accounts, contacts, opportunities",
            "One sales pipeline with your stages",
            "Users, roles and permissions",
            "Import of your existing data (one source)",
            "Standard dashboards and reports",
            "Team training session and recorded walkthrough",
          ],
        },
        {
          name: "Tailored",
          price: money("en", PRICES.crmTailored),
          recommended: true,
          tagline: "Built around how you actually sell.",
          items: [
            "Everything in Essential",
            "Custom fields and page layouts for your process",
            "Automations in Flow (assignment, follow-up tasks, approvals)",
            "Reports and dashboards for your numbers",
            "Email and calendar integration",
            "Two weeks of post-launch support",
          ],
        },
        {
          name: "With portal",
          price: money("en", PRICES.crmPortal),
          tagline: "Your CRM, plus a portal where customers see proposals.",
          items: [
            "Everything in Tailored",
            "Proposal portal for customers on Experience Cloud",
            "Customer login, proposal view and accept/decline",
            "Your branding on the portal",
          ],
        },
      ],
      notIncluded: [
        "Salesforce licenses (bought directly from Salesforce).",
        "Migration of more than one data source, or heavy data cleanup (quoted separately).",
        "Integrations with ERP or billing systems.",
        "Marketing automation and Service Cloud.",
      ],
      steps: [
        { when: "Day 1", title: "Kickoff", text: "We map your sales process in one session and lock scope, price and delivery date in writing." },
        { when: "Days 2 to 6", title: "Build", text: "We configure the org, build automations and import your data. You see progress in a shared sandbox." },
        { when: "Days 7 to 9", title: "Review and test", text: "Your team tries it with real deals. We fix and adjust. A senior engineer reviews everything before it ships." },
        { when: "Day 10", title: "Go live and training", text: "We move to production, train the team and hand over documentation." },
      ],
      price: {
        amount: "From " + money("en", PRICES.crmEssential),
        caption: "Essential " + money("en", PRICES.crmEssential) + " · Tailored " + money("en", PRICES.crmTailored) + " · With portal " + money("en", PRICES.crmPortal),
        notes: [
          "You pay for a working CRM in 10 business days, not for hours.",
          "Fixed price, payment by milestones.",
        ],
      },
      faq: [
        { q: "Why 10 business days?", a: "Because the scope is defined up front and limited to what a small sales team needs to start. Anything beyond it is a separate, fixed-price phase." },
        { q: "What if my process doesn't fit a tier?", a: "Tell us in the form. If it is closer to Tailored with one extra piece, we quote that piece fixed before you commit." },
        { q: "Do I need Salesforce licenses before we start?", a: "Yes, a Salesforce edition and user licenses bought directly from Salesforce. We help you choose the smallest plan that fits." },
      ],
      cta: "Get my CRM in 10 days",
    },
    pt: {
      title: "Seu CRM Salesforce rodando em 10 dias úteis",
      metaTitle: "CRM Salesforce em 10 dias úteis, preço fechado | Núcleo",
      metaDescription:
        "Sales Cloud configurado para o seu processo comercial em 10 dias úteis. Três níveis com preço fechado, dados importados e equipe treinada.",
      summary:
        "Sales Cloud configurado para o seu processo comercial, em três níveis: Essencial (o padrão bem implantado, com dados importados e equipe treinada), Sob medida (campos, automações em Flow e relatórios do seu processo) e Com portal (portal de propostas para clientes em Experience Cloud). Preço fechado e prazo definido no primeiro dia.",
      who: [
        "Pequenas e médias empresas (até cerca de 400 pessoas) que vendem com uma equipe e ainda dependem de planilha, e-mail e memória.",
        "Times que já compraram Salesforce e nunca conseguiram colocar para funcionar.",
        "Donos que querem prazo e preço antes de qualquer coisa começar.",
      ],
      tiers: [
        {
          name: "Essencial",
          price: money("pt", PRICES.crmEssential),
          tagline: "O padrão, bem implantado.",
          items: [
            "Sales Cloud configurado: leads, contas, contatos, oportunidades",
            "Um funil de vendas com as suas etapas",
            "Usuários, perfis e permissões",
            "Importação dos seus dados atuais (uma origem)",
            "Painéis e relatórios padrão",
            "Treinamento da equipe e vídeo gravado",
          ],
        },
        {
          name: "Sob medida",
          price: money("pt", PRICES.crmTailored),
          recommended: true,
          tagline: "Construído em torno de como você realmente vende.",
          items: [
            "Tudo do Essencial",
            "Campos e layouts personalizados para o seu processo",
            "Automações em Flow (distribuição, tarefas de follow-up, aprovações)",
            "Relatórios e painéis com os seus números",
            "Integração com e-mail e agenda",
            "Duas semanas de suporte após o lançamento",
          ],
        },
        {
          name: "Com portal",
          price: money("pt", PRICES.crmPortal),
          tagline: "O CRM, mais um portal onde o cliente vê as propostas.",
          items: [
            "Tudo do Sob medida",
            "Portal de propostas para clientes em Experience Cloud",
            "Login do cliente, visualização da proposta e aceite/recusa",
            "A sua identidade visual no portal",
          ],
        },
      ],
      notIncluded: [
        "Licenças Salesforce (compradas direto da Salesforce).",
        "Migração de mais de uma origem de dados ou limpeza pesada de dados (orçada à parte).",
        "Integrações com ERP ou sistema de cobrança.",
        "Automação de marketing e Service Cloud.",
      ],
      steps: [
        { when: "Dia 1", title: "Kickoff", text: "Mapeamos o seu processo comercial em uma sessão e fechamos por escrito escopo, preço e data de entrega." },
        { when: "Dias 2 a 6", title: "Construção", text: "Configuramos a org, criamos as automações e importamos os dados. Você acompanha em um sandbox compartilhado." },
        { when: "Dias 7 a 9", title: "Revisão e testes", text: "Sua equipe testa com negócios reais. Ajustamos. Um engenheiro sênior revisa tudo antes de entregar." },
        { when: "Dia 10", title: "Entrada em produção e treinamento", text: "Colocamos em produção, treinamos a equipe e entregamos a documentação." },
      ],
      price: {
        amount: "A partir de " + money("pt", PRICES.crmEssential),
        caption: "Essencial " + money("pt", PRICES.crmEssential) + " · Sob medida " + money("pt", PRICES.crmTailored) + " · Com portal " + money("pt", PRICES.crmPortal),
        notes: [
          "Você paga por um CRM funcionando em 10 dias úteis, não por horas.",
          "Preço fechado, pagamento por marcos.",
        ],
      },
      faq: [
        { q: "Por que 10 dias úteis?", a: "Porque o escopo é definido antes e limitado ao que uma equipe comercial pequena precisa para começar. O que passar disso vira uma fase à parte, também com preço fechado." },
        { q: "E se o meu processo não couber em um nível?", a: "Conte no formulário. Se for um Sob medida com uma peça a mais, orçamos essa peça com preço fechado antes de você decidir." },
        { q: "Preciso ter as licenças Salesforce antes de começar?", a: "Sim, uma edição e licenças de usuário compradas direto da Salesforce. Ajudamos a escolher o menor plano que atende." },
      ],
      cta: "Quero meu CRM em 10 dias",
    },
  },

  {
    id: "diagnostic",
    order: { price: "diagnostic", label: { en: "Salesforce health check", pt: "Diagnóstico Salesforce" } },
    interest: "salesforce-diagnostic",
    url: { en: "/salesforce/diagnostic/", pt: "/pt/salesforce/diagnostico/" },
    licenses: true,
    en: {
      title: "Independent Salesforce health check",
      metaTitle: "Independent Salesforce health check | Núcleo",
      metaDescription:
        "An independent review of your Salesforce: real usage, data quality, automations, unused licenses and a second opinion on a consultancy quote. Fixed price.",
      summary:
        "An analysis from someone who doesn't sell licenses: real usage, data quality, automations, paid and unused licenses, and a second opinion on the quote a consultancy sent you. You get a report with priorities and estimates.",
      who: [
        "Companies running Salesforce that suspect they pay for more than they use.",
        "Teams holding a consultancy quote they can't evaluate.",
        "Owners about to renew or expand Salesforce and wanting a neutral view first.",
      ],
      items: [
        "Review of real usage: who logs in, which objects and features are actually used",
        "Data quality check: duplicates, empty fields, stale records",
        "Review of automations, flows and custom code that may be fragile or redundant",
        "Licenses: which ones are paid for and idle, which could move to a cheaper type",
        "Second opinion on one consultancy quote, line by line",
        "A written report with priorities and estimates, plus a 60-minute walkthrough",
      ],
      notIncluded: [
        "Fixing the issues found (we quote that separately, or you take the report to anyone you like).",
        "Security penetration testing.",
        "Salesforce licenses. You buy them directly from Salesforce; we do not resell them.",
      ],
      steps: [
        { when: "Day 1", title: "Access and scope", text: "You give us read-only access and, if you have one, the quote to review." },
        { when: "Days 2 to 4", title: "Analysis", text: "We go through usage, data, automations and licenses. AI speeds up the scan; a senior engineer reads the results." },
        { when: "Day 5", title: "Report", text: "You receive the written report with prioritized findings and estimates." },
        { when: "Day 6 to 7", title: "Walkthrough", text: "A 60-minute call to go through the report and answer questions." },
      ],
      price: {
        amount: money("en", PRICES.diagnostic),
        caption: "One fixed price, report included.",
        notes: [
          "It can pay for itself by cutting one idle license or one unneeded line item from a consultancy quote.",
          "Fixed price, payment by milestones.",
        ],
      },
      faq: [
        { q: "Are you independent?", a: "Yes. We don't sell Salesforce licenses, so the report has no reason to push you toward anything." },
        { q: "Do you need write access to my org?", a: "No. Read-only access is enough, and you can revoke it as soon as the report is delivered." },
        { q: "Can I use the report with another consultancy?", a: "Of course. The report is yours. Many clients take it to whoever they choose to do the work." },
      ],
      cta: "Book a health check",
    },
    pt: {
      title: "Diagnóstico independente de Salesforce",
      metaTitle: "Diagnóstico independente de Salesforce | Núcleo",
      metaDescription:
        "Uma análise independente do seu Salesforce: uso real, qualidade dos dados, automações, licenças não usadas e segunda opinião sobre o orçamento de uma consultoria. Preço fechado.",
      summary:
        "Uma análise de quem não vende licença: uso real, qualidade dos dados, automações, licenças pagas e não usadas, e uma segunda opinião sobre o orçamento que uma consultoria mandou para você. Você recebe um relatório com prioridades e estimativas.",
      who: [
        "Empresas que usam Salesforce e suspeitam que pagam mais do que usam.",
        "Times com um orçamento de consultoria na mão que não sabem avaliar.",
        "Donos prestes a renovar ou ampliar o Salesforce que querem uma visão neutra antes.",
      ],
      items: [
        "Análise do uso real: quem entra, quais objetos e recursos são de fato usados",
        "Qualidade dos dados: duplicidades, campos vazios, registros parados",
        "Revisão de automações, flows e código customizado frágeis ou redundantes",
        "Licenças: quais estão pagas e paradas, quais poderiam migrar para um tipo mais barato",
        "Segunda opinião sobre um orçamento de consultoria, item por item",
        "Relatório escrito com prioridades e estimativas, mais uma conversa de 60 minutos",
      ],
      notIncluded: [
        "Correção dos problemas encontrados (orçamos à parte, ou você leva o relatório a quem preferir).",
        "Teste de invasão e auditoria de segurança.",
        "Licenças Salesforce. Você compra direto da Salesforce; a Núcleo não revende licenças.",
      ],
      steps: [
        { when: "Dia 1", title: "Acesso e escopo", text: "Você nos dá acesso somente leitura e, se tiver, o orçamento a ser revisado." },
        { when: "Dias 2 a 4", title: "Análise", text: "Percorremos uso, dados, automações e licenças. A IA acelera a varredura; um engenheiro sênior lê os resultados." },
        { when: "Dia 5", title: "Relatório", text: "Você recebe o relatório escrito com os achados priorizados e estimativas." },
        { when: "Dias 6 e 7", title: "Conversa de apresentação", text: "Uma chamada de 60 minutos para percorrer o relatório e tirar dúvidas." },
      ],
      price: {
        amount: money("pt", PRICES.diagnostic),
        caption: "Um preço fechado, relatório incluído.",
        notes: [
          "Pode se pagar ao cortar uma licença parada ou um item desnecessário do orçamento de uma consultoria.",
          "Preço fechado, pagamento por marcos.",
        ],
      },
      faq: [
        { q: "Vocês são independentes?", a: "Sim. Não vendemos licenças Salesforce, então o relatório não tem motivo para empurrar você em nenhuma direção." },
        { q: "Precisam de acesso de escrita na minha org?", a: "Não. Acesso somente leitura basta, e você pode revogá-lo assim que o relatório for entregue." },
        { q: "Posso usar o relatório com outra consultoria?", a: "Claro. O relatório é seu. Muitos clientes o levam para quem escolherem executar o trabalho." },
      ],
      cta: "Agendar diagnóstico",
    },
  },

  {
    id: "experience-cloud",
    order: { price: "experienceCloud", label: { en: "Experience Cloud portal", pt: "Portal Experience Cloud" } },
    interest: "experience-cloud",
    step0: true,
    url: { en: "/salesforce/experience-cloud/", pt: "/pt/salesforce/experience-cloud/" },
    licenses: true,
    en: {
      title: "Experience Cloud portals, fixed scope",
      metaTitle: "Salesforce Experience Cloud portals, fixed scope | Núcleo",
      metaDescription:
        "Customer, partner or proposal portals connected to your Salesforce. Scope defined first, fixed price, delivery by milestones.",
      summary:
        "A portal for customers, partners or proposals, connected to your Salesforce. Scope is defined first, the price is fixed and delivery is by milestones.",
      who: [
        "Companies that already run Salesforce and want customers or partners to self-serve instead of emailing your team.",
        "Teams who were quoted an open-ended portal project and want a defined one.",
        "Sales teams that want customers to view and accept proposals online.",
      ],
      items: [
        "Secure login for external users (customers or partners)",
        "One main use case (for example: view proposals, track requests, or upload documents)",
        "Up to 5 Salesforce objects exposed, and up to 8 pages",
        "Sharing rules so each user sees only their own records",
        "Your logo, colors and fonts on the portal",
        "Testing with your real users and a short training for your team",
      ],
      notIncluded: [
        "Scopes larger than the standard one (more use cases, more objects, SSO, custom components). These get a separate fixed quote after scoping.",
        "Salesforce and Experience Cloud licenses (bought directly from Salesforce).",
        "Content writing, translation and photography.",
        "Integrations with systems outside Salesforce.",
      ],
      steps: [
        { when: "Week 1", title: "Scope", text: "One working session to define the use case, objects and pages. You get the scope and fixed price in writing." },
        { when: "Weeks 2 and 3", title: "Build", text: "We build the portal and sharing model. First milestone demo at the end of week 2." },
        { when: "Week 4", title: "Test and launch", text: "Your users try it, we fix what comes up, then launch. A senior engineer reviews before go-live." },
      ],
      price: {
        amount: money("en", PRICES.experienceCloud),
        caption: "Standard scope. Larger scopes get a separate fixed quote.",
        notes: [
          "You pay for a working portal on an agreed date, not for hours.",
          "Fixed price, payment by milestones.",
        ],
      },
      faq: [
        { q: "What if I need more than the standard scope?", a: "We define it in the scoping session and give you a separate fixed quote. You see the number before any work starts." },
        { q: "Do customers need a paid license?", a: "External users need Experience Cloud licenses, bought directly from Salesforce. We help you pick the type that costs least for your use case." },
        { q: "Can the portal be in Portuguese and English?", a: "Yes, as long as it is defined in the scope. Content translation is yours; we set up the structure." },
      ],
      cta: "Describe my portal",
    },
    pt: {
      title: "Portais Experience Cloud com escopo fechado",
      metaTitle: "Portais Salesforce Experience Cloud com escopo fechado | Núcleo",
      metaDescription:
        "Portal de clientes, parceiros ou propostas ligado ao seu Salesforce. Escopo definido antes, preço fechado e entrega por marcos.",
      summary:
        "Portal de clientes, parceiros ou propostas, ligado ao seu Salesforce. O escopo é definido antes, o preço é fechado e a entrega é por marcos.",
      who: [
        "Empresas que já usam Salesforce e querem que clientes ou parceiros se atendam sozinhos em vez de escrever para a sua equipe.",
        "Times que receberam um orçamento de portal sem fim definido e querem um projeto com limites claros.",
        "Equipes comerciais que querem que o cliente veja e aceite propostas online.",
      ],
      items: [
        "Login seguro para usuários externos (clientes ou parceiros)",
        "Um caso de uso principal (por exemplo: ver propostas, acompanhar solicitações ou enviar documentos)",
        "Até 5 objetos do Salesforce expostos e até 8 páginas",
        "Regras de compartilhamento para cada usuário ver só os próprios registros",
        "Seu logo, cores e fontes no portal",
        "Testes com seus usuários reais e um treinamento curto para a sua equipe",
      ],
      notIncluded: [
        "Escopos maiores que o padrão (mais casos de uso, mais objetos, SSO, componentes customizados). Recebem um orçamento fechado à parte, depois do levantamento.",
        "Licenças Salesforce e Experience Cloud (compradas direto da Salesforce).",
        "Redação de conteúdo, tradução e fotografia.",
        "Integrações com sistemas fora do Salesforce.",
      ],
      steps: [
        { when: "Semana 1", title: "Escopo", text: "Uma sessão de trabalho para definir o caso de uso, os objetos e as páginas. Você recebe escopo e preço fechado por escrito." },
        { when: "Semanas 2 e 3", title: "Construção", text: "Construímos o portal e o modelo de compartilhamento. Primeira demonstração (marco) no fim da semana 2." },
        { when: "Semana 4", title: "Testes e lançamento", text: "Seus usuários testam, corrigimos o que surgir e lançamos. Um engenheiro sênior revisa antes de entrar no ar." },
      ],
      price: {
        amount: money("pt", PRICES.experienceCloud),
        caption: "Escopo padrão. Escopos maiores recebem orçamento fechado à parte.",
        notes: [
          "Você paga por um portal funcionando em data combinada, não por horas.",
          "Preço fechado, pagamento por marcos.",
        ],
      },
      faq: [
        { q: "E se eu precisar de mais que o escopo padrão?", a: "Definimos na sessão de escopo e passamos um orçamento fechado à parte. Você vê o valor antes de qualquer trabalho começar." },
        { q: "Meus clientes precisam de licença paga?", a: "Usuários externos precisam de licenças Experience Cloud, compradas direto da Salesforce. Ajudamos a escolher o tipo mais barato para o seu caso." },
        { q: "O portal pode ser em português e inglês?", a: "Sim, desde que isso esteja no escopo. A tradução do conteúdo é sua; nós montamos a estrutura." },
      ],
      cta: "Descrever meu portal",
    },
  },

  {
    id: "ai-agents",
    order: { price: "aiAgent", label: { en: "AI agent", pt: "Agente de IA" } },
    interest: "ai-agent",
    url: { en: "/ai-agents/", pt: "/pt/agentes-de-ia/" },
    licenses: false,
    en: {
      title: "One AI agent, one problem solved",
      metaTitle: "One AI agent in production, fixed price | Núcleo",
      metaDescription:
        "We pick one use case, such as lead triage, support, document extraction or reporting, and put an AI agent in production with human validation and a success metric.",
      summary:
        "We pick a single use case (lead triage, customer support, document extraction, reporting) and put an agent in production, inside or outside Salesforce, with human validation and a success metric defined at the start.",
      who: [
        "Companies with one repetitive, text-heavy task that eats a person's week.",
        "Teams that tried a chatbot demo and never got it to production.",
        "Owners who want a measurable result, not an \"AI strategy\".",
      ],
      items: [
        "One use case, defined together with a written success metric (for example: minutes saved per ticket, or % of leads triaged correctly)",
        "The agent built and connected to your data and tools, inside or outside Salesforce",
        "Human validation step where the agent is unsure or the risk is high",
        "Testing on your real examples before launch",
        "Monitoring and a 30-day adjustment period after go-live",
        "Documentation and a short handover session",
      ],
      notIncluded: [
        "More than one use case (each additional one is its own fixed-price package).",
        "Model and API usage fees, billed directly to you at cost.",
        "Salesforce licenses, when the agent runs in Salesforce (bought directly from Salesforce).",
        "Custom model training.",
      ],
      steps: [
        { when: "Week 1", title: "Pick the use case and metric", text: "We choose the use case with the best return and write down how success will be measured." },
        { when: "Weeks 2 and 3", title: "Build and test", text: "We build the agent and test it on your real examples. AI-first delivery with senior human review." },
        { when: "Week 4", title: "Production with validation", text: "The agent goes live with a human in the loop where needed." },
        { when: "Following 30 days", title: "Adjust", text: "We watch the metric and tune until it hits the target." },
      ],
      price: {
        amount: money("en", PRICES.aiAgent),
        caption: "One use case, in production.",
        notes: [
          "You pay for an agent that solves one defined problem, not for experiments.",
          "Fixed price, payment by milestones.",
        ],
      },
      faq: [
        { q: "What if the agent makes mistakes?", a: "That is why there is a validation step and a success metric from day one. Risky actions go to a person before they happen." },
        { q: "Does it need to live inside Salesforce?", a: "No. It can run inside Salesforce, in your own systems or standalone. We pick whatever fits the use case." },
        { q: "Which use case should I choose?", a: "Tell us the task that eats the most time. We help you pick the one with the clearest metric and the lowest risk." },
      ],
      cta: "Pitch my use case",
    },
    pt: {
      title: "Um agente de IA, um problema resolvido",
      metaTitle: "Um agente de IA em produção, preço fechado | Núcleo",
      metaDescription:
        "Escolhemos um caso de uso, como triagem de leads, atendimento, extração de documentos ou relatórios, e colocamos um agente de IA em produção com validação humana e métrica de sucesso.",
      summary:
        "Escolhemos um único caso de uso (triagem de leads, atendimento, extração de documentos, relatórios) e colocamos um agente em produção, dentro ou fora do Salesforce, com validação humana e uma métrica de sucesso definida no início.",
      who: [
        "Empresas com uma tarefa repetitiva e cheia de texto que consome a semana de uma pessoa.",
        "Times que testaram uma demo de chatbot e nunca chegaram à produção.",
        "Donos que querem um resultado mensurável, não uma \"estratégia de IA\".",
      ],
      items: [
        "Um caso de uso, definido em conjunto com uma métrica de sucesso por escrito (por exemplo: minutos economizados por chamado, ou % de leads triados corretamente)",
        "O agente construído e conectado aos seus dados e ferramentas, dentro ou fora do Salesforce",
        "Etapa de validação humana quando o agente tem dúvida ou o risco é alto",
        "Testes com exemplos reais seus antes do lançamento",
        "Monitoramento e 30 dias de ajustes após entrar no ar",
        "Documentação e uma sessão curta de entrega",
      ],
      notIncluded: [
        "Mais de um caso de uso (cada um adicional é um pacote próprio, com preço fechado).",
        "Custos de uso de modelos e APIs, cobrados direto de você, pelo custo.",
        "Licenças Salesforce, quando o agente roda no Salesforce (compradas direto da Salesforce).",
        "Treinamento de modelo próprio.",
      ],
      steps: [
        { when: "Semana 1", title: "Caso de uso e métrica", text: "Escolhemos o caso de uso com melhor retorno e registramos como o sucesso será medido." },
        { when: "Semanas 2 e 3", title: "Construção e testes", text: "Construímos o agente e testamos com exemplos reais seus. Entrega AI-first, com revisão humana sênior." },
        { when: "Semana 4", title: "Produção com validação", text: "O agente entra no ar com uma pessoa na decisão onde for preciso." },
        { when: "30 dias seguintes", title: "Ajustes", text: "Acompanhamos a métrica e ajustamos até atingir a meta." },
      ],
      price: {
        amount: money("pt", PRICES.aiAgent),
        caption: "Um caso de uso, em produção.",
        notes: [
          "Você paga por um agente que resolve um problema definido, não por experimentos.",
          "Preço fechado, pagamento por marcos.",
        ],
      },
      faq: [
        { q: "E se o agente errar?", a: "Por isso existe a etapa de validação e a métrica de sucesso desde o primeiro dia. Ações de risco passam por uma pessoa antes de acontecer." },
        { q: "Precisa rodar dentro do Salesforce?", a: "Não. Pode rodar no Salesforce, nos seus sistemas ou de forma independente. Escolhemos o que combina com o caso de uso." },
        { q: "Qual caso de uso devo escolher?", a: "Conte a tarefa que mais consome tempo. Ajudamos a escolher a de métrica mais clara e menor risco." },
      ],
      cta: "Propor meu caso de uso",
    },
  },

  {
    id: "internal-systems",
    order: { price: "internalFirstModule", label: { en: "Internal system, first module", pt: "Sistema interno, primeiro módulo" } },
    interest: "internal-system",
    url: { en: "/internal-systems/", pt: "/pt/sistemas-internos/" },
    licenses: false,
    en: {
      title: "Retire the spreadsheet running your operations",
      metaTitle: "Custom internal systems for SMBs, delivered in modules | Núcleo",
      metaDescription:
        "Custom internal systems and web apps for growing companies, delivered in modules, each one in use before the next begins. Fixed price per module.",
      summary:
        "Custom internal systems and web apps for SMBs, delivered in modules: each module is in use before the next one starts. More than 50 companies served with this kind of system.",
      who: [
        "Growing companies (up to about 400 people) in Brazil, Chile and abroad whose operations depend on one fragile spreadsheet.",
        "Teams with a process that no off-the-shelf tool fits without heavy workarounds.",
        "Owners who want to start small and see it working before committing to more.",
      ],
      items: [
        "First module scoped to the most painful part of the spreadsheet",
        "A web app with login, roles and permissions",
        "Your existing data imported from the spreadsheet",
        "Basic reports and export to Excel or CSV",
        "Testing with the people who use it every day, plus training",
        "Hosting set up and documentation handed over",
      ],
      notIncluded: [
        "Modules after the first (each one is also fixed price, quoted after scoping).",
        "Integrations with third-party systems not defined in the scope.",
        "Ongoing hosting and maintenance fees after delivery (quoted separately if you want us to run it).",
      ],
      steps: [
        { when: "Week 1", title: "Understand the spreadsheet", text: "We study how the spreadsheet is really used and agree on the first module, its price and date." },
        { when: "Weeks 2 to 4", title: "Build module one", text: "We build and show progress every week. AI-first delivery with senior human review." },
        { when: "Weeks 5 and 6", title: "Use it for real", text: "Your team migrates to the system. We fix what shows up." },
        { when: "Next", title: "Module two", text: "Only once module one is in use do we scope and quote the next one, also at a fixed price." },
      ],
      price: {
        amount: money("en", PRICES.internalFirstModule),
        caption: "First module. Each later module is also fixed price, quoted after scoping.",
        notes: [
          "You pay for a module in use by your team, not for hours.",
          "Fixed price, payment by milestones.",
        ],
      },
      faq: [
        { q: "Why modules instead of one big project?", a: "Because you start getting value earlier and every next step is decided with a working system in hand, not on a guess." },
        { q: "Who owns the code?", a: "You do. You get the source code and documentation when the module is delivered." },
        { q: "Can you work with the tools we already use?", a: "Usually yes. If your data lives in Salesforce, Google Sheets, or a database, we can connect to it. We check this in the first week." },
      ],
      cta: "Show us your spreadsheet",
    },
    pt: {
      title: "Aposente a planilha que segura a sua operação",
      metaTitle: "Sistemas internos sob medida para PMEs, entregues em módulos | Núcleo",
      metaDescription:
        "Sistemas internos e web apps sob medida para PMEs, entregues em módulos: cada módulo entra em uso antes do próximo. Preço fechado por módulo.",
      summary:
        "Sistemas internos e web apps sob medida para PMEs, entregues em módulos: cada módulo entra em uso antes do próximo começar. Mais de 50 empresas atendidas com esse tipo de sistema.",
      who: [
        "Empresas em crescimento (até cerca de 400 pessoas) no Brasil, no Chile e no exterior cuja operação depende de uma planilha frágil.",
        "Times com um processo que nenhuma ferramenta pronta atende sem gambiarras.",
        "Donos que querem começar pequeno e ver funcionando antes de se comprometer com mais.",
      ],
      items: [
        "Primeiro módulo focado na parte mais dolorosa da planilha",
        "Um web app com login, perfis e permissões",
        "Seus dados atuais importados da planilha",
        "Relatórios básicos e exportação para Excel ou CSV",
        "Testes com quem usa no dia a dia, mais treinamento",
        "Hospedagem configurada e documentação entregue",
      ],
      notIncluded: [
        "Módulos depois do primeiro (cada um também com preço fechado, orçado após o levantamento).",
        "Integrações com sistemas de terceiros não definidas no escopo.",
        "Custos de hospedagem e manutenção contínuas após a entrega (orçados à parte se você quiser que a gente opere).",
      ],
      steps: [
        { when: "Semana 1", title: "Entender a planilha", text: "Estudamos como a planilha é usada de verdade e combinamos o primeiro módulo, o preço e a data." },
        { when: "Semanas 2 a 4", title: "Construir o módulo um", text: "Construímos e mostramos o progresso toda semana. Entrega AI-first, com revisão humana sênior." },
        { when: "Semanas 5 e 6", title: "Usar de verdade", text: "Sua equipe migra para o sistema. Corrigimos o que aparecer." },
        { when: "Depois", title: "Módulo dois", text: "Só com o módulo um em uso levantamos e orçamos o próximo, também com preço fechado." },
      ],
      price: {
        amount: money("pt", PRICES.internalFirstModule),
        caption: "Primeiro módulo. Cada módulo seguinte também tem preço fechado, orçado após o levantamento.",
        notes: [
          "Você paga por um módulo em uso pela sua equipe, não por horas.",
          "Preço fechado, pagamento por marcos.",
        ],
      },
      faq: [
        { q: "Por que módulos em vez de um projeto grande?", a: "Porque você começa a ter valor mais cedo e cada passo seguinte é decidido com um sistema funcionando na mão, não no chute." },
        { q: "De quem é o código?", a: "Seu. Você recebe o código-fonte e a documentação na entrega do módulo." },
        { q: "Vocês trabalham com as ferramentas que já usamos?", a: "Normalmente sim. Se seus dados estão em Salesforce, Google Sheets ou um banco de dados, conseguimos conectar. Verificamos isso na primeira semana." },
      ],
      cta: "Mostrar minha planilha",
    },
  },
];

// ---------- 4. LISTA FINAL (uma entrada por pacote x idioma) ----------
const LANGS = ["en", "pt"];
// Itens pedíveis de cada página (alimenta o painel de pedido e os botões).
function orderItems(pkg, lang) {
  const cur = lang === "pt" ? "BRL" : "USD";
  const num = (price) => (lang === "pt" ? price.brl : price.usd);
  const items = [];
  if (pkg.id === "crm") {
    const keys = ["crmEssential", "crmTailored", "crmPortal"];
    const ids = ["essential", "tailored", "portal"];
    pkg[lang].tiers.forEach((t, i) =>
      items.push({ tier: ids[i], label: t.name, price: t.price, value: num(PRICES[keys[i]]), currency: cur })
    );
  } else {
    items.push({
      tier: "none",
      label: pkg.order.label[lang],
      price: money(lang, PRICES[pkg.order.price]),
      value: num(PRICES[pkg.order.price]),
      currency: cur,
    });
  }
  if (pkg.step0) {
    items.push({
      tier: "step0",
      label: UI[lang].step0Label,
      price: money(lang, PRICES.step0),
      value: num(PRICES.step0),
      currency: cur,
    });
  }
  return items;
}

export default PACKAGES.flatMap((pkg) =>
  LANGS.map((lang) => {
    const other = lang === "en" ? "pt" : "en";
    const defaultTier = pkg.id === "crm" ? "tailored" : "none";
    const home = (lang === "pt" ? "/pt/" : "/") + "?interest=" + pkg.interest;
    const items = orderItems(pkg, lang).map((it) => ({ ...it, url: home + "&tier=" + it.tier + "#contact" }));
    return {
      id: pkg.id,
      lang,
      permalink: pkg.url[lang],
      url: pkg.url[lang],
      counterpart: pkg.url[other],
      interest: pkg.interest,
      interestUrl: (lang === "pt" ? "/pt/" : "/") + "?interest=" + pkg.interest + "#contact",
      licenses: !!pkg.licenses,
      step0: !!pkg.step0,
      orderItems: items,
      defaultTier,
      defaultOrderUrl: items.find((it) => it.tier === defaultTier).url,
      step0OrderUrl: home + "&tier=step0#contact",
      ui: UI[lang],
      ...pkg[lang],
    };
  })
);
