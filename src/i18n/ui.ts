export const LOCALES = ['en', 'es', 'ca'] as const;
export type Lang = (typeof LOCALES)[number];
export const DEFAULT_LANG: Lang = 'en';

export const LANG_LABEL: Record<Lang, string> = { en: 'EN', es: 'ES', ca: 'CA' };
export const LANG_NAME: Record<Lang, string> = { en: 'English', es: 'Español', ca: 'Català' };
export const OG_LOCALE: Record<Lang, string> = { en: 'en_US', es: 'es_ES', ca: 'ca_ES' };

/** Texto traducible. `en` es obligatorio; si falta `es` o `ca`, se usa el inglés. */
export type L = { en: string; es?: string; ca?: string };
export type LList = { en: string[]; es?: string[]; ca?: string[] };

export function l<T>(value: { en: T; es?: T; ca?: T } | undefined, lang: Lang): T | undefined {
  if (!value) return undefined;
  return value[lang] ?? value.en;
}

/** Prefijo de ruta: '' para inglés, '/es' o '/ca' para el resto. */
export const prefix = (lang: Lang) => (lang === DEFAULT_LANG ? '' : `/${lang}`);

/** Construye una ruta localizada. path sin barra inicial: '', 'cv', 'projects/foo'. */
export function localePath(lang: Lang, path = ''): string {
  const p = path.replace(/^\/+|\/+$/g, '');
  const base = prefix(lang);
  if (!p) return `${base}/`;
  return `${base}/${p}`;
}

export const ui = {
  en: {
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.about': 'About',
    'cta.cv': 'Résumé',
    'cta.contact': 'Contact',
    'theme.light': 'Light theme',
    'theme.dark': 'Dark theme',
    'theme.system': 'Use system theme',
    'lang.switch': 'Change language',
    'projects.title': 'Projects',
    'projects.filter.type': 'Type',
    'projects.filter.stack': 'Stack',
    'projects.filter.clear': 'Clear filters',
    'projects.filter.more': 'More',
    'projects.filter.less': 'Less',
    'projects.showing': 'Showing {n} of {total}',
    'projects.empty': 'No project matches all of those filters.',
    'projects.private': 'Private · case study',
    'projects.inProgress': 'In progress',
    'projects.caseStudy': 'Read the case study',
    'projects.repo': 'Code',
    'projects.demo': 'Live',
    'type.backend': 'Backend',
    'type.frontend': 'Frontend',
    'type.fullstack': 'Full stack',
    'type.mobile': 'Mobile',
    'type.devops': 'DevOps / Cloud',
    'experience.title': 'Experience',
    'experience.present': 'Present',
    'experience.cvLink': 'View full résumé',
    'about.title': 'About',
    'about.education': 'Education',
    'about.certs': 'Certifications',
    'about.languages': 'Languages',
    'about.stack': 'Stack',
    'case.context': 'Context',
    'case.role': 'My role',
    'case.approach': 'What I did',
    'case.outcome': 'Result',
    'case.stack': 'Stack',
    'case.back': 'All projects',
    'case.confidential': 'Client names and source code are confidential. Happy to go deeper in an interview.',
    'cv.download': 'Download PDF',
    'cv.back': 'Back to site',
    'cv.summary': 'Summary',
    'cv.experience': 'Experience',
    'cv.projects': 'Selected projects',
    'cv.skills': 'Skills',
    'cv.education': 'Education',
    'cv.certs': 'Certifications',
    'cv.languages': 'Languages',
    'footer.built': 'Built with Astro. Layout inspired by Brittany Chiang.',
    'footer.builtEditorial': 'Built with Astro. Design inspired by romancaseres.cloud.',
    'design.switch': 'Switch design',
    'skip': 'Skip to content',
    '404.title': 'Page not found',
    '404.back': 'Go home',
  },
  es: {
    'nav.projects': 'Proyectos',
    'nav.experience': 'Experiencia',
    'nav.about': 'Sobre mí',
    'cta.cv': 'CV',
    'cta.contact': 'Contacto',
    'theme.light': 'Tema claro',
    'theme.dark': 'Tema oscuro',
    'theme.system': 'Usar el tema del sistema',
    'lang.switch': 'Cambiar idioma',
    'projects.title': 'Proyectos',
    'projects.filter.type': 'Tipo',
    'projects.filter.stack': 'Stack',
    'projects.filter.clear': 'Quitar filtros',
    'projects.filter.more': 'Más',
    'projects.filter.less': 'Menos',
    'projects.showing': 'Mostrando {n} de {total}',
    'projects.empty': 'Ningún proyecto cumple todos esos filtros.',
    'projects.private': 'Privado · caso de estudio',
    'projects.inProgress': 'En curso',
    'projects.caseStudy': 'Ver el caso de estudio',
    'projects.repo': 'Código',
    'projects.demo': 'Demo',
    'type.backend': 'Backend',
    'type.frontend': 'Frontend',
    'type.fullstack': 'Full stack',
    'type.mobile': 'Mobile',
    'type.devops': 'DevOps / Cloud',
    'experience.title': 'Experiencia',
    'experience.present': 'Actualidad',
    'experience.cvLink': 'Ver el CV completo',
    'about.title': 'Sobre mí',
    'about.education': 'Formación',
    'about.certs': 'Certificaciones',
    'about.languages': 'Idiomas',
    'about.stack': 'Stack',
    'case.context': 'Contexto',
    'case.role': 'Mi rol',
    'case.approach': 'Qué hice',
    'case.outcome': 'Resultado',
    'case.stack': 'Stack',
    'case.back': 'Todos los proyectos',
    'case.confidential': 'Los nombres de los clientes y el código son confidenciales. Puedo dar más detalle en una entrevista.',
    'cv.download': 'Descargar PDF',
    'cv.back': 'Volver al sitio',
    'cv.summary': 'Perfil',
    'cv.experience': 'Experiencia',
    'cv.projects': 'Proyectos destacados',
    'cv.skills': 'Habilidades',
    'cv.education': 'Formación',
    'cv.certs': 'Certificaciones',
    'cv.languages': 'Idiomas',
    'footer.built': 'Hecho con Astro. Diseño inspirado en Brittany Chiang.',
    'footer.builtEditorial': 'Hecho con Astro. Diseño inspirado en romancaseres.cloud.',
    'design.switch': 'Cambiar diseño',
    'skip': 'Ir al contenido',
    '404.title': 'Página no encontrada',
    '404.back': 'Ir al inicio',
  },
  ca: {
    'nav.projects': 'Projectes',
    'nav.experience': 'Experiència',
    'nav.about': 'Sobre mi',
    'cta.cv': 'CV',
    'cta.contact': 'Contacte',
    'theme.light': 'Tema clar',
    'theme.dark': 'Tema fosc',
    'theme.system': 'Fer servir el tema del sistema',
    'lang.switch': 'Canviar d’idioma',
    'projects.title': 'Projectes',
    'projects.filter.type': 'Tipus',
    'projects.filter.stack': 'Stack',
    'projects.filter.clear': 'Treure filtres',
    'projects.filter.more': 'Més',
    'projects.filter.less': 'Menys',
    'projects.showing': 'Se’n mostren {n} de {total}',
    'projects.empty': 'Cap projecte no compleix tots aquests filtres.',
    'projects.private': 'Privat · cas d’estudi',
    'projects.inProgress': 'En curs',
    'projects.caseStudy': 'Veure el cas d’estudi',
    'projects.repo': 'Codi',
    'projects.demo': 'Demo',
    'type.backend': 'Backend',
    'type.frontend': 'Frontend',
    'type.fullstack': 'Full stack',
    'type.mobile': 'Mòbil',
    'type.devops': 'DevOps / Cloud',
    'experience.title': 'Experiència',
    'experience.present': 'Actualitat',
    'experience.cvLink': 'Veure el CV complet',
    'about.title': 'Sobre mi',
    'about.education': 'Formació',
    'about.certs': 'Certificacions',
    'about.languages': 'Idiomes',
    'about.stack': 'Stack',
    'case.context': 'Context',
    'case.role': 'El meu rol',
    'case.approach': 'Què vaig fer',
    'case.outcome': 'Resultat',
    'case.stack': 'Stack',
    'case.back': 'Tots els projectes',
    'case.confidential': 'Els noms dels clients i el codi són confidencials. En puc donar més detalls en una entrevista.',
    'cv.download': 'Descarregar PDF',
    'cv.back': 'Tornar al web',
    'cv.summary': 'Perfil',
    'cv.experience': 'Experiència',
    'cv.projects': 'Projectes destacats',
    'cv.skills': 'Habilitats',
    'cv.education': 'Formació',
    'cv.certs': 'Certificacions',
    'cv.languages': 'Idiomes',
    'footer.built': 'Fet amb Astro. Disseny inspirat en Brittany Chiang.',
    'footer.builtEditorial': 'Fet amb Astro. Disseny inspirat en romancaseres.cloud.',
    'design.switch': 'Canviar disseny',
    'skip': 'Anar al contingut',
    '404.title': 'Pàgina no trobada',
    '404.back': 'Anar a l’inici',
  },
} as const;

export type UiKey = keyof (typeof ui)['en'];

export function useT(lang: Lang) {
  return (key: UiKey, vars?: Record<string, string | number>) => {
    let s: string = (ui[lang] as Record<string, string>)[key] ?? ui.en[key];
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
    return s;
  };
}
