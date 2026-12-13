// Textes anglais : même structure que fr.ts, imposée par le type UI.
import type { UI } from './fr';

export const en: UI = {
  meta: {
    homeTitle: 'moemo — Context in motion',
    servicesTitle: 'Services — moemo',
    homeDesc:
      'moemo helps data organizations build a shared language between business, tech and data. Mentoring, training and Domain-Driven Design support.',
    servicesDesc:
      'From light-touch to fully engaged: mentoring, newsletter, videos, team training, domain workshops and missions with Gaëlle Seret.',
  },
  nav: { approach: 'Approach', services: 'Services', about: 'About', home: 'Home', langLabel: 'Langue / Language', mainLabel: 'Main navigation', skip: 'Skip to content', logoLabel: 'moemo — home' },
  cta: 'Book a mentoring session',
  notFound: {
    title: 'Page not found',
    text: 'This address leads nowhere. The context is waiting for you on the home page.',
    back: 'Back to the home page',
  },
  hero: {
    titleA: 'Master your ',
    titleCtx: 'context',
    titleB: ' for the long run',
    titleFull: 'Master your context for the long run.',
    sub: 'moemo helps data organizations build a shared language between business, tech and data.',
    explore: 'Explore the services',
  },
  problem: {
    eyebrow: 'The problem',
    title: 'Your teams work with the same data.',
    titleB: 'But not the same ',
    titleCtx: 'context',
    text: 'Each domain uses its own words, metrics and representations.',
    kpi: '45%',
    kpiLabel: 'of organizations cite inconsistent data definitions and formats as a barrier to data quality',
    words: {
      silos: 'Silos',
      friction: 'Friction',
      duplication: 'Duplication',
      slower: 'Slower decisions',
      rework: 'Rework',
      misunderstandings: 'Misunderstandings',
      underused: 'Underused platforms',
      trust: 'Loss of trust',
      delays: 'Delays',
      kpis: 'Diverging KPIs',
    },
  },
  approach: {
    eyebrow: 'The moemo approach',
    title: 'Domain-Driven Design as an alignment tool.',
    titleB: 'Not as a theoretical framework.',
    p1: 'As a living practice to clarify domains, align teams and make data truly usable.',
    p2: 'moemo turns complex architectures into shared, actionable contexts.',
    kpiLabel: 'ungoverned flows turned into data products',
    steps: [
      ['Clarify', 'domains'],
      ['Connect', 'teams'],
      ['Share', 'a common language'],
      ['Act', 'on usable data'],
    ],
  },
  services: {
    eyebrow: 'Services',
    title: 'Start with',
    titleB: 'one hour.',
    punch: 'One hour is enough to name what is holding you back.',
    kpiLabel: 'professionals trained in data products',
    seeAll: 'See all services',
    mentorTag: 'Mentoring · 1 hour',
    mentorTitle: 'Take stock with Gaëlle.',
    mentorText:
      'For executives who want to talk through their context, lay out their ideas, name what is holding them back and leave with a clear next step.',
    byEmail: 'Or by email at ',
  },
  about: {
    eyebrow: 'About',
    title: 'A practitioner.',
    titleB: 'Not a theorist.',
    p1: "Gaëlle Seret began her career on cross-functional topics, between business, product and data. Along the way, she saw how fragile a system's coherence can be, and how hard it is for people to understand each other and share a common language.",
    p2a: 'She founded the ',
    p2b: ' studio to help disciplines work together at the heart of companies: business, product, tech and data.',
    kpiLabel: 'readers in 97 countries',
  },
  trust: {
    eyebrow: 'Trusted by',
    clients: {
      pernod: 'finance departments aligned on one domain',
      lbc: 'domains structured and one operating model',
      ima: 'white paper, available here',
    },
    also: 'And also',
    bank: 'a European banking group',
    quotes: [
      {
        text: "Gaëlle has what few people have: she masters governance, product, data and business, and above all how they fit together. She never starts from a solution. She starts from the business and, with a remarkable rigor that is never purely technical, works her way down from strategic priorities to data foundations. That breadth of perspective makes her a demanding counterpart who challenges my approaches and opens me up to new ways of thinking. I always come away having grown. And she is a real pleasure to work with, she has so much energy.",
        by: 'VP Data',
      },
      {
        text: "Gaëlle played a decisive role in the launch of our solution. Creative, full of ideas and rigorous, she always found a way through the problems we ran into. Her analytical mind saved the whole team time.",
        by: 'Co-founder & CFO',
      },
    ],
    self: {
      eyebrow: 'In her words',
      text: 'Doing what you love, and sharing it every day, brings a precious and infectious energy.',
      by: 'Gaëlle Seret',
    },
    quoteEyebrow: 'In their words',
  },
  contact: {
    sub: 'Clear domains. Useful data. Shared context.',
    write: 'or write to ',
  },
  path: {
    title: 'Then, at your own pace',
    titleB: 'from light-touch to fully engaged.',
    light: 'light',
    engaged: 'engaged',
    example: 'Example mission',
    stages: [
      { name: 'Solo', level: 'Light commitment' },
      { name: 'As a team', level: 'Medium commitment' },
      { name: 'In your context', level: 'Deep commitment' },
    ],
    s01: { title: 'Find inspiration', text: 'Clean Data Architecture, the newsletter: analysis and field notes on data architecture and organization.', cta: 'Read on Substack' },
    s02: { title: 'Learn at your own pace', text: 'Videos on Domain-Driven Design for data organizations, at your own pace.', cta: 'Watch on YouTube' },
    s03: { title: 'Train your team', text: 'Training for data and product teams.', duration: '4 h to 1 week', tags: ['Computational federated governance', 'Data product management', 'Domain-Driven Design'] },
    s04: { title: 'Structure your domains', text: 'Workshops to clarify your domains.', duration: '4 h per domain', tags: ['Ubiquitous language', 'Event storming', 'Domain mapping'] },
    s05: { title: 'Structure your organization', text: 'Organizing the company around its domains.', duration: 'Half a day · dedicated focus', tags: ['Data and product coherence', 'Leadership support'] },
    s06: { title: 'Transform your practices', text: 'An individual contributor embedded in your teams, to transform your product and data practices.', example: 'Staff' },
    s07: { title: 'Lead the transition', text: 'An interim manager to shape the vision with you, train your team and build what comes next.', example: 'Head of' },
  },
};
