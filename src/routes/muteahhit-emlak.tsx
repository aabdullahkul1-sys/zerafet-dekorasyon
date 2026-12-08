import { createFileRoute, Link } from "@tanstack/react-router";
import { projectBySlug } from "@/lib/content";
import { JsonLd, breadcrumbJson, pageHead } from "@/lib/seo";
import { PageIntro } from "@/components/site/shell";
import { contact, site, whatsappHref } from "@/lib/site";

const items = [
  { title: "Televizyon ünite modelleri", text: "TV duvarı hazır katalogdan seçilmez. Ekran ve duvar ölçüsüne göre üretilir." },
  { title: "Site teslimi", text: "Tekrarlayan dairelerde ölçü bir kez netleşir. Kaplama ve ışık daireler arasında şaşmaz." },
  { title: "Emlak sunumu", text: "İlan ve gezdirme için duvar bitmiş görünür. Emlak sunum alanında montaj işlemleri de yapılır. Boş niş ve açık kablo bırakılmaz." },
  { title: "Teklif", text: "Daire sayısı, ekran ölçüsü ve kaplama belli olmadan toplu fiyat yazılmaz." },
];

export const Route = createFileRoute("/muteahhit-emlak")({
  head: () =>
    pageHead({
      path: "/muteahhit-emlak",
      title: "Ayna dükkânı",
      description:
        "Ayna dükkânı. Televizyon ünite modelleri ölçüye göre üretilir. Emlak sunumunda montaj işlemleri de yapılır.",
    }),
  component: TradePage,
});

function TradePage() {
  return (
    <main id="icerik">
      <JsonLd data={breadcrumbJson([{ name: "Ana sayfa", path: "/" }, { name: "Ayna dükkânı", path: "/muteahhit-emlak" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Ayna dükkânı",
          areaServed: { "@type": "City", name: "İstanbul" },
          provider: { "@type": "Organization", name: site.name, telephone: contact.phoneTel, url: site.url },
          url: `${site.url}/muteahhit-emlak`,
          audience: { "@type": "BusinessAudience", name: "Ayna dükkânı" },
        }}
      />
      <PageIntro
        kicker="Proje işleri"
        title="Ayna dükkânı."
        text="Televizyon ünite modelleri ölçüye göre üretilir. Emlak sunumunda montaj işlemleri de yapılır. Keşif İstanbul’da, adreste yapılır. Toplu fiyat, daire sayısı ve ölçü netleşmeden yazılmaz."
        crumbs={[{ label: "Ana sayfa", to: "/" }, { label: "Ayna dükkânı" }]}
      />
      <ul className="mx-auto grid max-w-6xl gap-6 px-5 py-14 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.title} className="border-t border-line pt-5">
            <h2 className="font-display text-3xl text-ink">{item.title}</h2>
            <p className="mt-3 text-stone">{item.text}</p>
          </li>
        ))}
      </ul>
      <section className="border-t border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-14 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl text-ink">İletişim</h2>
            <p className="mt-4 text-stone">
              Şantiye sorumlusu veya ofis, daire sayısını ve ilçeyi yazsın. Telefon {contact.phoneDisplay}. Çalışma saati {contact.hours}.
            </p>
          </div>
          {projectBySlug("mermer-somine") ? (
            <img
              src={projectBySlug("mermer-somine")?.image}
              alt={projectBySlug("mermer-somine")?.alt}
              className="aspect-[4/3] w-full object-cover"
            />
          ) : null}
        </div>
      </section>
      <section className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-3 px-5 py-14">
          <a href={whatsappHref()} className="bg-ink px-5 py-3 text-sm text-paper">
            WhatsApp
          </a>
          <Link to="/projeler" className="border border-line px-5 py-3 text-sm text-ink">
            Uygulamalar
          </Link>
          <Link to="/istanbul" className="border border-line px-5 py-3 text-sm text-ink">
            İstanbul ilçeleri
          </Link>
        </div>
      </section>
    </main>
  );
}
