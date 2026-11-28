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
 *   market    "br" | "latam" | "na" | "eu" | "global"
 *   tech      One of the TECHS ids (defaults to "custom")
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
  { id: "store",        icon: "tag",         color: "#e11d48", label: { pt: "Lojas Online e Marcas",       es: "Tiendas Online y Marcas",        en: "Online Stores & Brands" } },
  { id: "food",         icon: "utensils",    color: "#ca8a04", label: { pt: "Restaurantes e Alimentação",  es: "Restaurantes y Alimentación",    en: "Restaurants & Food" } },
  { id: "creative",     icon: "palette",     color: "#7c3aed", label: { pt: "Arte, Design e Mídia",        es: "Arte, Diseño y Medios",          en: "Art, Design & Media" } },
  { id: "local",        icon: "wrench",      color: "#0d9488", label: { pt: "Serviços Locais",             es: "Servicios Locales",              en: "Local Services" } },
];

const TECHS = [
  { id: "shopify",     icon: "bag",    label: { pt: "Shopify",     es: "Shopify",     en: "Shopify" } },
  { id: "woocommerce", icon: "store",  label: { pt: "WooCommerce", es: "WooCommerce", en: "WooCommerce" } },
  { id: "wordpress",   icon: "panels", label: { pt: "WordPress",   es: "WordPress",   en: "WordPress" } },
  { id: "ghl",         icon: "zap",    label: { pt: "GoHighLevel", es: "GoHighLevel", en: "GoHighLevel" } },
  { id: "custom",      icon: "code",   label: { pt: "Sob medida",  es: "A medida",    en: "Custom build" } },
];

const MARKETS = {
  br:     { icon: "pin"  , label: { pt: "Brasil",        es: "Brasil",        en: "Brazil" } },
  latam:  { icon: "earth", label: { pt: "América Latina", es: "Latinoamérica", en: "Latin America" } },
  na:     { icon: "flag",   label: { pt: "América do Norte", es: "Norteamérica", en: "North America" } },
  eu:     { icon: "castle", label: { pt: "Europa",           es: "Europa",       en: "Europe" } },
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

  // ---------- Shopify ----------
  { name: "Mollyjogger", url: "https://www.mollyjogger.com", type: "web", tech: "shopify", category: "store", market: "na", desc: {
    pt: "Loja de produtos inspirados nas lendas e na natureza das Ozarks.",
    es: "Tienda de productos inspirados en las leyendas y la naturaleza de los Ozarks.",
    en: "Store for goods inspired by Ozark legends and the outdoors." } },
  { name: "Deny Designs", url: "https://denydesigns.com", type: "web", tech: "shopify", category: "store", market: "na", desc: {
    pt: "Decoração com arte de designers: cortinas, capas de edredom e almofadas.",
    es: "Decoración con arte de diseñadores: cortinas, fundas nórdicas y cojines.",
    en: "Artist-designed home decor: shower curtains, duvet covers and pillows." } },
  { name: "Dowse Design", url: "https://dowsedesign.co.uk/", type: "web", tech: "shopify", category: "store", market: "eu", desc: {
    pt: "Loja britânica de objetos e decoração criados e selecionados à mão.",
    es: "Tienda británica de objetos y decoración creados y seleccionados a mano.",
    en: "UK shop of created and curated homeware and gifts." } },
  { name: "The Citizenry", url: "https://www.the-citizenry.com", type: "web", tech: "shopify", category: "store", market: "na", desc: {
    pt: "Marca de decoração com peças artesanais de várias partes do mundo.",
    es: "Marca de decoración con piezas artesanales de todo el mundo.",
    en: "Globally inspired home decor brand with artisan-made pieces." } },
  { name: "Horne", url: "https://shophorne.com", type: "web", tech: "shopify", category: "store", market: "na", desc: {
    pt: "Loja de móveis, iluminação e decoração de design moderno.",
    es: "Tienda de muebles, iluminación y decoración de diseño moderno.",
    en: "Modern design furniture, lighting and decor store." } },
  { name: "Poplar Forest Nursery", url: "https://poplarforestnursery.com", type: "web", tech: "shopify", category: "local", market: "na", desc: {
    pt: "Viveiro de plantas e paisagismo em Forest, Virgínia.",
    es: "Vivero de plantas y paisajismo en Forest, Virginia.",
    en: "Plant nursery and landscape design in Forest, Virginia." } },

  // ---------- WooCommerce ----------
  { name: "Nalgene", url: "https://nalgene.com", type: "web", tech: "woocommerce", category: "store", market: "na", desc: {
    pt: "Loja oficial das garrafas de água originais, livres de BPA.",
    es: "Tienda oficial de las botellas de agua originales, libres de BPA.",
    en: "Official store for the original BPA-free water bottle." } },
  { name: "Bonsoy", url: "https://bonsoy.com", type: "web", tech: "woocommerce", category: "store", market: "global", desc: {
    pt: "Marca de bebidas vegetais, leites de soja e isotônicos.",
    es: "Marca de bebidas vegetales, leches de soja e isotónicos.",
    en: "Plant-based beverage brand: soy milks and isotonics." } },
  { name: "TruFru", url: "https://trufru.com", type: "web", tech: "woocommerce", category: "store", market: "na", desc: {
    pt: "Frutas inteiras congeladas e cobertas com chocolate.",
    es: "Frutas enteras congeladas y cubiertas de chocolate.",
    en: "Hyper-chilled whole fruit dipped in chocolate." } },
  { name: "Landyachtz", url: "https://landyachtz.com", type: "web", tech: "woocommerce", category: "store", market: "na", desc: {
    pt: "Loja de skates, longboards e cruisers.",
    es: "Tienda de skates, longboards y cruisers.",
    en: "Skateboards, longboards and cruisers store." } },
  { name: "NutriBullet", url: "https://nutribullet.com", type: "web", tech: "woocommerce", category: "store", market: "na", desc: {
    pt: "Liquidificadores e mixers, com receitas e dicas de saúde.",
    es: "Licuadoras y batidoras, con recetas y consejos de salud.",
    en: "Blenders and juicers with smoothie recipes and health tips." } },
  { name: "Cipher Skincare", url: "https://cipherskincare.com", type: "web", tech: "woocommerce", category: "store", market: "na", desc: {
    pt: "Marca de tratamentos avançados para a pele.",
    es: "Marca de tratamientos avanzados para la piel.",
    en: "Advanced skin treatment brand." } },
  { name: "Bird Buddy", url: "https://mybirdbuddy.com", type: "web", tech: "woocommerce", category: "store", market: "na", desc: {
    pt: "Comedouros inteligentes que fotografam e identificam pássaros.",
    es: "Comederos inteligentes que fotografían e identifican aves.",
    en: "Smart bird feeders that photograph and identify birds." } },
  { name: "Kinfolk", url: "https://kinfolk.com", type: "web", tech: "woocommerce", category: "creative", market: "eu", desc: {
    pt: "Revista de estilo de vida, arte e design, com loja online.",
    es: "Revista de estilo de vida, arte y diseño, con tienda online.",
    en: "Lifestyle, art and design magazine with an online shop." } },

  // ---------- WordPress ----------
  { name: "La Manna Bakery", url: "https://lamannabakery.com", type: "web", tech: "wordpress", category: "food", market: "na", desc: {
    pt: "Padaria e pizzaria italiana famosa em Toronto.",
    es: "Panadería y pizzería italiana famosa en Toronto.",
    en: "Famous Italian bakery and pizzeria in Toronto." } },
  { name: "Timberyard", url: "https://timberyard.co/", type: "web", tech: "wordpress", category: "food", market: "eu", desc: {
    pt: "Restaurante familiar com estrela Michelin em Edimburgo.",
    es: "Restaurante familiar con estrella Michelin en Edimburgo.",
    en: "Family-run Michelin-starred restaurant in Edinburgh." } },
  { name: "Bi-Rite Market", url: "https://biritemarket.com", type: "web", tech: "wordpress", category: "food", market: "na", desc: {
    pt: "Mercado, sorveteria e buffet de bairro em São Francisco.",
    es: "Mercado, heladería y catering de barrio en San Francisco.",
    en: "San Francisco neighborhood grocery, creamery and catering." } },
  { name: "Pichiavo", url: "https://pichiavo.com/", type: "web", tech: "wordpress", category: "creative", market: "eu", desc: {
    pt: "Portfólio e loja da dupla de artistas urbanos e muralistas.",
    es: "Portafolio y tienda del dúo de artistas urbanos y muralistas.",
    en: "Portfolio and shop of the urban art and mural duo." } },
  { name: "Noma", url: "https://noma.dk", type: "web", tech: "wordpress", category: "food", market: "eu", desc: {
    pt: "Site e reservas do premiado restaurante de Copenhague.",
    es: "Sitio y reservas del premiado restaurante de Copenhague.",
    en: "Website and reservations for the acclaimed Copenhagen restaurant." } },

  // ---------- GoHighLevel ----------
  { name: "Campbell Dermatology", url: "https://campbellderm.com/", type: "web", tech: "ghl", category: "local", market: "na", desc: {
    pt: "Clínica de dermatologia e estética em Beaverton e McMinnville.",
    es: "Clínica de dermatología y estética en Beaverton y McMinnville.",
    en: "Dermatology and aesthetics clinic in Beaverton and McMinnville." } },
  { name: "Work With Emerald", url: "https://workwithemerald.com/", type: "web", tech: "ghl", category: "local", market: "na", desc: {
    pt: "Consultoria de crescimento de negócios e vendas.",
    es: "Consultoría de crecimiento empresarial y ventas.",
    en: "Business growth and sales consulting firm." } },
  { name: "Cassia Elegant Spa", url: "https://cassiaelegantspa.com/", type: "web", tech: "ghl", category: "local", market: "na", desc: {
    pt: "Spa holístico de massagem e bem-estar em Peabody, MA.",
    es: "Spa holístico de masajes y bienestar en Peabody, MA.",
    en: "Holistic massage and healing spa in Peabody, MA." } },
  { name: "Floor Daddy", url: "https://floordaddy.com/", type: "web", tech: "ghl", category: "local", market: "na", desc: {
    pt: "Venda e instalação de pisos em Phoenix, Arizona.",
    es: "Venta e instalación de pisos en Phoenix, Arizona.",
    en: "Flooring sales and installation in Phoenix, Arizona." } },
  { name: "303 Roofer", url: "https://303roofer.com/", type: "web", tech: "ghl", category: "local", market: "na", desc: {
    pt: "Telhados residenciais e comerciais em Denver.",
    es: "Techos residenciales y comerciales en Denver.",
    en: "Residential and commercial roofing in Denver." } },
  { name: "XP Construction", url: "http://xpconstructioncorp.com/", type: "web", tech: "ghl", category: "local", market: "na", desc: {
    pt: "Construtora: telhados, reformas e ampliações residenciais.",
    es: "Constructora: techos, remodelaciones y ampliaciones residenciales.",
    en: "General contractor for roofing, remodeling and home additions." } },
];
