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
          value: 'Vue 3, TypeScript, Pinia, Vuetify, Harbour, WebSocket, Vitest'
        }
      ],
      summary:
        'The system an entire optical store runs on: scheduling, sales, workshop, inventory, payments, WhatsApp and administration. It is in production, and all staff use it daily.',
      flow: {
        title: 'An order, end to end',
        steps: [
          'Appointment with WhatsApp reminder',
          'Prescription',
          'Lenses and products',
          'Discounts, installments and insurance',
          'Envelope with QR code'
        ]
      },
      challenges: {
        title: 'The hardest problems I solved',
        items: [
          {
            title: 'A schedule everyone sees instantly',
            text: 'Several people book appointments at the same time. Changes, the waiting room and connected users update on every screen over WebSocket, with no reloading.'
          },
          {
            title: 'Payments that add up to the cent',
            text: 'An order can combine cash, bank transfer, installments, discounts and health insurance. The system works out the surcharge or credit for each part and adjusts rounding so no stray balances remain.'
          },
          {
            title: 'From card PDF to reconciliation',
            text: 'The admin team drops in settlement PDFs and the system links payments to their card slips. Anything that does not match is left for review. Cards and bank accounts are reconciled there too.'
          }
        ]
      },
      areasTitle: 'What I worked on',
      areas: [
        {
          title: 'Orders and workshop',
          text: 'Every order tracked by status, with batch actions, prioritized alerts, printing and payments. The list updates itself when something changes.'
        },
        {
          title: 'Built-in WhatsApp',
          text: 'Chat inside the system with images, audio and documents, plus appointment reminders and order sharing.'
        },
        {
          title: 'Lenses and stock',
          text: 'A price matrix drawn on Canvas to edit many prescriptions at once, bulk price increases and stock movements.'
        },
        {
          title: 'PAMI and health insurance',
          text: 'Document scanning, Excel spreadsheet imports, plan validation and payment records.'
        },
        {
          title: 'Doctors and sales reps',
          text: 'Medical fee settlements, records with visits and updates, and tracking of envelope deliveries.'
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
