import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Search, X } from "lucide-react";
import { Logo } from "./Logo";

const nav = [
  { to: "/", label: "Início" },
  { to: "/carros", label: "Carros" },
  { to: "/historia", label: "História" },
  { to: "/decadas", label: "Décadas" },
  { to: "/curiosidades", label: "Curiosidades" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:px-8">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }}
              className="rounded-md px-3 py-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-primary">
              {n.label}
            </Link>
          ))}
          <Link to="/pesquisa" className="ml-2 inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm font-semibold uppercase tracking-wider transition-colors hover:border-primary data-[status=active]:border-primary data-[status=active]:text-primary">
            <Search className="h-4 w-4" /> Pesquisa
          </Link>
        </nav>
        <button className="rounded-md p-2 lg:hidden" onClick={() => setOpen((v) => !v)} aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open ? (
        <nav className="border-t border-border bg-background lg:hidden" aria-label="Menu móvel">
          <div className="mx-auto flex max-w-7xl flex-col px-4 py-3">
            {[...nav, { to: "/pesquisa", label: "Pesquisa" } as const].map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: n.to === "/" }}
                className="border-b border-border py-3 text-base font-semibold uppercase tracking-wider last:border-0 data-[status=active]:text-primary">
                {n.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-3 md:px-8">
        <div>
          <Logo />
          <p className="mt-4 text-sm text-muted-foreground">A paixão pelos clássicos nunca envelhece.</p>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          {[...nav, { to: "/pesquisa", label: "Pesquisa" } as const].map((n) => (
            <Link key={n.to} to={n.to} className="text-muted-foreground hover:text-primary">{n.label}</Link>
          ))}
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Fotografias: Wikimedia Commons, sob licenças livres (Creative Commons / domínio público), com créditos aos respectivos autores nas páginas de origem.
          Especificações variam por ano e versão; valores de potência dos clássicos costumam ser brutos (SAE).
        </p>
      </div>
    </footer>
  );
}
