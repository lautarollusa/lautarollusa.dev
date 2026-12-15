import { l, type L, type Lang } from '../i18n/ui';

/**
 * Lista cerrada de tecnologías. Un proyecto solo puede usar ids de acá:
 * si escribís mal uno, el build falla. Para agregar una tecnología nueva,
 * sumala a este objeto (y su logo en skill-icons.ts, si tiene).
 * El label es un texto o, si cambia según el idioma, { en, es, ca }.
 */
export const TECH = {
  // Lenguajes
  csharp: { label: 'C#', cat: 'lang' },
  typescript: { label: 'TypeScript', cat: 'lang' },
  javascript: { label: 'JavaScript', cat: 'lang' },
  python: { label: 'Python', cat: 'lang' },
  java: { label: 'Java', cat: 'lang' },
  php: { label: 'PHP', cat: 'lang' },
  sql: { label: 'SQL', cat: 'lang' },
  go: { label: 'Go', cat: 'lang' },
  dart: { label: 'Dart', cat: 'lang' },

  // Backend
  dotnet: { label: '.NET', cat: 'backend' },
  nodejs: { label: 'Node.js', cat: 'backend' },
  nestjs: { label: 'NestJS', cat: 'backend' },
  laravel: { label: 'Laravel', cat: 'backend' },
  springboot: { label: 'Spring Boot', cat: 'backend' },
  django: { label: 'Django', cat: 'backend' },
  fastapi: { label: 'FastAPI', cat: 'backend' },
  typeorm: { label: 'TypeORM', cat: 'backend' },
  rest: { label: 'REST APIs', cat: 'backend' },
  websockets: { label: 'WebSockets', cat: 'backend' },
  tcpudp: { label: 'TCP/UDP', cat: 'backend' },
  oauth: { label: 'OAuth 2.0 / OIDC', cat: 'backend' },
  jwt: { label: 'JWT', cat: 'backend' },
  mstest: { label: 'MSTest', cat: 'backend' },

  // Frontend
  react: { label: 'React', cat: 'frontend' },
  nextjs: { label: 'Next.js', cat: 'frontend' },
  angular: { label: 'Angular', cat: 'frontend' },
  astro: { label: 'Astro', cat: 'frontend' },
  blazor: { label: 'Blazor', cat: 'frontend' },
  tailwind: { label: 'Tailwind CSS', cat: 'frontend' },
  vue: { label: 'Vue', cat: 'frontend' },
  nuxt: { label: 'Nuxt', cat: 'frontend' },
  qwik: { label: 'Qwik', cat: 'frontend' },

  // Mobile
  flutter: { label: 'Flutter', cat: 'mobile' },
  reactnative: { label: 'React Native (Expo)', cat: 'mobile' },

  // Datos
  sqlserver: { label: 'SQL Server', cat: 'data' },
  postgresql: { label: 'PostgreSQL', cat: 'data' },
  mysql: { label: 'MySQL', cat: 'data' },
  mongodb: { label: 'MongoDB', cat: 'data' },

  // Cloud / DevOps
  azure: { label: 'Azure', cat: 'cloud' },
  adf: { label: 'Azure Data Factory', cat: 'cloud' },
  azfunctions: { label: 'Azure Functions', cat: 'cloud' },
  aws: { label: 'AWS', cat: 'cloud' },
  s3: { label: 'S3', cat: 'cloud' },
  cloudflare: { label: 'Cloudflare', cat: 'cloud' },
  docker: { label: 'Docker', cat: 'devops' },
  terraform: { label: 'Terraform', cat: 'devops' },
  githubactions: { label: 'GitHub Actions', cat: 'devops' },
  cicd: { label: 'CI/CD', cat: 'devops' },
  linux: { label: 'Linux', cat: 'devops' },
  windowsserver: { label: 'Windows Server', cat: 'devops' },

  // IA
  mcp: { label: 'MCP', cat: 'ai' },
  agents: { label: { en: 'AI agents (LangGraph)', es: 'Agentes (LangGraph)', ca: 'Agents (LangGraph)' }, cat: 'ai' },
  rag: { label: 'RAG', cat: 'ai' },
  llmapis: { label: { en: 'LLM APIs (Claude, Gemini)', es: 'APIs de LLM (Claude, Gemini)', ca: 'APIs de LLM (Claude, Gemini)' }, cat: 'ai' },
  n8n: { label: 'n8n', cat: 'ai' },

  // Arquitectura y prácticas
  solid: { label: 'SOLID', cat: 'practice' },
  patterns: { label: { en: 'Design patterns', es: 'Patrones de diseño', ca: 'Patrons de disseny' }, cat: 'practice' },
  hexagonal: { label: { en: 'Hexagonal architecture', es: 'Arquitectura hexagonal', ca: 'Arquitectura hexagonal' }, cat: 'practice' },
  mvc: { label: 'MVC', cat: 'practice' },
  microservices: { label: { en: 'Microservices', es: 'Microservicios', ca: 'Microserveis' }, cat: 'practice' },
  apigateway: { label: 'API Gateway', cat: 'practice' },
  testing: { label: { en: 'Unit & e2e testing', es: 'Testing unitario y e2e', ca: 'Testing unitari i e2e' }, cat: 'practice' },
  concurrency: { label: { en: 'Concurrency', es: 'Concurrencia', ca: 'Concurrència' }, cat: 'practice' },
  kafka: { label: 'Kafka', cat: 'practice' },
} as const satisfies Record<string, { label: string | L; cat: string }>;

export type TechId = keyof typeof TECH;
export const TECH_IDS = Object.keys(TECH) as [TechId, ...TechId[]];

/** Nombre de una tecnología en el idioma de la página. */
export function techLabel(id: TechId, lang: Lang): string {
  const label: string | L = TECH[id].label;
  return typeof label === 'string' ? label : l(label, lang)!;
}

export const PROJECT_TYPES = ['backend', 'frontend', 'fullstack', 'mobile', 'devops'] as const;
export type ProjectType = (typeof PROJECT_TYPES)[number];
