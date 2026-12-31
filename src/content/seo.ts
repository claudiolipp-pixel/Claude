/**
 * WHAT SEARCH ENGINES SEE.
 *
 * One list, used three times: the build writes a real HTML file per page with
 * its own title, description and canonical, the build writes sitemap.xml from
 * the same entries, and the app reads the canonical and the starting language
 * from here. So a page cannot be in the sitemap and still call itself the home
 * page, which is what every page did when they all shared one index.html.
 *
 * vite.config.ts imports this file, so it must not import anything itself.
 *
 * The German paths open in German for a visitor who has not chosen a language.
 * Google's crawler asks for English and stores nothing, so without them it
 * would never see a word of the German site.
 */

export const SITE_URL = 'https://airball.at';

export interface SeoPage {
  path: string;
  lang: 'en' | 'de';
  title: string;
  description: string;
  /** Other addresses that show this same page. */
  aliases?: string[];
}

/** Each group is one page in its languages; they point at each other. */
export const SEO_GROUPS: SeoPage[][] = [
  [
    {
      path: '/',
      lang: 'en',
      title: 'AIRBALL — Anywhere Is An Arena',
      description:
        'The portable rebound sport. One inflatable court, one backpack, three contacts. Real sport, wherever you stand. Born in Graz, Austria.',
    },
    {
      path: '/de',
      lang: 'de',
      title: 'AIRBALL — Anywhere Is An Arena',
      description:
        'Der tragbare Rebound-Sport. Ein aufblasbarer Court, ein Rucksack, drei Kontakte. Echter Sport, egal wo du gerade stehst. Aus Graz, Österreich.',
    },
  ],
  [
    {
      path: '/rules',
      lang: 'en',
      title: 'Rules — AIRBALL',
      description:
        'The official AIRBALL rules with illustrations: serve, three touches, valid returns, scoring and the modes Only Foot, Full Body and Padel. No referee needed.',
    },
    {
      path: '/regeln',
      lang: 'de',
      title: 'Regelwerk — AIRBALL',
      description:
        'Das offizielle AIRBALL Regelwerk mit Illustrationen: Aufschlag, drei Kontakte, Rückschlag, Punkte und die Modi Only Foot, Full Body und Padel. Ohne Schiedsrichter.',
      aliases: ['/regelwerk'],
    },
  ],
  [
    {
      path: '/guide',
      lang: 'en',
      title: 'Manual & safety — AIRBALL',
      description:
        'Set up and play safely with the AIRBALLER: quick start, safety rules, when to stop, and what to do about damage.',
      aliases: ['/manual'],
    },
    {
      path: '/anleitung',
      lang: 'de',
      title: 'Anleitung & Sicherheit — AIRBALL',
      description:
        'Den AIRBALLER sicher aufbauen und spielen: Schnellstart, Sicherheitsregeln, wann du sofort stoppst und was bei Schäden zu tun ist.',
    },
  ],
  [
    {
      path: '/imprint',
      lang: 'en',
      title: 'Imprint — AIRBALL',
      description: 'Imprint and contact details of AIRBALL GmbH, Graz, Austria.',
    },
  ],
  [
    {
      path: '/privacy',
      lang: 'en',
      title: 'Privacy — AIRBALL',
      description: 'How airball.at handles personal data.',
    },
  ],
];

/** The page a path shows, tolerating a trailing slash. */
export function seoPageForPath(pathname: string): SeoPage | undefined {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return SEO_GROUPS.flat().find((p) => p.path === clean || p.aliases?.includes(clean));
}
