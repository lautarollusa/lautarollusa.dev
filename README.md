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

### Stack

Los grupos del stack están en `SKILLS` (`src/data/profile.ts`) y los usan el "Sobre mí" de los dos diseños y el CV. `cv: true` marca los grupos que van en el CV. Los logos del diseño editorial salen de `simple-icons` en `src/data/skill-icons.ts`. Las marcas que no están ahí (C#, Java, SQL Server, Azure, AWS) llevan una sigla en un recuadro o un ícono propio. Para algo que estás aprendiendo, sumalo a `LEARNING` y aparece con la marca "aprendiendo".

## Filtros

Tipo: alcanza con que coincida uno. Stack: el proyecto tiene que tener todas las tecnologías elegidas. Los chips que darían 0 resultados se deshabilitan. El estado queda en la URL, así que podés mandar un link ya filtrado:

`lautarollusa.dev/en?stack=dotnet,azure`

## Deploy

`.github/workflows/deploy.yml` corre `astro check` y el build en cada push/PR, y despliega a Cloudflare Pages en `main`. Necesita los secrets `CLOUDFLARE_API_TOKEN` y `CLOUDFLARE_ACCOUNT_ID`. `.dev` exige HTTPS (HSTS preload); Cloudflare Pages lo da solo.

## Dos diseños

| Diseño | Rutas | Home | CSS |
|---|---|---|---|
| Original | `/`, `/es/`, `/ca/` | `HomePage.astro` (barra lateral) | `styles/classic.css` |
| Editorial | `/v2`, `/es/v2`, `/ca/v2` | `EditorialHome.astro` (portada, scroll) | `styles/editorial.css` |

El botón "Cambiar diseño" (`DesignSwitch.astro`) está en la barra lateral del original y en la barra de arriba del editorial. Cada home guarda su diseño en `localStorage.design`. El CV y los casos de estudio se muestran con el último diseño que se vio y sus links de "volver" (`data-home`) llevan a ese home. `/v2` va con `noindex` y queda fuera del sitemap, para que Google indexe un solo home.

En el editorial, desde 1100 px de ancho, hay una barra fija a la izquierda con GitHub, LinkedIn y mail (`SocialRail.astro`). Para sumar otra red, agregá un `<li>` ahí y el link en `SITE.contact`.

Las reglas de cada diseño cuelgan de `html[data-design]` dentro de `:where()`, así no le ganan a los estilos de los componentes. `styles/global.css` tiene solo lo que comparten los dos.

## Movimiento

Solo en el diseño editorial. Sin librerías: `src/scripts/motion.ts` calcula cuánto avanzó cada sección en el scroll y lo deja en la variable CSS `--p` (de 0 a 1). El CSS usa `var(--p)` para mover, escalar o desenfocar.

| Atributo | `--p` |
|---|---|
| `data-progress="exit"` | 0 arriba de todo, 1 cuando la sección salió por arriba (portada) |
| `data-progress="through"` | 0 cuando asoma por abajo, 1 cuando se fue por arriba (franjas, código, contacto) |
| `data-progress="pin"` | 0 a 1 mientras la sección queda fija (proyectos destacados, solo en escritorio) |

Los títulos, tarjetas y pasos entran con fade y blur al aparecer. Al cambiar de idioma la página sale con blur y la nueva entra igual (`Controls.astro` + `Base.astro` + `global.css`). Con "reducir movimiento" activado en el sistema no se anima nada, y sin JavaScript todo se ve estático.

Los textos de la portada, las franjas, "Legacy → Modern" y el contacto están en `src/data/home.ts`.

## Ilustraciones

Las ciudades son SVG propios en `src/components/Skyline.astro`. Si querés una foto, ponela en `public/img/` y reemplazá el SVG por un `<img>`. Usá una foto tuya o con licencia libre (Unsplash, Wikimedia Commons).
