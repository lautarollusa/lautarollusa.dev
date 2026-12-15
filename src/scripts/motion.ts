/**
 * Efectos de scroll sin librerías.
 *
 * - [data-progress="exit"]    --p va de 0 (arriba de todo) a 1 (cuando el elemento salió por arriba).
 * - [data-progress="through"] --p va de 0 (asoma por abajo) a 1 (se fue por arriba).
 * - [data-progress="pin"]     --p va de 0 a 1 mientras su hijo sticky está fijo en pantalla.
 * El CSS usa var(--p) para mover, escalar o recortar. Con "reducir movimiento" no se calcula nada.
 *
 * - [data-showcase]  proyectos destacados: el scroll elige cuál se ve (solo en escritorio).
 * - .reveal          aparece con fade + blur cuando entra en pantalla.
 * - [data-clock]     hora de Buenos Aires.
 */

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const pad = (n: number) => String(n).padStart(2, '0');

/** Lo que entra con fade al scrollear. Se marca acá para que sin JS todo se vea igual. */
const REVEAL = '[data-reveal], .section-title, .cards > li, .edu > li, .skills > div';

let teardown: (() => void) | undefined;

function init() {
  teardown?.();
  const offs: (() => void)[] = [];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const pinMq = matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)');

  // ---- progreso por scroll ----
  const tracked = Array.from(document.querySelectorAll<HTMLElement>('[data-progress]'));
  const showcase = document.querySelector<HTMLElement>('[data-showcase]');
  const scItems = showcase ? Array.from(showcase.querySelectorAll<HTMLElement>('[data-sc-item]')) : [];
  const scIndex = showcase?.querySelector<HTMLElement>('[data-sc-index]');
  const topbar = document.querySelector<HTMLElement>('[data-topbar]');
  let active = -1;
  let raf = 0;

  const setActive = (i: number) => {
    active = i;
    scItems.forEach((it, j) => it.toggleAttribute('data-active', j === i));
    if (scIndex) scIndex.textContent = pad(i + 1);
  };
  if (scItems.length) setActive(0);

  const update = () => {
    raf = 0;
    topbar?.toggleAttribute('data-scrolled', scrollY > 8);
    if (reduce.matches) return;
    const vh = innerHeight;
    for (const el of tracked) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -vh || r.top > vh * 2) continue;
      const mode = el.dataset.progress;
      const p =
        mode === 'exit'
          ? clamp(-r.top / Math.max(1, r.height))
          : mode === 'pin'
            ? clamp(-r.top / Math.max(1, r.height - vh))
            : clamp((vh - r.top) / (vh + r.height));
      el.style.setProperty('--p', p.toFixed(4));
      if (el === showcase && pinMq.matches && scItems.length) {
        const i = Math.min(scItems.length - 1, Math.floor(p * scItems.length));
        if (i !== active) setActive(i);
      }
    }
  };
  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  offs.push(() => {
    removeEventListener('scroll', onScroll);
    removeEventListener('resize', onScroll);
    cancelAnimationFrame(raf);
  });
  update();

  // ---- aparición al entrar en pantalla ----
  if (!reduce.matches && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    document.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
      // Lo que ya está a la vista al cargar no se esconde.
      if (el.getBoundingClientRect().top < innerHeight * 0.9) return;
      el.classList.add('reveal');
      io.observe(el);
    });
    offs.push(() => io.disconnect());
  }

  // ---- reloj ----
  const clock = document.querySelector<HTMLElement>('[data-clock]');
  if (clock) {
    const fmt = new Intl.DateTimeFormat(root.lang || 'en', {
      timeZone: 'America/Argentina/Buenos_Aires',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const tick = () => (clock.textContent = fmt.format(new Date()).replace('.', ''));
    tick();
    const id = setInterval(tick, 15_000);
    offs.push(() => clearInterval(id));
  }

  teardown = () => offs.forEach((f) => f());
}

document.addEventListener('astro:page-load', init);
document.addEventListener('astro:before-swap', () => teardown?.());
