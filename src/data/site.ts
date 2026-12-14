import type { L } from '../i18n/ui';

/**
 * Datos personales: rol, textos de cabecera, permiso de trabajo y contacto.
 */
export const SITE = {
  url: 'https://lautarollusa.dev',
  name: 'Lautaro Llusa',

  role: {
    en: 'Software Engineer · Backend, integrations & cloud',
    es: 'Software Engineer · Backend, integraciones y cloud',
    ca: 'Software Engineer · Backend, integracions i cloud',
  } satisfies L,

  tagline: {
    en: 'I build the systems that move data between companies: integration gateways, APIs and the cloud pipelines that keep them running.',
    es: 'Construyo los sistemas que mueven datos entre empresas: gateways de integración, APIs y los pipelines en la nube que los mantienen funcionando.',
    ca: 'Construeixo els sistemes que mouen dades entre empreses: gateways d’integració, APIs i els pipelines al núvol que els mantenen en marxa.',
  } satisfies L,

  /** Lo que ve alguien fuera de Europa (EE.UU., LatAm). */
  location: {
    en: 'Buenos Aires, Argentina · UTC−3 · Open to remote and contractor roles',
    es: 'Buenos Aires, Argentina · UTC−3 · Disponible para remoto y contractor',
    ca: 'Buenos Aires, Argentina · UTC−3 · Disponible per a remot i contractor',
  } satisfies L,

  /** Lo que ve alguien desde Europa. Va arriba de todo. */
  workAuth: {
    title: {
      en: 'EU work authorization',
      es: 'Permiso de trabajo en la UE',
      ca: 'Permís de treball a la UE',
    } satisfies L,
    lines: {
      en: [
        'Spanish citizen with an EU passport. No visa or sponsorship needed.',
        'Currently based in Buenos Aires, Argentina. Available for remote work.',
        'Already lived and worked in Barcelona (2022–2024).',
      ],
      es: [
        'Ciudadano español con pasaporte de la UE. No necesito visado ni patrocinio.',
        'Hoy vivo en Buenos Aires (Argentina). Disponible para trabajar en remoto.',
        'Ya viví y trabajé en Barcelona (2022–2024).',
      ],
      ca: [
        'Ciutadà espanyol amb passaport de la UE. No necessito visat ni patrocini.',
        'Ara visc a Buenos Aires (Argentina). Disponible per treballar en remot.',
        'Ja vaig viure i treballar a Barcelona (2022–2024).',
      ],
    },
  },

  contact: {
    email: 'llusa.lautaro@gmail.com',
    github: 'https://github.com/lautarollusa',
    linkedin: 'https://www.linkedin.com/in/lautaro-llusa/',
  },

  /** Ilustración de ciudad por idioma. Podés cambiarla por una foto en /public/img. */
  city: {
    en: 'buenos-aires',
    es: 'auto', // Barcelona si lo ven desde Europa, Buenos Aires si no
    ca: 'barcelona',
  } as const satisfies Record<string, 'barcelona' | 'buenos-aires' | 'auto'>,
};
