/**
 * schema.org JSON-LD builders.
 * Every page emits one @graph containing the Organization + WebSite (shared, referenced by @id)
 * plus page-specific nodes (WebPage, BreadcrumbList, Course, FAQPage, ItemList…).
 */
import { site } from '../data/site';
import type { Course, Faq } from '../data/courses';

export const abs = (path: string) => new URL(path, site.url).href;
const ORG_ID = abs('/#organization');
const WEBSITE_ID = abs('/#website');

export type Crumb = { name: string; path: string };

const sameAs = Object.values(site.social).filter(Boolean);

export function organization() {
  return {
    '@type': ['EducationalOrganization', 'LocalBusiness'],
    '@id': ORG_ID,
    name: site.name,
    alternateName: [site.shortName, `${site.shortName} - ${site.tagline}`],
    legalName: site.legalName,
    slogan: site.tagline,
    description: site.description,
    url: abs('/'),
    logo: { '@type': 'ImageObject', url: abs('/logo-512.png'), width: 512, height: 512 },
    image: abs('/og/default.jpg'),
    telephone: site.phoneHref.replace('tel:', ''),
    email: site.email,
    foundingDate: site.foundingYear,
    priceRange: '₹₹',
    currenciesAccepted: 'INR',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    hasMap: site.mapsUrl,
    areaServed: [
      { '@type': 'City', name: 'Haldwani' },
      { '@type': 'AdministrativeArea', name: 'Nainital district' },
      { '@type': 'State', name: 'Uttarakhand' },
      { '@type': 'Country', name: 'India' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: site.hours.days.map((d) => `https://schema.org/${d}`),
        opens: site.hours.opens,
        closes: site.hours.closes,
      },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'admissions',
        telephone: site.phoneHref.replace('tel:', ''),
        email: site.email,
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    knowsAbout: ['Artificial Intelligence', 'Data Science', 'Data Analytics', 'Machine Learning', 'Python', 'Big Data', 'Data Visualization'],
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function website() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: abs('/'),
    name: site.name,
    alternateName: site.shortName,
    description: site.description,
    inLanguage: site.lang,
    publisher: { '@id': ORG_ID },
  };
}

export function webPage(opts: {
  path: string;
  title: string;
  description: string;
  type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'FAQPage';
  crumbs?: Crumb[];
  image?: string;
}) {
  const url = abs(opts.path);
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: opts.title,
    description: opts.description,
    inLanguage: site.lang,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    ...(opts.image ? { primaryImageOfPage: { '@type': 'ImageObject', url: abs(opts.image) } } : {}),
    ...(opts.crumbs?.length ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
  };
}

export function breadcrumbList(path: string, crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${abs(path)}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}

export function faqPage(path: string, faqs: readonly Faq[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${abs(path)}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function courseNode(c: Course) {
  const url = abs(`/${c.slug}/`);
  const location = {
    '@type': 'Place',
    name: `${site.name}, ${site.address.locality}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
  };
  return {
    '@type': 'Course',
    '@id': `${url}#course`,
    name: c.title,
    description: c.metaDescription,
    url,
    image: abs(`/og/${c.slug}.jpg`),
    provider: { '@id': ORG_ID },
    inLanguage: 'en',
    educationalLevel: c.level,
    timeRequired: c.durationISO,
    teaches: c.modules.map((m) => m.title),
    about: c.tools,
    offers: {
      '@type': 'Offer',
      category: 'Paid',
      url,
      availability: 'https://schema.org/InStock',
      ...(c.fee ? { price: c.fee, priceCurrency: 'INR' } : {}),
    },
    hasCourseInstance: [
      { '@type': 'CourseInstance', courseMode: 'Onsite', location, courseWorkload: c.durationISO },
      { '@type': 'CourseInstance', courseMode: 'Online', courseWorkload: c.durationISO },
    ],
  };
}

export function courseItemList(path: string, list: Course[]) {
  return {
    '@type': 'ItemList',
    '@id': `${abs(path)}#courses`,
    name: `Courses at ${site.name}`,
    numberOfItems: list.length,
    itemListElement: list.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: abs(`/${c.slug}/`),
      name: c.title,
    })),
  };
}

export function graph(nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': [organization(), website(), ...nodes] };
}
