import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { SITE, WA_BOOK, whatsappHref } from "@/lib/site";

const LINKS = [
  { to: "/banho", label: "Banho" },
  { to: "/tosa", label: "Tosa" },
  { to: "/taxi-dog", label: "Táxi dog" },
  { to: "/atendimento", label: "Como agendar" },
] as const;

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <Link to="/" className="flex flex-col leading-none">
            <span className="font-display text-2xl tracking-tight">Estética Pet</span>
            <span className="mt-1 text-xs font-medium tracking-[0.22em] text-gold-ink uppercase">
              Luciano Freire
            </span>
          </Link>
          <nav className="hidden items-center gap-6 md:flex" aria-label="Páginas">
            {LINKS.map((item) => (
              <Link key={item.to} to={item.to} className="text-sm text-muted hover:text-ink">
                {item.label}
              </Link>
            ))}
          </nav>
          <a
            href={WA_BOOK}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-paper"
          >
            <MessageCircle className="size-4" aria-hidden />
            Agendar
          </a>
        </div>
        <nav className="flex gap-4 overflow-x-auto border-t border-line px-5 py-2 md:hidden" aria-label="Páginas">
          {LINKS.map((item) => (
            <Link key={item.to} to={item.to} className="shrink-0 py-2 text-sm text-muted">
              {item.label}
            </Link>
          ))}
        </nav>
      </header>
      <main id="conteudo">{children}</main>
      <footer className="bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-3">
          <div>
            <p className="font-display text-2xl">Estética Pet</p>
            <p className="mt-4 max-w-xs text-sm text-paper/70">
              Banho, tosa e táxi dog. Cuidado de família no Jardim Cocaia.
            </p>
          </div>
          <div className="text-sm">
            <p className="font-medium">Páginas</p>
            {LINKS.map((item) => (
              <Link key={item.to} to={item.to} className="mt-2 block text-paper/75 hover:text-paper">
                {item.label}
              </Link>
            ))}
            <Link to="/" className="mt-2 block text-paper/75 hover:text-paper">
              Início
            </Link>
          </div>
          <div className="text-sm">
            <p className="font-medium">Contato</p>
            <address className="mt-3 text-paper/75 not-italic">
              {SITE.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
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
            <Link to="/privacidade" className="mt-2 block text-paper/75 hover:text-paper">
              Privacidade
            </Link>
            <p className="mt-4 text-paper/60">
              As fotos são ilustrativas, até chegarem as imagens reais. O agendamento acontece no
              WhatsApp.
            </p>
          </div>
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
