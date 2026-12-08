import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Scissors,
  ShowerHead,
  Star,
  Truck,
  X,
} from "lucide-react";
import { FAQ, HOURS, MAPS_EMBED, SITE, WA_BOOK, whatsappHref } from "@/lib/site";

const NAV = [
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#promocoes", label: "Promoções" },
  { href: "#horarios", label: "Horários" },
];

const SERVICES = [
  {
    title: "Banho",
    to: "/banho",
    image: "/images/banho.jpg",
    alt: "Cachorro pequeno sendo secado com toalha em um ambiente calmo",
    text: "Um banho feito com calma, respeitando o tempo do pet. Inclui corte de unhas e limpeza dos ouvidos.",
  },
  {
    title: "Tosa",
    to: "/tosa",
    image: "/images/tosa.jpg",
    alt: "Schnauzer recém-tosado em um ambiente de estética pet",
    text: "Tosa higiênica, tosa na máquina ou na tesoura, com finalização. O formato segue o conforto e a pelagem de cada pet.",
  },
  {
    title: "Táxi dog",
    to: "/taxi-dog",
    image: "/images/taxi.jpg",
    alt: "Cachorro pequeno em uma caixa de transporte, pronto para o deslocamento",
    text: "Buscamos e devolvemos o pet. A região atendida é confirmada no WhatsApp, antes de marcar.",
  },
] as const;

function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="flex flex-col leading-none">
      <span
        className={`font-display text-2xl tracking-tight ${light ? "text-paper" : "text-ink"}`}
      >
        Estética Pet
      </span>
      <span
        className={`mt-1 text-xs font-medium tracking-[0.22em] uppercase ${light ? "text-gold-soft" : "text-gold-ink"}`}
      >
        Luciano Freire
      </span>
    </span>
  );
}

export function HomePage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-paper focus:px-4 focus:py-2"
      >
        Ir para o conteúdo
      </a>

      <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a href="#topo" aria-label="Estética Pet Luciano Freire">
            <Wordmark />
          </a>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Seções">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={WA_BOOK}
            className="hidden min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-paper lg:inline-flex"
          >
            <MessageCircle className="size-4" aria-hidden />
            Agendar
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-line lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
            <span className="sr-only">Abrir menu</span>
          </button>
        </div>
        {open ? (
          <nav id="menu-mobile" className="border-t border-line px-5 py-3 lg:hidden" aria-label="Menu">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block py-3 text-base"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={WA_BOOK}
              className="mt-2 flex min-h-11 items-center justify-center rounded-full bg-ink text-sm font-medium text-paper"
            >
              Agendar pelo WhatsApp
            </a>
          </nav>
        ) : null}
      </header>

      <main id="conteudo">
        <section id="topo" className="relative min-h-[88vh] overflow-hidden bg-ink text-paper">
          <img
            src="/images/hero.jpg"
            alt="Cachorro recém-cuidado em um ambiente de estética pet, em luz quente"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-ink/62" />
          <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-5 pt-24 pb-14">
            <p className="text-xs font-medium tracking-[0.22em] text-gold uppercase">
              Jardim Cocaia · Guarulhos
            </p>
            <h1 className="mt-4 max-w-3xl text-5xl text-paper sm:text-7xl">
              O seu animal, muito bem cuidado.
            </h1>
            <p className="mt-5 max-w-xl text-lg font-light text-paper/90">
              Banho, tosa e táxi dog em um espaço compacto e aconchegante. Feito em família, com mais de
              20 anos de experiência em estética animal.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={WA_BOOK}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold px-6 text-sm font-semibold text-ink"
              >
                <MessageCircle className="size-4" aria-hidden />
                Agendar pelo WhatsApp
              </a>
              <a
                href="#servicos"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-paper/40 px-6 text-sm font-medium text-paper"
              >
                Ver os serviços
              </a>
            </div>
            <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-paper/85">
              <div className="flex items-center gap-2">
                <Star className="size-4 text-gold" aria-hidden />
                <dt className="sr-only">Avaliação</dt>
                <dd>
                  <a href={SITE.google} className="underline-offset-4 hover:underline">
                    Nota 5,0 no Google
                  </a>
                </dd>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="size-4 text-gold" aria-hidden />
                <dt className="sr-only">Horário</dt>
                <dd>Seg a sáb, a partir das 9h</dd>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="size-4 text-gold" aria-hidden />
                <dt className="sr-only">Bairro</dt>
                <dd>Jardim Cocaia</dd>
              </div>
            </dl>
          </div>
        </section>

        <section id="sobre" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 lg:grid-cols-2">
          <div className="overflow-hidden rounded-card">
            <img
              src="/images/espaco.jpg"
              alt="Ambiente compacto e aconchegante de estética pet, em tons de creme e madeira"
              className="aspect-[3/2] w-full object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-gold-ink uppercase">Sobre nós</p>
            <h2 className="mt-3 text-4xl sm:text-5xl">Uma casa de família para o seu pet.</h2>
            <div className="mt-6 space-y-4 text-ink-soft">
              <p>
                Na Estética Pet Luciano Freire, o seu animal é muito bem cuidado. Somos um negócio de
                família: Luciano, com mais de 20 anos de experiência em estética para animais, e Nadja,
                com experiência na área de humanas e no atendimento ao cliente.
              </p>
              <p>
                O espaço é compacto e aconchegante, pensado para receber o pet de forma tranquila. No dia
                a dia, a gente cria uma conexão com cada um e entende o que deixa o animal mais
                confortável, sempre respeitando que ele está longe de casa.
              </p>
              <p>
                O objetivo é simples: que o pet sinta confiança. Trabalhar com os animais, para o Luciano
                e a Nadja, é um dom.
              </p>
            </div>
          </div>
        </section>

        <section id="servicos" className="bg-cream/70 py-20">
          <div className="mx-auto max-w-6xl px-5">
            <p className="text-xs font-medium tracking-[0.22em] text-gold-ink uppercase">Serviços</p>
            <h2 className="mt-3 max-w-xl text-4xl sm:text-5xl">Banho, tosa e o caminho até aqui.</h2>
            <p className="mt-4 max-w-2xl text-muted">
              Os valores são combinados no WhatsApp, depois de conhecer o porte e a pelagem. Nada de
              tabela no site.
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {SERVICES.map((service) => (
                <article key={service.title} className="overflow-hidden rounded-card bg-paper">
                  <img src={service.image} alt={service.alt} className="aspect-[4/3] w-full object-cover" />
                  <div className="p-6">
                    <h3 className="text-3xl">
                      <Link to={service.to}>{service.title}</Link>
                    </h3>
                    <p className="mt-3 text-muted">{service.text}</p>
                    <Link to={service.to} className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-gold-ink">
                      Saiba mais
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="diferenciais" className="mx-auto max-w-6xl px-5 py-20">
          <p className="text-xs font-medium tracking-[0.22em] text-gold-ink uppercase">Por que escolher</p>
          <h2 className="mt-3 max-w-lg text-4xl sm:text-5xl">Cuidado que o tutor percebe.</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: Scissors,
                title: "Mais de 20 anos",
                text: "A experiência do Luciano em estética animal entra em cada banho e cada tosa.",
              },
              {
                icon: ShowerHead,
                title: "Feito em família",
                text: "Luciano no cuidado do pet. Nadja no atendimento. Os dois constroem a casa.",
              },
              {
                icon: Star,
                title: "Nota 5,0 no Google",
                text: "A ficha do Google Empresa está ativa. A nota registrada é 5,0.",
                href: SITE.google,
              },
              {
                icon: Truck,
                title: "Táxi dog",
                text: "Para quem não consegue trazer o pet. A região é confirmada na hora de agendar.",
              },
            ].map((item) => (
              <li key={item.title} className="rounded-card border border-line bg-paper p-6">
                <item.icon className="size-5 text-gold-ink" aria-hidden />
                <h3 className="mt-4 text-3xl">{item.title}</h3>
                <p className="mt-2 text-muted">{item.text}</p>
                {"href" in item ? (
                  <a
                    href={item.href}
                    className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-gold-ink underline-offset-4 hover:underline"
                  >
                    Ver a ficha no Google
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        <section id="promocoes" className="bg-ink text-paper">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-2">
            <div>
              <p className="text-xs font-medium tracking-[0.22em] text-gold uppercase">Promoções</p>
              <h2 className="mt-3 text-4xl sm:text-5xl">Dois jeitos de voltar.</h2>
              <p className="mt-4 max-w-md text-paper/75">
                Sem valor publicado e sem revelar o brinde. O detalhe fica na conversa.
              </p>
            </div>
            <div className="grid gap-4">
              <article className="rounded-card border border-paper/15 p-6">
                <h3 className="text-3xl text-paper">Indicou, ganhou!</h3>
                <p className="mt-3 text-paper/75">
                  Indicou um tutor novo e ganhou um brinde especial. O que é, a gente conta só para quem
                  indica.
                </p>
              </article>
              <article className="rounded-card border border-paper/15 p-6">
                <h3 className="text-3xl text-paper">Caneca com a foto do pet</h3>
                <p className="mt-3 text-paper/75">
                  Uma caneca personalizada, em parceria com a 3 Amores, para quem faz o banho. Pergunte
                  no WhatsApp como participar.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="agendar" className="mx-auto max-w-6xl px-5 py-20">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-xs font-medium tracking-[0.22em] text-gold-ink uppercase">Como agendar</p>
              <h2 className="mt-3 text-4xl sm:text-5xl">Três dados e o horário se encaixa.</h2>
              <ol className="mt-8 space-y-5">
                {[
                  "Chame no WhatsApp e diga o nome do pet.",
                  "Conte o porte, a pelagem e se é a primeira visita.",
                  "Escolha dia de semana ou sábado. O Luciano confirma a vaga.",
                ].map((step, index) => (
                  <li key={step} className="flex gap-4">
                    <span className="font-display text-3xl text-gold-ink">{index + 1}</span>
                    <p className="pt-2">{step}</p>
                  </li>
                ))}
              </ol>
              <a
                href={WA_BOOK}
                className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-paper"
              >
                <MessageCircle className="size-4" aria-hidden />
                Chamar no {SITE.phoneDisplay}
              </a>
            </div>
            <div>
              <h3 className="text-3xl">Perguntas frequentes</h3>
              <div className="mt-4 divide-y divide-line border-y border-line">
                {FAQ.map((item) => (
                  <details key={item.q} className="group py-4">
                    <summary className="cursor-pointer list-none font-medium">
                      <span className="flex items-center justify-between gap-4">
                        {item.q}
                        <span className="text-gold-ink group-open:hidden" aria-hidden>
                          +
                        </span>
                        <span className="hidden text-gold-ink group-open:inline" aria-hidden>
                          –
                        </span>
                      </span>
                    </summary>
                    <p className="mt-3 text-muted">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="horarios" className="bg-cream/70 py-20">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-2">
            <div>
              <p className="text-xs font-medium tracking-[0.22em] text-gold-ink uppercase">Onde estamos</p>
              <h2 className="mt-3 text-4xl sm:text-5xl">Jardim Cocaia, com hora marcada.</h2>
              <address className="mt-6 text-lg not-italic">
                {SITE.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <table className="mt-8 w-full max-w-md text-left">
                <caption className="sr-only">Horários de atendimento</caption>
                <tbody>
                  {HOURS.map(([day, time]) => (
                    <tr key={day} className="border-b border-line">
                      <th scope="row" className="py-3 pr-4 font-medium">
                        {day}
                      </th>
                      <td className="py-3 text-muted">{time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <a
                href={SITE.mapsHref}
                className="mt-6 inline-flex min-h-11 items-center text-sm font-medium text-gold-ink underline-offset-4 hover:underline"
              >
                Como chegar no Google Maps
              </a>
            </div>
            <iframe
              title="Mapa da Estética Pet Luciano Freire no Jardim Cocaia"
              className="h-80 w-full rounded-card border-0 bg-cream lg:h-full lg:min-h-96"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src={MAPS_EMBED}
            />
          </div>
        </section>
      </main>

      <footer className="bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-3">
          <div>
            <Wordmark light />
            <p className="mt-4 max-w-xs text-sm text-paper/70">
              Banho, tosa e táxi dog. Cuidado de família no Jardim Cocaia.
            </p>
            <address className="mt-4 text-sm text-paper/75 not-italic">
              {SITE.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>
          <div className="text-sm">
            <p className="font-medium">Contato</p>
            <a className="mt-3 block text-paper/75 hover:text-paper" href={WA_BOOK}>
              WhatsApp {SITE.phoneDisplay}
            </a>
            <a className="mt-2 block text-paper/75 hover:text-paper" href={SITE.instagram}>
              Instagram {SITE.instagramHandle}
            </a>
            <a className="mt-2 block text-paper/75 hover:text-paper" href={SITE.facebook}>
              Facebook
            </a>
            <a className="mt-2 block text-paper/75 hover:text-paper" href={SITE.google}>
              Google
            </a>
            <Link to="/banho" className="mt-2 block text-paper/75 hover:text-paper">
              Banho
            </Link>
            <Link to="/tosa" className="mt-2 block text-paper/75 hover:text-paper">
              Tosa
            </Link>
            <Link to="/taxi-dog" className="mt-2 block text-paper/75 hover:text-paper">
              Táxi dog
            </Link>
            <Link to="/atendimento" className="mt-2 block text-paper/75 hover:text-paper">
              Como agendar
            </Link>
            <Link to="/privacidade" className="mt-2 block text-paper/75 hover:text-paper">
              Privacidade
            </Link>
          </div>
          <p className="text-sm text-paper/60">
            As fotos desta página são ilustrativas, até chegarem as imagens reais do espaço e dos pets
            atendidos. Este site não coleta dados: o agendamento acontece no WhatsApp.
          </p>
        </div>
      </footer>

      <a
        href={whatsappHref("Olá! Vi o site da Estética Pet Luciano Freire e quero agendar.")}
        className="fixed right-4 bottom-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-gold text-ink shadow-lg"
        aria-label="Abrir WhatsApp"
      >
        <MessageCircle className="size-6" />
      </a>
    </div>
  );
}
