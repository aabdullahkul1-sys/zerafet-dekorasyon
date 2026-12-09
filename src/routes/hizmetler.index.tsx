import { createFileRoute, Link } from "@tanstack/react-router";
import { serviceImage, serviceSeo, services } from "@/lib/content";
import { JsonLd, breadcrumbJson, pageHead } from "@/lib/seo";
import { PageIntro } from "@/components/site/shell";
import { site } from "@/lib/site";
import { WorkImage } from "@/components/site/work-image";
import { cardFit, cardFrame } from "@/lib/work-meta";

export const Route = createFileRoute("/hizmetler/")({
  head: () =>
    pageHead({
      path: "/hizmetler",
      title: "Özel ölçü TV ünitesi ve duvar kaplama",
      description:
        "Özel ölçü TV ünitesi, dekoratif lambri, mermer görünümlü panel, çubuk LED, ışıklı vitrin ve şömineli konsol. 180×80 cm LED’li ayna 3.500 TL’den başlar.",
    }),
  component: ServicesPage,
});

function ServicesPage() {
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Zerafet İç Dekorasyon hizmetleri",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: serviceSeo[service.slug]?.title ?? service.title,
      url: `${site.url}/hizmetler/${service.slug}`,
    })),
  };

  return (
    <main id="icerik">
      <JsonLd data={breadcrumbJson([{ name: "Ana sayfa", path: "/" }, { name: "Hizmetler", path: "/hizmetler" }])} />
      <JsonLd data={list} />
      <PageIntro
        kicker="Hizmetler"
        title="Özel ölçü TV ünitesi ve duvar kaplama."
        text="TV ünitesi, lambri, aydınlatma, vitrin, şömine ve ayna aynı çizimde birleşebilir. Üretim atölyede yapılır."
        crumbs={[
          { label: "Ana sayfa", to: "/" },
          { label: "Hizmetler" },
        ]}
      />
      <ul className="mx-auto max-w-6xl px-5 py-8">
        {services.map((service) => {
          const image = serviceImage[service.slug];
          const title = serviceSeo[service.slug]?.title ?? service.title;
          return (
            <li key={service.slug} className="border-b border-line">
              <Link
                to="/hizmetler/$slug"
                params={{ slug: service.slug }}
                className="grid gap-4 py-8 sm:grid-cols-[11rem_1fr] sm:items-center"
              >
                {image ? (
                  <div className={cardFrame(image)}>
                    <WorkImage src={image} alt={title} className={cardFit(image)} sizes="176px" />
                  </div>
                ) : null}
                <span className="grid gap-2 sm:grid-cols-[4rem_1fr_1.2fr] sm:items-baseline">
                  <span className="text-sm text-brass">{service.index}</span>
                  <h2 className="font-display text-3xl text-ink">{title}</h2>
                  <p className="text-sm text-stone">{service.lead}</p>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
