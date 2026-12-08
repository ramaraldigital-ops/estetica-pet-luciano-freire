import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { pageHead, serviceJsonLd } from "@/lib/seo";

const title = "Banho para cães no Jardim Cocaia · Estética Pet Luciano Freire";
const description =
  "Banho com calma no Jardim Cocaia, em Guarulhos. Inclui corte de unhas e limpeza dos ouvidos. O valor é combinado no WhatsApp, conforme o porte e a pelagem.";

export const Route = createFileRoute("/banho")({
  head: () =>
    pageHead({
      title,
      description,
      path: "/banho",
      jsonLd: serviceJsonLd(
        "/banho",
        "Banho",
        "Banho com calma, com corte de unhas e limpeza dos ouvidos, no Jardim Cocaia, em Guarulhos.",
      ),
    }),
  component: BanhoPage,
});

function BanhoPage() {
  return (
    <ServicePage
      kicker="Banho · Jardim Cocaia"
      title="Banho com calma, no tempo do pet."
      lead="Na Estética Pet Luciano Freire, o banho é feito num espaço compacto e aconchegante, no Jardim Cocaia."
      image="/images/banho.jpg"
      alt="Cachorro pequeno sendo secado com toalha em um ambiente calmo"
      paragraphs={[
        "O banho respeita o tempo do animal. Ele está fora de casa, e o atendimento parte disso: criar confiança, sem pressa.",
        "Entra no banho o corte de unhas e a limpeza dos ouvidos. O Luciano tem mais de 20 anos em estética animal. A Nadja cuida do atendimento.",
        "O valor não fica publicado. Ele é combinado no WhatsApp depois de saber o porte e a pelagem. Não fazemos atendimento veterinário nem exames.",
      ]}
      includes={[
        "Banho",
        "Corte de unhas",
        "Limpeza dos ouvidos",
        "Valor combinado no WhatsApp",
      ]}
    />
  );
}
