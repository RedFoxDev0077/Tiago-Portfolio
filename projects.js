/*
 * Project list — edit this file to add, remove or re-tag projects.
 *
 * Fields:
 *   name      Display name. Images are loaded from images/<slug>.webp and
 *             images/<slug>-full.webp, where slug = name in lowercase with
 *             non-alphanumerics replaced by "-" (e.g. "Yuma AI" -> "yuma-ai").
 *   url       Website (web projects)
 *   type      "web" or "app"
 *   category  One of the CATEGORIES ids
 *   market    "br" | "latam" | "global"
 *   desc      { pt, es, en } one-line description
 *   android   Google Play link (apps)
 *   ios       App Store link (apps)
 */

const CATEGORIES = [
  { id: "crm",          icon: "message",     color: "#6366f1", label: { pt: "CRM e Conversacional",        es: "CRM y Conversacional",           en: "CRM & Conversational" } },
  { id: "support",      icon: "bot",         color: "#8b5cf6", label: { pt: "Agentes de IA e Atendimento", es: "Agentes de IA y Soporte",        en: "AI Agents & Support" } },
  { id: "ecommerce",    icon: "cart",        color: "#f59e0b", label: { pt: "E-commerce e Marketplaces",   es: "E-commerce y Marketplaces",      en: "E-commerce & Marketplaces" } },
  { id: "fintech",      icon: "receipt",     color: "#10b981", label: { pt: "Notas Fiscais e Fintech",     es: "Facturación y Fintech",          en: "Invoicing & Fintech" } },
  { id: "realestate",   icon: "home",        color: "#f97316", label: { pt: "Imobiliário",                 es: "Inmobiliario",                   en: "Real Estate" } },
  { id: "health",       icon: "stethoscope", color: "#ef4444", label: { pt: "Saúde",                       es: "Salud",                          en: "Healthcare" } },
  { id: "data",         icon: "database",    color: "#0ea5e9", label: { pt: "Web Scraping e Dados",        es: "Web Scraping y Datos",           en: "Web Scraping & Data" } },
  { id: "affiliate",    icon: "link",        color: "#ec4899", label: { pt: "Afiliados e Parcerias",       es: "Afiliados y Partners",           en: "Affiliate & Partners" } },
  { id: "fieldops",     icon: "truck",       color: "#84cc16", label: { pt: "Operações de Campo e Logística", es: "Operaciones de Campo y Logística", en: "Field Ops & Logistics" } },
  { id: "saas",         icon: "lock",        color: "#14b8a6", label: { pt: "SaaS e Assinaturas",          es: "SaaS y Membresías",              en: "SaaS & Memberships" } },
  { id: "productivity", icon: "sparkles",    color: "#a855f7", label: { pt: "Produtividade com IA",        es: "Productividad con IA",           en: "AI Productivity" } },
];

const MARKETS = {
  br:     { icon: "pin"  , label: { pt: "Brasil",        es: "Brasil",        en: "Brazil" } },
  latam:  { icon: "earth", label: { pt: "América Latina", es: "Latinoamérica", en: "Latin America" } },
  global: { icon: "globe", label: { pt: "Global",         es: "Global",        en: "Global" } },
};

const PROJECTS = [
  // CRM & Conversational
  { name: "AfterCRM", url: "https://aftercrm.co", type: "web", category: "crm", market: "latam", desc: {
    pt: "CRM para WhatsApp com IA que responde clientes e agenda reuniões.",
    es: "CRM para WhatsApp con IA que responde y agenda.",
    en: "WhatsApp CRM with AI that replies to leads and books meetings." } },
  { name: "Hablla", url: "https://hablla.com", type: "web", category: "crm", market: "br", desc: {
    pt: "Marketing conversacional, integração de sistemas e CRM.",
    es: "Marketing conversacional, integración de sistemas y CRM.",
    en: "Conversational marketing, system integrations and CRM." } },
  { name: "Leadsales", url: "https://leadsales.io", type: "web", category: "crm", market: "latam", desc: {
    pt: "CRM para vendas por WhatsApp, Facebook e Instagram.",
    es: "CRM para ventas por WhatsApp, Facebook e Instagram.",
    en: "CRM for selling through WhatsApp, Facebook and Instagram." } },
  { name: "B2Chat", url: "https://www.b2chat.io", type: "web", category: "crm", market: "latam", desc: {
    pt: "Plataforma de vendas e atendimento por WhatsApp com agentes de IA.",
    es: "Plataforma de ventas y soporte por WhatsApp con agentes de IA.",
    en: "WhatsApp sales and support platform with AI agents." } },
  { name: "Cliengo", url: "https://www.cliengo.com", type: "web", category: "crm", market: "latam", desc: {
    pt: "IA para vender e atender por WhatsApp, site e Instagram.",
    es: "IA para vender y atender por WhatsApp, web e Instagram.",
    en: "AI that sells and supports across WhatsApp, web and Instagram." } },
  { name: "Spidev", url: "https://spidev.ai", type: "web", category: "crm", market: "latam", desc: {
    pt: "Agentes de IA e automação de fluxos para empresas.",
    es: "Agentes de IA y automatización de procesos para empresas.",
    en: "AI agents and workflow automation for businesses." } },

  // AI Agents & Support
  { name: "Yuma AI", url: "https://yuma.ai", type: "web", category: "support", market: "global", desc: {
    pt: "Agentes de IA para atendimento, chat e vendas no e-commerce.",
    es: "Agentes de IA para soporte, chat y ventas en e-commerce.",
    en: "AI agents for e-commerce support, chat and sales." } },
  { name: "Parahelp", url: "https://parahelp.com", type: "web", category: "support", market: "global", desc: {
    pt: "Agentes de IA que resolvem tickets de suporte de ponta a ponta.",
    es: "Agentes de IA que resuelven tickets de soporte de principio a fin.",
    en: "AI agents that resolve support tickets end to end." } },
  { name: "Duckie", url: "https://duckie.ai", type: "web", category: "support", market: "global", desc: {
    pt: "Plataforma de agentes de IA para equipes de suporte.",
    es: "Plataforma de agentes de IA para equipos de soporte.",
    en: "Agentic platform for support teams." } },
  { name: "Inkeep", url: "https://inkeep.com", type: "web", category: "support", market: "global", desc: {
    pt: "Agentes de IA para experiência do cliente e operações.",
    es: "Agentes de IA para experiencia del cliente y operaciones.",
    en: "AI agents for customer experience and operations." } },
  { name: "Unthread", url: "https://unthread.io", type: "web", category: "support", market: "global", desc: {
    pt: "Help desk com IA para tickets no Slack, Teams e e-mail.",
    es: "Help desk con IA para tickets en Slack, Teams y email.",
    en: "AI-native help desk for Slack, Teams and email tickets." } },
  { name: "Outcraft", url: "https://outcraft.ai", type: "web", category: "support", market: "global", desc: {
    pt: "Agente de vendas com IA que liga e envia mensagens a clientes de e-commerce.",
    es: "Agente de ventas con IA que llama y escribe a clientes de e-commerce.",
    en: "AI sales agent that calls and messages e-commerce shoppers." } },

  // E-commerce & Marketplaces
  { name: "E-Com Plus", url: "https://www.e-com.plus", type: "web", category: "ecommerce", market: "br", desc: {
    pt: "Plataforma de e-commerce headless para lojas sem limites.",
    es: "Plataforma de e-commerce headless para tiendas sin límites.",
    en: "Headless e-commerce platform for growing stores." } },
  { name: "ANYMARKET", url: "https://anymarket.com.br", type: "web", category: "ecommerce", market: "br", desc: {
    pt: "Hub de integração com os principais marketplaces.",
    es: "Hub de integración con los principales marketplaces.",
    en: "Integration hub connecting sellers to major marketplaces." } },
  { name: "Plugg.To", url: "https://plugg.to", type: "web", category: "ecommerce", market: "br", desc: {
    pt: "Hub de integração com marketplaces: catálogo, pedidos e estoque.",
    es: "Hub de integración con marketplaces: catálogo, pedidos y stock.",
    en: "Marketplace integration hub for catalog, orders and stock." } },
  { name: "Ideris", url: "https://www.ideris.com.br", type: "web", category: "ecommerce", market: "br", desc: {
    pt: "Hub para escalar vendas nos grandes marketplaces.",
    es: "Hub para escalar ventas en los grandes marketplaces.",
    en: "Hub for scaling sales across the major marketplaces." } },
  { name: "Newegg Sellers", type: "app", category: "ecommerce", market: "global", desc: {
    pt: "App oficial para vendedores do Newegg: pedidos, devoluções e desempenho.",
    es: "App oficial para vendedores de Newegg: pedidos, devoluciones y rendimiento.",
    en: "Official Newegg seller app: orders, returns and performance." },
    android: "https://play.google.com/store/apps/details?id=com.ngmsellerapp",
    ios: "https://apps.apple.com/us/app/newegg-sellers/id1586090303" },

  // Invoicing & Fintech
  { name: "NFE.io", url: "https://nfe.io", type: "web", category: "fintech", market: "br", desc: {
    pt: "Plataforma fiscal para emissão automática de notas fiscais eletrônicas.",
    es: "Plataforma fiscal para emisión automática de facturas electrónicas en Brasil.",
    en: "Fiscal platform for automatic Brazilian e-invoice issuing." } },
  { name: "PlugNotas", url: "https://plugnotas.com.br", type: "web", category: "fintech", market: "br", desc: {
    pt: "API que transforma um JSON em nota fiscal (NF-e, NFS-e, NFC-e).",
    es: "API que convierte un JSON en factura electrónica (NF-e, NFS-e, NFC-e).",
    en: "API that turns a JSON payload into an e-invoice (NF-e, NFS-e, NFC-e)." } },
  { name: "Focus NFe", url: "https://focusnfe.com.br", type: "web", category: "fintech", market: "br", desc: {
    pt: "API para emissão de notas fiscais eletrônicas para desenvolvedores e ERPs.",
    es: "API de facturación electrónica para desarrolladores y ERPs.",
    en: "E-invoicing API for developers and ERPs." } },
  { name: "Projeto ACBr", url: "https://www.projetoacbr.com.br", type: "web", category: "fintech", market: "br", desc: {
    pt: "Componentes open source para automação comercial e fiscal.",
    es: "Componentes open source para automatización comercial y fiscal.",
    en: "Open-source components for commercial and fiscal automation." } },
  { name: "Nibo", url: "https://www.nibo.com.br", type: "web", category: "fintech", market: "br", desc: {
    pt: "Gestão financeira para empresas e soluções para contadores.",
    es: "Gestión financiera para empresas y soluciones para contadores.",
    en: "Financial management for businesses and accountants." } },
  { name: "Xepelin", url: "https://xepelin.com", type: "web", category: "fintech", market: "latam", desc: {
    pt: "Financiamento e antecipação de faturas para PMEs.",
    es: "Financiamiento y adelanto de facturas para pymes.",
    en: "Financing and invoice advances for SMBs." } },
  { name: "Pomelo", url: "https://pomelo.la", type: "web", category: "fintech", market: "latam", desc: {
    pt: "Infraestrutura de pagamentos e emissão de cartões.",
    es: "Infraestructura de pagos y emisión de tarjetas.",
    en: "Payments and card-issuing infrastructure." } },

  // Real Estate
  { name: "Kenlo", url: "https://www.kenlo.com.br", type: "web", category: "realestate", market: "br", desc: {
    pt: "CRM, ERP de locação e IA para imobiliárias.",
    es: "CRM, ERP de alquileres e IA para inmobiliarias.",
    en: "CRM, rental ERP and AI for real estate agencies." } },
  { name: "Jetimob", url: "https://www.jetimob.com", type: "web", category: "realestate", market: "br", desc: {
    pt: "Sistema para imobiliárias com CRM, ERP, site e IA.",
    es: "Sistema para inmobiliarias con CRM, ERP, sitio web e IA.",
    en: "Real estate agency system with CRM, ERP, website and AI." } },
  { name: "Imobzi", url: "https://www.imobzi.com", type: "web", category: "realestate", market: "br", desc: {
    pt: "Plataforma para imobiliárias e cobrança recorrente.",
    es: "Plataforma para inmobiliarias y cobro recurrente.",
    en: "Platform for real estate agencies and recurring billing." } },
  { name: "KWIC Mobile", type: "app", category: "realestate", market: "global", desc: {
    pt: "App para moradores: reservas, concierge, portaria e manutenção.",
    es: "App para residentes: reservas, conserjería, recepción y mantenimiento.",
    en: "Resident app: reservations, concierge, front desk and repairs." },
    android: "https://play.google.com/store/apps/details?id=com.vertilinc.kwicmobile.residences.app",
    ios: "https://apps.apple.com/ca/app/kwic-mobile/id1498849506" },

  // Healthcare
  { name: "iClinic", url: "https://iclinic.com.br", type: "web", category: "health", market: "br", desc: {
    pt: "Software médico com gestão clínica e prontuário eletrônico.",
    es: "Software médico con gestión clínica e historia clínica electrónica.",
    en: "Medical software with practice management and e-records." } },
  { name: "Shosp", url: "https://shosp.com.br", type: "web", category: "health", market: "br", desc: {
    pt: "Software médico completo para clínicas e consultórios.",
    es: "Software médico completo para clínicas y consultorios.",
    en: "Complete medical software for clinics and practices." } },
  { name: "Amplimed", url: "https://www.amplimed.com.br", type: "web", category: "health", market: "br", desc: {
    pt: "Soluções para clínicas, profissionais da saúde e operadoras.",
    es: "Soluciones para clínicas, profesionales de la salud y aseguradoras.",
    en: "Software for clinics, health professionals and health plans." } },
  { name: "Unified Practice", type: "app", category: "health", market: "global", desc: {
    pt: "Prontuário e agenda para clínicas de acupuntura e bem-estar.",
    es: "Historia clínica y agenda para clínicas de acupuntura y bienestar.",
    en: "EHR and agenda for acupuncture and wellness clinics." },
    android: "https://play.google.com/store/apps/details?hl=en&id=com.unifiedpractice.android.app",
    ios: "https://apps.apple.com/ca/app/unified-practice-ehr-agenda/id1072431612" },
  { name: "Prognocis", type: "app", category: "health", market: "global", desc: {
    pt: "Prontuário eletrônico móvel para médicos e equipes clínicas.",
    es: "Historia clínica electrónica móvil para médicos y equipos clínicos.",
    en: "Mobile EHR for physicians and clinical staff." },
    android: "https://play.google.com/store/apps/details?id=com.bizmaticsinc.prognocis",
    ios: "https://apps.apple.com/ca/app/prognocis/id560490053" },

  // Web Scraping & Data
  { name: "Apify", url: "https://apify.com/", type: "web", category: "data", market: "global", desc: {
    pt: "Marketplace de ferramentas prontas para scraping e IA.",
    es: "Marketplace de herramientas listas para scraping e IA.",
    en: "Marketplace of ready-to-run scraping and AI tools." } },
  { name: "Browse AI", url: "https://www.browse.ai", type: "web", category: "data", market: "global", desc: {
    pt: "Extraia e monitore dados de qualquer site sem código.",
    es: "Extrae y monitorea datos de cualquier sitio sin código.",
    en: "Scrape and monitor data from any website with no code." } },
  { name: "ScrapingBee", url: "https://www.scrapingbee.com", type: "web", category: "data", market: "global", desc: {
    pt: "API de web scraping com navegadores headless e proxies.",
    es: "API de web scraping con navegadores headless y proxies.",
    en: "Web scraping API with headless browsers and proxies." } },
  { name: "Zyte", url: "https://www.zyte.com", type: "web", category: "data", market: "global", desc: {
    pt: "APIs de coleta de dados web e entrega gerenciada.",
    es: "APIs de recolección de datos web y entrega gestionada.",
    en: "Web data collection APIs and managed data delivery." } },
  { name: "Prisync", url: "https://prisync.com", type: "web", category: "data", market: "global", desc: {
    pt: "Monitoramento de preços da concorrência e precificação dinâmica.",
    es: "Monitoreo de precios de la competencia y precios dinámicos.",
    en: "Competitor price monitoring and dynamic pricing." } },

  // Affiliate & Partners
  { name: "Lomadee", url: "https://www.lomadee.com.br", type: "web", category: "affiliate", market: "br", desc: {
    pt: "Plataforma de afiliados e creators.",
    es: "Plataforma de afiliados y creadores.",
    en: "Affiliate and creator marketing platform." } },
  { name: "Everflow", url: "https://www.everflow.io", type: "web", category: "affiliate", market: "global", desc: {
    pt: "Plataforma de marketing de parcerias para crescer receita.",
    es: "Plataforma de marketing de partners para crecer ingresos.",
    en: "Partner marketing platform for revenue growth." } },
  { name: "TUNE", url: "https://www.tune.com", type: "web", category: "affiliate", market: "global", desc: {
    pt: "Plataforma de marketing de parcerias e rastreamento de desempenho.",
    es: "Plataforma de marketing de partners y medición de rendimiento.",
    en: "Partner marketing and performance tracking platform." } },
  { name: "Rewardful", url: "https://www.rewardful.com", type: "web", category: "affiliate", market: "global", desc: {
    pt: "Software de afiliados e indicações para SaaS.",
    es: "Software de afiliados y referidos para SaaS.",
    en: "Affiliate and referral software for SaaS." } },
  { name: "Partnero", url: "https://www.partnero.com", type: "web", category: "affiliate", market: "global", desc: {
    pt: "Programas de afiliados e indicações com IA.",
    es: "Programas de afiliados y referidos con IA.",
    en: "AI-powered affiliate and referral programs." } },

  // Field Ops & Logistics
  { name: "SimpliRoute", url: "https://simpliroute.com", type: "web", category: "fieldops", market: "latam", desc: {
    pt: "Suíte logística com IA para otimização de rotas.",
    es: "Suite logística con IA para optimización de rutas.",
    en: "AI logistics suite for route optimization." } },
  { name: "GoCanvas", url: "https://www.gocanvas.com", type: "web", category: "fieldops", market: "global", desc: {
    pt: "Formulários móveis e dados para equipes de campo.",
    es: "Formularios móviles y datos para equipos de campo.",
    en: "Mobile forms and data for frontline teams." } },
  { name: "MaintainX", url: "https://www.getmaintainx.com", type: "web", category: "fieldops", market: "global", desc: {
    pt: "Gestão de manutenção e ativos (CMMS).",
    es: "Gestión de mantenimiento y activos (CMMS).",
    en: "Maintenance and asset management (CMMS)." } },
  { name: "Jobber", url: "https://getjobber.com", type: "web", category: "fieldops", market: "global", desc: {
    pt: "Software para empresas de serviços: orçamentos, agenda e cobrança.",
    es: "Software para empresas de servicios: cotizaciones, agenda y cobros.",
    en: "Service business software: quotes, scheduling and invoicing." } },

  // SaaS & Memberships
  { name: "Memberstack", url: "https://www.memberstack.com", type: "web", category: "saas", market: "global", desc: {
    pt: "Áreas de membros para Webflow, WordPress e qualquer site.",
    es: "Membresías para Webflow, WordPress y cualquier sitio.",
    en: "Memberships for Webflow, WordPress and any site." } },
  { name: "Outseta", url: "https://www.outseta.com", type: "web", category: "saas", market: "global", desc: {
    pt: "Gestão de assinaturas: pagamentos, login, CRM e e-mail.",
    es: "Gestión de membresías: pagos, login, CRM y email.",
    en: "Membership stack: payments, auth, CRM and email." } },

  // AI Productivity (apps)
  { name: "Jovita AI", type: "app", category: "productivity", market: "global", desc: {
    pt: "Encontre agentes de IA para tarefas reais e continue o trabalho em uma conversa.",
    es: "Encuentra agentes de IA para tareas reales y sigue trabajando en una conversación.",
    en: "Find AI agents for real tasks and keep working in one conversation." },
    android: "https://play.google.com/store/apps/details?hl=en&id=com.jovitaai.app",
    ios: "https://apps.apple.com/ca/app/jovita-ai-agents-assistant/id6761273313" },
  { name: "VoiceTask", type: "app", category: "productivity", market: "global", desc: {
    pt: "Lista de tarefas por voz: transforma o que você fala em tarefas e notas.",
    es: "Lista de tareas por voz: convierte lo que dices en tareas y notas.",
    en: "Voice to-do list that turns what you say into tasks and notes." },
    android: "https://play.google.com/store/apps/details?id=ai.voicetask.todo",
    ios: "https://apps.apple.com/ca/app/voicetask-ai-notes-to-do/id6753657106" },
];
