import type { L, LList } from '../i18n/ui';
import type { TechId } from './tech';

export type Job = {
  company: string;
  url?: string;
  role: L;
  /** 'YYYY-MM'. Sin `end` = actualidad. */
  start: string;
  end?: string;
  place: L;
  bullets: LList;
  stack: TechId[];
};

export const EXPERIENCE: Job[] = [
  {
    company: 'Powerfleet',
    url: 'https://www.powerfleet.com',
    role: {
      en: 'Software Engineer (contractor)',
      es: 'Software Engineer (contractor)',
      ca: 'Software Engineer (contractor)',
    },
    start: '2025-02',
    place: { en: 'Remote', es: 'Remoto', ca: 'Remot' },
    bullets: {
      en: [
        'Build and maintain C#/.NET gateways that take vehicle telematics data and deliver it to each client in its own protocol (TCP, UDP, JSON/HTTP), for logistics, energy and public-sector clients.',
        'Migrated SQL Server databases and internal applications to Azure. Deploy apps and APIs there and built ingestion pipelines with Azure Data Factory and Azure Functions.',
        'Brought a legacy production gateway back after Auth0 retired TLS 1.2 CBC cipher suites, including rolling back a registry change that had taken SQL Server down.',
        'Internal tools built with Blazor.',
      ],
      es: [
        'Desarrollo y mantengo gateways en C#/.NET que reciben datos telemáticos de vehículos y los entregan a cada cliente en su propio protocolo (TCP, UDP, JSON/HTTP), para clientes de logística, energía y sector público.',
        'Migré bases SQL Server y aplicaciones internas a Azure. Despliego ahí apps y APIs, y armé pipelines de ingesta con Azure Data Factory y Azure Functions.',
        'Recuperé un gateway legacy en producción cuando Auth0 retiró los cipher suites CBC de TLS 1.2, incluido el rollback de un cambio de registro que había tirado SQL Server.',
        'Herramientas internas hechas con Blazor.',
      ],
      ca: [
        'Desenvolupo i mantinc gateways en C#/.NET que reben dades telemàtiques de vehicles i les lliuren a cada client en el seu propi protocol (TCP, UDP, JSON/HTTP), per a clients de logística, energia i sector públic.',
        'Vaig migrar bases de dades SQL Server i aplicacions internes a Azure. Hi desplego apps i APIs, i vaig muntar pipelines d’ingesta amb Azure Data Factory i Azure Functions.',
        'Vaig recuperar un gateway antic en producció quan Auth0 va retirar els cipher suites CBC de TLS 1.2, inclòs el rollback d’un canvi de registre que havia fet caure SQL Server.',
        'Eines internes fetes amb Blazor.',
      ],
    },
    stack: ['csharp', 'dotnet', 'azure', 'adf', 'azfunctions', 'sqlserver', 'blazor', 'windowsserver'],
  },
  {
    company: 'Valyser',
    role: {
      en: 'Software Engineer (part-time)',
      es: 'Software Engineer (part-time)',
      ca: 'Software Engineer (part-time)',
    },
    start: '2026-05',
    place: { en: 'Remote', es: 'Remoto', ca: 'Remot' },
    bullets: {
      en: [
        'Backend for heat-exchanger maintenance worksheets at industrial plants, used from tablets on site: NestJS, TypeORM and PostgreSQL, with S3 storage and Excel reports generated from the data.',
        'Infrastructure defined with Terraform and deployed to a cloud VPS. A Node agent syncs the plant’s Windows shared folders to the cloud.',
      ],
      es: [
        'Backend para las planillas de mantenimiento de intercambiadores de calor en plantas industriales, que se usan desde tablets en planta: NestJS, TypeORM y PostgreSQL, con almacenamiento S3 y reportes Excel generados a partir de los datos.',
        'Infraestructura definida con Terraform y desplegada en un VPS. Un agente en Node sincroniza las carpetas compartidas de Windows de la planta con la nube.',
      ],
      ca: [
        'Backend per als fulls de manteniment d’intercanviadors de calor en plantes industrials, que es fan servir des de tauletes a la planta: NestJS, TypeORM i PostgreSQL, amb emmagatzematge S3 i informes Excel generats a partir de les dades.',
        'Infraestructura definida amb Terraform i desplegada en un VPS. Un agent en Node sincronitza les carpetes compartides de Windows de la planta amb el núvol.',
      ],
    },
    stack: ['nestjs', 'typescript', 'typeorm', 'postgresql', 's3', 'terraform', 'nodejs', 'linux'],
  },
  {
    company: 'Enlace Urbano',
    url: 'https://www.enlace-urbano.org',
    role: {
      en: 'Web Developer (paid project)',
      es: 'Web Developer (proyecto remunerado)',
      ca: 'Web Developer (projecte remunerat)',
    },
    start: '2023-02',
    end: '2023-04',
    place: { en: 'Barcelona, Spain', es: 'Barcelona, España', ca: 'Barcelona' },
    bullets: {
      en: [
        'Paid final project of the Factoría F5 bootcamp: a web application in React and TypeScript for Enlace Urbano, a nonprofit that works on housing and informal settlements in Chile and Latin America.',
      ],
      es: [
        'Proyecto final remunerado del bootcamp de Factoría F5: una aplicación web en React y TypeScript para Enlace Urbano, una ONG que trabaja en vivienda y asentamientos informales en Chile y Latinoamérica.',
      ],
      ca: [
        'Projecte final remunerat del bootcamp de Factoría F5: una aplicació web en React i TypeScript per a Enlace Urbano, una ONG que treballa en habitatge i assentaments informals a Xile i Llatinoamèrica.',
      ],
    },
    stack: ['react', 'typescript', 'javascript'],
  },
  {
    company: 'Freelance',
    // Incluye la pasantía en el Sanatorio Modelo de Quilmes (ver bullets).
    role: { en: 'Developer', es: 'Developer', ca: 'Developer' },
    start: '2018-01',
    end: '2021-12',
    place: { en: 'Buenos Aires, Argentina', es: 'Buenos Aires, Argentina', ca: 'Buenos Aires, Argentina' },
    bullets: {
      en: [
        'Desktop app for a pharmacy and a management system for a gym, built for small businesses in Java and PHP/JavaScript.',
        'Internship at Sanatorio Modelo de Quilmes: database development and reporting.',
      ],
      es: [
        'App de escritorio para una farmacia y sistema de gestión para un gimnasio, en Java y PHP/JavaScript.',
        'Pasantía en el Sanatorio Modelo de Quilmes: desarrollo y reportes de base de datos.',
      ],
      ca: [
        'App d’escriptori per a una farmàcia i sistema de gestió per a un gimnàs, en Java i PHP/JavaScript.',
        'Pràctiques al Sanatorio Modelo de Quilmes: desenvolupament i informes de base de dades.',
      ],
    },
    stack: ['java', 'php', 'javascript', 'sql'],
  },
];

export const SUMMARY: L = {
  en: 'Software engineer writing code professionally since 2018. Today I build integration gateways in C#/.NET, backends in Node.js/NestJS and the Azure side that runs them: database migrations, deployments and data pipelines. I usually work solo or in very small teams, so I’m used to taking a system from requirements to production and keeping it running. I’m putting more of my time into infrastructure: Docker, Terraform, CI/CD and AWS.',
  es: 'Desarrollador de software profesional desde 2018. Hoy hago gateways de integración en C#/.NET, backends en Node.js/NestJS y la parte de Azure que los sostiene: migraciones de bases, despliegues y pipelines de datos. Suelo trabajar solo o en equipos muy chicos, así que estoy acostumbrado a llevar un sistema desde los requisitos hasta producción y mantenerlo andando. Le estoy dedicando cada vez más tiempo a la infraestructura: Docker, Terraform, CI/CD y AWS.',
  ca: 'Desenvolupador de programari professional des del 2018. Avui faig gateways d’integració en C#/.NET, backends en Node.js/NestJS i la part d’Azure que els sosté: migracions de bases de dades, desplegaments i pipelines de dades. Acostumo a treballar sol o en equips molt petits, així que estic acostumat a portar un sistema des dels requisits fins a producció i mantenir-lo en marxa. Cada cop dedico més temps a la infraestructura: Docker, Terraform, CI/CD i AWS.',
};

export const ABOUT: LList = {
  en: [
    'I started building desktop and web apps for small businesses in Buenos Aires, trained as a full-stack developer at Factoría F5 in Barcelona, and now work on integrations and cloud for telematics and industrial clients.',
    'The work I enjoy most sits between systems: taking data out of one platform, translating it and making sure it arrives, every time. That’s pulled me toward the infrastructure side, which is where I’m investing now.',
  ],
  es: [
    'Empecé haciendo apps de escritorio y web para comercios en Buenos Aires, me formé como desarrollador full stack en Factoría F5 (Barcelona) y hoy me dedico a integraciones y cloud para clientes de telemática e industria.',
    'Lo que más disfruto está entre sistemas: sacar datos de una plataforma, traducirlos y asegurarme de que lleguen, siempre. Eso me fue llevando hacia la infraestructura, que es donde estoy invirtiendo ahora.',
  ],
  ca: [
    'Vaig començar fent apps d’escriptori i web per a comerços a Buenos Aires, em vaig formar com a desenvolupador full stack a Factoría F5 (Barcelona) i avui em dedico a integracions i cloud per a clients de telemàtica i indústria.',
    'El que més m’agrada és el que passa entre sistemes: treure dades d’una plataforma, traduir-les i assegurar-me que arribin, sempre. Això m’ha anat portant cap a la infraestructura, que és on estic invertint ara.',
  ],
};

export type Edu = { title: L; org: string; year?: string; note?: L };

export const EDUCATION: Edu[] = [
  {
    title: {
      en: 'Diploma: DevOps Tools Engineer',
      es: 'Diplomatura: DevOps Tools Engineer',
      ca: 'Diplomatura: DevOps Tools Engineer',
    },
    org: 'UTN · Facultad Regional Delta',
    year: '2026',
  },
  {
    title: {
      en: 'Diploma: Python from basic to advanced for AI',
      es: 'Diplomatura: Dominando Python, de básico a avanzado para IA',
      ca: 'Diplomatura: Python, de bàsic a avançat per a IA',
    },
    org: 'UTN · Facultad Regional Delta',
    year: '2026',
  },
  {
    title: {
      en: 'Full Stack Web Development bootcamp (850 h)',
      es: 'Bootcamp de Desarrollo Web Full Stack (850 h)',
      ca: 'Bootcamp de Desenvolupament Web Full Stack (850 h)',
    },
    org: 'Factoría F5 · Barcelona',
    note: {
      en: 'Alongside the course, I helped classmates who were starting from zero.',
      es: 'Además de cursar, ayudaba a compañeros que empezaban desde cero.',
      ca: 'A més de fer el curs, ajudava companys que començaven de zero.',
    },
  },
  {
    title: {
      en: 'University degree coursework (over 80% completed)',
      es: 'Licenciatura (más del 80 % de la carrera aprobado)',
      ca: 'Grau universitari (més del 80 % aprovat)',
    },
    org: 'Universidad Nacional de Quilmes',
  },
];

/** `url`: link de verificación del certificado, si lo tiene. */
export type Cert = { name: L; issuer: string; year?: string; url?: string };

export const CERTIFICATIONS: Cert[] = [
  {
    name: {
      en: 'EF SET English Certificate: C2 Proficient (71/100)',
      es: 'EF SET English Certificate: C2 Proficient (71/100)',
      ca: 'EF SET English Certificate: C2 Proficient (71/100)',
    },
    issuer: 'EF Education First',
    year: '2023',
    url: 'https://cert.efset.org/NhKhrd',
  },
  {
    name: { en: 'Crash Course on Python', es: 'Crash Course on Python', ca: 'Crash Course on Python' },
    issuer: 'Google · Coursera',
    year: '2023',
  },
  {
    name: {
      en: 'Web Application Development with Node.js',
      es: 'Desarrollo de Aplicaciones Web – Node.js',
      ca: 'Desenvolupament d’Aplicacions Web amb Node.js',
    },
    issuer: 'Talento Tech',
  },
];

export const LANGUAGES: { name: L; level: L }[] = [
  { name: { en: 'Spanish', es: 'Español', ca: 'Castellà' }, level: { en: 'Native', es: 'Nativo', ca: 'Nadiu' } },
  { name: { en: 'English', es: 'Inglés', ca: 'Anglès' }, level: { en: 'C2', es: 'C2', ca: 'C2' } },
  { name: { en: 'Catalan', es: 'Catalán', ca: 'Català' }, level: { en: 'A2', es: 'A2', ca: 'A2' } },
];

/**
 * Stack, agrupado. Lo usan el "Sobre mí" de los dos diseños y el CV.
 * cv: false = no va en el CV (para que entre en menos páginas).
 * plain: true = sin logos (conceptos, no productos).
 */
export const SKILLS: { group: L; items: TechId[]; cv?: boolean; plain?: boolean }[] = [
  {
    group: { en: 'Languages', es: 'Lenguajes', ca: 'Llenguatges' },
    items: ['csharp', 'typescript', 'javascript', 'python', 'java', 'php', 'sql', 'go', 'dart'],
    cv: true,
  },
  {
    group: { en: 'Backend', es: 'Backend', ca: 'Backend' },
    items: ['dotnet', 'nodejs', 'nestjs', 'laravel', 'springboot', 'django', 'fastapi', 'typeorm', 'rest', 'websockets', 'tcpudp', 'oauth', 'jwt'],
    cv: true,
  },
  {
    group: { en: 'Frontend', es: 'Frontend', ca: 'Frontend' },
    items: ['react', 'nextjs', 'angular', 'astro', 'blazor', 'tailwind', 'vue', 'nuxt', 'qwik'],
    cv: true,
  },
  { group: { en: 'Mobile', es: 'Mobile', ca: 'Mòbil' }, items: ['flutter', 'reactnative'] },
  {
    group: { en: 'Databases', es: 'Bases de datos', ca: 'Bases de dades' },
    items: ['sqlserver', 'postgresql', 'mysql', 'mongodb'],
    cv: true,
  },
  {
    group: { en: 'Cloud & DevOps', es: 'Cloud y DevOps', ca: 'Cloud i DevOps' },
    items: ['azure', 'aws', 'cloudflare', 'docker', 'terraform', 'githubactions', 'linux'],
    cv: true,
  },
  { group: { en: 'AI', es: 'IA', ca: 'IA' }, items: ['mcp', 'agents', 'rag', 'llmapis', 'n8n'] },
  {
    group: { en: 'Architecture & practices', es: 'Arquitectura y prácticas', ca: 'Arquitectura i pràctiques' },
    items: ['solid', 'patterns', 'hexagonal', 'mvc', 'microservices', 'apigateway', 'testing', 'concurrency', 'kafka'],
    plain: true,
  },
];

/** Tecnologías que estás aprendiendo: se muestran con una marca para no sobrevender. */
export const LEARNING: TechId[] = ['aws'];
export const LEARNING_LABEL: L = { en: 'learning', es: 'aprendiendo', ca: 'aprenent' };
