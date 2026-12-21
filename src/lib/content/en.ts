import type { Content } from './types';

export const en: Content = {
  meta: {
    title: 'Francisco Maggi, full stack developer',
    description:
      'Full stack developer in Córdoba, Argentina. Vue 3, TypeScript, SvelteKit and Go. Management systems in production and personal AI projects.'
  },
  nav: {
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Technologies',
    contact: 'Contact'
  },
  menu: 'Menu',
  language: 'Language',
  skip: 'Skip to content',
  theme: 'Switch between light and dark theme',
  hero: {
    role: 'Full stack developer in Córdoba, Argentina',
    heading: 'I build systems people use every day to get their work done.',
    intro:
      'I specialize in Vue 3 and TypeScript, with backend experience in Go. I am currently the lead developer of an optical store’s management system. In my own projects I apply AI with Python.'
  },
  cv: { label: 'Download CV', file: '/CV-Francisco-Maggi-EN.pdf' },
  projects: {
    title: 'Personal projects',
    flowLabel: 'How it works',
    repo: 'View code',
    demo: 'Open the app',
    items: [
      {
        id: 'dnd-tools',
        name: 'D&D Tools 5e',
        year: '2025–2026',
        summary: 'Web app for running D&D 5e campaigns with the 2024 rules.',
        detail:
          'Character sheets, initiative-based combat, encounters and a creature catalog. Tests cover both the game rules and Firestore security. The interface is in Spanish.',
        flow: ['Open5e catalog', 'SvelteKit app', 'Firestore data', 'Game table'],
        stack: ['Svelte 5', 'SvelteKit', 'TypeScript', 'Firebase'],
        repo: 'https://github.com/FranMaggi73/DnD-tools-5e',
        demo: 'https://dnd5etools-73.web.app'
      },
      {
        id: 'jarvis',
        name: 'Jarvis',
        year: '2025–2026',
        summary: 'A Spanish-language voice assistant that runs on the desktop.',
        detail:
          'It wakes on a keyword, opens programs, controls Spotify and holds a conversation. Optimizing it cut response time from about 28 seconds to between 8 and 11.',
        flow: [
          'Porcupine hears the keyword',
          'Whisper transcribes',
          'Groq or Ollama answers',
          'Coqui XTTS speaks'
        ],
        stack: ['Python', 'Whisper', 'Ollama', 'Groq'],
        repo: 'https://github.com/FranMaggi73/Asistent-IA'
      },
      {
        id: 'merval',
        name: 'Merval Predictor',
        year: '2026',
        summary: 'Forecasts the direction of Argentine stocks at 2 weeks, 1 month and 6 months.',
        detail:
          'It combines prices and economic data with news summarized by an LLM, and delivers a PDF report. It is a personal project, not investment advice.',
        flow: [
          'Broker and central bank data',
          'Feature engineering',
          'XGBoost model',
          'PDF report'
        ],
        stack: ['Python', 'XGBoost', 'Optuna', 'Ollama'],
        repo: 'https://github.com/FranMaggi73/InversionesARG'
      },
      {
        id: 'tcg-tournament',
        name: 'TCG Tournament',
        year: '2026',
        summary: 'Runs Swiss-format card game tournaments.',
        detail:
          'It creates pairings, records results and calculates standings. The judge runs the event and players follow it in real time.',
        flow: ['Join by code', 'Pairings in Go', 'Results entry', 'Live standings'],
        stack: ['Go', 'Gin', 'SvelteKit', 'Firestore'],
        repo: 'https://github.com/FranMaggi73/tcg-tournament'
      }
    ]
  },
  experience: {
    title: 'Experience',
    current: {
      name: 'Clarylent',
      facts: [
        { label: 'Role', value: 'Lead developer, full stack' },
        { label: 'Period', value: 'May 2025 – present' },
        { label: 'Contract', value: 'Freelance, Córdoba' },
        {
          label: 'Technologies',
          value: 'Vue 3, TypeScript, Pinia, Vuetify, Harbour, Laravel, WebSocket, Vitest'
        }
      ],
      summary:
        'The system an entire optical store runs on: scheduling, sales, workshop, inventory, payments, WhatsApp and administration. It is in production, and all staff use it daily.',
      flow: {
        title: 'An order, end to end',
        steps: [
          'Customer and prescription',
          'Lenses and products',
          'Quote and payment',
          'Initial check',
          'Workshop assembly',
          'Final check and delivery'
        ]
      },
      modules: {
        title: 'The main modules',
        items: [
          {
            title: 'New order',
            text: 'My first major piece of work and the system’s central screen. It brings together customer, prescription, lenses and products, and compares quotes across payment methods, installments, discounts and health insurance.'
          },
          {
            title: 'Order management',
            text: 'Every order tracked by status, from entry to delivery, with role-based permissions, batch actions, prioritized alerts and real-time updates.'
          },
          {
            title: 'Appointments',
            text: 'I rebuilt the schedule: shared in real time, with overbooking, a waiting room and confirmation by phone or WhatsApp. An order can be opened from the appointment with its details already filled in.'
          },
          {
            title: 'Claude integration (MCP)',
            text: 'An MCP server for querying the system from Claude: available lenses, order status or appointments. Staff sign in with their own account through OAuth and see only what their role allows.'
          },
          {
            title: 'Lenses and stock',
            text: 'A price matrix drawn on Canvas to edit many prescriptions at once, with bulk price increases, stock and lab lenses, and stock movements.'
          },
          {
            title: 'Treasury',
            text: 'Reads card settlement PDFs, links each payment to its card slip and sets aside anything that needs manual review. Includes card slip submission and payment reversals.'
          },
          {
            title: 'Medical fees',
            text: 'Works out what each doctor is owed by type of order, lets staff review and correct it before settling, and can reverse a whole settlement if needed.'
          },
          {
            title: 'Medical sales reps',
            text: 'I rebuilt the module: a profile for each doctor with visits, updates and account statement, reports, WhatsApp notices, and envelope delivery with QR codes, photos and map tracking.'
          }
        ]
      },
      areasTitle: 'I also worked on',
      areas: [
        {
          title: 'Bank reconciliation',
          text: 'Staff tick off the transactions on the bank statement and the system shows how much is left to balance. Bank fees and taxes are recorded in the same step.'
        },
        {
          title: 'Combined payments',
          text: 'Cash, bank transfer, installments, discounts and health insurance in a single order, with surcharges, credits and rounding adjustments.'
        },
        {
          title: 'Built-in WhatsApp',
          text: 'Chat inside the system with images, audio and documents, plus appointment reminders and order sharing.'
        },
        {
          title: 'Health insurance',
          text: 'Document scanning, Excel spreadsheet imports, plan validation and payment records.'
        },
        {
          title: 'Surveys and reminders',
          text: 'Satisfaction surveys with a results viewer, and internal reminders with groups, urgency levels and PDF files.'
        },
        {
          title: 'Architecture and quality',
          text: 'I wrote most of the Harbour REST API, the WebSocket server and the Vitest tests, and drove the migration to TypeScript.'
        }
      ]
    },
    items: [
      {
        id: 'nuvglobal',
        role: 'Backend developer (Go)',
        company: 'NuvGlobal',
        period: 'December 2022 – November 2023',
        points: [
          'Developed and maintained Go microservices, and migrated services from PHP and Node.js to Go.',
          'Implemented concurrent processing with goroutines and Kafka.',
          'Worked with MySQL, PostgreSQL, Redis, Docker, Google Cloud and AWS S3.',
          'Wrote unit tests, did QA with Postman, code reviews and pair programming.'
        ]
      }
    ]
  },
  skills: {
    title: 'Technologies',
    groups: [
      { name: 'Programming languages', items: ['TypeScript', 'JavaScript', 'Go', 'Python'] },
      {
        name: 'Frontend',
        items: ['Vue 3', 'Pinia', 'Vuetify', 'Svelte 5', 'SvelteKit', 'Tailwind CSS']
      },
      {
        name: 'Backend and cloud',
        items: [
          'Gin',
          'Kafka',
          'PostgreSQL',
          'MySQL',
          'Redis',
          'Docker',
          'Firebase',
          'Google Cloud'
        ]
      },
      { name: 'AI and data', items: ['pandas', 'scikit-learn', 'XGBoost', 'Ollama', 'Whisper'] },
      { name: 'Spoken languages', items: ['Native Spanish', 'English C1'] }
    ]
  },
  contact: {
    title: 'Let’s talk',
    text: 'If you have a project or an open role, write to me.'
  }
};
