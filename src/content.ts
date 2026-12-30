// All the text on the site lives here. `es` must have the same shape as `en`:
// if a translation is missing, `npm run build` fails instead of the page breaking.

export type Lang = 'en' | 'es'

export const links = {
  email: 'albanogaliana@gmail.com',
  linkedin: 'https://linkedin.com/in/albanogaliana',
}

type Project = { title: string; context: string; body: string; tech: string[] }
type Job = { role: string; place: string; dates: string; points: string[] }

type Content = {
  pageTitle: string
  skip: string
  language: string
  nav: { projects: string; experience: string; skills: string; contact: string }
  hero: { role: string; intro: string; projects: string; contact: string; hint: string }
  projects: {
    title: string
    vagante: Project & { alt: string; caption: string }
    inbox: Project & { columns: [string, string, string] }
    inventory: Project & { flow: [string, string, string, string] }
    illustration: string
  }
  experience: { title: string; jobs: Job[] }
  skills: { title: string; groups: { name: string; items: string[] }[] }
  about: { title: string; items: { title: string; detail: string; body: string }[] }
  contact: { title: string; body: string; linkedin: string }
}

const en: Content = {
  pageTitle: 'Albano Galiana, fullstack developer',
  skip: 'Skip to content',
  language: 'Language',
  nav: { projects: 'Projects', experience: 'Experience', skills: 'Skills', contact: 'Contact' },
  hero: {
    role: 'Fullstack developer and computer engineer',
    intro:
      'I build REST APIs and business applications with Python, Django, React and TypeScript, and work on machine learning projects. Based in Bahía Blanca, Argentina.',
    projects: 'See projects',
    contact: 'Get in touch',
    hint: 'This bot finds its way with Dijkstra’s algorithm. Click the map to send it somewhere.',
  },
  projects: {
    title: 'Projects',
    vagante: {
      title: 'A bot that plays Vagante',
      context: 'Engineering final project, 2024',
      body: 'Vagante is a platform game whose dungeons change on every run. The bot reads the screen in real time, recognises enemies and objects, turns the map into a weighted graph and uses Dijkstra to decide where to go. Enemy detection, object detection and pathfinding run in parallel, and a threat interrupts everything else.',
      tech: ['Python', 'OpenCV', 'NumPy', 'MSS', 'PyAutoGUI'],
      alt: 'Dungeon map with green routes joining red and orange nodes along the corridors',
      caption: 'Real output from the bot: routes in green, nodes in red and orange.',
    },
    inbox: {
      title: 'WhatsApp business inbox',
      context: 'Compel Computación',
      body: 'A shared inbox on the WhatsApp Cloud API that brings every customer conversation into one Kanban workspace. Messages arrive in real time, and the team can assign conversations, leave notes on contacts and follow each one through the pipeline.',
      tech: ['Django REST Framework', 'React', 'TypeScript', 'WhatsApp Cloud API'],
      columns: ['New', 'In progress', 'Closed'],
    },
    inventory: {
      title: 'Inventory and business management',
      context: 'Compel Computación',
      body: 'The platform the company uses every day. It brings stock control, purchase and sales orders, bookings and financial transactions together in one system, which I designed and delivered from the API to the interface.',
      tech: ['Python', 'Django REST Framework', 'React', 'TypeScript'],
      flow: ['Purchase order', 'Stock', 'Sales order', 'Transaction'],
    },
    illustration: 'Simplified illustration. The real system is private.',
  },
  experience: {
    title: 'Experience',
    jobs: [
      {
        role: 'Fullstack developer',
        place: 'Compel Computación SRL',
        dates: 'Nov 2025 – Present',
        points: [
          'Designed and delivered the company’s inventory and management platform, and its shared WhatsApp inbox.',
          'Kept one consistent architecture across both: RESTful APIs with type-safe React front ends that stay maintainable as features are added.',
        ],
      },
      {
        role: 'QA engineer',
        place: 'LivePanel',
        dates: 'Apr 2025 – Sep 2025',
        points: [
          'Built automated test suites for REST APIs and microservices, catching defects before production.',
          'Introduced CI/CD pipelines with quality gates that check code standards on every change.',
          'Defined acceptance criteria and documented test cases with the development team.',
        ],
      },
      {
        role: 'Hardware technician',
        place: 'Compel Computación SRL',
        dates: 'Feb 2020 – Feb 2021',
        points: ['Diagnosed, maintained and repaired computers and electronic devices.'],
      },
    ],
  },
  skills: {
    title: 'Skills',
    groups: [
      { name: 'Backend', items: ['Python', 'Django', 'Django REST Framework', 'RESTful API design'] },
      { name: 'Frontend', items: ['React', 'TypeScript'] },
      { name: 'Data and ML', items: ['SQL', 'ETL pipelines', 'Pandas', 'NumPy', 'scikit-learn', 'TensorFlow'] },
      { name: 'Testing and DevOps', items: ['API testing', 'Test automation', 'CI/CD pipelines'] },
      { name: 'Workflow', items: ['Git', 'GitHub', 'Agile / Kanban', 'Claude', 'GitHub Copilot', 'Cursor'] },
      { name: 'Languages', items: ['Spanish (native)', 'English (C1)'] },
    ],
  },
  about: {
    title: 'Education and more',
    items: [
      {
        title: 'Computer Engineering',
        detail: 'Universidad Nacional del Sur, Sep 2025',
        body: 'Bachelor’s degree, completed with the Vagante bot as final project.',
      },
      {
        title: 'AnyoneAI',
        detail: 'Sep 2026 – Dec 2026',
        body: 'Intensive applied program: ETL pipelines and SQL, machine learning models with scikit-learn, and deep learning with TensorFlow.',
      },
      {
        title: 'Team leadership',
        detail: 'E-sports',
        body: 'Led a professional e-sports team and a Hispanic-American online community across time zones.',
      },
    ],
  },
  contact: {
    title: 'Let’s talk',
    body: 'I’m looking for a backend role building well-structured, maintainable software.',
    linkedin: 'LinkedIn profile',
  },
}

const es: Content = {
  pageTitle: 'Albano Galiana, desarrollador fullstack',
  skip: 'Ir al contenido',
  language: 'Idioma',
  nav: { projects: 'Proyectos', experience: 'Experiencia', skills: 'Habilidades', contact: 'Contacto' },
  hero: {
    role: 'Desarrollador fullstack e ingeniero en computación',
    intro:
      'Desarrollo APIs REST y aplicaciones de negocio con Python, Django, React y TypeScript, y trabajo en proyectos de machine learning. Vivo en Bahía Blanca, Argentina.',
    projects: 'Ver proyectos',
    contact: 'Contactarme',
    hint: 'Este bot encuentra el camino con el algoritmo de Dijkstra. Haz clic en el mapa para enviarlo a otro lugar.',
  },
  projects: {
    title: 'Proyectos',
    vagante: {
      title: 'Un bot que juega a Vagante',
      context: 'Proyecto final de carrera, 2024',
      body: 'Vagante es un juego de plataformas con mazmorras que cambian en cada partida. El bot lee la pantalla en tiempo real, reconoce enemigos y objetos, convierte el mapa en un grafo ponderado y usa Dijkstra para decidir a dónde ir. La detección de enemigos, la de objetos y la búsqueda de caminos corren en paralelo, y una amenaza interrumpe todo lo demás.',
      tech: ['Python', 'OpenCV', 'NumPy', 'MSS', 'PyAutoGUI'],
      alt: 'Mapa de una mazmorra con rutas verdes que unen nodos rojos y naranjas por los pasillos',
      caption: 'Salida real del bot: rutas en verde, nodos en rojo y naranja.',
    },
    inbox: {
      title: 'Bandeja de WhatsApp para empresas',
      context: 'Compel Computación',
      body: 'Una bandeja compartida sobre la API de WhatsApp Cloud que reúne todas las conversaciones con clientes en un tablero Kanban. Los mensajes llegan en tiempo real, y el equipo puede asignar conversaciones, dejar notas en los contactos y seguir cada caso etapa por etapa.',
      tech: ['Django REST Framework', 'React', 'TypeScript', 'WhatsApp Cloud API'],
      columns: ['Nuevas', 'En curso', 'Cerradas'],
    },
    inventory: {
      title: 'Inventario y gestión comercial',
      context: 'Compel Computación',
      body: 'La plataforma que la empresa usa todos los días. Reúne control de stock, órdenes de compra y venta, reservas y movimientos financieros en un solo sistema, que diseñé y entregué desde la API hasta la interfaz.',
      tech: ['Python', 'Django REST Framework', 'React', 'TypeScript'],
      flow: ['Orden de compra', 'Stock', 'Orden de venta', 'Movimiento'],
    },
    illustration: 'Ilustración simplificada. El sistema real es privado.',
  },
  experience: {
    title: 'Experiencia',
    jobs: [
      {
        role: 'Desarrollador fullstack',
        place: 'Compel Computación SRL',
        dates: 'Nov 2025 – Actualidad',
        points: [
          'Diseñé y entregué la plataforma de inventario y gestión de la empresa, y su bandeja compartida de WhatsApp.',
          'Mantuve una arquitectura coherente en ambas: APIs RESTful con interfaces React tipadas, fáciles de mantener a medida que crecen.',
        ],
      },
      {
        role: 'Ingeniero QA',
        place: 'LivePanel',
        dates: 'Abr 2025 – Sep 2025',
        points: [
          'Desarrollé pruebas automatizadas para APIs REST y microservicios, detectando errores antes de producción.',
          'Incorporé pipelines de CI/CD con controles de calidad que verifican los estándares de código en cada cambio.',
          'Definí criterios de aceptación y documenté casos de prueba junto al equipo de desarrollo.',
        ],
      },
      {
        role: 'Técnico de hardware',
        place: 'Compel Computación SRL',
        dates: 'Feb 2020 – Feb 2021',
        points: ['Diagnostiqué, mantuve y reparé computadoras y dispositivos electrónicos.'],
      },
    ],
  },
  skills: {
    title: 'Habilidades',
    groups: [
      { name: 'Backend', items: ['Python', 'Django', 'Django REST Framework', 'Diseño de APIs RESTful'] },
      { name: 'Frontend', items: ['React', 'TypeScript'] },
      { name: 'Datos y ML', items: ['SQL', 'Pipelines ETL', 'Pandas', 'NumPy', 'scikit-learn', 'TensorFlow'] },
      { name: 'Testing y DevOps', items: ['Pruebas de APIs', 'Automatización de pruebas', 'Pipelines de CI/CD'] },
      { name: 'Forma de trabajo', items: ['Git', 'GitHub', 'Agile / Kanban', 'Claude', 'GitHub Copilot', 'Cursor'] },
      { name: 'Idiomas', items: ['Español (nativo)', 'Inglés (C1)'] },
    ],
  },
  about: {
    title: 'Formación y más',
    items: [
      {
        title: 'Ingeniería en Computación',
        detail: 'Universidad Nacional del Sur, sep 2025',
        body: 'Título de grado, con el bot de Vagante como proyecto final.',
      },
      {
        title: 'AnyoneAI',
        detail: 'Sep 2026 – Dic 2026',
        body: 'Programa aplicado intensivo: pipelines ETL y SQL, modelos de machine learning con scikit-learn y deep learning con TensorFlow.',
      },
      {
        title: 'Liderazgo de equipos',
        detail: 'E-sports',
        body: 'Lideré un equipo profesional de e-sports y una comunidad hispanoamericana en línea con distintos husos horarios.',
      },
    ],
  },
  contact: {
    title: 'Hablemos',
    body: 'Busco un puesto de backend para desarrollar software bien estructurado y mantenible.',
    linkedin: 'Perfil de LinkedIn',
  },
}

export const content: Record<Lang, Content> = { en, es }
