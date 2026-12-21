import type { Content } from './types';

export const es: Content = {
  meta: {
    title: 'Francisco Maggi, desarrollador full stack',
    description:
      'Desarrollador full stack en Córdoba, Argentina. Vue 3, TypeScript, SvelteKit y Go. Sistemas de gestión en producción y proyectos propios con IA.'
  },
  nav: {
    experience: 'Experiencia',
    projects: 'Proyectos',
    skills: 'Tecnologías',
    contact: 'Contacto'
  },
  menu: 'Menú',
  language: 'Idioma',
  skip: 'Ir al contenido',
  theme: 'Cambiar entre tema claro y oscuro',
  hero: {
    role: 'Desarrollador full stack en Córdoba, Argentina',
    heading: 'Desarrollo sistemas que la gente usa todos los días para trabajar.',
    intro:
      'Me especializo en Vue 3 y TypeScript, con experiencia en backend con Go. Hoy soy el principal desarrollador del sistema de gestión de una óptica. En mis proyectos aplico IA con Python.'
  },
  cv: { label: 'Descargar CV', file: '/CV-Francisco-Maggi-ES.pdf' },
  projects: {
    title: 'Proyectos propios',
    flowLabel: 'Cómo funciona',
    repo: 'Ver código',
    demo: 'Abrir la app',
    items: [
      {
        id: 'dnd-tools',
        name: 'D&D Tools 5e',
        year: '2025–2026',
        summary: 'App web para llevar campañas de D&D 5e con las reglas 2024.',
        detail:
          'Fichas de personaje, combate por iniciativa, encuentros y catálogo de criaturas. Los tests cubren tanto las reglas del juego como la seguridad de Firestore.',
        flow: ['Catálogo Open5e', 'App en SvelteKit', 'Datos en Firestore', 'Mesa de juego'],
        stack: ['Svelte 5', 'SvelteKit', 'TypeScript', 'Firebase'],
        repo: 'https://github.com/FranMaggi73/DnD-tools-5e',
        demo: 'https://dnd5etools-73.web.app'
      },
      {
        id: 'jarvis',
        name: 'Jarvis',
        year: '2025–2026',
        summary: 'Asistente de voz en español que corre en la PC.',
        detail:
          'Se activa por palabra clave, abre programas, maneja Spotify y conversa. Al optimizarlo, la respuesta bajó de unos 28 segundos a entre 8 y 11.',
        flow: [
          'Porcupine detecta la voz',
          'Whisper transcribe',
          'Groq u Ollama responde',
          'Coqui XTTS habla'
        ],
        stack: ['Python', 'Whisper', 'Ollama', 'Groq'],
        repo: 'https://github.com/FranMaggi73/Asistent-IA'
      },
      {
        id: 'merval',
        name: 'Predictor Merval',
        year: '2026',
        summary: 'Estima hacia dónde van las acciones del Merval a 2 semanas, 1 mes y 6 meses.',
        detail:
          'Combina precios y datos económicos con noticias resumidas por un LLM, y entrega un informe en PDF. Es un proyecto personal, no una recomendación de inversión.',
        flow: ['Datos de IOL y BCRA', 'Cálculo de variables', 'Modelo XGBoost', 'Informe en PDF'],
        stack: ['Python', 'XGBoost', 'Optuna', 'Ollama'],
        repo: 'https://github.com/FranMaggi73/InversionesARG'
      },
      {
        id: 'tcg-tournament',
        name: 'TCG Tournament',
        year: '2026',
        summary: 'Organiza torneos de cartas con formato suizo.',
        detail:
          'Arma los emparejamientos, registra resultados y calcula posiciones. El juez maneja el torneo y los jugadores lo siguen en tiempo real.',
        flow: [
          'Inscripción por código',
          'Emparejamientos en Go',
          'Carga de resultados',
          'Posiciones en vivo'
        ],
        stack: ['Go', 'Gin', 'SvelteKit', 'Firestore'],
        repo: 'https://github.com/FranMaggi73/tcg-tournament'
      }
    ]
  },
  experience: {
    title: 'Experiencia',
    current: {
      name: 'Clarylent',
      facts: [
        { label: 'Rol', value: 'Principal desarrollador, full stack' },
        { label: 'Período', value: 'Mayo de 2025 – actualidad' },
        { label: 'Modalidad', value: 'Freelance, Córdoba' },
        {
          label: 'Tecnologías',
          value: 'Vue 3, TypeScript, Pinia, Vuetify, Harbour, WebSocket, Vitest'
        }
      ],
      summary:
        'El sistema con el que trabaja una óptica completa: agenda, ventas, taller, stock, cobranzas, WhatsApp y administración. Está en producción y todo el personal lo usa a diario.',
      flow: {
        title: 'Una orden, de punta a punta',
        steps: [
          'Turno con aviso por WhatsApp',
          'Graduación',
          'Cristales y productos',
          'Descuentos, cuotas y mutual',
          'Sobre con código QR'
        ]
      },
      challenges: {
        title: 'Los problemas más complejos que resolví',
        items: [
          {
            title: 'Una agenda que todos ven al instante',
            text: 'Varias personas dan turnos al mismo tiempo. Los cambios, la sala de espera y los usuarios conectados se actualizan en cada pantalla por WebSocket, sin recargar.'
          },
          {
            title: 'Cobros que cierran al centavo',
            text: 'Una orden puede combinar efectivo, transferencia, cuotas, descuentos y mutual. El sistema calcula el recargo o la bonificación de cada parte y ajusta el redondeo para que no queden saldos sueltos.'
          },
          {
            title: 'Del PDF de la tarjeta a la conciliación',
            text: 'Administración arrastra las liquidaciones en PDF y el sistema vincula los pagos con sus cupones. Lo que no coincide queda para revisar. También se concilian tarjetas y cuentas bancarias.'
          }
        ]
      },
      areasTitle: 'En qué trabajé',
      areas: [
        {
          title: 'Órdenes y taller',
          text: 'Seguimiento de cada orden por estado, con acciones en lote, alertas por prioridad, impresión y pagos. La lista se actualiza sola cuando algo cambia.'
        },
        {
          title: 'WhatsApp integrado',
          text: 'Chat dentro del sistema con imágenes, audios y documentos, más recordatorios de turnos y envío de órdenes.'
        },
        {
          title: 'Cristales y stock',
          text: 'Matriz de precios dibujada en Canvas para editar muchas graduaciones a la vez, aumentos masivos y movimientos de stock.'
        },
        {
          title: 'PAMI y mutuales',
          text: 'Escaneo de documentación, importación de planillas de Excel, validación de planes y registro de cobranzas.'
        },
        {
          title: 'Médicos y visitadores',
          text: 'Liquidación de honorarios, fichas con visitas y novedades, y seguimiento de la entrega de sobres.'
        },
        {
          title: 'Arquitectura y calidad',
          text: 'Escribí la mayor parte de la API REST en Harbour, el servidor WebSocket y los tests con Vitest, e impulsé la migración a TypeScript.'
        }
      ]
    },
    items: [
      {
        id: 'nuvglobal',
        role: 'Desarrollador backend (Go)',
        company: 'NuvGlobal',
        period: 'Diciembre de 2022 – noviembre de 2023',
        points: [
          'Desarrollé y mantuve microservicios en Go, y migré servicios de PHP y Node.js a Go.',
          'Implementé procesamiento concurrente con goroutines y Kafka.',
          'Trabajé con MySQL, PostgreSQL, Redis, Docker, Google Cloud y AWS S3.',
          'Hice tests unitarios, QA con Postman, revisiones de código y programación en pareja.'
        ]
      }
    ]
  },
  skills: {
    title: 'Tecnologías',
    groups: [
      { name: 'Lenguajes', items: ['TypeScript', 'JavaScript', 'Go', 'Python'] },
      {
        name: 'Frontend',
        items: ['Vue 3', 'Pinia', 'Vuetify', 'Svelte 5', 'SvelteKit', 'Tailwind CSS']
      },
      {
        name: 'Backend y nube',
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
      { name: 'IA y datos', items: ['pandas', 'scikit-learn', 'XGBoost', 'Ollama', 'Whisper'] },
      { name: 'Idiomas', items: ['Español nativo', 'Inglés C1'] }
    ]
  },
  contact: {
    title: 'Hablemos',
    text: 'Si tenés un proyecto o una búsqueda abierta, escribime.'
  }
};
