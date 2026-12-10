// All of the site's copy lives here, so it can be edited without touching layout code.
// Keep it factual: no invented clients, numbers or testimonials.

export const SITE = {
  name: 'JV Solutions',
  legalName: 'JV Solutions LLC',
  tagline: 'Your vision, our tech solutions.',
  url: 'https://jvsolutions-llc.com',
  email: 'info@jvsolutions-llc.com',
  description:
    'JV Solutions is an independent technology consulting firm helping organizations modernize systems, automate workflows, build software and turn data into decisions. Remote-first, serving clients nationwide.',
}

export const NAV = [
  { href: '#services', label: 'Services' },
  { href: '#engagements', label: 'Engagements' },
  { href: '#process', label: 'Process' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
]

export type ServiceKey = 'strategy' | 'software' | 'automation' | 'data' | 'web' | 'cloud'

export const SERVICES: {
  key: ServiceKey
  title: string
  hook: string
  summary: string
  deliverables: string[]
}[] = [
  {
    key: 'strategy',
    title: 'Technology Strategy & Advisory',
    hook: 'Clarity before code.',
    summary:
      'An honest outside view of your systems, spending and risks, turned into a prioritized roadmap your team can actually execute.',
    deliverables: [
      'Technology and process assessments',
      'Modernization roadmaps with priorities and budget ranges',
      'Vendor-neutral software selection',
      'Fractional CTO and ongoing advisory',
    ],
  },
  {
    key: 'software',
    title: 'Custom Software & Integrations',
    hook: 'Software that fits how you work.',
    summary:
      'Web applications, internal tools and integrations built around your processes, not the other way around.',
    deliverables: [
      'Web applications and internal tools',
      'Customer and partner portals',
      'API and system integrations',
      'Legacy application modernization',
    ],
  },
  {
    key: 'automation',
    title: 'Workflow Automation & AI',
    hook: 'Give hours back to your team.',
    summary:
      'Find the repetitive work hiding in your week and automate it, with practical AI where it genuinely helps.',
    deliverables: [
      'Process mapping and automation opportunities',
      'Automated workflows across email, forms, CRM and ERP',
      'AI assistants and document processing',
      'Guardrails, monitoring and documentation',
    ],
  },
  {
    key: 'data',
    title: 'Data & Analytics',
    hook: 'Decisions from data you trust.',
    summary:
      'Bring scattered spreadsheets and systems into one reliable picture, with dashboards leaders actually use.',
    deliverables: [
      'Data pipelines and a single source of truth',
      'Dashboards and executive reporting',
      'KPI definitions and metric governance',
      'Data quality cleanup',
    ],
  },
  {
    key: 'web',
    title: 'Web & Digital Experience',
    hook: 'A website that works as hard as you do.',
    summary:
      'Fast, accessible, modern websites and portals designed to earn trust and turn visitors into conversations.',
    deliverables: [
      'Website design and development',
      'UX and conversion improvements',
      'SEO, analytics and performance tuning',
      'Accessibility reviews and fixes',
    ],
  },
  {
    key: 'cloud',
    title: 'Cloud & Security Foundations',
    hook: "Infrastructure that doesn't keep you up at night.",
    summary:
      'Secure, well-documented cloud and workplace foundations that scale with you and recover when things go wrong.',
    deliverables: [
      'Cloud migration and cost reviews',
      'Identity, access and multi-factor authentication',
      'Backup and disaster recovery planning',
      'Security baselines and policies',
    ],
  },
]

export const PROBLEMS = [
  {
    pain: 'Your team re-types the same data into three different systems.',
    fix: 'We connect them so information is entered once and flows everywhere it needs to go.',
  },
  {
    pain: 'Monthly reporting takes days of spreadsheet work.',
    fix: 'We build dashboards that refresh themselves, so the numbers are ready when you are.',
  },
  {
    pain: 'Your core software is old, fragile, and only one person understands it.',
    fix: 'We document it, reduce the risk, and plan a staged modernization with no big-bang cutover.',
  },
  {
    pain: "You're about to buy new software and aren't sure it's the right fit.",
    fix: 'We run a vendor-neutral evaluation against your real requirements before you sign anything.',
  },
  {
    pain: "Your website looks dated and doesn't bring in leads.",
    fix: 'We rebuild it to be fast, clear and measurable, with a path from visitor to conversation.',
  },
  {
    pain: 'You know AI could help, but not where to start safely.',
    fix: 'We identify practical use cases, pilot them with guardrails, and scale only what proves its value.',
  },
]

export const ENGAGEMENTS = [
  {
    value: 'assessment',
    cta: 'Start with an assessment',
    label: 'Assessment',
    title: 'Technology Assessment',
    bestFor: "The best first step when you know something needs to change but aren't sure what, or in what order.",
    includes: [
      'Interviews with the people who use your systems every day',
      'A review of your tools, workflows, data and security posture',
      'A written findings report in plain language',
      'A prioritized roadmap with effort and budget ranges',
    ],
    pricing: 'Fixed fee',
    duration: 'Typically 2–4 weeks',
  },
  {
    value: 'project',
    cta: 'Scope a project',
    label: 'Project',
    title: 'Fixed-Scope Project',
    bestFor: 'A defined build, migration, integration or automation with a clear outcome.',
    includes: [
      'A written proposal with scope, timeline and price agreed up front',
      'Short build cycles with regular demos of working software',
      'Testing, documentation and training for your team',
      'A clean handoff: code, accounts and knowledge transferred to you',
    ],
    pricing: 'Fixed price per agreed scope',
    duration: 'Sized to the work, from a few weeks to a few months',
  },
  {
    value: 'advisory',
    cta: 'Discuss advisory',
    label: 'Advisory',
    title: 'Ongoing Advisory',
    bestFor: 'Leaders who need a trusted technology partner without hiring a full-time CTO.',
    includes: [
      'Regular strategy sessions and a standing point of contact',
      'Guidance on vendors, budgets, hiring and priorities',
      'Review of proposals and contracts from other providers',
      'Hands-on help when a decision needs a deeper look',
    ],
    pricing: 'Monthly retainer',
    duration: 'Month to month',
  },
  {
    value: 'support',
    cta: 'Ask about support',
    label: 'Support',
    title: 'Care & Support',
    bestFor: 'Keeping what we built for you secure, up to date and improving after launch.',
    includes: [
      'Monitoring, updates and security patches',
      'Small enhancements and fixes as your needs change',
      'Periodic health checks with recommendations',
      'A direct line when something needs attention',
    ],
    pricing: 'Monthly plan',
    duration: 'Ongoing, cancel anytime',
  },
]

export const PROCESS = [
  {
    step: 'Discover',
    title: 'A free 30-minute conversation',
    body: "Tell us what you're trying to achieve and what's getting in the way. You'll get an honest view of whether, and how, we can help.",
  },
  {
    step: 'Assess',
    title: 'Understand before we recommend',
    body: 'We look at your systems, workflows and data with the people who use them, and put what we find in writing.',
  },
  {
    step: 'Align',
    title: 'A plan with no surprises',
    body: 'You receive a clear proposal: scope, timeline, price and how success will be measured, before any work begins.',
  },
  {
    step: 'Accelerate',
    title: 'Build in visible steps',
    body: 'Short cycles and regular demos, so you see progress early and steer while changes are still cheap.',
  },
  {
    step: 'Sustain',
    title: 'Hand off, then keep improving',
    body: 'Documentation, training and full ownership transfer, with optional support so the solution keeps paying off.',
  },
]

export const PRINCIPLES = [
  {
    title: 'Vendor-neutral',
    body: 'Recommendations are based on what fits your needs and budget, not on what we resell.',
  },
  {
    title: 'Plain language',
    body: 'No jargon walls. You will always understand what we are doing, why, and what it costs.',
  },
  {
    title: 'Transparent scopes',
    body: 'Written proposals with agreed deliverables and pricing before work starts.',
  },
  {
    title: 'You own the work',
    body: 'Code, documentation, accounts and data belong to you. No lock-in.',
  },
  {
    title: 'Secure by default',
    body: 'Security, privacy and backups are part of every engagement, not an add-on.',
  },
  {
    title: 'Built to last',
    body: 'Maintainable, documented solutions your team or any future partner can pick up.',
  },
]

// TODO(founder): replace `bio` with Joseph's real background: years of experience,
// industries, past roles, certifications and education. Keep every claim verifiable.
export const FOUNDER = {
  name: 'Joseph Velilla',
  role: 'Founder & Principal Consultant',
  intro:
    'JV Solutions was founded on a simple idea: every organization deserves senior, honest technology guidance, and a partner who stays until the solution actually works.',
  bio: 'As a founder-led firm, you work directly with Joseph from the first conversation to the final handoff. No layers of account managers, no bait-and-switch staffing: the person who scopes your project is the person accountable for delivering it.',
}

export const FAQS = [
  {
    q: 'What kinds of organizations do you work with?',
    a: 'Small and mid-sized businesses, nonprofits, and teams inside larger organizations, across industries. Our approach is industry-agnostic: we start from your goals and your constraints, then choose the right technology.',
  },
  {
    q: 'Do you work remotely?',
    a: 'Yes. JV Solutions is remote-first and works with clients across the United States. Most work happens over video calls and shared workspaces; on-site visits can be arranged when a project benefits from them.',
  },
  {
    q: 'What happens on the free consultation?',
    a: "A 30-minute video call. We listen to what you're trying to achieve, ask a few questions, and give you an honest view of whether and how we can help. No obligation and no sales pitch.",
  },
  {
    q: 'How is pricing structured?',
    a: 'Assessments and projects are fixed-fee, based on a scope we agree in writing. Advisory and support are monthly. You always receive a written proposal with the price before any work begins.',
  },
  {
    q: 'Who owns the work you deliver?',
    a: 'You do. Source code, documentation, accounts, configurations and data belong to your organization, and we hand everything over at the end of an engagement.',
  },
  {
    q: 'We already have an IT provider. Can you still help?',
    a: 'Yes. We regularly complement internal teams and managed service providers, focusing on strategy, software, automation and data work that sits outside day-to-day IT support.',
  },
  {
    q: 'Which technologies do you work with?',
    a: "We're vendor-neutral and choose tools to fit your needs. Common examples include Microsoft 365, Google Workspace, AWS and Azure, modern web frameworks, Power BI and similar analytics tools, and leading automation and AI platforms.",
  },
  {
    q: 'How soon can we start?',
    a: "It depends on current commitments and the size of the work. We'll give you a realistic start date on the first call, and small assessments can often begin quickly.",
  },
]

export const TOPICS = [
  { value: 'strategy', label: 'Strategy & advisory' },
  { value: 'software', label: 'Custom software' },
  { value: 'automation', label: 'Automation & AI' },
  { value: 'data', label: 'Data & analytics' },
  { value: 'web', label: 'Website & digital' },
  { value: 'cloud', label: 'Cloud & security' },
  { value: 'unsure', label: 'Not sure yet' },
]
