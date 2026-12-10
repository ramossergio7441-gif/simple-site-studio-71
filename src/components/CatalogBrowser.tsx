import { Search, X } from "lucide-react";
import { cars, filterCars, marcas, paises, type CarFilters } from "@/data/cars";
import { CarCard } from "./CarCard";

interface Props {
  filters: CarFilters;
  onChange: (next: CarFilters) => void;
  autoFocus?: boolean;
}

const selectCls = "h-11 w-full rounded-md border border-input bg-secondary px-3 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-ring";

export function CatalogBrowser({ filters, onChange, autoFocus }: Props) {
  const results = filterCars(cars, filters);
  const set = (patch: Partial<CarFilters>) => {
    const next: CarFilters = { ...filters, ...patch };
    (Object.keys(next) as (keyof CarFilters)[]).forEach((k) => {
      if (next[k] === undefined || next[k] === "") delete next[k];
    });
    onChange(next);
  };
  const active = Object.keys(filters).length > 0;

  return (
    <div>
      <div className="rounded-xl border border-border bg-card p-4 shadow-elegant md:p-6">
        <label className="relative block">
          <span className="sr-only">Pesquisar carros</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            autoFocus={autoFocus}
            value={filters.q ?? ""}
            onChange={(e) => set({ q: e.target.value })}
            placeholder="Pesquise por nome, fabricante, país ou ano…"
            className="h-14 w-full rounded-md border border-input bg-secondary pl-12 pr-4 text-base focus:outline-hidden focus:ring-2 focus:ring-ring"
          />
        </label>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-5">
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Marca
            <select className={selectCls + " mt-1"} value={filters.marca ?? ""} onChange={(e) => set({ marca: e.target.value })}>
              <option value="">Todas</option>
              {marcas.map((m) => <option key={m} value={m}>{m}</option>)}
            </select>
          </label>
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">País
            <select className={selectCls + " mt-1"} value={filters.pais ?? ""} onChange={(e) => set({ pais: e.target.value })}>
              <option value="">Todos</option>
              {paises.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </label>
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Década
            <select className={selectCls + " mt-1"} value={filters.decada ?? ""} onChange={(e) => set({ decada: e.target.value ? Number(e.target.value) : undefined })}>
              <option value="">Todas</option>
              {[1930, 1940, 1950, 1960, 1970, 1980, 1990].map((d) => <option key={d} value={d}>Anos {d}</option>)}
            </select>
          </label>
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Ano de fabricação
            <input type="number" inputMode="numeric" min={1900} max={2030} placeholder="Ex.: 1972" className={selectCls + " mt-1"}
              value={filters.ano ?? ""} onChange={(e) => set({ ano: e.target.value.length === 4 ? Number(e.target.value) : undefined })} />
          </label>
          <label className="col-span-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground md:col-span-1">Origem
            <select className={selectCls + " mt-1"} value={filters.origem ?? ""} onChange={(e) => set({ origem: e.target.value || undefined })}>
              <option value="">Todas</option>
              <option value="brasil">Clássicos brasileiros</option>
              <option value="internacional">Ícones mundiais</option>
            </select>
          </label>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {results.length} {results.length === 1 ? "carro encontrado" : "carros encontrados"}
        </p>
        {active ? (
          <button onClick={() => onChange({})} className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
            <X className="h-4 w-4" /> Limpar filtros
          </button>
        ) : null}
      </div>

      {results.length ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((c) => <CarCard key={c.slug} car={c} />)}
        </div>
      ) : (
        <div className="mt-6 rounded-xl border border-dashed border-border p-12 text-center">
          <p className="font-display text-2xl uppercase">Nenhum carro encontrado</p>
          <p className="mt-2 text-muted-foreground">Tente outro termo ou limpe os filtros.</p>
        </div>
      )}
    </div>
  );
}
