/** /llms.txt — a plain-text summary of the site for AI assistants and answer engines. */
import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { courses, formatFee } from '../data/courses';

export const GET: APIRoute = () => {
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `- Address: ${site.address.street}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}, ${site.address.countryName}`,
    `- Phone: ${site.phone}`,
    `- Email: ${site.email}`,
    `- Hours: ${site.hours.label} (${site.hours.closed})`,
    `- Google rating: ${site.rating.value}/5 from ${site.rating.count} reviews`,
    '',
    '## Courses',
    ...courses.map((c) => `- [${c.title}](${site.url}/${c.slug}/): ${c.duration}, ${c.level}, fee ${formatFee(c.fee)}. ${c.summary}`),
    '',
    '## Pages',
    `- [All courses](${site.url}/courses/)`,
    `- [About us](${site.url}/about-us/)`,
    `- [Contact](${site.url}/contact-us/)`,
    `- [Data Science Institute in Haldwani](${site.url}/top-data-science-training-institute-in-haldwani/)`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
