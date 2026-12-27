import { FAQ_ITEMS, PRICING_DATA, WHATSAPP_DISPLAY } from './sdmData'

export const SITE_URL = 'https://www.sdmachine.site'
export const SITE_NAME = 'Software Developer Machine'
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`
export const LOGO_URL = `${SITE_URL}/icon-512.png`
export const ORG_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`

export const HOME_SEO = {
  path: '/',
  priority: '1.0',
  changefreq: 'weekly',
  title: 'Software Developer Machine | AI Cloud & DevOps Hosting',
  description:
    'Software Developer Machine (SDM) builds custom websites, cloud hosting, CRM, ERP, automation & AIOS with free domain & 24/7 support from ₹460/mo.',
}

export const SERVICE_PAGES = [
  {
    path: '/websites',
    navLabel: 'Websites & Hosting',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Custom Website Development | Software Developer Machine',
    description:
      'Custom website, program & full-stack development from ₹460/mo (frontend) and ₹840/mo (backend cloud) with free 1-year domain, SSL, backups & 24/7 IT support.',
    badge: 'Custom Web & Full-Stack',
    h1: 'Custom Website, Program & Full-Stack Development Built for Speed and SEO',
    lead: 'From responsive business websites to custom software programs and full-stack web applications, Software Developer Machine handles architecture, development, cloud hosting, and 24/7 support.',
    startingPrice: '₹460',
    priceUnit: '/mo',
    oneTimePrice: '₹5,000',
    originalPrice: '₹899',
    serviceName: 'Custom Website Development & Cloud App Hosting',
    priceNumeric: '460',
    ctaLabel: 'Order a Website on WhatsApp',
    whatsappMessage:
      'Hi Software Developer Machine (SDM), I want to order a custom Website / Cloud App Hosting plan.',
    features: [
      {
        title: 'SEO-Ready Architecture',
        desc: 'Clean semantic HTML, fast Core Web Vitals, structured data, sitemaps, and mobile-first responsive layouts built in from day one.',
      },
      {
        title: 'Frontend & Full-Stack Options',
        desc: 'Start with a Starter Machine frontend site (₹460/mo) or upgrade to a backend cloud website with Postgres & Redis (₹840/mo).',
      },
      {
        title: 'Managed Hosting & Auto-SSL',
        desc: 'Free 1-year domain on eligible plans, automated wildcard SSL with HTTP/3, global edge caching, and weekly/daily snapshots.',
      },
      {
        title: 'Direct Consultation Included',
        desc: 'Work directly with engineers on UI/UX, content hierarchy, API integrations, and post-launch updates via WhatsApp.',
      },
    ],
    deliverables: [
      'Custom responsive design for mobile, tablet, and desktop',
      'On-page SEO setup (titles, meta tags, Open Graph, Schema.org, sitemap)',
      'Cloud deployment with automated HTTPS / TLS 1.3 SSL',
      'Free 1-year custom domain (.dev, .io, or .com) on eligible annual plans',
      'Automated backups & 1-click rollback protection',
      'Direct 24/7 WhatsApp engineering support',
    ],
    faqs: [
      {
        q: 'How much does a custom website cost at SDM?',
        a: 'Starter Machine (frontend website only) starts at ₹460/month (or ₹5,000 one-time). Developer Pro (1 backend cloud website with database) starts at ₹840/month (or ₹9,999 one-time).',
      },
      {
        q: 'Are SDM websites SEO-friendly and mobile responsive?',
        a: 'Yes. Every website is built with responsive layouts, clean semantic headings, meta tags, Open Graph cards, XML sitemaps, and fast page loads.',
      },
      {
        q: 'Do you include domain and hosting?',
        a: 'Yes. Plans include managed cloud hosting, auto-SSL, and a free 1-year domain on eligible plans along with automated snapshots and 24/7 support.',
      },
    ],
    related: ['/crm', '/erp', '/automation', '/consulting'],
  },
  {
    path: '/crm',
    navLabel: 'Custom CRM',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Custom CRM Software | Software Developer Machine',
    description:
      'Tailored CRM software starting at ₹1,299/mo with visual lead pipelines, WhatsApp/email/call tracking, automated follow-ups, analytics, and 24/7 support.',
    badge: 'Business Suite',
    h1: 'Custom CRM Software Built Around Your Sales Cycle',
    lead: 'Track every lead, deal, WhatsApp conversation, call, and follow-up in one clean CRM tailored specifically to how your sales team works.',
    startingPrice: '₹1,299',
    priceUnit: '/mo',
    oneTimePrice: '₹14,999',
    originalPrice: '₹1,999',
    serviceName: 'Customer Relationship Management (CRM) Software',
    priceNumeric: '1299',
    ctaLabel: 'Order Custom CRM on WhatsApp',
    whatsappMessage:
      'Hi Software Developer Machine (SDM), I want to order a Custom CRM system (₹1,299/mo or ₹14,999 one-time).',
    features: [
      {
        title: 'Visual Lead & Deal Pipelines',
        desc: 'Drag-and-drop stages customized to your sales process with deal values, owners, priority tags, and conversion tracking.',
      },
      {
        title: 'WhatsApp, Email & Call Tracking',
        desc: 'Log every customer touchpoint in a unified activity timeline so nothing slips through the cracks between reps.',
      },
      {
        title: 'Automated Follow-Up Sequences',
        desc: 'Trigger instant reminders, WhatsApp alerts, and email follow-ups whenever a lead enters a new stage or goes idle.',
      },
      {
        title: 'Analytics & Role-Based Access',
        desc: 'Real-time dashboards for revenue forecasts, rep performance, and lead sources with granular team permissions.',
      },
    ],
    deliverables: [
      'Custom lead capture forms & pipeline stages',
      'WhatsApp, email, and call log integration',
      'Automated follow-up rules and task reminders',
      'Customer timeline, notes, and revenue reports',
      'Free 1-year domain + SSL & managed hosting',
      '24/7 engineering support & custom onboarding',
    ],
    faqs: [
      {
        q: 'Can you customize the CRM fields and workflow for our industry?',
        a: 'Yes. Unlike rigid SaaS tools, SDM builds and configures pipelines, custom fields, permissions, and WhatsApp automations specifically for your business.',
      },
      {
        q: 'What is the pricing for SDM Custom CRM?',
        a: 'Custom CRM starts at ₹1,299/month or ₹14,999 one-time, including a free 1-year domain, SSL, and 24/7 support.',
      },
      {
        q: 'Can the CRM connect to our website and ERP?',
        a: 'Yes. We wire website contact forms, WhatsApp webhooks, billing, and ERP systems directly into your CRM.',
      },
    ],
    related: ['/erp', '/automation', '/aios', '/websites'],
  },
  {
    path: '/erp',
    navLabel: 'Custom ERP',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Custom ERP Software | Software Developer Machine',
    description:
      'Custom ERP software starting at ₹1,999/mo uniting inventory, procurement, GST invoicing, finance, HR, and multi-branch operations with RBAC and 24/7 support.',
    badge: 'Operations Suite',
    h1: 'Custom ERP Software for Inventory, Billing, HR & Multi-Branch Ops',
    lead: 'Replace disconnected spreadsheets with one unified ERP system built for your warehouses, billing counters, procurement teams, and branches.',
    startingPrice: '₹1,999',
    priceUnit: '/mo',
    oneTimePrice: '₹24,999',
    originalPrice: '₹2,999',
    serviceName: 'Enterprise Resource Planning (ERP) Software',
    priceNumeric: '1999',
    ctaLabel: 'Order Custom ERP on WhatsApp',
    whatsappMessage:
      'Hi Software Developer Machine (SDM), I want to order a Custom ERP system (₹1,999/mo or ₹24,999 one-time).',
    features: [
      {
        title: 'Inventory & Procurement Control',
        desc: 'Track stock levels, purchase orders, vendors, reorder alerts, and multi-warehouse transfers in real time.',
      },
      {
        title: 'GST Invoicing, Finance & HR',
        desc: 'Generate GST-compliant invoices, track receivables and expenses, automate ledgers, and manage attendance and payroll.',
      },
      {
        title: 'Multi-Branch Role Permissions',
        desc: 'Branch-level RBAC with full audit trails ensures managers, accountants, and staff see only what they need.',
      },
      {
        title: 'Automated Ledgers & Reporting',
        desc: 'Export instant profit-and-loss, tax, inventory valuation, and branch performance reports anytime.',
      },
    ],
    deliverables: [
      'Inventory, stock transfer & vendor procurement module',
      'GST invoicing, payment tracking & expense ledger',
      'HR basics, staff roles & branch-level RBAC',
      'Automated operational reports & audit logs',
      'Free weekly cloud snapshots & auto-SSL',
      'Direct 24/7 support & team consultation',
    ],
    faqs: [
      {
        q: 'Does SDM ERP support GST invoicing and multiple branches?',
        a: 'Yes. It includes GST invoicing, finance/ledger reporting, HR management, and multi-branch role-based access control.',
      },
      {
        q: 'How much does Custom ERP cost?',
        a: 'ERP starts at ₹1,999/month or ₹24,999 one-time, with weekly backups and 24/7 support included.',
      },
      {
        q: 'Can we integrate ERP with our existing CRM or accounting tools?',
        a: 'Yes. We provide custom API integrations and workflow automation to connect ERP with CRM, WhatsApp alerts, and payment gateways.',
      },
    ],
    related: ['/crm', '/automation', '/aios', '/consulting'],
  },
  {
    path: '/automation',
    navLabel: 'Workflow Automation',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Workflow Automation | Software Developer Machine',
    description:
      'Automate repetitive business tasks 24/7 from ₹899/mo with unlimited workflows, WhatsApp/email bots, API webhooks, scheduled data sync, and live monitoring.',
    badge: '24/7 Workflows',
    h1: 'Workflow Automation That Runs Your Business Operations 24/7',
    lead: 'Eliminate manual copy-paste work by connecting your website, CRM, ERP, WhatsApp, email, and payment tools with reliable automated workflows.',
    startingPrice: '₹899',
    priceUnit: '/mo',
    oneTimePrice: '₹9,999',
    originalPrice: '₹1,499',
    serviceName: 'Workflow Automation & API Integration',
    priceNumeric: '899',
    ctaLabel: 'Order Automation on WhatsApp',
    whatsappMessage:
      'Hi Software Developer Machine (SDM), I want to order Workflow Automation (₹899/mo or ₹9,999 one-time).',
    features: [
      {
        title: 'Unlimited Automated Workflows',
        desc: 'Chain triggers, conditions, API calls, and notifications across every tool your business relies on.',
      },
      {
        title: 'WhatsApp, Email & Webhook Bots',
        desc: 'Instantly reply to new leads, send invoice reminders, dispatch order updates, and route support queries automatically.',
      },
      {
        title: 'Scheduled Data Sync & Reports',
        desc: 'Run daily, hourly, or real-time sync jobs between spreadsheets, databases, CRMs, and ERP dashboards.',
      },
      {
        title: 'Error Retry & Live Monitoring',
        desc: 'Built-in retries, dead-letter alerts, and execution logs ensure every critical workflow completes reliably.',
      },
    ],
    deliverables: [
      'Custom workflow mapping & trigger architecture',
      'WhatsApp, email, webhook & REST API automations',
      'Lead routing & automated invoice notifications',
      'Scheduled reporting & cross-app data synchronization',
      'Retry logic, error alerts & live execution logs',
      '24/7 monitoring & engineering support',
    ],
    faqs: [
      {
        q: 'What tools can SDM Workflow Automation connect?',
        a: 'Any tool with webhooks or APIs — including WhatsApp, email, Google Sheets, CRM, ERP, payment gateways, Slack, and custom databases.',
      },
      {
        q: 'How much does Workflow Automation cost?',
        a: 'Workflow Automation plans start at ₹899/month or ₹9,999 one-time, including unlimited workflows and 24/7 monitoring.',
      },
      {
        q: 'What happens if an API temporarily fails?',
        a: 'Workflows include automatic error retries and live monitoring alerts so jobs recover cleanly without losing data.',
      },
    ],
    related: ['/aios', '/crm', '/erp', '/websites'],
  },
  {
    path: '/aios',
    navLabel: 'AIOS (AI Operating System)',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'AIOS (AI Operating System) | Software Developer Machine',
    description:
      'Deploy a custom AIOS (AI Operating System) from ₹2,499/mo with multi-agent orchestration, private RAG knowledge bases, team copilots, and CRM/ERP integration.',
    badge: 'Intelligent Core',
    h1: 'AIOS — Custom AI Operating Systems for Modern Teams',
    lead: 'Unify multi-agent AI workflows, private company knowledge (RAG), and role-based copilots inside one secure operating system connected to your CRM and ERP.',
    startingPrice: '₹2,499',
    priceUnit: '/mo',
    oneTimePrice: '₹29,999',
    originalPrice: '₹3,999',
    serviceName: 'AIOS (AI Operating System)',
    priceNumeric: '2499',
    ctaLabel: 'Launch AIOS on WhatsApp',
    whatsappMessage:
      'Hi Software Developer Machine (SDM), I want to launch an AIOS (AI Operating System) (₹2,499/mo or ₹29,999 one-time).',
    features: [
      {
        title: 'Multi-Agent AI Workspace',
        desc: 'Coordinate specialized AI agents for sales triage, customer support, research, reporting, and operations inside one control plane.',
      },
      {
        title: 'Private Knowledge Base (RAG)',
        desc: 'Ground every AI answer in your internal SOPs, PDFs, product catalogs, and databases with strict access guardrails.',
      },
      {
        title: 'Role-Based Team Copilots',
        desc: 'Give sales, support, finance, and engineering teams tailored AI assistants with appropriate data permissions.',
      },
      {
        title: 'CRM & ERP Smart Integration',
        desc: 'Let agents read live pipeline/inventory context and trigger safe, audited workflow automations.',
      },
    ],
    deliverables: [
      'Custom multi-agent AIOS workspace & orchestration',
      'Private RAG vector knowledge base with guardrails',
      'Role-based copilots for internal teams',
      'CRM, ERP & WhatsApp integration hooks',
      'Daily automated backups & rollback protection',
      'Priority engineering support',
    ],
    faqs: [
      {
        q: 'What is an AIOS (AI Operating System)?',
        a: 'AIOS is a unified AI platform that combines multi-agent orchestration, a private knowledge base (RAG), role-based copilots, and integrations with your CRM, ERP, and workflows.',
      },
      {
        q: 'Is our company data kept private inside AIOS?',
        a: 'Yes. Your private RAG knowledge base uses role-based access controls and strict guardrails so teams only access authorized information.',
      },
      {
        q: 'What is the pricing for SDM AIOS?',
        a: 'AIOS starts at ₹2,499/month or ₹29,999 one-time, including daily automated backups and priority engineer support.',
      },
    ],
    related: ['/automation', '/crm', '/erp', '/consulting'],
  },
  {
    path: '/consulting',
    navLabel: '1-on-1 Consulting',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Software & AI Consulting | Software Developer Machine',
    description:
      'Direct 1-on-1 IT services & software consulting for website and program development, full-stack architecture, CRM, ERP, workflow automation, and AIOS.',
    badge: 'IT Services & Advisory',
    h1: '1-on-1 IT Services, Software, Full-Stack & AI Consulting',
    lead: 'Make the right technical decisions before you build. Work directly with SDM engineers to scope IT services, website & program development, full-stack systems, CRM/ERP, automations, and AIOS roadmaps.',
    startingPrice: 'Custom',
    priceUnit: '',
    oneTimePrice: null,
    originalPrice: null,
    serviceName: 'Software & AI Architecture Consulting',
    priceNumeric: null,
    ctaLabel: 'Book a Consultation on WhatsApp',
    whatsappMessage:
      'Hi Software Developer Machine (SDM), I want to book a 1-on-1 consultation.',
    features: [
      {
        title: 'Website & App Consulting',
        desc: 'UI/UX planning, frontend/backend architecture, SEO structure, and launch strategy tailored to your goals.',
      },
      {
        title: 'Automation & AIOS Strategy',
        desc: 'Workflow mapping, API/webhook planning, and practical AI Operating System design focused on measurable ROI.',
      },
      {
        title: 'CRM & ERP Scoping',
        desc: 'Define sales stages, inventory flows, GST invoicing, HR requirements, and multi-branch permissions before development.',
      },
      {
        title: 'Technical Architecture & Security',
        desc: '1-on-1 code/architecture reviews, security hardening, performance tuning, and scaling roadmaps.',
      },
    ],
    deliverables: [
      'Direct 1-on-1 discovery session via WhatsApp / call',
      'System architecture & tech-stack recommendation',
      'Scoped milestones, timeline, and transparent cost estimate',
      'Security, SEO, and performance checklist',
      'Optional end-to-end build & ongoing 24/7 support',
    ],
    faqs: [
      {
        q: 'How do I book a consultation with Software Developer Machine?',
        a: `Click any consultation button to message our team directly on WhatsApp (${WHATSAPP_DISPLAY}) with your project goals.`,
      },
      {
        q: 'Do you consult on existing apps built elsewhere?',
        a: 'Yes. We review existing websites, APIs, cloud deployments, security headers, SEO, and scaling bottlenecks.',
      },
    ],
    related: ['/websites', '/crm', '/erp', '/aios'],
  },
]

export const LEGAL_PAGES = [
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | Software Developer Machine (SDM)',
    description:
      'Read how Software Developer Machine (www.sdmachine.site) collects, uses, and protects your information when you browse our site or contact support.',
    h1: 'Privacy Policy',
    updated: 'December 23, 2026',
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'Our marketing website does not require account creation or collect payment details directly in the browser. We may receive information you voluntarily share when you contact us via WhatsApp or email (such as your name, phone number, business name, and project requirements).',
      },
      {
        heading: '2. Local Storage & Theme Preferences',
        body: 'We store minimal browser preferences locally on your device (such as your selected light, dark, or system theme via localStorage). No third-party advertising trackers are used on this website.',
      },
      {
        heading: '3. How We Use Information',
        body: 'Any details you share are used strictly to respond to inquiries, provide 1-on-1 consultations, deliver software/cloud services you order, and provide 24/7 customer support.',
        bullets: [
          'Scoping, building, and deploying requested websites, CRM, ERP, automation, or AIOS systems',
          'Sending project updates, invoices, and support communications',
          'Maintaining security, uptime, and service reliability',
        ],
      },
      {
        heading: '4. Data Protection & Third Parties',
        body: 'We enforce HTTPS (HSTS), strict security headers, and access controls to safeguard our systems. When you click a WhatsApp link, communication is governed by WhatsApp’s privacy policy. We do not sell your personal information to third parties.',
      },
      {
        heading: '5. Contact & Data Requests',
        body: `To request access, correction, or deletion of information you shared with us, message Software Developer Machine Support on WhatsApp at ${WHATSAPP_DISPLAY}.`,
      },
    ],
  },
  {
    path: '/terms-of-service',
    title: 'Terms of Service | Software Developer Machine (SDM)',
    description:
      'Review the Terms of Service governing Software Developer Machine (SDM) websites, cloud hosting, CRM, ERP, workflow automation, AIOS, and consulting services.',
    h1: 'Terms of Service',
    updated: 'December 23, 2026',
    sections: [
      {
        heading: '1. Acceptance of Terms',
        body: 'By accessing www.sdmachine.site or ordering services from Software Developer Machine (SDM), you agree to these Terms of Service and our Fair Usage Policy.',
      },
      {
        heading: '2. Services & Project Scope',
        body: 'SDM provides custom frontend/backend websites, cloud hosting, CRM, ERP, workflow automation, AIOS (AI Operating Systems), and 1-on-1 consulting. Specific deliverables, timelines, and pricing (monthly or one-time) are confirmed in writing prior to project kickoff.',
      },
      {
        heading: '3. Pricing, Billing & Domains',
        body: 'Displayed prices are in Indian Rupees (INR) and exclude applicable taxes unless stated otherwise. Promotional free 1-year domain offers apply to eligible plans and renew at standard registrar rates after the first year.',
      },
      {
        heading: '4. Client Responsibilities & Intellectual Property',
        body: 'Clients are responsible for the accuracy and legality of content, brand assets, and data supplied to SDM. Custom code and deliverables transfer according to the agreed project terms once full payment is settled.',
      },
      {
        heading: '5. Limitation of Liability & Support',
        body: `SDM strives for high availability and provides 24/7 support via WhatsApp (${WHATSAPP_DISPLAY}). Services are provided on an "as available" basis and SDM is not liable for indirect or consequential damages arising from third-party outages or misuse.`,
      },
    ],
  },
  {
    path: '/fair-usage-policy',
    title: 'Fair Usage Policy | Software Developer Machine (SDM)',
    description:
      'Learn about acceptable compute, bandwidth, API, AI agent, and security guidelines under Software Developer Machine’s Fair Usage Policy.',
    h1: 'Fair Usage Policy',
    updated: 'December 23, 2026',
    sections: [
      {
        heading: '1. Purpose',
        body: 'Our Fair Usage Policy ensures fast, reliable, and secure cloud resources for all Software Developer Machine customers across shared and dedicated plans.',
      },
      {
        heading: '2. Prohibited Activities',
        body: 'Resources hosted or built on SDM may not be used for unlawful, abusive, or harmful operations, including:',
        bullets: [
          'Malware, phishing, spam campaigns, or unauthorized security scanning',
          'Cryptocurrency mining or abusive denial-of-service traffic',
          'Bypassing API rate limits, platform quotas, or access controls',
          'Hosting unlawful or infringing content',
        ],
      },
      {
        heading: '3. Compute, Bandwidth & AI Agent Usage',
        body: 'Plans advertised with generous or unlimited workflows/apps are intended for normal business operations. Sustained resource spikes that degrade service for other tenants may require upgrading to a dedicated plan or cluster.',
      },
      {
        heading: '4. Enforcement & Support',
        body: `If unusual usage is detected, our engineering team will notify you to resolve the issue before taking protective action such as throttling or temporary suspension. Contact ${WHATSAPP_DISPLAY} for questions or enterprise capacity planning.`,
      },
    ],
  },
]

export const COMPARISON_PAGES = [
  {
    path: '/compare/hostinger',
    navLabel: 'SDM vs Hostinger',
    competitor: 'Hostinger',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'SDM vs Hostinger (2026) | Software Developer Machine',
    description:
      'Compare Software Developer Machine vs Hostinger for developers, agencies & startups: Docker, Git CI/CD, managed Postgres, AI DevOps Copilot & INR pricing.',
    badge: 'Comparison • 2026',
    h1: 'Software Developer Machine vs Hostinger: Best Alternative for Developers',
    lead: 'Outgrowing shared hPanel hosting? Compare SDM and Hostinger across Git CI/CD, Docker & Kubernetes, managed Postgres/Redis, AI DevOps automation, and transparent INR pricing.',
    rows: [
      {
        feature: 'Target Audience',
        sdm: 'Developers, agencies, SaaS startups & teams',
        competitor: 'General blogs, WordPress & basic sites',
      },
      {
        feature: 'Deployment Workflow',
        sdm: 'Zero-config Git push CI/CD, CLI & PR previews',
        competitor: 'hPanel / FTP / manual VPS configuration',
      },
      {
        feature: 'Docker & Kubernetes',
        sdm: 'Auto-detect runtimes + custom Dockerfile / K8s',
        competitor: 'Manual setup on unmanaged VPS plans',
      },
      {
        feature: 'Managed Databases',
        sdm: 'Managed PostgreSQL (pgvector) & Redis included*',
        competitor: 'Primarily MySQL on shared hosting tiers',
      },
      {
        feature: 'AI DevOps Assistant',
        sdm: 'Built-in Copilot for Docker, DB migrations & SSL',
        competitor: 'Not built for DevOps pipelines or DB tuning',
      },
      {
        feature: 'Custom Business Suites',
        sdm: 'Custom CRM, ERP, Automation & AIOS options',
        competitor: 'Third-party plugins required',
      },
      {
        feature: 'Free Domain & SSL',
        sdm: 'Free 1-yr domain (.dev/.io/.com) + wildcard SSL',
        competitor: 'Free 1-yr domain on select annual plans',
      },
      {
        feature: 'Migration Support',
        sdm: 'Zero-downtime migration via sdm import & support',
        competitor: 'Focused on WordPress / static site migration',
      },
      {
        feature: 'Starting Price (INR)',
        sdm: '₹460/mo (or ₹5,000 one-time option)',
        competitor: 'Low intro rate; higher renewal pricing',
      },
      {
        feature: 'Engineering Support',
        sdm: 'Direct 24/7 WhatsApp engineering support',
        competitor: 'Tiered ticket / general chat support',
      },
    ],
    footnote: '*Managed PostgreSQL (pgvector) and Redis included on Developer Pro (₹840/mo) and higher plans.',
    reasons: [
      {
        title: 'Built for Modern Full-Stack Apps',
        desc: 'Ship Next.js, Node.js, Python (FastAPI/Django), Go, Rust, and custom Docker containers with preview URLs and atomic rollbacks—without wrestling cPanel or hPanel.',
      },
      {
        title: 'AI DevOps Copilot & Agent Workers',
        desc: 'Speed up slow Docker builds, run zero-downtime Postgres migrations, fix SSL routing conflicts, and host persistent AI agents in one control plane.',
      },
      {
        title: 'Predictable INR Pricing & UPI',
        desc: 'Straightforward monthly or one-time INR plans starting at ₹460/mo with UPI, RuPay, Visa, Mastercard, and PayPal supported.',
      },
      {
        title: 'Direct WhatsApp Engineering Support',
        desc: 'Skip generic support queues. Talk directly with engineers on WhatsApp for migrations, custom CRM/ERP builds, and urgent troubleshooting.',
      },
    ],
    faqs: [
      {
        q: 'How is Software Developer Machine different from Hostinger?',
        a: 'Software Developer Machine is an AI-assisted developer cloud platform rather than a traditional shared host. While Hostinger focuses on hPanel and WordPress/basic VPS hosting, SDM unifies Git CI/CD, Docker/Kubernetes builds, managed Postgres/Redis, edge SSL, and an AI DevOps Copilot.',
      },
      {
        q: 'Can I migrate my existing website or app from Hostinger to SDM?',
        a: 'Yes. Use SDM’s Zero-Downtime Migration tool or run sdm import to move Git repositories, environment variables, Docker images, and live databases before switching DNS with zero downtime.',
      },
      {
        q: 'Which SDM plan is best if I am switching from Hostinger?',
        a: 'Choose Starter Machine (₹460/mo) for frontend websites, Developer Pro (₹840/mo) for full-stack apps with Postgres and Redis, or Scale Machine (₹999/mo) for unlimited apps, staging branches, and AI agents.',
      },
    ],
  },
]

export const ALL_SEO_ROUTES = [
  HOME_SEO,
  ...SERVICE_PAGES.map((p) => ({
    path: p.path,
    priority: p.priority,
    changefreq: p.changefreq,
    title: p.title,
    description: p.description,
  })),
  ...COMPARISON_PAGES.map((p) => ({
    path: p.path,
    priority: p.priority,
    changefreq: p.changefreq,
    title: p.title,
    description: p.description,
  })),
  ...LEGAL_PAGES.map((p) => ({
    path: p.path,
    priority: '0.3',
    changefreq: 'yearly',
    title: p.title,
    description: p.description,
  })),
]

export function getCanonicalUrl(pathname) {
  if (!pathname || pathname === '/') return `${SITE_URL}/`
  const clean = pathname.replace(/\/+$/, '')
  return `${SITE_URL}${clean.startsWith('/') ? clean : `/${clean}`}`
}

export function getRouteSeo(pathname) {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
  return ALL_SEO_ROUTES.find((r) => r.path === clean) || HOME_SEO
}

export function buildStructuredData(pathname) {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
  const canonical = getCanonicalUrl(clean)

  const organization = {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE_NAME,
    alternateName: ['SDM', 'sdmachine'],
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: LOGO_URL,
      width: 512,
      height: 512,
    },
    image: OG_IMAGE_URL,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-8438307347',
      contactType: 'customer support',
      areaServed: ['IN', 'Worldwide'],
      availableLanguage: ['English'],
    },
  }

  const website = {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    alternateName: ['SDM', 'sdmachine', 'sdmachine.site'],
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-IN',
  }

  if (clean === '/') {
    const planUrlMap = {
      'starter-machine': `${SITE_URL}/websites`,
      'developer-pro': `${SITE_URL}/websites`,
      'scale-machine': `${SITE_URL}/#pricing`,
      'enterprise-cluster': `${SITE_URL}/#pricing`,
      'crm-system': `${SITE_URL}/crm`,
      'erp-system': `${SITE_URL}/erp`,
      'workflow-automation': `${SITE_URL}/automation`,
      'aios-platform': `${SITE_URL}/aios`,
    }

    const allPlans = [...PRICING_DATA.cloud, ...PRICING_DATA.vps]
    const offers = allPlans.map((plan) => {
      const numericPrice = plan.price.replace(/[^\d]/g, '')
      return {
        '@type': 'Offer',
        name: plan.name,
        description: plan.subtitle,
        url: planUrlMap[plan.id] || `${SITE_URL}/#pricing`,
        price: numericPrice,
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: numericPrice,
          priceCurrency: 'INR',
          unitCode: 'MON',
          billingDuration: 1,
        },
      }
    })

    return {
      '@context': 'https://schema.org',
      '@graph': [
        organization,
        website,
        {
          '@type': 'SoftwareApplication',
          '@id': `${SITE_URL}/#platform`,
          name: 'Software Developer Machine (SDM)',
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Web, Linux, Docker, Kubernetes',
          url: `${SITE_URL}/`,
          description:
            'All-in-one developer cloud hosting, domain management, automated Git CI/CD, managed Postgres/Redis, custom business software, and AI-assisted DevOps platform.',
          publisher: { '@id': ORG_ID },
          offers: {
            '@type': 'AggregateOffer',
            priceCurrency: 'INR',
            lowPrice: '460',
            highPrice: '2499',
            offerCount: String(offers.length),
            offers,
          },
        },
        {
          '@type': 'Service',
          '@id': `${SITE_URL}/#service`,
          name: 'Software Developer Machine — Websites, CRM, ERP, Automation & AIOS',
          provider: { '@id': ORG_ID },
          areaServed: ['India', 'Worldwide'],
          serviceType: [
            'IT Services',
            'IT & Software Consulting',
            'Custom Website Development',
            'Software & Program Development',
            'Full-Stack Development',
            'Web Application Development',
            'Backend & API Development',
            'Cloud App Hosting',
            'CRM Software',
            'ERP Software',
            'Workflow Automation',
            'AIOS (AI Operating System)',
            'Software Consulting',
          ],
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'SDM Plans & Business Software',
            itemListElement: offers,
          },
        },
        {
          '@type': 'FAQPage',
          mainEntity: FAQ_ITEMS.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          })),
        },
      ],
    }
  }

  const servicePage = SERVICE_PAGES.find((p) => p.path === clean)
  if (servicePage) {
    const graph = [
      organization,
      website,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: servicePage.navLabel, item: canonical },
        ],
      },
      {
        '@type': 'Service',
        name: servicePage.serviceName,
        description: servicePage.description,
        url: canonical,
        provider: { '@id': ORG_ID },
        areaServed: ['India', 'Worldwide'],
        ...(servicePage.priceNumeric
          ? {
              offers: {
                '@type': 'Offer',
                url: canonical,
                price: servicePage.priceNumeric,
                priceCurrency: 'INR',
                availability: 'https://schema.org/InStock',
                priceSpecification: {
                  '@type': 'UnitPriceSpecification',
                  price: servicePage.priceNumeric,
                  priceCurrency: 'INR',
                  unitCode: 'MON',
                  billingDuration: 1,
                },
              },
            }
          : {}),
      },
    ]

    if (servicePage.faqs?.length) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: servicePage.faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      })
    }

    return { '@context': 'https://schema.org', '@graph': graph }
  }

  const comparePage = COMPARISON_PAGES.find((p) => p.path === clean)
  if (comparePage) {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        organization,
        website,
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: comparePage.navLabel, item: canonical },
          ],
        },
        {
          '@type': 'WebPage',
          name: comparePage.title,
          description: comparePage.description,
          url: canonical,
          publisher: { '@id': ORG_ID },
        },
        {
          '@type': 'FAQPage',
          mainEntity: comparePage.faqs.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          })),
        },
      ],
    }
  }

  const legalPage = LEGAL_PAGES.find((p) => p.path === clean)
  if (legalPage) {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        organization,
        website,
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: legalPage.h1, item: canonical },
          ],
        },
        {
          '@type': 'WebPage',
          name: legalPage.title,
          description: legalPage.description,
          url: canonical,
          publisher: { '@id': ORG_ID },
        },
      ],
    }
  }

  return { '@context': 'https://schema.org', '@graph': [organization, website] }
}
