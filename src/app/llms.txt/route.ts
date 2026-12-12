import { SITE, SITE_URL } from '@/lib/site';
import SEO from '@/seo/routes.json';
import { FAQ, GROUPS, POLICIES, SERVICES } from '@/seo/facts';

// /llms.txt (llmstxt.org): a plain summary of the studio for AI assistants and answer engines, built from the same
// facts as the pages (src/seo/facts.ts, routes.json, site.ts), so it can't say anything the site doesn't (2026-12-11).
export const dynamic = 'force-static';

export function GET() {
  const u = (p: string) => `${SITE_URL}${p}`;
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SEO.routes['/'].description}`,
    '',
    `${SITE.name} is ${SITE.owner}'s private studio (${SITE.role.toLowerCase()}) at ${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.postalCode}. Appointments only. Lash appointments book online through Square; every permanent makeup service starts with a free consultation, in person or by phone.`,
    '',
    `- Phone and text: ${SITE.phone}`,
    `- Email: ${SITE.email}`,
    `- Book lashes online: ${SITE.booking}`,
    `- Instagram: ${SITE.instagram}`,
    '',
    '## Pages',
    '',
    ...(Object.entries(SEO.routes) as [string, { title: string; description: string }][]).map(
      ([p, r]) => `- [${r.title.replace(/ \| .*$/, '')}](${u(p === '/' ? '/' : p)}): ${r.description}`,
    ),
    '',
    '## Services',
    '',
    ...GROUPS.flatMap((g) => [
      `### ${g.name}`,
      '',
      g.about,
      '',
      ...SERVICES.filter((s) => s.group === g.id).map((s) => `- [${s.name}](${u('/services')}#${s.id}): ${s.about}`),
      '',
    ]),
    '## Questions',
    '',
    ...FAQ.flatMap(({ q, a }) => [`### ${q}`, '', a, '']),
    '## Policies',
    '',
    ...POLICIES.map(({ name, text }) => `- ${name}: ${text}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
