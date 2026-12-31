import type { Plugin } from 'vite';
import { SEO_GROUPS, SITE_URL, type SeoPage } from '../src/content/seo';

/**
 * Writes one HTML file per page plus sitemap.xml at build time.
 *
 * Cloudflare serves /rules from rules.html before it falls back to index.html,
 * so each page arrives with its own head and the app then runs as before.
 */

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Every language of a page lists all of them, itself included. */
function alternates(group: SeoPage[]): [string, string][] {
  if (group.length < 2) return [];
  return [
    ...group.map((p): [string, string] => [p.lang, SITE_URL + p.path]),
    ['x-default', SITE_URL + group[0].path],
  ];
}

function pageHtml(template: string, page: SeoPage, group: SeoPage[]): string {
  const swap = (html: string, pattern: RegExp, to: string) => {
    // A silent miss would ship a page that still claims to be the home page.
    if (!pattern.test(html)) throw new Error(`seo: ${pattern} not found in index.html`);
    return html.replace(pattern, () => to);
  };
  const url = SITE_URL + page.path;
  const title = escape(page.title);
  const description = escape(page.description);
  const links = alternates(group)
    .map(([lang, href]) => `\n    <link rel="alternate" hreflang="${lang}" href="${href}" />`)
    .join('');

  let html = swap(template, /<html lang="[^"]*">/, `<html lang="${page.lang}">`);
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
  html = swap(html, /<meta\s+name="description"[^>]*>/, `<meta name="description" content="${description}" />`);
  html = swap(html, /<meta\s+property="og:title"[^>]*>/, `<meta property="og:title" content="${title}" />`);
  html = swap(html, /<meta\s+property="og:description"[^>]*>/, `<meta property="og:description" content="${description}" />`);
  html = swap(html, /<meta\s+property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
  return swap(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />${links}`);
}

function sitemap(): string {
  const urls = SEO_GROUPS.flatMap((group) =>
    group.map((page) => {
      const links = alternates(group)
        .map(([lang, href]) => `\n    <xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`)
        .join('');
      return `  <url>\n    <loc>${SITE_URL}${page.path}</loc>${links}\n  </url>`;
    }),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
}

export function seoPages(): Plugin {
  return {
    name: 'airball-seo-pages',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const index = bundle['index.html'];
      if (!index || index.type !== 'asset') return;
      const template = String(index.source);
      for (const group of SEO_GROUPS) {
        for (const page of group) {
          const source = pageHtml(template, page, group);
          if (page.path === '/') index.source = source;
          else this.emitFile({ type: 'asset', fileName: `${page.path.slice(1)}.html`, source });
        }
      }
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap() });
    },
  };
}
