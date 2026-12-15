/**
 * Íconos del stack ("Sobre mí" del diseño editorial). Se resuelven al compilar:
 * no suman JavaScript a la página.
 *
 * - brand: logo de simple-icons (CC0) con su color de marca.
 * - glyph: ícono de línea propio, para conceptos (REST, WebSockets...).
 * - text: sigla en un recuadro, para marcas que no están en simple-icons
 *   porque pidieron que las saquen (Microsoft, Oracle, Amazon).
 */
import {
  siAngular,
  siAstro,
  siBlazor,
  siCloudflare,
  siDart,
  siDjango,
  siDocker,
  siDotnet,
  siFastapi,
  siFlutter,
  siGithubactions,
  siGo,
  siJavascript,
  siJsonwebtokens,
  siLanggraph,
  siLaravel,
  siLinux,
  siModelcontextprotocol,
  siMongodb,
  siMysql,
  siN8n,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siNuxt,
  siPhp,
  siPostgresql,
  siPython,
  siQwik,
  siReact,
  siSpringboot,
  siTailwindcss,
  siTerraform,
  siTypeorm,
  siTypescript,
  siVuedotjs,
} from 'simple-icons';
import type { TechId } from './tech';

/**
 * mono: el color de marca es casi negro y se pinta con el color del texto.
 * lift: es oscuro y en tema oscuro se aclara para que se lea.
 */
export type Tone = 'brand' | 'lift' | 'mono';
export type SkillIcon =
  | { kind: 'brand'; path: string; hex: string; tone: Tone }
  | { kind: 'glyph'; d: string }
  | { kind: 'text'; text: string; hex: string };

function luminance(hex: string): number {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function brand(icon: { path: string; hex: string }): SkillIcon {
  const lum = luminance(icon.hex);
  return { kind: 'brand', path: icon.path, hex: icon.hex, tone: lum < 0.03 ? 'mono' : lum < 0.2 ? 'lift' : 'brand' };
}

const GLYPH = {
  braces: 'M8 4C6 4 5 5 5 7v2c0 1.5-1 3-2 3 1 0 2 1.5 2 3v2c0 2 1 3 3 3M16 4c2 0 3 1 3 3v2c0 1.5 1 3 2 3-1 0-2 1.5-2 3v2c0 2-1 3-3 3',
  arrows: 'M4 8h15m0 0-3.5-3.5M19 8l-3.5 3.5M20 16H5m0 0 3.5-3.5M5 16l3.5 3.5',
  network: 'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4',
  key: 'M13.4 10.6 4 20m3-3 2 2m1.5-4.5 2 2M20 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  search: 'M14 3H6v18h6M14 3l4 4h-4zM18 7v3M17 17m-3 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0M19.2 19.2 21 21',
  spark: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3ZM18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z',
  database: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
};

export const SKILL_ICONS: Partial<Record<TechId, SkillIcon>> = {
  // Lenguajes
  csharp: { kind: 'text', text: 'C#', hex: '9B4F96' },
  typescript: brand(siTypescript),
  javascript: brand(siJavascript),
  python: brand(siPython),
  java: { kind: 'text', text: 'Java', hex: 'E76F00' },
  php: brand(siPhp),
  sql: { kind: 'text', text: 'SQL', hex: '336791' },
  go: brand(siGo),
  dart: brand(siDart),

  // Backend
  dotnet: brand(siDotnet),
  nodejs: brand(siNodedotjs),
  nestjs: brand(siNestjs),
  laravel: brand(siLaravel),
  springboot: brand(siSpringboot),
  django: brand(siDjango),
  fastapi: brand(siFastapi),
  typeorm: brand(siTypeorm),
  rest: { kind: 'glyph', d: GLYPH.braces },
  websockets: { kind: 'glyph', d: GLYPH.arrows },
  tcpudp: { kind: 'glyph', d: GLYPH.network },
  oauth: { kind: 'glyph', d: GLYPH.key },
  jwt: brand(siJsonwebtokens),

  // Frontend
  react: brand(siReact),
  nextjs: brand(siNextdotjs),
  angular: brand(siAngular),
  astro: brand(siAstro),
  blazor: brand(siBlazor),
  tailwind: brand(siTailwindcss),
  vue: brand(siVuedotjs),
  nuxt: brand(siNuxt),
  qwik: brand(siQwik),

  // Mobile
  flutter: brand(siFlutter),
  reactnative: brand(siReact),

  // Datos
  sqlserver: { kind: 'glyph', d: GLYPH.database },
  postgresql: brand(siPostgresql),
  mysql: brand(siMysql),
  mongodb: brand(siMongodb),

  // Cloud / DevOps
  azure: { kind: 'text', text: 'Az', hex: '0078D4' },
  aws: { kind: 'text', text: 'aws', hex: 'FF9900' },
  cloudflare: brand(siCloudflare),
  docker: brand(siDocker),
  terraform: brand(siTerraform),
  githubactions: brand(siGithubactions),
  linux: brand(siLinux),

  // IA
  mcp: brand(siModelcontextprotocol),
  agents: brand(siLanggraph),
  rag: { kind: 'glyph', d: GLYPH.search },
  llmapis: { kind: 'glyph', d: GLYPH.spark },
  n8n: brand(siN8n),
};
