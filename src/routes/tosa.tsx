import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { pageHead, serviceJsonLd } from "@/lib/seo";

const title = "Tosa em Guarulhos · Estética Pet Luciano Freire";
const description =
  "Tosa higiênica, na máquina ou na tesoura, com finalização, no Jardim Cocaia. O formato segue o conforto e a pelagem. Agende pelo WhatsApp.";

export const Route = createFileRoute("/tosa")({
  head: () =>
    pageHead({
      title,
      description,
      path: "/tosa",
      jsonLd: serviceJsonLd(
        "/tosa",
        "Tosa",
        "Tosa higiênica, na máquina ou na tesoura, com finalização, no Jardim Cocaia, em Guarulhos.",
      ),
    }),
  component: TosaPage,
});

function TosaPage() {
  return (
    <ServicePage
      kicker="Tosa · Guarulhos"
      title="Tosa no conforto da pelagem."
      lead="A tosa da Estética Pet Luciano Freire segue o pelo e o conforto de cada pet, no Jardim Cocaia."
      image="/images/tosa.jpg"
      alt="Schnauzer recém-tosado em um ambiente de estética pet"
      paragraphs={[
        "Dá para fazer tosa higiênica, tosa na máquina ou na tesoura, com finalização. O formato não é um modelo único: ele acompanha a pelagem.",
        "A experiência de mais de 20 anos do Luciano em estética animal entra em cada tosa. O espaço é compacto, pensado para o pet ficar mais tranquilo longe de casa.",
        "O tipo de tosa e o valor são confirmados no WhatsApp, depois de entender o porte e o pelo. Não publicamos tabela no site.",
      ]}
      includes={[
        "Tosa higiênica",
        "Tosa na máquina",
        "Tosa na tesoura, com finalização",
        "Valor combinado no WhatsApp",
      ]}
    />
  );
}
