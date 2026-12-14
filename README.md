# lautarollusa.dev

Portfolio personal en Astro. Estático, sin framework de UI, tres idiomas.

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # tipos + validación del contenido
npm run build    # genera dist/
```

## Rutas

| Ruta | Qué es |
|---|---|
| `/` | Inglés. Si el visitante nunca eligió idioma, redirige a `/es/` o `/ca/` según el idioma del navegador. |
| `/en` | Link para mandar a recruiters en inglés: fuerza inglés aunque el navegador esté en español. |
| `/es/`, `/ca/` | Español y catalán. Nunca redirigen. |
| `/cv`, `/es/cv`, `/ca/cv` | CV imprimible generado con los mismos datos. "Descargar PDF" abre el diálogo de impresión. |
| `/projects/<slug>` | Caso de estudio (también bajo `/es/` y `/ca/`). |

La elección de idioma en el selector se guarda en `localStorage`.

## Región: Europa vs. resto

Un script en el `<head>` decide la región antes del primer pintado (sin IP, sin servidor):

- `eu` si la página es `/ca/`, si la zona horaria del navegador es `Europe/*` o Canarias, o si el navegador tiene `ca`, `es-ES`, `eu` o `gl`.
- `global` en cualquier otro caso.

Con `eu`: arriba de todo aparece el recuadro de permiso de trabajo en la UE, la experiencia va antes que los proyectos y la ilustración es Barcelona (en `/es/`).
Con `global`: se ve la línea de ubicación (Buenos Aires, UTC−3, remoto/contractor) y los proyectos van primero.

Para forzarla al mandar un link: `?region=eu` o `?region=global` (dura la sesión). Ejemplo: `lautarollusa.dev/es/?region=eu`.

## Agregar un proyecto

Creá `src/content/projects/<slug>.md` solo con frontmatter:

```yaml
---
title:
  en: My project
  es: Mi proyecto        # opcional, si falta se usa el inglés
  ca: El meu projecte    # opcional
summary:
  en: One or two sentences.
type: [backend, devops]          # backend | frontend | fullstack | mobile | devops
stack: [nestjs, postgresql, docker]  # ids de src/data/tech.ts
year: "2026"
order: 10          # menor = más arriba. El portfolio tiene 99.
featured: true     # aparece en el CV
private: false     # true = trabajo de cliente, sin código
inProgress: false
repo: https://github.com/lautarollusa/...
demo: https://...
caseStudy:         # opcional: si está, la tarjeta abre /projects/<slug>
  context: { en: "..." }
  role: { en: "..." }
  approach: { en: ["...", "..."] }
  outcome: { en: "..." }
---
```

Si usás una tecnología que no está en `src/data/tech.ts`, el build falla: agregala ahí primero. Así no terminás con "Nestjs" y "NestJS" como dos filtros distintos.

## Filtros

Tipo: alcanza con que coincida uno. Stack: el proyecto tiene que tener todas las tecnologías elegidas. Los chips que darían 0 resultados se deshabilitan. El estado queda en la URL, así que podés mandar un link ya filtrado:

`lautarollusa.dev/en?stack=dotnet,azure`

## Deploy

`.github/workflows/deploy.yml` corre `astro check` y el build en cada push/PR, y despliega a Cloudflare Pages en `main`. Necesita los secrets `CLOUDFLARE_API_TOKEN` y `CLOUDFLARE_ACCOUNT_ID`. `.dev` exige HTTPS (HSTS preload); Cloudflare Pages lo da solo.

## Ilustraciones

Las ciudades son SVG propios en `src/components/Skyline.astro`. Si querés una foto, ponela en `public/img/` y reemplazá el SVG por un `<img>`. Usá una foto tuya o con licencia libre (Unsplash, Wikimedia Commons).
