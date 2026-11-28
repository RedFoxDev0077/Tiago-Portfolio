/*
 * Project list — edit this file to add, remove or re-tag projects.
 *
 * Fields:
 *   name      Display name
 *   url       Website (web projects)
 *   type      "web" or "app"
 *   category  Must match one of CATEGORIES below
 *   market    "Brazil" | "Latin America" | "Global"
 *   desc      One-line description shown on the card
 *   android   Google Play link (apps)
 *   ios       App Store link (apps)
 */

const CATEGORIES = [
  { id: "crm",        label: "CRM & Conversational",   icon: "💬" },
  { id: "support",    label: "AI Customer Support",    icon: "🤖" },
  { id: "ecommerce",  label: "E-commerce & Marketplaces", icon: "🛒" },
  { id: "fintech",    label: "Invoicing & Fintech",    icon: "💳" },
  { id: "realestate", label: "Real Estate",            icon: "🏠" },
  { id: "health",     label: "Healthcare",             icon: "🩺" },
  { id: "data",       label: "Web Scraping & Data",    icon: "🕸️" },
  { id: "affiliate",  label: "Affiliate & Partners",   icon: "🤝" },
  { id: "fieldops",   label: "Field Ops & Logistics",  icon: "🚚" },
  { id: "saas",       label: "SaaS & Memberships",     icon: "🔐" },
  { id: "productivity", label: "AI Productivity",      icon: "✨" },
];

const PROJECTS = [
  // CRM & Conversational
  { name: "AfterCRM",  url: "https://aftercrm.co",       type: "web", category: "crm", market: "Latin America", desc: "Sales CRM built around WhatsApp and chat-based selling." },
  { name: "Hablla",    url: "https://hablla.com",        type: "web", category: "crm", market: "Brazil",        desc: "Omnichannel customer service and CRM platform." },
  { name: "Leadsales", url: "https://leadsales.io",      type: "web", category: "crm", market: "Latin America", desc: "WhatsApp CRM for sales teams with shared inbox and pipelines." },
  { name: "B2Chat",    url: "https://www.b2chat.io",     type: "web", category: "crm", market: "Latin America", desc: "Omnichannel chat platform for WhatsApp, social and web." },
  { name: "Cliengo",   url: "https://www.cliengo.com",   type: "web", category: "crm", market: "Latin America", desc: "Chatbot and lead-capture platform for websites and messaging." },
  { name: "Spidev",    url: "https://spidev.ai",         type: "web", category: "crm", market: "Global",        desc: "AI-powered customer engagement and automation." },

  // AI Customer Support
  { name: "Yuma AI",   url: "https://yuma.ai",           type: "web", category: "support", market: "Global", desc: "AI agents that automate customer support for e-commerce brands." },
  { name: "Parahelp",  url: "https://parahelp.com",      type: "web", category: "support", market: "Global", desc: "AI support agents that resolve tickets end to end." },
  { name: "Duckie",    url: "https://duckie.ai",         type: "web", category: "support", market: "Global", desc: "AI support agents for technical products and teams." },
  { name: "Inkeep",    url: "https://inkeep.com",        type: "web", category: "support", market: "Global", desc: "AI assistants and search trained on product docs." },
  { name: "Unthread",  url: "https://unthread.io",       type: "web", category: "support", market: "Global", desc: "Ticketing and support desk that lives inside Slack." },
  { name: "Outcraft",  url: "https://outcraft.ai",       type: "web", category: "support", market: "Global", desc: "AI-driven automation for customer operations." },

  // E-commerce & Marketplaces
  { name: "E-Com Plus",  url: "https://www.e-com.plus",        type: "web", category: "ecommerce", market: "Brazil",        desc: "Headless e-commerce platform and online store builder." },
  { name: "ANYMARKET",   url: "https://anymarket.com.br",      type: "web", category: "ecommerce", market: "Brazil",        desc: "Hub that connects sellers to the major marketplaces." },
  { name: "Plugg.To",    url: "https://plugg.to",              type: "web", category: "ecommerce", market: "Brazil",        desc: "Marketplace integration hub for catalog, orders and stock." },
  { name: "Ideris",      url: "https://www.ideris.com.br",     type: "web", category: "ecommerce", market: "Brazil",        desc: "Multi-marketplace management for online sellers." },
  { name: "Producteca",  url: "https://www.producteca.co",     type: "web", category: "ecommerce", market: "Latin America", desc: "Omnichannel sales management for marketplaces and stores." },
  { name: "Newegg Sellers", type: "app", category: "ecommerce", market: "Global", desc: "Mobile app for Newegg marketplace sellers to manage orders and listings.",
    android: "https://play.google.com/store/apps/details?id=com.ngmsellerapp",
    ios: "https://apps.apple.com/us/app/newegg-sellers/id1586090303" },

  // Invoicing & Fintech
  { name: "NFE.io",      url: "https://nfe.io",                  type: "web", category: "fintech", market: "Brazil",        desc: "API for automatic issuing of Brazilian electronic invoices." },
  { name: "PlugNotas",   url: "https://plugnotas.com.br",        type: "web", category: "fintech", market: "Brazil",        desc: "Invoice-issuing API (NF-e, NFS-e, NFC-e) for software companies." },
  { name: "Focus NFe",   url: "https://focusnfe.com.br",         type: "web", category: "fintech", market: "Brazil",        desc: "Electronic invoicing API for developers and ERPs." },
  { name: "Projeto ACBr",url: "https://www.projetoacbr.com.br",  type: "web", category: "fintech", market: "Brazil",        desc: "Open-source fiscal and commercial automation components." },
  { name: "Nibo",        url: "https://www.nibo.com.br",         type: "web", category: "fintech", market: "Brazil",        desc: "Financial management software for accountants and SMBs." },
  { name: "Xepelin",     url: "https://xepelin.com",             type: "web", category: "fintech", market: "Latin America", desc: "Financing and payments platform for businesses." },
  { name: "Pomelo",      url: "https://pomelo.la",               type: "web", category: "fintech", market: "Latin America", desc: "Card-issuing and payments infrastructure for fintechs." },

  // Real Estate
  { name: "Kenlo",    url: "https://www.kenlo.com.br", type: "web", category: "realestate", market: "Brazil", desc: "Software suite for real estate agencies: CRM, sites and leasing." },
  { name: "Jetimob",  url: "https://www.jetimob.com",  type: "web", category: "realestate", market: "Brazil", desc: "Real estate CRM and website platform for brokers." },
  { name: "Imobzi",   url: "https://www.imobzi.com",   type: "web", category: "realestate", market: "Brazil", desc: "All-in-one management system for real estate agencies." },
  { name: "KWIC Mobile", type: "app", category: "realestate", market: "Global", desc: "Resident app for residential communities and buildings.",
    android: "https://play.google.com/store/apps/details?id=com.vertilinc.kwicmobile.residences.app",
    ios: "https://apps.apple.com/ca/app/kwic-mobile/id1498849506" },

  // Healthcare
  { name: "iClinic",   url: "https://iclinic.com.br",      type: "web", category: "health", market: "Brazil", desc: "Medical practice software with scheduling and e-records." },
  { name: "Feegow",    url: "https://feegow.com.br",       type: "web", category: "health", market: "Brazil", desc: "Clinic management system: agenda, billing and records." },
  { name: "Shosp",     url: "https://shosp.com.br",        type: "web", category: "health", market: "Brazil", desc: "Cloud management system for clinics and practices." },
  { name: "Amplimed",  url: "https://www.amplimed.com.br", type: "web", category: "health", market: "Brazil", desc: "Medical software with EHR, telemedicine and scheduling." },
  { name: "Unified Practice", type: "app", category: "health", market: "Global", desc: "EHR and agenda app for acupuncture and wellness practices.",
    android: "https://play.google.com/store/apps/details?hl=en&id=com.unifiedpractice.android.app",
    ios: "https://apps.apple.com/ca/app/unified-practice-ehr-agenda/id1072431612" },
  { name: "Prognocis", type: "app", category: "health", market: "Global", desc: "Mobile EHR companion for physicians and clinical staff.",
    android: "https://play.google.com/store/apps/details?id=com.bizmaticsinc.prognocis",
    ios: "https://apps.apple.com/ca/app/prognocis/id560490053" },

  // Web Scraping & Data
  { name: "Apify",       url: "https://apify.com/",           type: "web", category: "data", market: "Global", desc: "Platform for web scraping, crawling and automation actors." },
  { name: "Browse AI",   url: "https://www.browse.ai",        type: "web", category: "data", market: "Global", desc: "No-code robots to extract and monitor website data." },
  { name: "ScrapingBee", url: "https://www.scrapingbee.com",  type: "web", category: "data", market: "Global", desc: "Web scraping API with headless browsers and proxies." },
  { name: "Zyte",        url: "https://www.zyte.com",         type: "web", category: "data", market: "Global", desc: "Web data extraction API and managed scraping services." },
  { name: "Prisync",     url: "https://prisync.com",          type: "web", category: "data", market: "Global", desc: "Competitor price tracking and dynamic pricing for e-commerce." },

  // Affiliate & Partners
  { name: "Lomadee",    url: "https://www.lomadee.com.br", type: "web", category: "affiliate", market: "Brazil", desc: "Affiliate marketing network connecting publishers and stores." },
  { name: "Everflow",   url: "https://www.everflow.io",    type: "web", category: "affiliate", market: "Global", desc: "Partner marketing platform for affiliate and referral tracking." },
  { name: "TUNE",       url: "https://www.tune.com",       type: "web", category: "affiliate", market: "Global", desc: "Partner marketing and performance tracking platform." },
  { name: "Rewardful",  url: "https://www.rewardful.com",  type: "web", category: "affiliate", market: "Global", desc: "Affiliate and referral programs for SaaS on Stripe." },
  { name: "Partnero",   url: "https://www.partnero.com",   type: "web", category: "affiliate", market: "Global", desc: "Affiliate, referral and partner program software." },

  // Field Ops & Logistics
  { name: "SimpliRoute", url: "https://simpliroute.com",       type: "web", category: "fieldops", market: "Latin America", desc: "Route optimization and last-mile delivery software." },
  { name: "GoCanvas",    url: "https://www.gocanvas.com",      type: "web", category: "fieldops", market: "Global",        desc: "Mobile forms and inspections for field teams." },
  { name: "MaintainX",   url: "https://www.getmaintainx.com",  type: "web", category: "fieldops", market: "Global",        desc: "Maintenance and work-order management (CMMS)." },
  { name: "Jobber",      url: "https://getjobber.com",         type: "web", category: "fieldops", market: "Global",        desc: "Field service management: quotes, scheduling and invoicing." },

  // SaaS & Memberships
  { name: "Memberstack", url: "https://www.memberstack.com", type: "web", category: "saas", market: "Global", desc: "User accounts, memberships and payments for websites." },
  { name: "Outseta",     url: "https://www.outseta.com",     type: "web", category: "saas", market: "Global", desc: "All-in-one membership stack: billing, auth, CRM and email." },

  // AI Productivity (apps)
  { name: "Jovita AI", type: "app", category: "productivity", market: "Global", desc: "AI agents assistant that helps get everyday tasks done.",
    android: "https://play.google.com/store/apps/details?hl=en&id=com.jovitaai.app",
    ios: "https://apps.apple.com/ca/app/jovita-ai-agents-assistant/id6761273313" },
  { name: "VoiceTask", type: "app", category: "productivity", market: "Global", desc: "Turn voice into AI notes and to-do lists.",
    android: "https://play.google.com/store/apps/details?id=ai.voicetask.todo",
    ios: "https://apps.apple.com/ca/app/voicetask-ai-notes-to-do/id6753657106" },
];
