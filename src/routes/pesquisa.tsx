import { createFileRoute } from "@tanstack/react-router";
import { CatalogBrowser } from "@/components/CatalogBrowser";
import { SectionTitle } from "@/components/SectionTitle";
import { carSearchSchema } from "@/lib/search-schema";

export const Route = createFileRoute("/pesquisa")({
  validateSearch: carSearchSchema,
  head: () => ({
    meta: [
      { title: "Pesquisa — Radar Automotivo" },
      { name: "description", content: "Pesquise carros clássicos por nome, marca, ano de fabricação, década ou país de origem." },
      { property: "og:title", content: "Pesquisa — Radar Automotivo" },
      { property: "og:description", content: "Encontre carros clássicos por nome, marca, ano, década ou país." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PesquisaPage,
});

function PesquisaPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <div className="mx-auto max-w-7xl px-4 pt-16 md:px-8">
      <SectionTitle kicker="Pesquisa" title="Encontre seu clássico">Os resultados aparecem enquanto você digita.</SectionTitle>
      <CatalogBrowser autoFocus filters={search} onChange={(next) => navigate({ to: ".", search: next, replace: true })} />
    </div>
  );
}
