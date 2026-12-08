import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { HOURS, SITE, WA_BOOK } from "@/lib/site";
import { SiteFrame } from "@/components/site-frame";

const ALSO = [
  { to: "/banho", label: "Banho" },
  { to: "/tosa", label: "Tosa" },
  { to: "/taxi-dog", label: "Táxi dog" },
  { to: "/atendimento", label: "Como agendar" },
] as const;

export function ServicePage({
  kicker,
  title,
  lead,
  image,
  alt,
  paragraphs,
  includes,
}: {
  kicker: string;
  title: string;
  lead: string;
  image: string;
  alt: string;
  paragraphs: string[];
  includes: string[];
}) {
  return (
    <SiteFrame>
      <article className="mx-auto max-w-6xl px-5 py-12">
        <p className="text-xs font-medium tracking-[0.22em] text-gold-ink uppercase">{kicker}</p>
        <h1 className="mt-3 max-w-3xl text-5xl sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-ink-soft">{lead}</p>
        <img src={image} alt={alt} className="mt-8 aspect-[16/9] w-full rounded-card object-cover" />
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4 text-ink-soft">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <a
              href={WA_BOOK}
              className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-paper"
            >
              <MessageCircle className="size-4" aria-hidden />
              Agendar pelo WhatsApp
            </a>
          </div>
          <aside className="h-fit rounded-card bg-cream/70 p-6">
            <h2 className="text-3xl">O que entra</h2>
            <ul className="mt-4 space-y-2 text-ink-soft">
              {includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h2 className="mt-8 text-3xl">Onde</h2>
            <address className="mt-3 text-sm text-ink-soft not-italic">
              {SITE.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={SITE.mapsHref}
              className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-gold-ink underline-offset-4 hover:underline"
            >
              Como chegar
            </a>
            <h2 className="mt-8 text-3xl">Horário</h2>
            <table className="mt-3 w-full text-left text-sm">
              <tbody>
                {HOURS.map(([day, time]) => (
                  <tr key={day} className="border-b border-line">
                    <th scope="row" className="py-2 pr-3 font-medium">
                      {day}
                    </th>
                    <td className="py-2 text-muted">{time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </aside>
        </div>
        <nav className="mt-12" aria-label="Outras páginas">
          <p className="text-xs font-medium tracking-[0.22em] text-gold-ink uppercase">Veja também</p>
          <ul className="mt-4 flex flex-wrap gap-3">
            {ALSO.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/"
                hash="horarios"
                className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm"
              >
                Endereço
              </Link>
            </li>
          </ul>
        </nav>
      </article>
    </SiteFrame>
  );
}
