import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";
import { cars, getCar } from "@/data/cars";
import { curiosities, decades } from "@/data/content";
import { extraImages } from "@/data/images";
import { CarCard } from "@/components/CarCard";
import { CarImage } from "@/components/CarImage";
import { SectionTitle } from "@/components/SectionTitle";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Radar Automotivo — A história dos automóveis em um só lugar" },
      { name: "description", content: "Descubra os carros que marcaram gerações: Fusca, Opala, Mustang, Porsche 911 e outros clássicos com história, ficha técnica e fotos." },
      { property: "og:title", content: "Radar Automotivo — A história dos automóveis em um só lugar" },
      { property: "og:description", content: "Descubra os carros que marcaram gerações." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const destaques = ["ford-mustang", "volkswagen-fusca", "mercedes-benz-300-sl", "chevrolet-opala"];

function Index() {
  const featured = destaques.map(getCar).filter((c) => c !== undefined);
  const brasil = cars.filter((c) => c.origem === "brasil" && !destaques.includes(c.slug)).slice(0, 6);
  const mundo = cars.filter((c) => c.origem === "internacional" && !destaques.includes(c.slug)).slice(0, 6);
  const [big, ...rest] = featured;

  return (
    <>
      <section className="relative isolate flex min-h-[88vh] items-end overflow-hidden">
        <img src={extraImages.hero} alt="Ford Mustang conversível 1965 em exposição de clássicos" fetchPriority="high" referrerPolicy="no-referrer" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-hero" />
        <div className="absolute inset-0 -z-10 bg-gradient-fade" />
        <div className="mx-auto w-full max-w-7xl px-4 pb-20 md:px-8 md:pb-28">
          <p className="animate-fade-up mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-primary">
            <span className="h-px w-12 bg-primary" /> Museu virtual de clássicos
          </p>
          <h1 className="animate-fade-up max-w-4xl text-5xl leading-[0.95] sm:text-7xl lg:text-8xl">
            A história dos automóveis em um só lugar
          </h1>
          <p className="animate-fade-up mt-6 max-w-xl text-lg text-foreground/80 md:text-xl">Descubra os carros que marcaram gerações.</p>
          <Link to="/carros" className="animate-fade-up mt-10 inline-flex items-center gap-3 rounded-md bg-gradient-primary px-7 py-4 text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground shadow-glow transition-transform hover:scale-[1.03]">
            Explorar carros <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <section className="pt-24">
          <SectionTitle kicker="Seleção da redação" title="Carros em destaque" />
          {big ? (
            <div className="grid gap-6 lg:grid-cols-2">
              <Link to="/carros/$slug" params={{ slug: big.slug }} className="group relative block min-h-[420px] overflow-hidden rounded-xl shadow-elegant">
                <CarImage src={big.imagens[0]} alt={big.nome} className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-fade" />
                <div className="absolute bottom-0 p-6 md:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">{big.fabricante} · {big.anoLancamento}</p>
                  <h3 className="mt-2 text-4xl md:text-5xl">{big.nome}</h3>
                  <p className="mt-2 max-w-md text-foreground/80">{big.descricao}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-wider text-primary">Ver história completa <ChevronRight className="h-4 w-4" /></span>
                </div>
              </Link>
              <div className="grid gap-6">
                {rest.map((c) => (
                  <Link key={c.slug} to="/carros/$slug" params={{ slug: c.slug }} className="group grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/50">
                    <CarImage src={c.imagens[0]} alt={c.nome} className="h-full min-h-32 w-full transition-transform duration-700 group-hover:scale-105" />
                    <div className="min-w-0 p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{c.anoLancamento} · {c.paisOrigem.split(" (")[0]}</p>
                      <h3 className="mt-1 truncate text-2xl">{c.nome}</h3>
                      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{c.descricao}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </section>

        <section className="pt-24">
          <SectionTitle kicker="Orgulho nacional" title="Clássicos brasileiros">Os carros que motorizaram o Brasil e moram na memória afetiva de gerações.</SectionTitle>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{brasil.map((c) => <CarCard key={c.slug} car={c} />)}</div>
          <Link to="/carros" search={{ origem: "brasil" }} className="mt-8 inline-flex items-center gap-2 font-semibold uppercase tracking-wider text-primary hover:underline">Ver todos os brasileiros <ArrowRight className="h-4 w-4" /></Link>
        </section>

        <section className="pt-24">
          <SectionTitle kicker="Lendas globais" title="Ícones mundiais">Máquinas que atravessaram fronteiras e viraram referência de design e engenharia.</SectionTitle>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{mundo.map((c) => <CarCard key={c.slug} car={c} />)}</div>
          <Link to="/carros" search={{ origem: "internacional" }} className="mt-8 inline-flex items-center gap-2 font-semibold uppercase tracking-wider text-primary hover:underline">Ver todos os ícones <ArrowRight className="h-4 w-4" /></Link>
        </section>

        <section className="pt-24">
          <SectionTitle kicker="Linha do tempo" title="Viagem pelo tempo">Da linha de montagem do Modelo T à injeção eletrônica: oito décadas de evolução.</SectionTitle>
          <ol className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-4">
            {decades.map((d) => (
              <li key={d.id} className="bg-card">
                <Link to="/decadas" hash={`anos-${d.id}`} className="group block h-full p-5 transition-colors hover:bg-accent">
                  <p className="font-display text-4xl text-primary">{d.id}s</p>
                  <p className="mt-2 font-semibold">{d.titulo}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{d.curiosidade}</p>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section className="pt-24">
          <SectionTitle kicker="Você sabia?" title="Curiosidades automotivas" />
          <div className="grid gap-6 md:grid-cols-3">
            {curiosities.slice(0, 3).map((q) => (
              <Link key={q.id} to="/curiosidades" hash={q.id} className="group overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/50">
                <CarImage src={q.imagem ?? (q.carroSlug ? getCar(q.carroSlug)?.imagens[1] : undefined)} alt={q.titulo} className="aspect-[16/10] w-full" />
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{q.titulo}</p>
                  <h3 className="mt-2 text-xl normal-case">{q.pergunta}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
