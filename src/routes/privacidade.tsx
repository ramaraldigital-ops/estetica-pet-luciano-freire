import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacidade")({
  head: () =>
    pageHead({
      title: "Privacidade · Estética Pet Luciano Freire",
      description:
        "Este site da Estética Pet Luciano Freire não coleta dados. O agendamento acontece no WhatsApp.",
      path: "/privacidade",
    }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-16">
      <Link to="/" className="text-sm text-gold-ink">
        Voltar ao site
      </Link>
      <h1 className="mt-6 text-5xl">Privacidade</h1>
      <div className="mt-6 space-y-4 text-ink-soft">
        <p>
          A Estética Pet Luciano Freire usa este site só para apresentar o espaço, os serviços e o
          caminho até o agendamento.
        </p>
        <p>
          Não há formulário, cadastro nem pagamento por aqui. Quando você toca em agendar, a conversa
          segue no WhatsApp, no número (11) 96228-1908. As mensagens ficam com o WhatsApp, nas regras
          dele.
        </p>
        <p>
          O mapa incorporado é do Google. Ao carregar a página de localização, o Google pode receber o
          endereço de IP, conforme a política do Google.
        </p>
        <p>Não vendemos dados e não usamos este site para lista de contatos.</p>
      </div>
    </main>
  );
}
