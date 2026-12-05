/**
 * /serveis texts (src/views/Serveis.astro), in page order. Addressed to companies: vós (Spanish: vosotros).
 *
 * Strings with markup (`<strong>`, `<a href="/…">`) are rendered as HTML: write links with the Catalan path,
 * the view localizes them. The Catalan object is the reference; `es` and `en` must have the same keys.
 */
import type { Lang } from '../index';

const ca = {
  // <head>: title, description and the JSON-LD
  meta: {
    title: 'Programador web sènior a Olot i la Garrotxa · Consultor per a pimes',
    description:
      "Programador web sènior a Olot i la Garrotxa. Assessorament tecnològic i aplicacions web a mida per a pimes, del primer consell a l'aplicació en marxa.",
    jobTitle: 'Programador web sènior freelance i consultor tecnològic',
    serviceName: 'Gerard Fortea — Programador web sènior i consultor tecnològic a la Garrotxa',
    /** knowsAbout: these, then the tech names, then `knowsAboutAfter`. */
    knowsAboutBefore: ['Programació web', "Desenvolupament d'aplicacions web"],
    knowsAboutAfter: ['Assessorament tecnològic', 'Digitalització de pimes'],
    catalogName: 'Serveis de programació i consultoria web',
    offers: [
      "Desenvolupament d'aplicacions web a mida",
      'Assessorament tecnològic per a pimes',
      'Manteniment i evolució de projectes web',
      'Digitalització de processos empresarials',
    ],
  },

  // Hero
  hero: {
    kicker: 'Programador web sènior freelance i consultor tecnològic',
    title: 'Programador web a la Garrotxa, per a pimes',
    intro:
      "Soc <strong>Gerard Fortea</strong>, <strong>programador web sènior freelance a la Garrotxa</strong> (Maià de Montcal) amb més de 15 anys d'experiència en programació i desenvolupament web. Ofereixo serveis d'<strong>assessorament tecnològic i desenvolupament d'aplicacions web a mida</strong> per a pimes de la Garrotxa, Olot i comarques veïnes.",
    ctaContact: 'Parlem del vostre projecte',
    ctaServices: 'Veure els serveis',
    /** Key facts next to the intro: [label, value]. */
    facts: [
      ['On', 'Maià de Montcal'],
      ['Zona', 'Olot i la Garrotxa'],
      ['Per a', 'Pimes i autònoms'],
      ['Experiència', 'Més de 15 anys'],
      ['Idiomes', 'Català, castellà, anglès'],
    ],
  },

  // #serveis: the four services
  services: {
    title: 'Què puc fer per la vostra empresa',
    text: "Quatre maneres de treballar junts, del primer consell a l'aplicació en marxa.",
    items: [
      {
        title: 'Desenvolupament web a mida',
        description:
          "Disseny i programació d'aplicacions web adaptades al vostre negoci: des de panells de gestió interna fins a plataformes orientades al client, amb tecnologies modernes i escalables.",
      },
      {
        title: 'Assessorament tecnològic',
        description:
          'Anàlisi de les vostres necessitats digitals i orientació en la tria de les solucions més adequades: tecnologies, eines, arquitectura de sistemes i proveïdors de serveis cloud.',
      },
      {
        title: 'Manteniment i evolució de projectes',
        description:
          "Suport tècnic continuat per a webs i aplicacions existents: correcció d'errors, implementació de noves funcionalitats i migració o modernització de tecnologies obsoletes.",
      },
      {
        title: 'Digitalització de processos',
        description:
          "Identificació i automatització de fluxos de treball manuals mitjançant solucions digitals a mida, millorant l'eficiència operativa i reduint errors a la vostra pime.",
      },
    ],
    examples:
      'Alguns exemples recents: la web del <a href="/casino-tortella">Casino de Tortellà</a>, la del <a href="/combat-glosa">Combat de Glosa</a> i la meva especialitat, les <a href="/#gestio">aplicacions de gestió a mida</a>.',
    askAbout: 'Consultar aquest servei',
    prefillPrefix: 'Hola Gerard, voldríem parlar sobre: ',
  },

  // #casos: 3 real mini case studies written in business terms
  cases: {
    title: 'Tres casos reals',
    text: 'Problemes concrets resolts amb programari a mida: del repte inicial al resultat en el dia a dia.',
    labels: {
      problem: 'El repte',
      solution: 'La solució',
      result: 'El resultat',
      seeProject: 'Veure el projecte',
      similarCase: 'Teniu un cas semblant?',
      prefillPrefix: 'Hola Gerard, tenim un cas semblant a: ',
    },
    items: [
      {
        context: 'Esdeveniment anual · Combat de Glosa',
        title: "Un panell perquè l'organització ho canviï tot sola",
        problem:
          "Cada edició canviaven el cartell, els colors, el programa i els formularis (dinar popular, inscripcions que abans anaven amb Google Forms i butlletí), i depenien d'algú tècnic per actualitzar la web.",
        solution:
          "Una sola aplicació web amb panell intern: l'equip tria els colors de cada edició, obre o tanca cada formulari per separat, gestiona estats i exporta les dades a CSV amb confirmacions automàtiques per correu.",
        result:
          "Autonomia completa any rere any, totes les reserves centralitzades en un sol lloc i una web que s'adapta sola a cada nou cartell.",
        href: '/combat-glosa',
      },
      {
        context: 'Entitat cultural · Casino de Tortellà',
        title: 'Una cartellera pensada per al mòbil i fàcil de mantenir',
        problem:
          "La web anterior no destacava els actes, carregava feixuga al mòbil —per on entra la majoria des d'enllaços compartits— i publicar activitats o espais demanava massa passos a gent no tècnica.",
        solution:
          "Redisseny centrat en el programa d'actes amb filtres per categoria i espai, formularis d'alta de soci i un backend propi amb assistents d'IA integrats per ajudar a redactar i ordenar el contingut.",
        result:
          "Qui hi entra sap de seguida què passa a l'entitat, les imatges pesen un 32% menys i l'equip manté l'agenda al dia en pocs minuts.",
        href: '/casino-tortella',
      },
      {
        context: 'Gestió interna · Pimes i equips',
        title: 'De fulls de càlcul repartits a una sola eina a mida',
        problem:
          "Equips que portaven reserves, alumnes, immobles o manteniment entre diversos Excels, correus i passos manuals, amb dades duplicades, errors repetits i poca visibilitat de l'estat real.",
        solution:
          "Aplicacions web de gestió dissenyades al voltant del seu flux de treball: permisos per rol, panells clars per a qui les fa servir cada dia i automatització de les tasques repetitives.",
        result:
          "Menys errors manuals, informació actualitzada en un únic punt i una eina pròpia que evoluciona amb l'empresa sense pagar per funcions que no feu servir.",
        href: '/#gestio',
      },
    ],
  },

  // Nearby: where and with what
  nearby: {
    title: 'Un programador a prop',
    text: 'Tant si necessiteu un <strong>programador web a Olot</strong> o a qualsevol municipi de la Garrotxa, com si cerqueu un consultor tecnològic extern de confiança per a la vostra empresa, puc ajudar-vos a digitalitzar processos, crear o millorar la vostra presència digital i prendre les millors decisions tecnològiques.',
    whereTitle: 'On treballo',
    areas: ['Olot', 'la Garrotxa', 'el Ripollès', 'la Selva', 'Girona', 'Catalunya'],
    stackTitle: 'Amb què treballo',
  },

  // Contact footer
  contact: {
    title: 'Parlem del vostre projecte',
    text: 'Sense compromís. Expliqueu-me el que necessiteu i us faré una proposta.',
  },
};

export type ServeisText = typeof ca;

const es: ServeisText = {
  meta: {
    title: 'Programador web sénior en Olot y la Garrotxa · Consultor para pymes',
    description:
      'Programador web sénior en Olot y la Garrotxa. Asesoramiento tecnológico y aplicaciones web a medida para pymes, del primer consejo a la aplicación en marcha.',
    jobTitle: 'Programador web sénior freelance y consultor tecnológico',
    serviceName: 'Gerard Fortea — Programador web sénior y consultor tecnológico en la Garrotxa',
    knowsAboutBefore: ['Programación web', 'Desarrollo de aplicaciones web'],
    knowsAboutAfter: ['Asesoramiento tecnológico', 'Digitalización de pymes'],
    catalogName: 'Servicios de programación y consultoría web',
    offers: [
      'Desarrollo de aplicaciones web a medida',
      'Asesoramiento tecnológico para pymes',
      'Mantenimiento y evolución de proyectos web',
      'Digitalización de procesos empresariales',
    ],
  },

  hero: {
    kicker: 'Programador web sénior freelance y consultor tecnológico',
    title: 'Programador web en la Garrotxa, para pymes',
    intro:
      'Soy <strong>Gerard Fortea</strong>, <strong>programador web sénior freelance en la Garrotxa</strong> (Maià de Montcal) con más de 15 años de experiencia en programación y desarrollo web. Ofrezco servicios de <strong>asesoramiento tecnológico y desarrollo de aplicaciones web a medida</strong> para pymes de la Garrotxa, Olot y comarcas vecinas.',
    ctaContact: 'Hablemos de vuestro proyecto',
    ctaServices: 'Ver los servicios',
    facts: [
      ['Dónde', 'Maià de Montcal'],
      ['Zona', 'Olot y la Garrotxa'],
      ['Para', 'Pymes y autónomos'],
      ['Experiencia', 'Más de 15 años'],
      ['Idiomas', 'Catalán, castellano, inglés'],
    ],
  },

  services: {
    title: 'Qué puedo hacer por vuestra empresa',
    text: 'Cuatro formas de trabajar juntos, del primer consejo a la aplicación en marcha.',
    items: [
      {
        title: 'Desarrollo web a medida',
        description:
          'Diseño y programación de aplicaciones web adaptadas a vuestro negocio: desde paneles de gestión interna hasta plataformas orientadas al cliente, con tecnologías modernas y escalables.',
      },
      {
        title: 'Asesoramiento tecnológico',
        description:
          'Análisis de vuestras necesidades digitales y orientación para elegir las soluciones más adecuadas: tecnologías, herramientas, arquitectura de sistemas y proveedores de servicios cloud.',
      },
      {
        title: 'Mantenimiento y evolución de proyectos',
        description:
          'Soporte técnico continuado para webs y aplicaciones existentes: corrección de errores, nuevas funcionalidades y migración o modernización de tecnologías obsoletas.',
      },
      {
        title: 'Digitalización de procesos',
        description:
          'Identificación y automatización de flujos de trabajo manuales con soluciones digitales a medida, para ganar eficiencia y reducir errores en vuestra pyme.',
      },
    ],
    examples:
      'Algunos ejemplos recientes: la web del <a href="/casino-tortella">Casino de Tortellà</a>, la del <a href="/combat-glosa">Combat de Glosa</a> y mi especialidad, las <a href="/#gestio">aplicaciones de gestión a medida</a>.',
    askAbout: 'Consultar este servicio',
    prefillPrefix: 'Hola Gerard, nos gustaría hablar sobre: ',
  },

  cases: {
    title: 'Tres casos reales',
    text: 'Problemas concretos resueltos con software a medida: del reto inicial al resultado en el día a día.',
    labels: {
      problem: 'El reto',
      solution: 'La solución',
      result: 'El resultado',
      seeProject: 'Ver el proyecto',
      similarCase: '¿Tenéis un caso parecido?',
      prefillPrefix: 'Hola Gerard, tenemos un caso parecido a: ',
    },
    items: [
      {
        context: 'Evento anual · Combat de Glosa',
        title: 'Un panel para que la organización lo cambie todo sola',
        problem:
          'Cada edición cambiaban el cartel, los colores, el programa y los formularios (comida popular, inscripciones que antes iban en Google Forms y boletín), y dependían de alguien técnico para actualizar la web.',
        solution:
          'Una sola aplicación web con panel interno: el equipo elige los colores de cada edición, abre o cierra cada formulario por separado, gestiona estados y exporta los datos a CSV con confirmaciones automáticas por correo.',
        result:
          'Autonomía completa año tras año, todas las reservas centralizadas en un único sitio y una web que se adapta sola a cada nuevo cartel.',
        href: '/combat-glosa',
      },
      {
        context: 'Entidad cultural · Casino de Tortellà',
        title: 'Una cartelera pensada para el móvil y fácil de mantener',
        problem:
          'La web anterior no destacaba los actos, cargaba pesada en el móvil —por donde entra la mayoría desde enlaces compartidos— y publicar actividades o espacios requería demasiados pasos a gente no técnica.',
        solution:
          'Rediseño centrado en el programa de actos con filtros por categoría y espacio, formularios de alta de socio y un backend propio con asistentes de IA integrados para ayudar a redactar y ordenar el contenido.',
        result:
          'Quien entra sabe enseguida qué pasa en la entidad, las imágenes pesan un 32% menos y el equipo mantiene la agenda al día en pocos minutos.',
        href: '/casino-tortella',
      },
      {
        context: 'Gestión interna · Pymes y equipos',
        title: 'De hojas de cálculo repartidas a una sola herramienta a medida',
        problem:
          'Equipos que llevaban reservas, alumnos, inmuebles o mantenimiento entre varios Excel, correos y pasos manuales, con datos duplicados, errores repetidos y poca visibilidad del estado real.',
        solution:
          'Aplicaciones web de gestión diseñadas alrededor de su flujo de trabajo: permisos por rol, paneles claros para quien las usa cada día y automatización de tareas repetitivas.',
        result:
          'Menos errores manuales, información actualizada en un único punto y una herramienta propia que evoluciona con la empresa sin pagar por funciones que no usáis.',
        href: '/#gestio',
      },
    ],
  },

  nearby: {
    title: 'Un programador cerca',
    text: 'Tanto si necesitáis un <strong>programador web en Olot</strong> o en cualquier municipio de la Garrotxa como si buscáis un consultor tecnológico externo de confianza para vuestra empresa, puedo ayudaros a digitalizar procesos, crear o mejorar vuestra presencia digital y tomar las mejores decisiones tecnológicas.',
    whereTitle: 'Dónde trabajo',
    areas: ['Olot', 'la Garrotxa', 'el Ripollès', 'la Selva', 'Girona', 'Cataluña'],
    stackTitle: 'Con qué trabajo',
  },

  contact: {
    title: 'Hablemos de vuestro proyecto',
    text: 'Sin compromiso. Contadme qué necesitáis y os haré una propuesta.',
  },
};

const en: ServeisText = {
  meta: {
    title: 'Senior web developer in Olot and la Garrotxa · Consultant for small businesses',
    description:
      'Senior web developer in Olot and la Garrotxa. Technology consulting and custom web applications for small businesses, from the first advice to the app up and running.',
    jobTitle: 'Freelance senior web developer and technology consultant',
    serviceName: 'Gerard Fortea — Senior web developer and technology consultant in la Garrotxa',
    knowsAboutBefore: ['Web programming', 'Web application development'],
    knowsAboutAfter: ['Technology consulting', 'Small business digitalization'],
    catalogName: 'Web development and consulting services',
    offers: [
      'Custom web application development',
      'Technology consulting for small businesses',
      'Web project maintenance and evolution',
      'Business process digitalization',
    ],
  },

  hero: {
    kicker: 'Freelance senior web developer and technology consultant',
    title: 'Web developer in la Garrotxa, for small businesses',
    intro:
      "I'm <strong>Gerard Fortea</strong>, a <strong>freelance senior web developer in la Garrotxa</strong> (Maià de Montcal) with over 15 years of experience in programming and web development. I offer <strong>technology consulting and custom web application development</strong> for small businesses in la Garrotxa, Olot and the surrounding area.",
    ctaContact: "Let's talk about your project",
    ctaServices: 'See the services',
    facts: [
      ['Where', 'Maià de Montcal'],
      ['Area', 'Olot and la Garrotxa'],
      ['For', 'Small businesses and freelancers'],
      ['Experience', 'Over 15 years'],
      ['Languages', 'Catalan, Spanish, English'],
    ],
  },

  services: {
    title: 'What I can do for your business',
    text: 'Four ways to work together, from the first advice to the app up and running.',
    items: [
      {
        title: 'Custom web development',
        description:
          'Design and development of web applications that fit your business: from internal management dashboards to customer-facing platforms, with modern, scalable technologies.',
      },
      {
        title: 'Technology consulting',
        description:
          'Analysis of your digital needs and guidance in choosing the right solutions: technologies, tools, system architecture and cloud service providers.',
      },
      {
        title: 'Project maintenance and evolution',
        description:
          'Ongoing technical support for existing websites and applications: bug fixes, new features and migration or modernization of outdated technologies.',
      },
      {
        title: 'Process digitalization',
        description:
          'Finding and automating manual workflows with custom digital solutions, so your business runs more efficiently and makes fewer errors.',
      },
    ],
    examples:
      'Some recent examples: the <a href="/casino-tortella">Casino de Tortellà</a> website, the <a href="/combat-glosa">Combat de Glosa</a> one and my specialty, <a href="/#gestio">custom business software</a>.',
    askAbout: 'Ask about this service',
    prefillPrefix: "Hi Gerard, we'd like to talk about: ",
  },

  cases: {
    title: 'Three real cases',
    text: 'Concrete problems solved with custom software: from the starting bottleneck to the day-to-day result.',
    labels: {
      problem: 'The challenge',
      solution: 'The solution',
      result: 'The result',
      seeProject: 'See the project',
      similarCase: 'Have a similar case?',
      prefillPrefix: 'Hi Gerard, we have a similar case to: ',
    },
    items: [
      {
        context: 'Annual event · Combat de Glosa',
        title: 'One dashboard so the organizers change everything themselves',
        problem:
          'Every edition changed the poster, colors, schedule and forms (community lunch, performer sign-ups previously on Google Forms, and newsletter), leaving the team dependent on a developer for every update.',
        solution:
          'A single web app with an internal dashboard: the team picks the edition palette, opens or closes each form independently, tracks statuses and exports entries to CSV with automatic confirmation emails.',
        result:
          'Full autonomy year after year, every booking centralized in one place and a site that repaints itself for each new edition.',
        href: '/combat-glosa',
      },
      {
        context: 'Cultural association · Casino de Tortellà',
        title: 'A mobile-first events calendar that stays easy to run',
        problem:
          'The previous site buried upcoming events, loaded slowly on phones — where most visitors arrive from shared links — and publishing activities or venues took too many steps for non-technical volunteers.',
        solution:
          'A program-first redesign with category and room filters, membership sign-up forms, and a custom back office with built-in AI assistants to help write and structure event listings.',
        result:
          'Visitors see what is on immediately, images weigh 32% less and the team keeps the listings current in minutes.',
        href: '/casino-tortella',
      },
      {
        context: 'Internal operations · Small businesses',
        title: 'From scattered spreadsheets to one custom tool',
        problem:
          'Teams tracking bookings, students, properties or maintenance across disconnected spreadsheets, emails and manual steps, leading to duplicate records, recurring mistakes and poor visibility.',
        solution:
          'Custom web management applications built around the real workflow: role-based access, clear dashboards for daily users and automation of repetitive tasks.',
        result:
          'Fewer manual errors, up-to-date data in one place and software you own that grows with the business without paying for unused features.',
        href: '/#gestio',
      },
    ],
  },

  nearby: {
    title: 'A developer nearby',
    text: 'Whether you need a <strong>web developer in Olot</strong> or anywhere else in la Garrotxa, or you are looking for a trusted outside technology consultant for your business, I can help you digitalize processes, build or improve your online presence and make the best technology decisions.',
    whereTitle: 'Where I work',
    areas: ['Olot', 'la Garrotxa', 'el Ripollès', 'la Selva', 'Girona', 'Catalonia'],
    stackTitle: 'What I work with',
  },

  contact: {
    title: "Let's talk about your project",
    text: "No strings attached. Tell me what you need and I'll send you a proposal.",
  },
};

export const serveis: Record<Lang, ServeisText> = { ca, es, en };
