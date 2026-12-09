import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/shell";
import { JsonLd, breadcrumbJson, pageHead } from "@/lib/seo";
import { contact, whatsappHref } from "@/lib/site";

const items = [
  { title: "TV ünitesi", text: "Askı, terazi ve priz yeri montajda kapanır. Ekran yerine oturunca iş biter." },
  { title: "Ayna", text: "Kemer, yuvarlak ayna ve dresuar duvara birlikte oturtulur." },
  { title: "Duvar kaplama", text: "Lambri ve panel atölyede kesilir. Adreste yalnızca montaj yapılır." },
  { title: "Teslim", text: "Işık yanar, hiza kontrol edilir, daire sahibine bırakılır." },
];

export const Route = createFileRoute("/montaj")({
  head: () =>
    pageHead({
      path: "/montaj",
      title: "Montaj işlemleri",
      description: "TV ünitesi, ayna ve duvar kaplama montajı yerinde yapılır. Üretim atölyede biter.",
    }),
  component: MontajPage,
});

function MontajPage() {
  return (
    <main id="icerik">
      <JsonLd data={breadcrumbJson([{ name: "Ana sayfa", path: "/" }, { name: "Montaj işlemleri", path: "/montaj" }])} />
      <PageIntro
        kicker="Montaj"
        title="Montaj işlemleri."
        text="Üretim atölyede biter. TV ünitesi, ayna ve duvar kaplama adreste monte edilir. Keşif için Habipler’deki atölyeden çıkılır, montaj işin yapılacağı adreste yapılır."
        crumbs={[{ label: "Ana sayfa", to: "/" }, { label: "Montaj işlemleri" }]}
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
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-5 py-14">
          <a href={whatsappHref()} className="bg-ink px-5 py-3 text-sm text-paper">
            WhatsApp
          </a>
          <a href={`tel:${contact.phoneTel}`} className="border border-line px-5 py-3 text-sm text-ink">
            {contact.phoneDisplay}
          </a>
          <Link to="/projeler" className="border border-line px-5 py-3 text-sm text-ink">
            Uygulamalar
          </Link>
        </div>
      </section>
    </main>
  );
}
