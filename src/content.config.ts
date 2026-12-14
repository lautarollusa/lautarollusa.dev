import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TECH_IDS, PROJECT_TYPES } from './data/tech';

const text = z.object({ en: z.string(), es: z.string().optional(), ca: z.string().optional() });
const list = z.object({ en: z.array(z.string()), es: z.array(z.string()).optional(), ca: z.array(z.string()).optional() });

const projects = defineCollection({
  // Un archivo .md por proyecto. Todo va en el frontmatter; el cuerpo se ignora.
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: text,
    summary: text,
    /** Uno o más: backend, frontend, fullstack, mobile, devops */
    type: z.array(z.enum(PROJECT_TYPES)).min(1),
    /** Ids de src/data/tech.ts. Un id mal escrito rompe el build. */
    stack: z.array(z.enum(TECH_IDS)).min(1),
    /** Año o rango, tal cual se muestra: "2025", "2024–2026" */
    year: z.string(),
    /** Orden en la lista (menor = más arriba). El portfolio va al final. */
    order: z.number().default(50),
    featured: z.boolean().default(false),
    /** Trabajo de cliente: sin código público, se muestra como caso de estudio. */
    private: z.boolean().default(false),
    inProgress: z.boolean().default(false),
    draft: z.boolean().default(false),
    repo: z.url().optional(),
    demo: z.url().optional(),
    /** Caso de estudio (opcional). Si existe, la tarjeta enlaza a /projects/<slug>. */
    caseStudy: z
      .object({
        context: text,
        role: text,
        approach: list,
        outcome: text.optional(),
      })
      .optional(),
  }),
});

export const collections = { projects };
