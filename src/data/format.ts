import type { Lang } from '../i18n/ui';

export function monthYear(ym: string, lang: Lang): string {
  const [y, m] = ym.split('-').map(Number);
  const s = new Intl.DateTimeFormat(lang, { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(y, (m || 1) - 1, 1)),
  );
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function period(start: string, end: string | undefined, lang: Lang, present: string): string {
  // Para rangos de años completos (freelance) se muestran solo los años.
  if (start.endsWith('-01') && end?.endsWith('-12')) return `${start.slice(0, 4)} — ${end.slice(0, 4)}`;
  return `${monthYear(start, lang)} — ${end ? monthYear(end, lang) : present}`;
}
