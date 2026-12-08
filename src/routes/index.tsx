import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home-page";
import { SITE } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  telephone: "+5511962281908",
  image: "/images/hero.jpg",
  url: "https://www.instagram.com/esteticapetlucianofreire/",
  address: {
    "@type": "PostalAddress",
    streetAddress: "R. Maria Artoni Rossi, 126",
    addressLocality: "Guarulhos",
    addressRegion: "SP",
    postalCode: "07130-440",
    addressCountry: "BR",
  },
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
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    bestRating: "5",
    ratingCount: "82",
  },
  sameAs: [SITE.instagram],
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Banho" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Tosa" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Táxi dog" } },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(jsonLd),
      },
    ],
  }),
  component: HomePage,
});
