import { FAQ, SITE, absoluteUrl } from "@/lib/site";

const businessId = `${SITE.origin}/#negocio`;

const localBusiness = {
  "@type": "LocalBusiness",
  "@id": businessId,
  name: SITE.name,
  description:
    "Banho, tosa e táxi dog no Jardim Cocaia, em Guarulhos. Espaço compacto e aconchegante, atendimento em família.",
  url: `${SITE.origin}/`,
  telephone: `+${SITE.phoneE164}`,
  image: [
    absoluteUrl("/images/hero.jpg"),
    absoluteUrl("/images/espaco.jpg"),
    absoluteUrl("/og.jpg"),
  ],
  hasMap: SITE.mapsHref,
  address: {
    "@type": "PostalAddress",
    streetAddress: "R. Maria Artoni Rossi, 126",
    addressNeighborhood: "Jardim Cocaia",
    addressLocality: "Guarulhos",
    addressRegion: "SP",
    postalCode: "07130-440",
    addressCountry: "BR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: SITE.geo.lat,
    longitude: SITE.geo.lng,
  },
  areaServed: [
    { "@type": "Place", name: "Jardim Cocaia" },
    { "@type": "City", name: "Guarulhos" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "16:00",
    },
  ],
  sameAs: [SITE.instagram, SITE.facebook, SITE.google],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Banho, tosa e táxi dog",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@id": `${SITE.origin}/banho#servico` } },
      { "@type": "Offer", itemOffered: { "@id": `${SITE.origin}/tosa#servico` } },
      { "@type": "Offer", itemOffered: { "@id": `${SITE.origin}/taxi-dog#servico` } },
    ],
  },
};

export const businessJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    localBusiness,
    {
      "@type": "FAQPage",
      "@id": `${SITE.origin}/#perguntas`,
      mainEntity: FAQ.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export function serviceJsonLd(path: string, name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      localBusiness,
      {
        "@type": "Service",
        "@id": `${absoluteUrl(path)}#servico`,
        name,
        description,
        url: absoluteUrl(path),
        serviceType: name,
        areaServed: [
          { "@type": "Place", name: "Jardim Cocaia" },
          { "@type": "City", name: "Guarulhos" },
        ],
        provider: { "@id": businessId },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: `${SITE.origin}/` },
          { "@type": "ListItem", position: 2, name, item: absoluteUrl(path) },
        ],
      },
    ],
  };
}

export function pageHead(opts: {
  title: string;
  description: string;
  path: string;
  jsonLd?: unknown;
}) {
  const url = absoluteUrl(opts.path);
  return {
    meta: [
      { title: opts.title },
      { name: "description", content: opts.description },
      { property: "og:title", content: opts.title },
      { property: "og:description", content: opts.description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: SITE.name },
      { property: "og:image", content: absoluteUrl("/og.jpg") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: opts.jsonLd
      ? [{ type: "application/ld+json", children: JSON.stringify(opts.jsonLd) }]
      : [],
  };
}