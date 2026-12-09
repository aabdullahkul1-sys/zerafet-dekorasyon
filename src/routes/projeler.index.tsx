import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { filters, projects, type Tag } from "@/lib/content";
import { JsonLd, breadcrumbJson, pageHead } from "@/lib/seo";
import { PageIntro } from "@/components/site/shell";
import { site } from "@/lib/site";
import { WorkImage } from "@/components/site/work-image";
import { cardFit, cardFrame } from "@/lib/work-meta";

export const Route = createFileRoute("/projeler/")({
  head: () =>
    pageHead({
      path: "/projeler",
      title: "Televizyon ünitesi modelleri",
      description:
        "Zerafet İç Dekorasyon. TV ünitesi, ayna ve duvar kaplama modelleri. Hepsi özel ölçü.",
    }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const [filter, setFilter] = useState<Tag | "tumu">("tumu");
  const visible = useMemo(
    () => (filter === "tumu" ? projects : projects.filter((item) => item.tags.includes(filter))),
    [filter],
  );

  return (
    <main id="icerik">
      <JsonLd data={breadcrumbJson([{ name: "Ana sayfa", path: "/" }, { name: "Projeler", path: "/projeler" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Televizyon ünitesi modelleri",
          itemListElement: projects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: project.title,
            url: `${site.url}/projeler/${project.slug}`,
          })),
        }}
      />
      <PageIntro
        kicker="Arşiv"
        title="Televizyon ünitesi modelleri."
        text="TV ünitesi, ayna ve duvar kaplama. Fotoğraflar tamamlanmış işlerdir."
        crumbs={[
          { label: "Ana sayfa", to: "/" },
          { label: "Projeler" },
        ]}
      />
      <div className="mx-auto max-w-6xl px-5 py-8">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Proje filtresi">
          {filters.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item.id)}
                className={
                  active
                    ? "border border-ink bg-ink px-4 py-2 text-sm text-paper"
                    : "border border-line bg-paper px-4 py-2 text-sm text-ink"
                }
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <p className="mt-4 text-sm text-stone">{visible.length} iş</p>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <li key={project.slug}>
              <Link to="/projeler/$slug" params={{ slug: project.slug }} className="group block">
                <div className={cardFrame(project.image)}>
                  <WorkImage src={project.image} alt={project.alt} className={cardFit(project.image)} sizes="(min-width: 1024px) 33vw, 100vw" />
                </div>
                <p className="mt-3 text-xs tracking-widest text-stone uppercase">{project.room}</p>
                <h2 className="font-display text-2xl text-ink group-hover:text-brass">{project.title}</h2>
                <p className="mt-1 text-sm text-stone">{project.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
