/**
 * /apps page texts (src/views/Apps.astro), in page order. Voice: tu (Spanish: tú).
 *
 * The Catalan object is the reference; `es` and `en` must have the same keys.
 * Individual project summaries come from src/data/projects.ts.
 */
import type { Lang } from '../index';

const ca = {
  meta: {
    title: 'Apps i utilitats gratuïtes · Gerard Fortea',
    description:
      'Apps per a Mac i utilitats web gratuïtes de Gerard Fortea: Cançoners, generador SEPA, visor XML, Clientitos, Chordy, Ledly, Wallpy, Atajoly i Terminaly.',
    collectionName: 'Apps i utilitats de Gerard Fortea',
  },
  hero: {
    kicker: 'Projectes personals i eines obertes',
    title: 'Apps i utilitats',
    intro:
      'Eines que faig per resoldre problemes reals del dia a dia — per al Mac, per a programadors i per a qualsevol persona que necessiti alguna cosa concreta sense instal·lar res complicat.',
    ctaUtilities: 'Utilitats web',
    ctaApps: 'Apps i eines',
    facts: [
      ['Utilitats web', '2 eines gratuïtes al navegador'],
      ['Apps i eines', '7 apps per a Mac, Node.js i escriptori'],
      ['Privacitat', 'Sense registre ni rastrejadors'],
    ] as [string, string][],
  },
  utilities: {
    title: 'Utilitats web',
    text: 'Eines gratuïtes per a programadors i empreses. Tot passa al navegador, sense enviar dades a cap servidor.',
  },
  apps: {
    title: 'Apps i eines, per gust',
    text: "Per al Mac, l'iPad, Windows i el navegador. Codi obert o utilitats fetes a mida.",
  },
  contact: {
    title: 'Tens alguna idea o suggeriment?',
    text: 'Si trobes a faltar alguna funció en alguna app o necessites una eina interna a mida, escriu-me. <a href="/serveis">Mira també els serveis per a empreses.</a>',
  },
};

export type AppsText = typeof ca;

const es: AppsText = {
  meta: {
    title: 'Apps y utilidades gratuitas · Gerard Fortea',
    description:
      'Apps para Mac y utilidades web gratuitas de Gerard Fortea: Cançoners, generador SEPA, visor XML, Clientitos, Chordy, Ledly, Wallpy, Atajoly y Terminaly.',
    collectionName: 'Apps y utilidades de Gerard Fortea',
  },
  hero: {
    kicker: 'Proyectos personales y herramientas abiertas',
    title: 'Apps y utilidades',
    intro:
      'Herramientas que hago para resolver problemas reales del día a día — para Mac, para programadores y para cualquiera que necesite algo concreto sin complicaciones.',
    ctaUtilities: 'Utilidades web',
    ctaApps: 'Apps y herramientas',
    facts: [
      ['Utilidades web', '2 herramientas gratuitas en el navegador'],
      ['Apps y herramientas', '7 apps para Mac, Node.js y escritorio'],
      ['Privacidad', 'Sin registro ni rastreadores'],
    ],
  },
  utilities: {
    title: 'Utilidades web',
    text: 'Herramientas gratuitas para programadores y empresas. Todo pasa en el navegador, sin enviar datos a ningún servidor.',
  },
  apps: {
    title: 'Apps y herramientas, por gusto',
    text: 'Para Mac, iPad, Windows y el navegador. Código abierto o utilidades hechas a medida.',
  },
  contact: {
    title: '¿Tienes alguna idea o sugerencia?',
    text: 'Si echas de menos alguna función en una app o necesitas una herramienta interna a medida, escríbeme. <a href="/serveis">Mira también los servicios para empresas.</a>',
  },
};

const en: AppsText = {
  meta: {
    title: 'Free Apps & Utilities · Gerard Fortea',
    description:
      'Mac apps and free browser utilities by Gerard Fortea: Cançoners, SEPA generator, XML viewer, Clientitos, Chordy, Ledly, Wallpy, Atajoly and Terminaly.',
    collectionName: 'Apps and utilities by Gerard Fortea',
  },
  hero: {
    kicker: 'Personal projects and open tools',
    title: 'Apps and utilities',
    intro:
      'Tools I build to solve real everyday problems — for Mac, for developers, and for anyone who needs something focused without bloat.',
    ctaUtilities: 'Web utilities',
    ctaApps: 'Apps and tools',
    facts: [
      ['Web utilities', '2 free browser-only tools'],
      ['Apps & tools', '7 apps for Mac, Node.js & desktop'],
      ['Privacy', 'No sign-up, no trackers'],
    ],
  },
  utilities: {
    title: 'Web utilities',
    text: 'Free tools for developers and businesses. Everything runs locally in your browser.',
  },
  apps: {
    title: 'Apps and tools, just for fun',
    text: 'For Mac, iPad, Windows and the browser. Open source or purpose-built utilities.',
  },
  contact: {
    title: 'Have an idea or suggestion?',
    text: 'If you are missing a feature in one of these apps or need a custom internal tool, write to me. <a href="/serveis">See my services for businesses too.</a>',
  },
};

export const appsPage: Record<Lang, AppsText> = { ca, es, en };
