import { createFileRoute } from "@tanstack/react-router";
import { QuoteForm } from "@/components/site/quote-form";
import { Crumbs } from "@/components/site/shell";
import { JsonLd, breadcrumbJson, pageHead } from "@/lib/seo";
import { contact, whatsappHref } from "@/lib/site";

export const Route = createFileRoute("/iletisim")({
  head: () =>
    pageHead({
      path: "/iletisim",
      title: "TV ünitesi keşif talebi",
      description:
        "Özel ölçü TV ünitesi için keşif talebi. Duvar genişliği, şehir ve ilgi alanını yazın. Net teklif, ölçü ve çizimden sonra gelir.",
    }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main id="icerik">
      <JsonLd data={breadcrumbJson([{ name: "Ana sayfa", path: "/" }, { name: "İletişim", path: "/iletisim" }])} />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <Crumbs items={[{ label: "Ana sayfa", to: "/" }, { label: "İletişim" }]} />
        <p className="mt-4 text-xs tracking-widest text-brass uppercase">İletişim</p>
        <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Keşif ve teklif</h1>
        <p className="mt-4 text-stone">
          Zerafet İç Dekorasyon, ayna ve özel ölçü TV ünitesi üretir. 180×80 cm LED’li ayna 3.500 TL’den başlar. TV ünitesi teklifi, ölçü alındıktan sonra hazırlanır.
        </p>
        <dl className="mt-8 space-y-4 text-sm">
          <div>
            <dt className="text-stone">Atölye</dt>
            <dd className="text-ink">
              <a href={contact.mapUrl} target="_blank" rel="noreferrer">
                {contact.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-stone">Saatler</dt>
            <dd className="text-ink">{contact.hours}</dd>
          </div>
          <div>
            <dt className="text-stone">Hizmet</dt>
            <dd className="text-ink">{contact.serviceNote}</dd>
          </div>
          <div>
            <dt className="text-stone">Telefon</dt>
            <dd>
              <a className="text-ink" href={`tel:${contact.phoneTel}`}>
                {contact.phoneDisplay}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-stone">WhatsApp</dt>
            <dd>
              <a className="text-ink" href={whatsappHref()}>
                {contact.phoneDisplay}
              </a>
            </dd>
          </div>
          {contact.instagram ? (
            <div>
              <dt className="text-stone">Instagram</dt>
              <dd>
                <a className="text-ink" href={contact.instagram} target="_blank" rel="noreferrer">
                  {contact.instagramHandle}
                </a>
              </dd>
            </div>
          ) : null}
        </dl>
        <iframe
          title="Atölye haritası, Habipler Mahallesi 2723. Sokak No 27A Sultangazi"
          src="https://maps.google.com/maps?q=Habipler+Mahallesi+2723.+Sokak+No+27A+Sultangazi+Istanbul&z=16&output=embed"
          className="mt-6 aspect-[4/3] w-full border border-line"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <QuoteForm />
      </div>
    </main>
  );
}
