import type { Dict } from './sr';

// All English copy. Edit here, not in components.
export const en: Dict = {
  lang: 'en',
  locale: 'en_US',
  path: '/en/',
  altPath: '/',
  altLabel: 'SR',
  altName: 'Srpski',

  meta: {
    title: 'Željko Prović | AI assistants and websites for small businesses',
    description:
      'I build AI assistants that answer customers and book appointments 24 hours a day, and websites that sell. Try my agent live. Based in Serbia, working remotely.',
  },

  nav: {
    skip: 'Skip to content',
    work: 'Work',
    cert: 'Certificate',
    services: 'Services',
    contact: 'Contact',
    menu: 'Menu',
    langSwitch: 'Switch language to Serbian',
  },

  sheet: 'Sheet',
  of: 'of',

  hero: {
    title: 'I build AI assistants and websites for small businesses',
    sub: 'An assistant that answers customers and books appointments 24 hours a day, and a website that sells.',
    ctaAgent: 'Try my AI agent',
    ctaContact: 'Contact me',
    badge: 'Agent Games 2026, certificate and a recommendation from the CEO of Agentplace',
    tbName: 'Željko Prović',
    tbPlace: 'Požarevac, Serbia · CET',
    tbRole: 'AI assistants · websites',
    tbDrawn: 'Drawn by',
    tbPlaceLabel: 'Based in',
    tbSubject: 'Subject',
  },

  demo: {
    label: 'Sample conversation (illustration)',
    customer: 'Customer',
    agent: 'Agent',
    m1: 'I sleep on my side and my shoulders hurt. Which mattress should I get?',
    m2: 'Side sleepers need a mattress that gives under the shoulder. Here are two picks, with prices and an honest comparison.',
    m3: 'Can I try them in the showroom on Saturday?',
    m4: 'Saturday at 10:30 is open. Booked, your confirmation is on its way by email.',
    dimAlways: '24 h a day',
    callCal: 'Cal.com booking',
    callSheets: 'Google Sheets',
    callMail: 'Gmail confirmation',
  },

  agent: {
    title: 'Try an agent that runs live',
    lead: 'An AI sleep guide for Harvest Green Mattress. Built in 72 hours at the Agent Games: Main Street Edition hackathon (Agentplace), December 2026, Mattress & Sleep track.',
    points: [
      'Recommends a mattress with real prices and an honest comparison.',
      'Answers by text or voice.',
      'Books a showroom visit in real open time slots.',
      'A second, internal agent logs every lead in Google Sheets, books the slot in Cal.com and sends confirmation emails. Customers can look up their booking by number.',
    ],
    stat: 'One of 118 finished agents from 427 registered participants.',
    cta: 'Open the agent',
    ctaNote: 'opens in a new tab',
    note: 'Concept agent, not affiliated with Harvest Green Mattress.',
    tools: 'Tools',
    flowCustomer: 'Customer',
    flowAgent: 'Customer agent',
    flowInternal: 'Internal agent',
    flowOut: ['Cal.com', 'Google Sheets', 'Gmail'],
    dimBuild: '72 h build',
  },

  work: {
    title: 'Work',
    visit: 'Visit site',
    problem: 'Problem',
    did: 'What I did',
    result: 'Result',
    tools: 'Tools',
    juta: {
      name: 'Juta Svet',
      kind: 'Client store, moved from Shopify to its own site',
      problem: 'A jute rope supplier ran a Shopify store, while prices depend on thickness and length.',
      did: [
        'I moved the store to its own site with 30 products and prices calculated by thickness and length.',
        'Scripts turn the Shopify export into a catalogue and create a 301 redirect for every old URL, so old links and Google results keep working.',
        'The price is checked on the server for every order; products without a price open a pre-filled quote request.',
      ],
      alt: 'Juta Svet home page',
    },
    lumora: {
      name: 'Lumora',
      kind: 'My own store',
      problem: 'A monthly Shopify subscription for a home decor store.',
      did: [
        'I replaced the Shopify store with my own site and cancelled the monthly subscription.',
        'Cash on delivery, an email to me and a confirmation to the customer for every order, hand-tuned SEO.',
      ],
      result: [
        { value: '≈44', label: 'orders a month' },
        { value: '28', label: 'purchases in 30 days from one Meta campaign' },
      ],
      alt: 'Lumora store home page',
    },
    admin: {
      name: 'Lumora Admin',
      kind: 'Order management app (PWA)',
      lead: 'Used by both stores. Installs on a phone straight from the browser.',
      flow: ['Order', 'Packing', 'Courier', 'Cash on delivery'],
      extras: ['PDF shipping labels', 'returns', 'sales overview', 'a phone notification for every order'],
      placeholder: 'Phone screenshots coming soon',
    },
    smallTitle: 'Smaller projects',
    small: [
      { name: 'Petzy', note: 'in progress · Next.js store for personalised pet gear', url: 'https://petzy-nu.vercel.app' },
      { name: 'FarmFlow', note: 'a tool for running a 3D print farm', url: 'https://farmflow-mu.vercel.app' },
    ],
  },

  cert: {
    title: 'Certificate and recommendation',
    certLabel: 'Certificate of completion',
    certText: 'Agent Games: Main Street Edition, Agentplace, December 4–7, 2026, ID AG‑MS‑055. Signed by Uladzislau Yanchanka, CEO of Agentplace.',
    certAlt: 'Certificate of completion, Agent Games: Main Street Edition, for Željko Prović',
    letterLabel: 'Letter of recommendation',
    letterText: 'A letter of recommendation from the CEO of Agentplace.',
    letterAlt: 'Letter of recommendation from Uladzislau Yanchanka, CEO of Agentplace',
    open: 'Open PDF',
    quote:
      'Shipping a complete, public product in 72 hours takes focus, sound judgment about scope, and the ability to turn a real customer problem into something people can actually use. Željko demonstrated all three.',
    quoteBy: 'Uladzislau Yanchanka, CEO, Agentplace',
    translation: '',
  },

  services: {
    title: 'Services',
    lead: 'Price on request, quote within 24 hours.',
    colPos: 'Item',
    colItem: 'Service',
    colDetail: 'What you get',
    colPrice: 'Price',
    price: 'on request',
    items: [
      {
        name: 'AI assistant for your website or Instagram',
        detail: 'Answers customer questions, collects leads and books appointments.',
      },
      {
        name: 'Website or online store',
        detail: 'A fast site that sells, with orders by email and a confirmation to the customer.',
      },
      {
        name: 'Maintenance and changes',
        detail: 'Monthly: edits, new products, checking that everything works.',
      },
    ],
    cta: 'Ask for a quote',
  },

  process: {
    title: 'How I work',
    steps: [
      { name: 'A short call', detail: 'We talk about your business and what customers ask most often.' },
      { name: 'Free demo', detail: 'I build a demo for your business, so you see it working before you commit.' },
      { name: 'Build', detail: 'I build the assistant or site and connect it to the tools you already use.' },
      { name: 'Launch and maintenance', detail: 'We go live, I watch how it performs and change what is needed.' },
    ],
  },

  about: {
    title: 'About me',
    text: [
      'I build online stores, AI assistants and tools that make work easier for small businesses. I run my own online store, so I know what an owner actually needs.',
      'Before coding I spent years in sales (Sport Vision, Renault and Dacia), so I know what a customer asks before they buy, and I build agents around that.',
    ],
    photoAlt: 'Željko Prović',
    place: 'Požarevac, Serbia (CET), working remotely',
  },

  contact: {
    title: 'Get in touch',
    lead: 'Tell me a little about your business. I reply within 24 hours.',
    name: 'Name',
    reach: 'Email or phone',
    message: 'Message',
    messagePh: 'E.g. I run a hair salon and want customers to book appointments on their own.',
    honeypot: 'Leave this field empty',
    send: 'Send message',
    sending: 'Sending…',
    success: 'Thanks, I will get back to you within 24 hours.',
    errorGeneric: 'The message was not sent. Try again or email me directly.',
    errorRate: 'You sent several messages in a row. Wait a little or email me directly.',
    errorFields: 'Please fill in your name, email or phone, and a message.',
    direct: 'Directly',
    email: 'Email',
    phone: 'Phone',
    viber: 'Viber',
    whatsapp: 'WhatsApp',
  },

  footer: {
    rights: 'All rights reserved.',
    top: 'Back to top',
  },
};
