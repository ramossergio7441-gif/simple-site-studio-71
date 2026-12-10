import { Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import type { Car } from "@/data/cars";
import { CarImage } from "./CarImage";

export function periodo(c: Car) {
  return `${c.anoInicio}–${c.anoFim ?? "hoje"}`;
}

export function CarCard({ car }: { car: Car }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-elegant transition-all duration-300 hover:-translate-y-1 hover:border-primary/50">
      <div className="relative aspect-[16/10] overflow-hidden">
        <CarImage src={car.imagens[0]} alt={car.nome} className="h-full w-full transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full bg-background/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
          {car.origem === "brasil" ? "Clássico brasileiro" : "Ícone mundial"}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{car.fabricante}</p>
        <h3 className="mt-1 text-2xl">{car.nome}</h3>
        <dl className="mt-3 grid grid-cols-2 gap-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5"><Calendar className="h-4 w-4 shrink-0 text-primary" /><dt className="sr-only">Lançamento</dt><dd>Lançado em {car.anoLancamento}</dd></div>
          <div className="flex items-center gap-1.5"><dt className="sr-only">Produção</dt><dd>Produção {periodo(car)}</dd></div>
          <div className="col-span-2 flex items-center gap-1.5"><MapPin className="h-4 w-4 shrink-0 text-primary" /><dt className="sr-only">País</dt><dd>{car.paisOrigem}</dd></div>
        </dl>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/80">{car.descricao}</p>
        <Link
          to="/carros/$slug"
          params={{ slug: car.slug }}
          className="mt-5 inline-flex items-center gap-2 self-start rounded-md bg-gradient-primary px-4 py-2 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-glow transition-transform hover:translate-x-0.5"
        >
          Ver história completa <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
