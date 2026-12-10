import { createFileRoute } from "@tanstack/react-router";
import { CatalogBrowser } from "@/components/CatalogBrowser";
import { SectionTitle } from "@/components/SectionTitle";
import { carSearchSchema } from "@/lib/search-schema";

export const Route = createFileRoute("/carros/")({
  validateSearch: carSearchSchema,
  head: () => ({
    meta: [
      { title: "Explore os Clássicos — Radar Automotivo" },
      { name: "description", content: "Catálogo de carros antigos brasileiros e internacionais com ano de lançamento, período de fabricação e país de origem." },
      { property: "og:title", content: "Explore os Clássicos — Radar Automotivo" },
      { property: "og:description", content: "Catálogo de carros antigos brasileiros e internacionais." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CarrosPage,
});

function CarrosPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <div className="mx-auto max-w-7xl px-4 pt-16 md:px-8">
      <SectionTitle kicker="Catálogo" title="Explore os clássicos">Vinte automóveis que fizeram história no Brasil e no mundo.</SectionTitle>
      <CatalogBrowser filters={search} onChange={(next) => navigate({ to: ".", search: next, replace: true })} />
    </div>
  );
}
