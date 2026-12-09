import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/shell";
import { JsonLd, breadcrumbJson, pageHead } from "@/lib/seo";
import { contact, site } from "@/lib/site";

export const Route = createFileRoute("/kvkk")({
  head: () =>
    pageHead({
      path: "/kvkk",
      title: "KVKK aydınlatma",
      description:
        "Zerafet İç Dekorasyon keşif formunda ad, telefon, ilçe ve not yalnızca geri dönüş için kullanılır.",
    }),
  component: KvkkPage,
});

function KvkkPage() {
  return (
    <main id="icerik">
      <JsonLd data={breadcrumbJson([{ name: "Ana sayfa", path: "/" }, { name: "KVKK", path: "/kvkk" }])} />
      <PageIntro
        kicker="KVKK"
        title="Aydınlatma metni."
        text="Keşif formundaki bilgiler, teklif için geri dönüş dışında kullanılmaz."
        crumbs={[{ label: "Ana sayfa", to: "/" }, { label: "KVKK" }]}
      />
      <div className="mx-auto max-w-3xl space-y-5 px-5 py-14 text-stone">
        <p>
          Veri sorumlusu {site.name}. Adres: {contact.streetAddress}, {contact.postalCode} {contact.district} / {contact.city}. Telefon: {contact.phoneDisplay}.
        </p>
        <p>
          Formda ad, telefon, şehir veya ilçe, duvar genişliği, ilgi alanı ve varsa not alınır. Amaç, keşif ve fiyat için sizinle konuşmaktır. Bu bilgiler bir satış listesine eklenmez ve üçüncü kişilere pazarlama için verilmez.
        </p>
        <p>
          Formu gönderince metin önce ekranda kalır. WhatsApp’a iletmeyi siz seçersiniz. Silinmesini veya düzeltilmesini isterseniz {contact.phoneDisplay} numarasından atölyeyi arayın.
        </p>
      </div>
    </main>
  );
}
