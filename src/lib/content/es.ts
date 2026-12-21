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
          value: 'Vue 3, TypeScript, Pinia, Vuetify, Harbour, Laravel, WebSocket, Vitest'
        }
      ],
      summary:
        'El sistema con el que trabaja una óptica completa: agenda, ventas, taller, stock, cobranzas, WhatsApp y administración. Está en producción y todo el personal lo usa a diario.',
      flow: {
        title: 'Una orden, de punta a punta',
        steps: [
          'Cliente y graduación',
          'Cristales y productos',
          'Presupuesto y pago',
          'Control inicial',
          'Armado en taller',
          'Control final y entrega'
        ]
      },
      modules: {
        title: 'Los módulos principales',
        items: [
          {
            title: 'Nueva orden',
            text: 'Mi primer gran desarrollo y la pantalla central del sistema. Reúne cliente, graduación, cristales y productos, y compara presupuestos con distintos medios de pago, cuotas, descuentos y mutual.'
          },
          {
            title: 'Manejo de órdenes',
            text: 'Seguimiento de cada orden por estado, desde la carga hasta la entrega, con permisos por rol, acciones en lote, alertas por prioridad y actualización en tiempo real.'
          },
          {
            title: 'Turnero',
            text: 'Rehíce la agenda: compartida en tiempo real, con sobreturnos, sala de espera y confirmación por llamada o WhatsApp. Desde el turno se abre la orden con los datos ya cargados.'
          },
          {
            title: 'Integración con Claude (MCP)',
            text: 'Servidor MCP para consultar el sistema desde Claude: cristales disponibles, estado de una orden o turnos. Cada empleado entra con su usuario por OAuth y ve solo lo que su rol permite.'
          },
          {
            title: 'Cristales y stock',
            text: 'Matriz de precios dibujada en Canvas para editar muchas graduaciones a la vez, con aumentos masivos, cristales de stock y de laboratorio, y movimientos de stock.'
          },
          {
            title: 'Tesorería',
            text: 'Lee las liquidaciones de tarjeta en PDF, vincula cada pago con su cupón y separa lo que hay que revisar a mano. Incluye la presentación de cupones y la anulación de cobranzas.'
          },
          {
            title: 'Honorarios médicos',
            text: 'Calcula lo que corresponde a cada médico según el tipo de orden, permite revisarlo y corregirlo antes de liquidar, y anular una liquidación completa si hace falta.'
          },
          {
            title: 'Visitador médico',
            text: 'Rehíce el módulo: ficha de cada médico con visitas, novedades y cuenta corriente, reportes, avisos por WhatsApp y entrega de sobres con QR, foto y seguimiento en un mapa.'
          }
        ]
      },
      areasTitle: 'También trabajé en',
      areas: [
        {
          title: 'Conciliación bancaria',
          text: 'Se tildan los movimientos que figuran en el resumen del banco y el sistema muestra cuánto falta para que cierre. Los gastos e impuestos se registran en el mismo paso.'
        },
        {
          title: 'Cobros combinados',
          text: 'Efectivo, transferencia, cuotas, descuentos y mutual en una misma orden, con recargos, bonificaciones y ajuste de redondeo.'
        },
        {
          title: 'WhatsApp integrado',
          text: 'Chat dentro del sistema con imágenes, audios y documentos, más recordatorios de turnos y envío de órdenes.'
        },
        {
          title: 'Mutuales',
          text: 'Escaneo de documentación, importación de planillas de Excel, validación de planes y registro de cobranzas.'
        },
        {
          title: 'Encuestas y recordatorios',
          text: 'Encuestas de satisfacción con un visor de resultados, y recordatorios internos con grupos, urgencia y archivos PDF.'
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
