/**
 * Lista cerrada de tecnologías. Un proyecto solo puede usar ids de acá:
 * si escribís mal uno, el build falla. Para agregar una tecnología nueva,
 * sumala a este objeto.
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

  // Backend
  dotnet: { label: '.NET', cat: 'backend' },
  nodejs: { label: 'Node.js', cat: 'backend' },
  nestjs: { label: 'NestJS', cat: 'backend' },
  typeorm: { label: 'TypeORM', cat: 'backend' },
  springboot: { label: 'Spring Boot', cat: 'backend' },
  tcpudp: { label: 'TCP/UDP', cat: 'backend' },
  oauth: { label: 'OAuth 2.0 / OIDC', cat: 'backend' },
  mcp: { label: 'MCP', cat: 'backend' },
  mstest: { label: 'MSTest', cat: 'backend' },

  // Frontend
  react: { label: 'React', cat: 'frontend' },
  astro: { label: 'Astro', cat: 'frontend' },
  blazor: { label: 'Blazor', cat: 'frontend' },
  angular: { label: 'Angular', cat: 'frontend' },

  // Datos
  postgresql: { label: 'PostgreSQL', cat: 'data' },
  sqlserver: { label: 'SQL Server', cat: 'data' },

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
} as const;

export type TechId = keyof typeof TECH;
export const TECH_IDS = Object.keys(TECH) as [TechId, ...TechId[]];

export const PROJECT_TYPES = ['backend', 'frontend', 'fullstack', 'mobile', 'devops'] as const;
export type ProjectType = (typeof PROJECT_TYPES)[number];
