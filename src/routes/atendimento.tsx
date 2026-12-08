import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { pageHead, serviceJsonLd } from "@/lib/seo";

const title = "Como agendar banho e tosa no Jardim Cocaia · Estética Pet";
const description =
  "Para agendar na Estética Pet Luciano Freire, chame no WhatsApp com o nome do pet, o porte e se é a primeira visita. Segunda a sexta, 9h às 17h. Sábado, 9h às 16h.";

export const Route = createFileRoute("/atendimento")({
  head: () =>
    pageHead({
      title,
      description,
      path: "/atendimento",
      jsonLd: serviceJsonLd(
        "/atendimento",
        "Agendamento de banho e tosa",
        "Agendamento pelo WhatsApp no Jardim Cocaia, em Guarulhos, com nome do pet, porte e primeira visita.",
      ),
    }),
  component: AtendimentoPage,
});

function AtendimentoPage() {
  return (
    <ServicePage
      kicker="Como agendar · Cocaia"
      title="Três dados e o horário se encaixa."
      lead="O agendamento da Estética Pet Luciano Freire acontece no WhatsApp (11) 96228-1908."
      image="/images/espaco.jpg"
      alt="Ambiente compacto e aconchegante de estética pet, em tons de creme e madeira"
      paragraphs={[
        "Chame e diga o nome do pet. Conte o porte, a pelagem e se é a primeira visita. Escolha dia de semana ou sábado. O Luciano confirma a vaga.",
        "O salão fica na R. Maria Artoni Rossi, 126, Jardim Cocaia, Guarulhos. De segunda a sexta, das 9h às 17h. Sábado, das 9h às 16h. Domingo, fechado.",
        "O espaço é compacto e aconchegante. O pet está fora de casa, e o cuidado começa por deixar ele mais tranquilo. Não há veterinário nem exames aqui.",
      ]}
      includes={[
        "Nome do pet",
        "Porte e pelagem",
        "Se é a primeira visita",
        "Dia de semana ou sábado",
      ]}
    />
  );
}
