/**
 * Home page texts (src/views/Home.astro), in page order. Voice: tu (Spanish: tú).
 *
 * Strings with markup (`<strong>`, `<a href="/…">`) are rendered as HTML: write links with the Catalan path,
 * the view localizes them. The Catalan object is the reference; `es` and `en` must have the same keys.
 * Project one-liners for the web cards come from src/data/projects.ts (summary).
 */
import type { Lang } from '../index';

const ca = {
  // <head>: title, description and the JSON-LD
  meta: {
    title: 'Gerard Fortea · Programador a Olot · Gestió a mida',
    description:
      "Programador sènior a Olot i la Garrotxa (+15 anys). Aplicacions de gestió a mida, automatitzacions i assessorament en IA per a empreses i entitats.",
    jobTitle: 'Programador sènior fullstack',
    personDescription:
      'Programador sènior a la Garrotxa (Olot) especialitzat en aplicacions de gestió a mida amb les últimes tecnologies.',
    knowsAbout: ['Aplicacions de gestió a mida', 'Desenvolupament web fullstack', 'Intel·ligència artificial'],
    knowsAboutManagement: ['Gestió de projectes', 'Anàlisi de projectes'],
    profileName: 'Gerard Fortea — Programador sènior a la Garrotxa',
  },

  // Hero (#inici)
  hero: {
    kicker: 'Gerard Fortea, programador sènior a la Garrotxa',
    title: 'Aplicacions de gestió a mida',
    marquee: [
      { text: 'Aplicacions de gestió a mida', tag: 'gestió', href: '#gestio' },
      { text: 'Anàlisi de projectes i necessitats', tag: 'anàlisi', href: '#gestio' },
      { text: "Del requisit a l'app en marxa", tag: 'mètode', href: '#gestio' },
      { text: 'Assessorament tècnic', tag: 'serveis', href: '/serveis' },
      { text: 'Panells per a equips reals', tag: 'panells', href: '#webs' },
      { text: 'Assessorament IA', tag: 'IA', href: '#consultoria-ia' },
      { text: 'Automatització de processos', tag: 'processos', href: '#consultoria-ia' },
      { text: 'Experiència professional', tag: 'CV', href: '#experiencia' },
      { text: 'Més de 15 anys programant', tag: '+50 projectes', href: '#experiencia' },
    ],
    pauseMarquee: 'Pausa la marquesina',
    playMarquee: 'Reprèn la marquesina',
    intro:
      "Soc en <strong>Gerard Fortea</strong>, programador sènior a Olot i la Garrotxa amb més de 15 anys d'experiència. Desenvolupo <strong>aplicacions de gestió a mida</strong>, <strong>automatitzacions</strong> i ofereixo <strong>assessorament en IA</strong> per a empreses, escoles i entitats.",
    ctaContact: "Explica'm el teu projecte",
    ctaCv: 'Llegir el CV',
  },

  // The relief above the marquee: three links into the page
  relief: {
    label: 'Què faig',
    management: 'Aplicacions de gestió',
    web: 'Projectes web',
    ai: 'Consultoria IA',
    pausePulses: 'Pausa els polsos del circuit',
    playPulses: 'Reprèn els polsos del circuit',
  },

  // #gestio
  management: {
    title: 'Aplicacions de gestió que es fan servir cada dia',
    text: "Fa anys que faig el programari amb què treballa la gent: panells interns, gestió de clients, reserves i processos que abans es feien a mà. Pensat per a qui l'utilitzarà, fàcil de mantenir i fet amb tecnologies actuals.",
    points: {
      custom: {
        title: 'Gestió a mida.',
        text: "Gestió d'alumnes a Editorial Océano, gestió immobiliària a Pimmo i programari per al sector turístic i vacacional a Labsystems.",
      },
      panels: {
        title: 'Panells per a gent no tècnica.',
        text: 'L\'organització del <a href="/combat-glosa">Combat de Glosa</a> canvia continguts, colors i formularis sense tocar codi.',
      },
      current: {
        title: 'Al dia.',
        text: 'Quan estalvia feina, hi afegeixo intel·ligència artificial, com els assistents del backend del <a href="/casino-tortella">Casino de Tortellà</a>.',
      },
    },
    howTitle: 'Com treballo',
    ways: [
      { title: 'Eficient', text: "Solucions que es poden mantenir, sense complicar el que és simple. Del requeriment a l'aplicació en marxa." },
      { title: 'Creatiu', text: 'Busco la manera més clara de resoldre cada problema, i vull que el resultat també es vegi bé.' },
      { title: 'Sociable i comunicatiu', text: "Parlo amb qui farà servir l'aplicació, no només amb qui l'encarrega, i explico les decisions tècniques sense embolics." },
      { title: 'Treballador', text: 'Més de 15 anys programant i en constant aprenentatge: sempre aprenent noves tecnologies.' },
    ],
  },

  // #projectes: kinds of professional work
  projects: {
    title: 'Més de 50 projectes professionals',
    text: 'En més de 15 anys, a Labsystems, Editorial Océano, Pimmo i Sala Assessors, he desenvolupat projectes de tota mena.',
    kinds: [
      { title: 'Webs educatives', text: "Llocs web i eines per al sector de l'educació." },
      { title: 'Plataformes de gestió de la informació', text: 'Panells interns per ordenar dades, usuaris i processos.' },
      { title: 'Ecommerce', text: 'Botigues en línia: catàleg, comandes i pagaments.' },
      { title: 'Webs de turisme', text: 'Webs per a allotjaments i destinacions.' },
      { title: 'Motors de reserves', text: 'Disponibilitat, tarifes i reserves en línia.' },
      { title: 'Immobiliàries', text: 'Webs i eines per publicar i gestionar immobles.' },
      { title: 'Software de gestió de propietats', text: 'Propietats, propietaris, lloguers i manteniment.' },
      { title: 'I més', text: 'Webs corporatives, programari de gestió, TPV…' },
    ],
  },

  // #canconers: featured project
  songbooks: {
    kicker: "L'últim projecte personal",
    text: "Una app per al Mac per dissenyar cançoners amb lletra, acords i diagrames, i imprimir-los com un llibret A5 a punt per plegar i cosir. Editor de pàgines, biblioteca de cançons amb versions, transport d'acords i PDF per a impremta.",
    cta: 'Veure Cançoners',
    repo: 'Codi a GitHub',
  },

  // #webs: the three web project cards (the mock-ups keep the real events' Catalan names)
  web: {
    title: 'Projectes web',
    text: "El Casino de Tortellà, el seu combat de glosa i una companyia de circ. Aviat n'hi haurà més.",
    casinoText:
      "La nova web de l'entitat: agenda d'actes, espais, activitats setmanals i fer-se'n soci. Una cartellera on el programa mana.",
    /** Date line of the Combat de Glosa mock-up. */
    glosaDate: '21 de novembre · 16:30h',
    /** Countdown unit after the number of days: singular and plural. */
    glosaDayOne: 'dia',
    glosaDayOther: 'dies',
    circusTag: 'circ',
    circusText:
      "La web d'una companyia de circ: l'espectacle, la companyia, l'agenda de funcions i el contacte, en quatre idiomes.",
    seeProject: 'Veure el projecte',
    visitSite: 'Visitar la web',
    newTab: " (s'obre en una pestanya nova)",
  },

  // #consultoria-ia: AI consulting & internal process optimization
  aiConsulting: {
    kicker: 'Consultoria IA i processos',
    title: "Consultoria IA i automatització de processos",
    text: "T'ajudo a aprofitar la intel·ligència artificial de manera pràctica: automatitzant processos amb els models d'IA adequats o analitzant els fluxos interns del teu equip per optimitzar-los i triar les eines que realment us encaixen.",
    pillars: [
      {
        title: "Automatització amb models d'IA",
        text: "Connecto diferents models d'IA (text, visió, extracció de dades) als teus processos reals: classificar correus o documents, generar resums, preparar respostes o moure dades automàticament sense casar-te amb un sol proveïdor.",
      },
      {
        title: 'Anàlisi i optimització de processos interns',
        text: "Revisem com treballa l'equip avui: detectem colls d'ampolla, feina duplicada i passos manuals que fan perdre hores, i redissenyem el flux perquè sigui més clar i àgil abans d'automatitzar res.",
      },
      {
        title: "Tria de les eines adequades",
        text: "No sempre cal desenvolupar programari a mida ni pagar llicències cares. T'ajudo a comparar i escollir les eines, APIs o plataformes que s'ajusten al teu pressupost, privacitat i ritme de treball.",
      },
    ],
    ctaContact: 'Parlem dels teus processos',
    appsLink: 'Busques les meves apps i utilitats gratuïtes?',
  },

  // #experiencia: jobs, newest first
  experience: {
    title: 'Experiència',
    text: "Del primer ecommerce, el 2008, al rol d'analista i programador sènior fullstack.",
    carouselLabel: 'Fitxes de trajectòria professional',
    slideRole: 'fitxa',
    slideOf: '{n} de {total}',
    prev: 'Fitxa anterior',
    next: 'Fitxa següent',
    swipeHint: 'Llisca amb el dit o passa fitxes',
    timelineLabel: 'Tria una etapa',
    goTo: 'Anar a',
    statusTemplate: 'Fitxa {n} de {total}: {role}, {company}',
    jobs: [
      {
        role: 'Responsable tècnic i desenvolupador sènior full stack',
        period: '01/2025 – actualitat',
        company: 'Labsystems Arquitectura i Gestió',
        location: 'Barcelona',
        tasks: [
          "Retorn a l'empresa amb més responsabilitat, portant els projectes de principi a fi: anàlisi de necessitats amb clients, planificació i seguiment.",
          "Gestió de projectes web, principalment del sector turístic i també d'altres àmbits, tant al frontend com al backend.",
          "Disseny de solucions, presa de decisions tècniques i desenvolupament d'aplicacions web a mida.",
        ],
      },
      {
        role: 'Desenvolupador sènior front-end',
        period: '02/2020 – 05/2023',
        company: 'Editorial Oceano',
        location: 'Barcelona',
        tasks: [
          "Anàlisi, desenvolupament i manteniment d'aplicacions web destinades a la gestió d'alumnes.",
          'Manteniment de llocs web.',
          "Suport en l'anàlisi i desenvolupament del backend.",
        ],
      },
      {
        role: 'Programador web sènior full stack',
        period: '09/2017 – 02/2020',
        company: 'Labsystems Arquitectura i Gestió',
        location: 'Barcelona',
        tasks: ['Gestió, anàlisi i desenvolupament de diferents negocis online.', 'Desenvolupament de software destinat al sector vacacional.'],
      },
      {
        role: "Desenvolupador d'aplicacions web",
        period: '09/2013 – 09/2017',
        company: 'Gestión de Inmuebles Pimmo',
        location: 'Mataró',
        tasks: [
          'Manteniment i desenvolupament de software intern relacionat amb la gestió immobiliària.',
          "Manteniment d'ordinadors.",
          "Manteniment dels diferents llocs web de l'empresa.",
          "Referent tecnològic de l'empresa.",
        ],
      },
      {
        role: 'Desenvolupador web junior',
        period: '01/2008 – 03/2010',
        company: 'Sala Assesors Informàtics',
        location: 'Mataró',
        tasks: [
          'Desenvolupament de pàgines corporatives i del sector educació amb software propi.',
          'Desenvolupament de diversos ecommerces amb EBD.',
          'Formació, manteniment i desenvolupament de funcionalitats per a software de gestió SAGE.',
          "Migració de VB6 a .NET d'un software TPV destinat a la venda en botiga.",
        ],
      },
    ],
  },

  // #habilitats: skills, education and languages
  skills: {
    title: 'Habilitats',
    hint: 'Prem una tecnologia per veure on la faig servir.',
    clear: 'Netejar',
    projectsLabel: 'Projectes',
    experienceLabel: 'Experiència',
    jumpExperience: "Veure a l'experiència",
    development: 'Desenvolupament',
    systems: 'Sistemes',
    management: 'Gestió',
    managementItems: ['Gestió de projectes', 'Anàlisi de projectes'],
  },
  education: {
    title: 'Formació',
    items: [
      { period: '2024 – 2025', title: "Tècnic superior en Desenvolupament d'Aplicacions Web", center: 'IOC' },
      { period: '2004 – 2007', title: 'Tècnic superior en Informàtica de Gestió', center: 'Gesem' },
    ],
  },
  languages: {
    title: 'Idiomes',
    items: [
      { lang: 'Català', level: 'natiu' },
      { lang: 'Castellà', level: 'natiu' },
      { lang: 'Anglès', level: 'B1' },
    ],
  },

  // Contact footer
  contact: {
    title: 'Parlem del teu projecte',
    text: 'Tens un projecte web a la Garrotxa o on sigui? Escriu-me i en parlem. <a href="/serveis">Mira què puc fer per la teva empresa.</a>',
  },
};

export type HomeText = typeof ca;

const es: HomeText = {
  meta: {
    title: 'Gerard Fortea · Programador en Olot · Gestión a medida',
    description:
      'Programador sénior en Olot y la Garrotxa (+15 años). Aplicaciones de gestión a medida, automatizaciones y asesoramiento en IA para empresas y entidades.',
    jobTitle: 'Programador sénior fullstack',
    personDescription:
      'Programador sénior en la Garrotxa (Olot) especializado en aplicaciones de gestión a medida con las últimas tecnologías.',
    knowsAbout: ['Aplicaciones de gestión a medida', 'Desarrollo web fullstack', 'Inteligencia artificial'],
    knowsAboutManagement: ['Gestión de proyectos', 'Análisis de proyectos'],
    profileName: 'Gerard Fortea — Programador sénior en la Garrotxa',
  },

  hero: {
    kicker: 'Gerard Fortea, programador sénior en la Garrotxa',
    title: 'Aplicaciones de gestión a medida',
    marquee: [
      { text: 'Aplicaciones de gestión a medida', tag: 'gestión', href: '#gestio' },
      { text: 'Análisis de proyectos y necesidades', tag: 'análisis', href: '#gestio' },
      { text: 'Del requisito a la app en marcha', tag: 'método', href: '#gestio' },
      { text: 'Asesoramiento técnico', tag: 'servicios', href: '/serveis' },
      { text: 'Paneles para equipos reales', tag: 'paneles', href: '#webs' },
      { text: 'Asesoramiento IA', tag: 'IA', href: '#consultoria-ia' },
      { text: 'Automatización de procesos', tag: 'procesos', href: '#consultoria-ia' },
      { text: 'Experiencia profesional', tag: 'CV', href: '#experiencia' },
      { text: 'Más de 15 años programando', tag: '+50 proyectos', href: '#experiencia' },
    ],
    pauseMarquee: 'Pausar la marquesina',
    playMarquee: 'Reanudar la marquesina',
    intro:
      'Soy <strong>Gerard Fortea</strong>, programador sénior en Olot y la Garrotxa con más de 15 años de experiencia. Desarrollo <strong>aplicaciones de gestión a medida</strong>, <strong>automatizaciones</strong> y ofrezco <strong>asesoramiento en IA</strong> para empresas, escuelas y entidades.',
    ctaContact: 'Cuéntame tu proyecto',
    ctaCv: 'Leer el CV',
  },

  relief: {
    label: 'Qué hago',
    management: 'Aplicaciones de gestión',
    web: 'Proyectos web',
    ai: 'Consultoría IA',
    pausePulses: 'Pausar los pulsos del circuito',
    playPulses: 'Reanudar los pulsos del circuito',
  },

  management: {
    title: 'Aplicaciones de gestión que se usan cada día',
    text: 'Hace años que hago el software con el que trabaja la gente: paneles internos, gestión de clientes, reservas y procesos que antes se hacían a mano. Pensado para quien lo usará, fácil de mantener y hecho con tecnologías actuales.',
    points: {
      custom: {
        title: 'Gestión a medida.',
        text: 'Gestión de alumnos en Editorial Océano, gestión inmobiliaria en Pimmo y software para el sector turístico y vacacional en Labsystems.',
      },
      panels: {
        title: 'Paneles para gente no técnica.',
        text: 'La organización del <a href="/combat-glosa">Combat de Glosa</a> cambia contenidos, colores y formularios sin tocar código.',
      },
      current: {
        title: 'Al día.',
        text: 'Cuando ahorra trabajo, añado inteligencia artificial, como los asistentes del backend del <a href="/casino-tortella">Casino de Tortellà</a>.',
      },
    },
    howTitle: 'Cómo trabajo',
    ways: [
      { title: 'Eficiente', text: 'Soluciones que se pueden mantener, sin complicar lo que es simple. Del requisito a la aplicación en marcha.' },
      { title: 'Creativo', text: 'Busco la forma más clara de resolver cada problema, y quiero que el resultado también se vea bien.' },
      { title: 'Sociable y comunicativo', text: 'Hablo con quien usará la aplicación, no solo con quien la encarga, y explico las decisiones técnicas sin rodeos.' },
      { title: 'Trabajador', text: 'Más de 15 años programando y en constante aprendizaje: siempre aprendiendo nuevas tecnologías.' },
    ],
  },

  projects: {
    title: 'Más de 50 proyectos profesionales',
    text: 'En más de 15 años, en Labsystems, Editorial Océano, Pimmo y Sala Assessors, he desarrollado proyectos de todo tipo.',
    kinds: [
      { title: 'Webs educativas', text: 'Sitios web y herramientas para el sector educativo.' },
      { title: 'Plataformas de gestión de la información', text: 'Paneles internos para ordenar datos, usuarios y procesos.' },
      { title: 'Ecommerce', text: 'Tiendas online: catálogo, pedidos y pagos.' },
      { title: 'Webs de turismo', text: 'Webs para alojamientos y destinos.' },
      { title: 'Motores de reservas', text: 'Disponibilidad, tarifas y reservas online.' },
      { title: 'Inmobiliarias', text: 'Webs y herramientas para publicar y gestionar inmuebles.' },
      { title: 'Software de gestión de propiedades', text: 'Propiedades, propietarios, alquileres y mantenimiento.' },
      { title: 'Y más', text: 'Webs corporativas, software de gestión, TPV…' },
    ],
  },

  songbooks: {
    kicker: 'El último proyecto personal',
    text: 'Una app para Mac para diseñar cancioneros con letra, acordes y diagramas, e imprimirlos como un librillo A5 listo para doblar y coser. Editor de páginas, biblioteca de canciones con versiones, transposición de acordes y PDF para imprenta.',
    cta: 'Ver Cançoners',
    repo: 'Código en GitHub',
  },

  web: {
    title: 'Proyectos web',
    text: 'El Casino de Tortellà, su combate de glosa y una compañía de circo. Pronto habrá más.',
    casinoText:
      'La nueva web de la entidad: agenda de actos, espacios, actividades semanales y hacerse socio. Una cartelera donde manda el programa.',
    glosaDate: '21 de noviembre · 16:30 h',
    glosaDayOne: 'día',
    glosaDayOther: 'días',
    circusTag: 'circo',
    circusText:
      'La web de una compañía de circo: el espectáculo, la compañía, la agenda de funciones y el contacto, en cuatro idiomas.',
    seeProject: 'Ver el proyecto',
    visitSite: 'Visitar la web',
    newTab: ' (se abre en una pestaña nueva)',
  },

  aiConsulting: {
    kicker: 'Consultoría IA y procesos',
    title: 'Consultoría IA y automatización de procesos',
    text: 'Te ayudo a aprovechar la inteligencia artificial de forma práctica: automatizando procesos con los modelos de IA adecuados o analizando los flujos internos de tu equipo para optimizarlos y encontrar las herramientas que realmente os encajan.',
    pillars: [
      {
        title: 'Automatización con modelos de IA',
        text: 'Conecto distintos modelos de IA (texto, visión, extracción de datos) a tus procesos reales: clasificar correos o documentos, generar resúmenes, preparar respuestas o mover datos automáticamente sin depender de un solo proveedor.',
      },
      {
        title: 'Análisis y optimización de procesos internos',
        text: 'Revisamos cómo trabaja el equipo hoy: detectamos cuellos de botella, trabajo duplicado y pasos manuales que hacen perder horas, y rediseñamos el flujo para que sea más claro y ágil antes de automatizar nada.',
      },
      {
        title: 'Elección de las herramientas adecuadas',
        text: 'No siempre hace falta desarrollar software a medida ni pagar licencias caras. Te ayudo a comparar y elegir las herramientas, APIs o plataformas que se ajustan a tu presupuesto, privacidad y ritmo de trabajo.',
      },
    ],
    ctaContact: 'Hablemos de tus procesos',
    appsLink: '¿Buscas mis apps y utilidades gratuitas?',
  },

  experience: {
    title: 'Experiencia',
    text: 'Del primer ecommerce, en 2008, al rol de analista y programador sénior fullstack.',
    carouselLabel: 'Fichas de trayectoria profesional',
    slideRole: 'ficha',
    slideOf: '{n} de {total}',
    prev: 'Ficha anterior',
    next: 'Ficha siguiente',
    swipeHint: 'Desliza con el dedo o pasa fichas',
    timelineLabel: 'Elige una etapa',
    goTo: 'Ir a',
    statusTemplate: 'Ficha {n} de {total}: {role}, {company}',
    jobs: [
      {
        role: 'Responsable técnico y desarrollador sénior full stack',
        period: '01/2025 – actualidad',
        company: 'Labsystems Arquitectura i Gestió',
        location: 'Barcelona',
        tasks: [
          'Vuelta a la empresa con mayor responsabilidad, llevando los proyectos de principio a fin: análisis de necesidades con clientes, planificación y seguimiento.',
          'Gestión de proyectos web, principalmente del sector turístico y también de otros ámbitos, tanto en frontend como en backend.',
          'Diseño de soluciones, toma de decisiones técnicas y desarrollo de aplicaciones web a medida.',
        ],
      },
      {
        role: 'Desarrollador sénior front-end',
        period: '02/2020 – 05/2023',
        company: 'Editorial Oceano',
        location: 'Barcelona',
        tasks: [
          'Análisis, desarrollo y mantenimiento de aplicaciones web destinadas a la gestión de alumnos.',
          'Mantenimiento de sitios web.',
          'Apoyo en el análisis y desarrollo del backend.',
        ],
      },
      {
        role: 'Programador web sénior full stack',
        period: '09/2017 – 02/2020',
        company: 'Labsystems Arquitectura i Gestió',
        location: 'Barcelona',
        tasks: ['Gestión, análisis y desarrollo de distintos negocios online.', 'Desarrollo de software destinado al sector vacacional.'],
      },
      {
        role: 'Desarrollador de aplicaciones web',
        period: '09/2013 – 09/2017',
        company: 'Gestión de Inmuebles Pimmo',
        location: 'Mataró',
        tasks: [
          'Mantenimiento y desarrollo de software interno relacionado con la gestión inmobiliaria.',
          'Mantenimiento de ordenadores.',
          'Mantenimiento de los distintos sitios web de la empresa.',
          'Referente tecnológico de la empresa.',
        ],
      },
      {
        role: 'Desarrollador web junior',
        period: '01/2008 – 03/2010',
        company: 'Sala Assesors Informàtics',
        location: 'Mataró',
        tasks: [
          'Desarrollo de páginas corporativas y del sector educativo con software propio.',
          'Desarrollo de varios ecommerce con EBD.',
          'Formación, mantenimiento y desarrollo de funcionalidades para el software de gestión SAGE.',
          'Migración de VB6 a .NET de un software TPV destinado a la venta en tienda.',
        ],
      },
    ],
  },

  skills: {
    title: 'Habilidades',
    hint: 'Pulsa una tecnología para ver dónde la uso.',
    clear: 'Limpiar',
    projectsLabel: 'Proyectos',
    experienceLabel: 'Experiencia',
    jumpExperience: 'Ver en experiencia',
    development: 'Desarrollo',
    systems: 'Sistemas',
    management: 'Gestión',
    managementItems: ['Gestión de proyectos', 'Análisis de proyectos'],
  },
  education: {
    title: 'Formación',
    items: [
      { period: '2024 – 2025', title: 'Técnico superior en Desarrollo de Aplicaciones Web', center: 'IOC' },
      { period: '2004 – 2007', title: 'Técnico superior en Informática de Gestión', center: 'Gesem' },
    ],
  },
  languages: {
    title: 'Idiomas',
    items: [
      { lang: 'Catalán', level: 'nativo' },
      { lang: 'Castellano', level: 'nativo' },
      { lang: 'Inglés', level: 'B1' },
    ],
  },

  contact: {
    title: 'Hablemos de tu proyecto',
    text: '¿Tienes un proyecto web en la Garrotxa o donde sea? Escríbeme y lo hablamos. <a href="/serveis">Mira qué puedo hacer por tu empresa.</a>',
  },
};

const en: HomeText = {
  meta: {
    title: 'Gerard Fortea · Senior Developer · Business Software',
    description:
      'Senior developer in Olot, Catalonia (15+ years). Custom business software, process automation and AI consulting for companies, schools and nonprofits.',
    jobTitle: 'Senior full-stack developer',
    personDescription: 'Senior developer in la Garrotxa (Olot) who builds custom business software with current technologies.',
    knowsAbout: ['Custom business software', 'Full-stack web development', 'Artificial intelligence'],
    knowsAboutManagement: ['Project management', 'Project analysis'],
    profileName: 'Gerard Fortea — Senior developer in la Garrotxa',
  },

  hero: {
    kicker: 'Gerard Fortea, senior developer in la Garrotxa',
    title: 'Custom business software',
    marquee: [
      { text: 'Custom business software', tag: 'software', href: '#gestio' },
      { text: 'Project and needs analysis', tag: 'analysis', href: '#gestio' },
      { text: 'From idea to running software', tag: 'process', href: '#gestio' },
      { text: 'Technical consulting', tag: 'services', href: '/serveis' },
      { text: 'Dashboards for real teams', tag: 'panels', href: '#webs' },
      { text: 'AI consulting', tag: 'AI', href: '#consultoria-ia' },
      { text: 'Process automation', tag: 'workflows', href: '#consultoria-ia' },
      { text: 'Senior experience', tag: 'CV', href: '#experiencia' },
      { text: '15+ years building software', tag: '50+ projects', href: '#experiencia' },
    ],
    pauseMarquee: 'Pause headline ticker',
    playMarquee: 'Play headline ticker',
    intro:
      "I'm <strong>Gerard Fortea</strong>, a senior developer in Olot and la Garrotxa with over 15 years of experience. I build <strong>custom business software</strong>, <strong>process automations</strong> and offer <strong>AI consulting</strong> for companies, schools and nonprofits.",
    ctaContact: 'Tell me about your project',
    ctaCv: 'Read my CV',
  },

  relief: {
    label: 'What I do',
    management: 'Business software',
    web: 'Web projects',
    ai: 'AI consulting',
    pausePulses: 'Pause circuit pulses',
    playPulses: 'Play circuit pulses',
  },

  management: {
    title: 'Business software people use every day',
    text: "For years I've been building the software people work with: internal dashboards, customer management, bookings and processes that used to be done by hand. Designed for the people who will use it, easy to maintain and built with current technologies.",
    points: {
      custom: {
        title: 'Built to fit.',
        text: 'Student management at Editorial Océano, real estate management at Pimmo, and software for tourism and vacation rentals at Labsystems.',
      },
      panels: {
        title: 'Dashboards for non-technical people.',
        text: 'The <a href="/combat-glosa">Combat de Glosa</a> organizers change content, colors and forms without touching code.',
      },
      current: {
        title: 'Up to date.',
        text: 'When it saves work, I add AI, like the assistants in the <a href="/casino-tortella">Casino de Tortellà</a> back office.',
      },
    },
    howTitle: 'How I work',
    ways: [
      { title: 'Efficient', text: 'Solutions that can be maintained, without complicating what is simple. From the requirements to the app up and running.' },
      { title: 'Creative', text: 'I look for the clearest way to solve each problem, and I want the result to look good too.' },
      { title: 'Sociable and communicative', text: 'I talk to the people who will use the app, not just the ones who commission it, and I explain technical decisions plainly.' },
      { title: 'Hard-working', text: 'Over 15 years of programming and constant learning: always picking up new technologies.' },
    ],
  },

  projects: {
    title: 'Over 50 professional projects',
    text: "In over 15 years, at Labsystems, Editorial Océano, Pimmo and Sala Assessors, I've built all kinds of projects.",
    kinds: [
      { title: 'Education websites', text: 'Websites and tools for the education sector.' },
      { title: 'Information management platforms', text: 'Internal dashboards to organize data, users and processes.' },
      { title: 'E-commerce', text: 'Online stores: catalog, orders and payments.' },
      { title: 'Tourism websites', text: 'Websites for places to stay and destinations.' },
      { title: 'Booking engines', text: 'Availability, rates and online bookings.' },
      { title: 'Real estate', text: 'Websites and tools to list and manage properties.' },
      { title: 'Property management software', text: 'Properties, owners, rentals and maintenance.' },
      { title: 'And more', text: 'Corporate websites, business software, POS…' },
    ],
  },

  songbooks: {
    kicker: 'My latest personal project',
    text: 'A Mac app to design songbooks with lyrics, chords and diagrams, and print them as an A5 booklet ready to fold and sew. Page editor, song library with versions, chord transposition and print-ready PDF.',
    cta: 'See Cançoners',
    repo: 'Code on GitHub',
  },

  web: {
    title: 'Web projects',
    text: 'The Casino de Tortellà, its glosa contest and a circus company. More coming soon.',
    casinoText:
      "The club's new website: events calendar, venues, weekly activities and becoming a member. Listings where the program comes first.",
    glosaDate: 'November 21 · 4:30 pm',
    glosaDayOne: 'day',
    glosaDayOther: 'days',
    circusTag: 'circus',
    circusText: 'The website of a circus company: the show, the company, the performance calendar and contact, in four languages.',
    seeProject: 'See the project',
    visitSite: 'Visit the website',
    newTab: ' (opens in a new tab)',
  },

  aiConsulting: {
    kicker: 'AI & process consulting',
    title: 'AI consulting and process automation',
    text: "I help you put AI to practical use: automating workflows with the right AI models, or analyzing your team's internal processes to streamline them and choose tools that genuinely fit.",
    pillars: [
      {
        title: 'Automation with AI models',
        text: 'I connect the right AI models (text, vision, data extraction) to your real workflows: sorting emails and documents, generating summaries, assisted drafting and moving data automatically without vendor lock-in.',
      },
      {
        title: 'Internal process analysis & optimization',
        text: 'We review how your team works today: spotting bottlenecks, duplicated effort and manual steps that waste hours, and simplifying the workflow before automating anything.',
      },
      {
        title: 'Choosing the right tools',
        text: 'You do not always need custom software or costly subscriptions. I help you evaluate and select the tools, APIs or platforms that match your budget, privacy requirements and way of working.',
      },
    ],
    ctaContact: "Let's talk about your workflows",
    appsLink: 'Looking for my free apps and utilities?',
  },

  experience: {
    title: 'Experience',
    text: 'From my first e-commerce site, in 2008, to analyst and senior full-stack developer.',
    carouselLabel: 'Career timeline cards',
    slideRole: 'card',
    slideOf: '{n} of {total}',
    prev: 'Previous card',
    next: 'Next card',
    swipeHint: 'Swipe or flip through cards',
    timelineLabel: 'Choose a role',
    goTo: 'Go to',
    statusTemplate: 'Card {n} of {total}: {role}, {company}',
    jobs: [
      {
        role: 'Technical lead and senior full-stack developer',
        period: '01/2025 – present',
        company: 'Labsystems Arquitectura i Gestió',
        location: 'Barcelona',
        tasks: [
          'Returned to the company with broader responsibility, leading projects end to end: client needs analysis, planning and follow-up.',
          'Management of web projects, mainly in tourism as well as other sectors, covering both frontend and backend.',
          'Solution design, technical decision-making and custom web application development.',
        ],
      },
      {
        role: 'Senior front-end developer',
        period: '02/2020 – 05/2023',
        company: 'Editorial Oceano',
        location: 'Barcelona',
        tasks: [
          'Analysis, development and maintenance of web applications for student management.',
          'Website maintenance.',
          'Support with backend analysis and development.',
        ],
      },
      {
        role: 'Senior full-stack web developer',
        period: '09/2017 – 02/2020',
        company: 'Labsystems Arquitectura i Gestió',
        location: 'Barcelona',
        tasks: ['Management, analysis and development of several online businesses.', 'Software development for the vacation rental sector.'],
      },
      {
        role: 'Web application developer',
        period: '09/2013 – 09/2017',
        company: 'Gestión de Inmuebles Pimmo',
        location: 'Mataró',
        tasks: [
          'Maintenance and development of in-house real estate management software.',
          'Computer maintenance.',
          "Maintenance of the company's websites.",
          "The company's go-to person for technology.",
        ],
      },
      {
        role: 'Junior web developer',
        period: '01/2008 – 03/2010',
        company: 'Sala Assesors Informàtics',
        location: 'Mataró',
        tasks: [
          'Corporate and education websites built with in-house software.',
          'Several e-commerce sites built with EBD.',
          'Training, maintenance and feature development for SAGE business software.',
          'Migration of an in-store POS application from VB6 to .NET.',
        ],
      },
    ],
  },

  skills: {
    title: 'Skills',
    hint: 'Click a skill to see where I use it.',
    clear: 'Clear',
    projectsLabel: 'Projects',
    experienceLabel: 'Experience',
    jumpExperience: 'See in experience',
    development: 'Development',
    systems: 'Systems',
    management: 'Management',
    managementItems: ['Project management', 'Project analysis'],
  },
  education: {
    title: 'Education',
    items: [
      { period: '2024 – 2025', title: 'Advanced vocational diploma in Web Application Development (DAW)', center: 'IOC' },
      { period: '2004 – 2007', title: 'Advanced vocational diploma in Business Computing', center: 'Gesem' },
    ],
  },
  languages: {
    title: 'Languages',
    items: [
      { lang: 'Catalan', level: 'native' },
      { lang: 'Spanish', level: 'native' },
      { lang: 'English', level: 'B1' },
    ],
  },

  contact: {
    title: "Let's talk about your project",
    text: 'Have a web project in la Garrotxa or anywhere else? Write to me and we\'ll talk it over. <a href="/serveis">See what I can do for your business.</a>',
  },
};

export const home: Record<Lang, HomeText> = { ca, es, en };
