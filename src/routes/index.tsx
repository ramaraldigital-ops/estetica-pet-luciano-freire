import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home-page";
import { businessJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "Estética Pet Luciano Freire · Banho, tosa e táxi dog em Guarulhos",
      description:
        "Estética Pet Luciano Freire, no Jardim Cocaia, em Guarulhos. Banho, tosa e táxi dog em um espaço compacto e aconchegante, feito em família. Agende pelo WhatsApp.",
      path: "/",
      jsonLd: businessJsonLd,
    }),
  component: HomePage,
});
