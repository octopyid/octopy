// Structured data (schema.org JSON-LD) and addresses for search engines.
import { site } from "../data/site";

const origin = "https://octopy.dev";

/** Full address of a page, with the trailing slash the host serves pages with. */
export function absolute(path: string): string {
  const withSlash = path.endsWith("/") || /\.[a-z0-9]+$/i.test(path) ? path : `${path}/`;
  return new URL(withSlash, origin).href;
}

export const ids = {
  organization: `${origin}/#organization`,
  person: `${origin}/#supian`,
  website: `${origin}/#website`,
};

export function organization() {
  return {
    "@type": "Organization",
    "@id": ids.organization,
    name: "Octopy",
    url: `${origin}/`,
    logo: `${origin}/icon-512.png`,
    email: site.email,
    founder: { "@id": ids.person },
    sameAs: ["https://github.com/octopyid"],
  };
}

export function person(image?: string, description?: string) {
  return {
    "@type": "Person",
    "@id": ids.person,
    name: "Supian M.",
    jobTitle: "Founder",
    worksFor: { "@id": ids.organization },
    ...(image && { image: new URL(image, origin).href }),
    ...(description && { description }),
    sameAs: [site.github, site.linkedin],
  };
}

export function website() {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: `${origin}/`,
    name: "Octopy",
    publisher: { "@id": ids.organization },
    inLanguage: ["en", "id"],
  };
}
