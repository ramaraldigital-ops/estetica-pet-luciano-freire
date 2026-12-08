import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { pageHead, serviceJsonLd } from "@/lib/seo";

const title = "Táxi dog em Guarulhos · Estética Pet Luciano Freire";
const description =
  "Táxi dog da Estética Pet Luciano Freire: busca e devolução do pet a partir do Jardim Cocaia. A região do dia é confirmada no WhatsApp.";

export const Route = createFileRoute("/taxi-dog")({
  head: () =>
    pageHead({
      title,
      description,
      path: "/taxi-dog",
      jsonLd: serviceJsonLd(
        "/taxi-dog",
        "Táxi dog",
        "Busca e devolução do pet em Guarulhos. A região atendida é confirmada no WhatsApp antes de marcar.",
      ),
    }),
  component: TaxiPage,
});

function TaxiPage() {
  return (
    <ServicePage
      kicker="Táxi dog · Guarulhos"
      title="A gente busca e devolve o pet."
      lead="O táxi dog sai da Estética Pet Luciano Freire, na R. Maria Artoni Rossi, 126, Jardim Cocaia."
      image="/images/taxi.jpg"
      alt="Cachorro pequeno em uma caixa de transporte, pronto para o deslocamento"
      paragraphs={[
        "O serviço busca o pet em casa e devolve depois do banho ou da tosa. A região não é fixa: ela muda conforme a agenda do dia.",
        "Antes de confirmar o horário, pergunte no WhatsApp se o seu bairro entra. Sem essa confirmação, o táxi dog não fica marcado.",
        "No salão, o atendimento continua o mesmo: espaço compacto, cuidado em família e hora combinada. Não fazemos atendimento veterinário.",
      ]}
      includes={[
        "Busca do pet",
        "Devolução depois do serviço",
        "Região confirmada no WhatsApp",
        "Saída do Jardim Cocaia",
      ]}
    />
  );
}
