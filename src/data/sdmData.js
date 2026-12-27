export const WHATSAPP_NUMBER = '918438307347'
export const WHATSAPP_DISPLAY = '+91 8438307347'

export function getWhatsAppUrl(message) {
  const sanitizedNumber = /^\d{10,15}$/.test(WHATSAPP_NUMBER) ? WHATSAPP_NUMBER : ''
  const safeMessage = String(message ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, 1000)
  return `https://wa.me/${sanitizedNumber}?text=${encodeURIComponent(safeMessage)}`
}

export const NAV_MENUS = {
  Pricing: {
    description: 'Transparent compute & hosting plans built for solo builders to enterprise clusters.',
    items: [
      { title: 'Cloud App Hosting', desc: 'Frontend websites, full-stack apps & databases from ₹460/mo', href: '/websites', badge: 'Popular' },
      { title: 'CRM, ERP, Automation & AIOS', desc: 'Custom business systems, workflows & AI Operating Systems', href: '/#pricing', badge: 'New' },
      { title: 'Enterprise Clusters', desc: 'Custom Kubernetes, private VPC & 99.99% SLA', href: '/#pricing' },
      { title: 'Technical Specs Matrix', desc: 'Compare CPU, memory, databases & SLAs', href: '/#pricing-specs' },
    ],
  },
  Products: {
    description: 'Everything needed to go from prompt to global production.',
    items: [
      { title: 'AI Coding Agents', desc: 'Prompt-to-code full-stack scaffolding & PR automation', href: '#features', badge: 'New' },
      { title: 'Cloud Sandboxes', desc: 'Instant ephemeral dev containers in <800ms', href: '#features' },
      { title: 'Managed VPS', desc: 'Dedicated AMD EPYC compute with automated snapshots', href: '#pricing' },
      { title: 'Git Deployment', desc: 'Zero-config CI/CD pipelines on every push to main', href: '#features' },
      { title: 'API Router', desc: 'Low-latency edge gateway, rate limiting & auth routing', href: '#infrastructure' },
    ],
  },
  Solutions: {
    description: 'Purpose-built software, business systems & consulting for modern teams.',
    items: [
      { title: 'Websites & Web Apps', desc: 'Custom marketing sites, SaaS portals & landing pages', href: '/websites', badge: 'New' },
      { title: 'AIOS (AI Operating System)', desc: 'AI Operating Systems, multi-agent workflows & API pipelines', href: '/aios', badge: 'Popular' },
      { title: 'Workflow Automation', desc: 'API webhooks, WhatsApp/email bots & 24/7 automation', href: '/automation' },
      { title: 'Custom CRM Software', desc: 'Tailored sales pipelines, WhatsApp & lead tracking', href: '/crm' },
      { title: 'Custom ERP Software', desc: 'Inventory, GST invoicing, HR & multi-branch ops', href: '/erp' },
      { title: '1-on-1 Consulting', desc: 'Direct guidance for websites, CRM, ERP, automation & AIOS', href: '/consulting' },
    ],
  },
  Developers: {
    description: 'Developer-first tooling designed for terminal and browser alike.',
    items: [
      { title: 'SDM CLI', desc: 'Deploy, tail logs & SSH into machines from your terminal', href: '#hero-workflow' },
      { title: 'Headless Backend', desc: 'Instant Auth & Managed Postgres APIs', href: '#features' },
      { title: 'Localhost Preview', desc: 'Share live HTTPS tunnels for every local branch', href: '#hero-workflow' },
      { title: 'SDKs & Docs', desc: 'TypeScript, Python, Go & REST reference guides', href: '#copilot' },
    ],
  },
  Resources: {
    description: 'Stay up to date with platform releases, architecture guides, and 24/7 customer care.',
    items: [
      {
        title: 'Customer Care & Support',
        desc: 'Direct 24/7 WhatsApp helpdesk & instant support',
        href: getWhatsAppUrl('Hi Software Developer Machine (SDM) Customer Care, I need support.'),
        external: true,
        badge: '24/7',
      },
      { title: 'Changelog', desc: 'Weekly platform updates, runtime & kernel releases', href: '#testimonials' },
      { title: 'Roadmap', desc: 'Upcoming GPU regions, agent runtimes & edge PoPs', href: '#faq' },
      { title: 'Learning Lab', desc: 'Interactive tutorials on Docker, Postgres & AI agents', href: '#features' },
      {
        title: 'System Status & Help',
        desc: '99.99% global uptime — message support anytime',
        href: getWhatsAppUrl('Hi SDM Support, I have a question about system status or need help.'),
        external: true,
        badge: 'Live',
      },
    ],
  },
}

export const SOCIAL_LOGOS = [
  { name: 'TechCrunch', tag: 'CLOUD PICK' },
  { name: 'HackerNews', tag: 'FEATURED' },
  { name: 'DevWeekly', tag: 'EDITOR CHOICE' },
  { name: 'Forbes Cloud 100', tag: 'RISING STAR' },
  { name: 'InfoWorld', tag: 'TOP PLATFORM' },
  { name: 'StackRadar', tag: '4.9/5 DEV SCORE' },
]

export const PRICING_DATA = {
  cloud: [
    {
      id: 'starter-machine',
      name: 'Starter Machine',
      discount: '49% OFF',
      price: '₹460',
      oneTimePrice: '₹5,000',
      originalPrice: '₹899',
      subtitle: 'For frontend websites only — custom built with customer consultation.',
      cta: 'Choose Starter (₹460/mo)',
      highlighted: false,
      specs: [
        'Frontend Website Only',
        'Website consulted by customer',
        '1 Cloud App',
        'Free 1-year domain',
        'Free weekly snapshots',
        '24/7 Support',
      ],
    },
    {
      id: 'developer-pro',
      name: 'Developer Pro',
      discount: '30% OFF',
      price: '₹840',
      oneTimePrice: '₹9,999',
      originalPrice: '₹1,199',
      subtitle: '1 backend cloud website — custom built with customer consultation.',
      cta: 'Choose Pro (₹840/mo)',
      highlighted: false,
      specs: [
        '1 Backend Cloud Website',
        'Website consulted by customer',
        'Free 1-year domain',
        'Free weekly snapshots',
        '24/7 Support',
      ],
    },
    {
      id: 'scale-machine',
      name: 'Scale Machine',
      discount: '29% OFF',
      topBanner: 'MOST POPULAR • 29% OFF',
      specialBadge: 'SPECIAL OFFER • 29% OFF',
      price: '₹999',
      oneTimePrice: '₹11,999',
      originalPrice: '₹1,399',
      subtitle: 'Unlimited apps, workspaces, and AI agents for maximum velocity.',
      cta: 'Launch Scale (₹999/mo)',
      highlighted: true,
      specs: [
        'Unlimited Apps & Environments',
        'Free domain (1 yr)',
        'Daily automated backups + 1-click rollback',
        'Built-in AI Agent Runner',
        'Dedicated Staging Branches',
        'Priority Engineer Support',
      ],
    },
    {
      id: 'enterprise-cluster',
      name: 'Enterprise Cluster',
      discount: '65% OFF',
      price: '₹1,199',
      originalPrice: '₹3,499',
      subtitle: 'Dedicated compute power for agencies & high-traffic platforms.',
      cta: 'Deploy Cluster',
      highlighted: false,
      specs: [
        'Unlimited Apps',
        'Dedicated vCPU & RAM',
        'On-demand snapshots',
        'Custom Docker & Kubernetes support',
        'SLA Uptime Guarantee',
      ],
    },
  ],
  vps: [
    {
      id: 'crm-system',
      name: 'Customer Relationship Management (CRM)',
      discount: '35% OFF',
      price: '₹1,299',
      oneTimePrice: '₹14,999',
      originalPrice: '₹1,999',
      subtitle: 'Custom CRM built around your sales cycle — track leads, deals, and follow-ups.',
      cta: 'Order CRM (₹1,299/mo)',
      highlighted: false,
      specs: [
        'Visual Lead & Deal Pipelines',
        'WhatsApp, Email & Call Tracking',
        'Automated Follow-Up Sequences',
        'Customer Timeline & Analytics',
        'Free 1-Year Domain + SSL',
        '24/7 Support',
      ],
    },
    {
      id: 'erp-system',
      name: 'Enterprise Resource Planning (ERP)',
      discount: '33% OFF',
      price: '₹1,999',
      oneTimePrice: '₹24,999',
      originalPrice: '₹2,999',
      subtitle: 'Unify inventory, billing, HR, procurement, and multi-branch operations.',
      cta: 'Order ERP (₹1,999/mo)',
      highlighted: false,
      specs: [
        'Inventory & Procurement Control',
        'GST Invoicing, Finance & HR',
        'Multi-Branch Role Permissions',
        'Automated Ledger & Reports',
        'Free Weekly Snapshots',
        '24/7 Support',
      ],
    },
    {
      id: 'workflow-automation',
      name: 'Workflow Automation',
      discount: '40% OFF',
      price: '₹899',
      oneTimePrice: '₹9,999',
      originalPrice: '₹1,499',
      subtitle: 'Automate repetitive tasks, API webhooks, alerts, and cross-app workflows 24/7.',
      cta: 'Order Automation (₹899/mo)',
      highlighted: false,
      specs: [
        'Unlimited Automated Workflows',
        'WhatsApp, Email & Webhook Bots',
        'Scheduled Data Sync & Reports',
        'Lead & Invoice Auto-Routing',
        'Error Retry & Live Monitoring',
        '24/7 Support',
      ],
    },
    {
      id: 'aios-platform',
      name: 'AIOS (AI Operating System)',
      discount: '38% OFF',
      topBanner: 'MOST POPULAR • 38% OFF',
      specialBadge: 'INTELLIGENT CORE • 38% OFF',
      price: '₹2,499',
      oneTimePrice: '₹29,999',
      originalPrice: '₹3,999',
      subtitle: 'Unified AI Operating System with multi-agent orchestration and private knowledge.',
      cta: 'Launch AIOS (₹2,499/mo)',
      highlighted: true,
      specs: [
        'Multi-Agent AI Workspace',
        'Private Knowledge Base (RAG)',
        'Role-Based Copilots for Teams',
        'CRM & ERP Smart Integration',
        'Daily Automated Backups',
        'Priority Engineer Support',
      ],
    },
  ],
}

export const TECH_SPECS_ROWS = [
  { metric: 'Compute Architecture', starter: 'Shared vCPU', pro: 'Burstable 2 vCPU', scale: '4 vCPU Priority', enterprise: '8+ Dedicated vCPU' },
  { metric: 'Memory Allocation', starter: '1 GB RAM', pro: '4 GB RAM', scale: '8 GB RAM', enterprise: '32 GB ECC RAM' },
  { metric: 'Edge SSL & HTTP/3', starter: 'Wildcard Auto-SSL', pro: 'Wildcard Auto-SSL', scale: 'Custom Edge Certs', enterprise: 'mTLS + Custom WAF' },
  { metric: 'Managed Databases', starter: 'Frontend Only', pro: 'Postgres + Redis', scale: 'HA Postgres + Vector', enterprise: 'Multi-Region Cluster' },
  { metric: 'AI Agent Concurrency', starter: '— (Frontend Only)', pro: '10 Agents', scale: 'Unlimited Agents', enterprise: 'Dedicated GPU Pool' },
]

export const SOLUTIONS_SPECS_ROWS = [
  { metric: 'Core Focus', crm: 'Sales & Customers', erp: 'Ops, Finance & HR', automation: 'APIs & Workflows', aios: 'AI Agents & Copilots' },
  { metric: 'Custom Consultation', crm: 'Included', erp: 'Included', automation: 'Included', aios: 'Included' },
  { metric: 'WhatsApp & Email Sync', crm: 'Native Integration', erp: 'Alerts & Invoices', automation: 'Event Triggers', aios: 'Autonomous Triage' },
  { metric: 'Access & Security', crm: 'Role-Based Access', erp: 'Branch RBAC + Audit', automation: 'Encrypted Secrets', aios: 'Private RAG + Guardrails' },
  { metric: 'Support & Snapshots', crm: '24/7 + Weekly', erp: '24/7 + Weekly', automation: '24/7 Monitoring', aios: 'Priority + Daily' },
]

export const FEATURE_TABS = [
  {
    id: 'build',
    label: 'Build',
    title: 'You prompt. SDM builds it live.',
    description:
      'Describe your architecture in plain English and watch Software Developer Machine scaffold the frontend, API routes, and database schema in real time.',
    bullets: [
      'Generates typed React, Node, Python, or Go services in seconds',
      'Auto-provisions Postgres tables, migrations, and seed scripts',
      'Live browser sandbox updates on every AI edit with diff review',
    ],
    badge: 'AI Coding Agents',
  },
  {
    id: 'deploy',
    label: 'Deploy',
    title: 'Zero-config Git deployments',
    description:
      'Push to main and get automatic container builds, edge caching, and SSL certificates in seconds — no YAML sprawl or fragile build scripts.',
    bullets: [
      'Ephemeral preview URLs generated automatically for every Pull Request',
      'Immutable container artifacts with instant 1-second atomic rollbacks',
      'Global Anycast CDN with automatic TLS 1.3 & HTTP/3 termination',
    ],
    badge: 'Git CI/CD',
  },
  {
    id: 'scale',
    label: 'Scale',
    title: 'Built-in AI Agent Hosting',
    description:
      'Run persistent background agents, webhook listeners, and self-hosted automation workflows without managing servers.',
    bullets: [
      'Stateful agent queues with automatic retries and dead-letter recovery',
      'Scale-to-zero sandboxes or always-on GPU-backed worker nodes',
      'Real-time CPU, RAM, and token throughput telemetry built right in',
    ],
    badge: 'Agent Runtime',
  },
  {
    id: 'manage',
    label: 'Manage',
    title: 'Unified control plane for every environment',
    description:
      'Inspect live container logs, rotate encrypted secrets, manage team RBAC, and monitor Postgres performance from one fast dashboard or CLI.',
    bullets: [
      'Zero-trust secrets vault synced across local, preview, and production',
      'Granular team workspaces with SSO, audit trails, and staging gates',
      'Built-in uptime alerts, trace waterfalls, and automated daily snapshots',
    ],
    badge: 'DevOps Console',
  },
]

export const COPILOT_PROMPTS = [
  {
    id: 'docker',
    prompt: 'Optimize my Docker build speed',
    steps: [
      'Inspecting Dockerfile (42 lines) and layer cache hit ratio (18%)...',
      'Detected uncached `npm ci` copy invalidating layer 4 on every source edit.',
      'Reordered `package*.json` copy + enabled BuildKit `--mount=type=cache`.',
    ],
    result: 'Build time reduced from 3m 48s to 26s (88% faster). Patch staged on branch `sdm/docker-cache`.',
    command: 'sdm deploy --apply-patch docker-cache',
  },
  {
    id: 'postgres',
    prompt: 'Migrate my Postgres DB',
    steps: [
      'Connecting securely to source RDS endpoint via encrypted WireGuard tunnel...',
      'Streaming schema + 14.2 GB logical replication slot with zero table locks.',
      'Verified row checksums (1,482,910 rows matched) and swapped connection secret.',
    ],
    result: 'Migration complete with 0ms application downtime. Old connection kept warm for 24h fallback.',
    command: 'sdm db status --cluster prod-pg16',
  },
  {
    id: 'ssl',
    prompt: 'Fix SSL routing',
    steps: [
      'Auditing DNS A/CNAME records for `api.acme-app.dev` and edge proxy rules...',
      'Found conflicting proxy CNAME causing ACME HTTP-01 challenge redirect loop.',
      'Provisioned wildcard DNS-01 certificate and enforced TLS 1.3 strict HSTS.',
    ],
    result: 'HTTPS active globally across 18 edge PoPs. TTFB improved by 41ms.',
    command: 'sdm certs verify api.acme-app.dev',
  },
]

export const TESTIMONIALS = [
  {
    name: 'Aarav Mehta',
    role: 'Indie SaaS Founder, PromptGrid',
    initials: 'AM',
    accent: 'from-[#673DE6] to-[#8C68F5]',
    metric: '42s avg deploy',
    quote:
      '“We moved 6 microservices and our Postgres vector DB onto SDM Scale Machine in an afternoon. Preview URLs per PR and built-in AI agent workers saved us from hiring a dedicated DevOps engineer.”',
  },
  {
    name: 'Elena Rostova',
    role: 'Full-Stack Engineer, FinPulse',
    initials: 'ER',
    accent: 'from-[#00B090] to-[#0E8F78]',
    metric: '99.99% uptime',
    quote:
      '“Running `sdm deploy --prod` feels instantaneous. Having managed Redis, edge SSL, and an AI DevOps Copilot that actually fixes Dockerfile bottlenecks in one dashboard is unmatched.”',
  },
  {
    name: 'Marcus Vance',
    role: 'CTO, LaunchCraft Studio',
    initials: 'MV',
    accent: 'from-[#2F1C6A] to-[#673DE6]',
    metric: '3.4x faster shipping',
    quote:
      '“Our agency spins up isolated client sandboxes in under a second and hands over production clusters cleanly. SDM gave our 14-person engineering team predictable pricing and zero server headaches.”',
  },
]

export const FAQ_ITEMS = [
  {
    q: 'How is Software Developer Machine different from Hostinger?',
    a: 'Software Developer Machine is an AI-assisted developer cloud platform rather than a traditional shared host. While Hostinger centers on hPanel and basic PHP/VPS setups, SDM unifies zero-config Git CI/CD, Docker/Kubernetes builds, managed Postgres/Redis, edge SSL, and an AI DevOps Copilot in one control plane.',
  },
  {
    q: 'Can I deploy Docker containers and Node.js/Python apps?',
    a: 'Yes. SDM auto-detects Node.js, Next.js, Python (FastAPI/Django), Go, Rust, and static sites out of the box—or builds any custom Dockerfile and multi-container Compose/Kubernetes workload with zero configuration.',
  },
  {
    q: 'Can I migrate existing apps from Hostinger, Vercel, Render, or AWS?',
    a: 'Yes. Run `sdm import` or use SDM’s Zero-Downtime Migration tool to transfer Git repositories, environment variables, Docker images, and live PostgreSQL databases with checksum verification before switching DNS with zero downtime.',
  },
  {
    q: 'Does it include managed databases and SSL?',
    a: 'Yes. Developer Pro and higher plans include managed PostgreSQL (with pgvector) and Redis instances, automatic point-in-time backups, and free wildcard Let’s Encrypt SSL certificates with HTTP/3 edge routing.',
  },
  {
    q: 'How does the free custom .dev domain offer work?',
    a: 'All annual Cloud App Hosting plans include 1 year of free domain registration for `.dev`, `.io`, or `.com` (along with free WHOIS privacy protection and automated DNS setup).',
  },
  {
    q: 'What IT services and development solutions does Software Developer Machine offer?',
    a: 'Software Developer Machine provides IT services, 1-on-1 technical consulting, website and software program development, full-stack development, backend/API engineering, cloud hosting, CRM, ERP, workflow automation, and AIOS (AI Operating Systems) with 24/7 support.',
  },
  {
    q: 'Can I book custom Websites, Automation, AIOS, CRM, ERP, or IT Consultation?',
    a: 'Yes. Every machine plan and IT solution can be customized to your requirements—simply click any order, booking, or customer care button to connect straight with our team on WhatsApp (+91 8438307347).',
  },
]

export const FOOTER_COLUMNS = [
  {
    title: 'Products',
    links: [
      { label: 'Cloud App Hosting', href: '#pricing' },
      { label: 'CRM, ERP, Automation & AIOS', href: '#pricing' },
      { label: 'AI Coding Agents', href: '#features' },
      { label: 'Cloud Sandboxes', href: '#hero-workflow' },
      { label: 'Developer Domains', href: '#infrastructure' },
      { label: 'Transactional Mail', href: '#infrastructure' },
    ],
  },
  {
    title: 'Developer Tools',
    links: [
      { label: 'SDM CLI Reference', href: '#hero-workflow' },
      { label: 'Git CI/CD Pipelines', href: '#features' },
      { label: 'Headless Backend', href: '#features' },
      { label: 'Localhost Tunnels', href: '#hero-workflow' },
      { label: 'API Router & Edge', href: '#infrastructure' },
      { label: 'TypeScript & Python SDKs', href: '#copilot' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Websites & Web Apps', href: '/websites' },
      { label: 'Custom CRM Software', href: '/crm' },
      { label: 'Custom ERP Software', href: '/erp' },
      { label: 'Workflow Automation', href: '/automation' },
      { label: 'AIOS (AI Operating Systems)', href: '/aios' },
      { label: '1-on-1 Consulting', href: '/consulting' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About SDM', href: '/#testimonials' },
      { label: 'SDM vs Hostinger', href: '/compare/hostinger' },
      { label: 'FAQ', href: '/#faq' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms of Service', href: '/terms-of-service' },
    ],
  },
  {
    title: 'Support',
    links: [
      {
        label: 'Customer Care (+91 8438307347)',
        href: getWhatsAppUrl('Hi Software Developer Machine (SDM) Customer Care, I need assistance.'),
        external: true,
      },
      {
        label: '24/7 Engineer Chat',
        href: getWhatsAppUrl('Hi SDM Support Team, I want to chat with an engineer.'),
        external: true,
      },
      {
        label: 'Technical Support',
        href: getWhatsAppUrl('Hi SDM Support, I need technical support with my project or service.'),
        external: true,
      },
      {
        label: 'Documentation & Help',
        href: getWhatsAppUrl('Hi SDM Customer Care, I need help or documentation details.'),
        external: true,
      },
      {
        label: 'Report Abuse / Issue',
        href: getWhatsAppUrl('Hi SDM Support, I would like to report an issue.'),
        external: true,
      },
    ],
  },
]
