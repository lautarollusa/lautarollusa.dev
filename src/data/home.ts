import type { L, LList } from '../i18n/ui';

/** Textos de la portada. Lo que es igual en los tres idiomas va como string. */
export const HERO = {
  display: ['Software', 'Developer'],
  pills: ['Fullstack', 'Backend', 'DevOps'],
  open: { en: 'Open to work', es: 'Disponible', ca: 'Disponible' } satisfies L,
  tagline: {
    en: 'Software that holds up in production: backends, web apps and the cloud they run on.',
    es: 'Software que aguanta en producción: backends, apps web y la nube donde corren.',
    ca: 'Software que aguanta en producció: backends, apps web i el núvol on corren.',
  } satisfies L,
  legacy: {
    en: 'Rewriting legacy code into modern, faster systems.',
    es: 'Reescribo código legacy en sistemas modernos y más rápidos.',
    ca: 'Reescric codi legacy en sistemes moderns i més ràpids.',
  } satisfies L,
  freelance: {
    en: 'Open for freelance / full-time',
    es: 'Disponible para freelance / full-time',
    ca: 'Disponible per a freelance / full-time',
  } satisfies L,
  based: { en: 'Based in Buenos Aires, AR', es: 'Desde Buenos Aires, AR', ca: 'Des de Buenos Aires, AR' } satisfies L,
  note: {
    en: 'Integrations, cloud and legacy rewrites. Remote, UTC−3.',
    es: 'Integraciones, cloud y reescritura de legacy. Remoto, UTC−3.',
    ca: 'Integracions, cloud i reescriptura de legacy. Remot, UTC−3.',
  } satisfies L,
  portfolio: { en: '2026 Portfolio', es: 'Portfolio 2026', ca: 'Portfoli 2026' } satisfies L,
  cta: { en: 'Selected work', es: 'Proyectos destacados', ca: 'Projectes destacats' } satisfies L,
  credit: { en: 'Design & code by Lautaro', es: 'Diseño y código: Lautaro', ca: 'Disseny i codi: Lautaro' } satisfies L,
};

/** Las dos franjas que se desplazan con el scroll, en sentidos opuestos. */
export const MARQUEE: LList[] = [
  {
    en: ['Backend', 'Integrations', 'Cloud', 'DevOps', 'APIs'],
    es: ['Backend', 'Integraciones', 'Cloud', 'DevOps', 'APIs'],
    ca: ['Backend', 'Integracions', 'Cloud', 'DevOps', 'APIs'],
  },
  {
    en: ['Legacy → Modern', 'Rewrites', 'Optimization', 'Migrations'],
    es: ['Legacy → Moderno', 'Reescrituras', 'Optimización', 'Migraciones'],
    ca: ['Legacy → Modern', 'Reescriptures', 'Optimització', 'Migracions'],
  },
];

export const MODERNIZE = {
  title: { en: 'Legacy → Modern', es: 'Legacy → Moderno', ca: 'Legacy → Modern' } satisfies L,
  lead: {
    en: 'Old code that still has to work every day: I rewrite it, upgrade it and make it faster, without stopping production.',
    es: 'Código viejo que tiene que seguir funcionando todos los días: lo reescribo, lo actualizo y lo hago más rápido, sin frenar producción.',
    ca: 'Codi antic que ha de continuar funcionant cada dia: el reescric, l’actualitzo i el faig més ràpid, sense aturar producció.',
  } satisfies L,
  before: { en: 'Before', es: 'Antes', ca: 'Abans' } satisfies L,
  after: { en: 'After', es: 'Después', ca: 'Després' } satisfies L,
  steps: [
    {
      title: { en: 'Audit', es: 'Diagnóstico', ca: 'Diagnosi' },
      text: {
        en: 'Read the code, the logs and the data. Measure what is slow and what breaks before touching anything.',
        es: 'Leo el código, los logs y los datos. Mido qué es lento y qué se rompe antes de tocar nada.',
        ca: 'Llegeixo el codi, els logs i les dades. Mesuro què és lent i què es trenca abans de tocar res.',
      },
    },
    {
      title: { en: 'Rewrite', es: 'Reescritura', ca: 'Reescriptura' },
      text: {
        en: 'Move it to supported versions and current stacks piece by piece, keeping the protocols and data other systems depend on.',
        es: 'Lo paso a versiones con soporte y stacks actuales por partes, respetando los protocolos y datos de los que dependen otros sistemas.',
        ca: 'El passo a versions amb suport i stacks actuals per parts, respectant els protocols i les dades de què depenen altres sistemes.',
      },
    },
    {
      title: { en: 'Optimize', es: 'Optimización', ca: 'Optimització' },
      text: {
        en: 'Cut response and delivery times, add tests and monitoring, and leave it documented for whoever comes next.',
        es: 'Bajo tiempos de respuesta y de entrega, sumo tests y monitoreo, y lo dejo documentado para quien venga después.',
        ca: 'Redueixo temps de resposta i de lliurament, hi afegeixo tests i monitoratge, i el deixo documentat per a qui vingui després.',
      },
    },
  ] satisfies { title: L; text: L }[],
  proof: { en: 'Done in production', es: 'Hecho en producción', ca: 'Fet en producció' } satisfies L,
  /** Casos de estudio que lo respaldan (ids de src/content/projects). */
  proofIds: ['tls-incident', 'azure-migration', 'telematics-gateways'],
};

export const CONTACT = {
  title: { en: 'Let’s work', es: 'Hablemos', ca: 'Parlem' } satisfies L,
  lead: {
    en: 'Open for freelance and full-time roles. The fastest way is email.',
    es: 'Disponible para freelance y full-time. Lo más rápido es por mail.',
    ca: 'Disponible per a freelance i full-time. El més ràpid és per correu.',
  } satisfies L,
};
