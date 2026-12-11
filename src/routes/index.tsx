import { createFileRoute, Link } from "@tanstack/react-router";
import { faq, featuredProjects, projectBySlug, projects, serviceSeo, services, steps } from "@/lib/content";
import { JsonLd, faqJson, organizationJson, pageHead } from "@/lib/seo";
import { contact, mirrorPrice, site, whatsappHref } from "@/lib/site";
import { WorkImage } from "@/components/site/work-image";
import { cardFit, cardFrame } from "@/lib/work-meta";

export const Route = createFileRoute("/")({
  head: () => {
    const base = pageHead({
      path: "/",
      title: `${site.name} — ${site.tagline}`,
      description: site.description,
    });
    const stem = "cubuk-led";
    return {
      ...base,
      links: [
        {
          rel: "preload",
          as: "image",
          href: `/works/opt/${stem}-800.avif`,
          type: "image/avif",
        },
        ...base.links,
      ],
    };
  },
  component: Home,
});

function Home() {
  const lead = projectBySlug("cubuk-led") ?? featuredProjects[0];
  const rest = featuredProjects.filter((item) => item.slug !== lead.slug).slice(0, 4);
  const reel = [...projects, ...projects];
  const json = {
    ...organizationJson(lead.image),
    makesOffer: services.map((item) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: serviceSeo[item.slug]?.title ?? item.title,
        url: `${site.url}/hizmetler/${item.slug}`,
      },
    })),
  };

  return (
    <main id="icerik">
      <JsonLd data={json} />
      <JsonLd data={faqJson(faq)} />
      <section aria-label="İş galerisi" className="overflow-hidden border-b border-line bg-ink">
        <div className="gallery-flow flex w-max gap-1 py-1">
          {reel.map((project, index) => (
            <Link
              key={`${project.slug}-${index}`}
              to="/projeler/$slug"
              params={{ slug: project.slug }}
              className="block shrink-0"
              tabIndex={index >= projects.length ? -1 : 0}
              aria-hidden={index >= projects.length ? true : undefined}
            >
              <WorkImage
                src={project.image}
                alt={index >= projects.length ? "" : project.alt}
                priority={index < 5}
                sizes="280px"
                className="h-36 w-auto max-w-none sm:h-52"
              />
            </Link>
          ))}
        </div>
      </section>

      <section className="grid lg:grid-cols-2">
        <div className="order-2 flex flex-col justify-center gap-8 px-5 py-10 sm:px-8 lg:order-1 lg:px-12 lg:py-14">
          <div>
            <p className="text-xs tracking-widest text-brass uppercase">Zerafet İç Dekorasyon</p>
            <h1 className="mt-4 max-w-xl font-display text-4xl text-ink sm:text-6xl">
              Özel ölçü ayna ve TV ünitesi.
            </h1>
            <p className="mt-5 max-w-md text-stone">
              LED’li ayna, TV duvarı, lambri ve dresuar. Ölçü yerinde alınır, üretim atölyede biter, montaj evde yapılır.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/projeler" className="bg-ink px-5 py-3 text-sm text-paper">
              Projeleri gör
            </Link>
            <Link to="/iletisim" className="border border-line px-5 py-3 text-sm text-ink">
              Keşif talep et
            </Link>
          </div>
        </div>
        <div className="order-1 relative min-h-80 lg:order-2">
          <WorkImage
            src={lead.image}
            alt={lead.alt}
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <p className="absolute bottom-4 left-4 bg-paper px-3 py-2 text-xs text-ink">{lead.title}</p>
        </div>
      </section>

      <section className="border-y border-line">
        <ul className="mx-auto grid max-w-6xl gap-px bg-line sm:grid-cols-3">
          {[
            ["Özel ölçü", "Duvar, priz ve ekran ölçüsü birlikte ele alınır. Hazır modül kullanılmaz."],
            ["Entegre aydınlatma", "LED ve aplik, panelin içinde planlanır."],
            ["Tek atölye", "Lambri, vitrin, şömine ve ayna aynı ekip tarafından üretilir."],
          ].map(([title, text]) => (
            <li key={title} className="bg-paper px-5 py-8">
              <h2 className="font-display text-2xl text-ink">{title}</h2>
              <p className="mt-2 text-sm text-stone">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 lg:grid-cols-2">
          <div>
            <p className="text-xs tracking-widest text-brass uppercase">Ayna ve dresuar</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">Ayna, duvarınıza göre yapılır.</h2>
            <p className="mt-4 max-w-md text-panel">
              180×80 cm LED’li ayna 3.500 TL’den başlar. Kemer ayna, yuvarlak ayna, flüt kaplama ve dresuar bu tutara dahil değildir. Onların fiyatı, yerinde ölçü alındıktan sonra ayrıca belirlenir.
            </p>
            <p className="mt-8 font-display text-5xl">{mirrorPrice.from}</p>
            <p className="text-sm text-panel">{mirrorPrice.size}, başlangıç fiyatı</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={whatsappHref()} className="bg-paper px-5 py-3 text-sm text-ink">
                WhatsApp
              </a>
              <Link to="/hizmetler/$slug" params={{ slug: "ayna-unitesi" }} className="border border-stone px-5 py-3 text-sm text-paper">
                Ayna ve dresuar
              </Link>
            </div>
            <a href={`tel:${contact.phoneTel}`} className="mt-4 inline-block text-sm text-panel">
              {contact.phoneDisplay}
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {(["ayna-kemer", "flut-dresuar"] as const).map((slug) => {
              const project = projectBySlug(slug);
              if (!project) return null;
              return (
                <Link key={slug} to="/projeler/$slug" params={{ slug }} className="block">
                    <WorkImage src={project.image} alt={project.alt} className="aspect-[3/4] w-full object-contain" sizes="(min-width: 1024px) 20vw, 50vw" />
                  <p className="mt-2 text-sm text-paper">{project.title}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>


      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs tracking-widest text-brass uppercase">Panel renkleri</p>
          <h2 className="mt-3 font-display text-4xl text-ink">Dokuz standart renk</h2>
          <p className="mt-4 text-stone">
            Flüt ve düz panelde kullanılan kartela. Andezit, Kaya Gri, Su Yeşili, Anadolu Cevizi, Teak, Çöl Kumu, Islak Kum, Sahra Krem ve Beyaz.
          </p>
          <img
            src="/works/renk-kartela.jpg"
            alt="Panel renk kartelası: Andezit, Kaya Gri, Su Yeşili, Anadolu Cevizi, Teak, Çöl Kumu, Islak Kum, Sahra Krem ve Beyaz"
            className="mx-auto mt-8 w-full border border-line"
          />
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-16 lg:grid-cols-2 sm:py-20">
          <div className="border border-line bg-foam px-6 py-10">
            <p className="text-xs tracking-widest text-brass uppercase">Önce</p>
            <h2 className="mt-3 font-display text-4xl text-ink">Boş duvar</h2>
            <p className="mt-4 text-stone">
              Keşifte duvar boştur. Priz, tavan yüksekliği ve ekran ölçüsü yerinde alınır. İş bitmeden önce fotoğrafı çekilmez.
            </p>
          </div>
          <div>
            <p className="text-xs tracking-widest text-brass uppercase">Sonra</p>
            <h2 className="mt-3 font-display text-3xl text-ink">{lead.title}</h2>
            <WorkImage
              src={lead.image}
              alt={lead.alt}
              className="mt-4 aspect-[4/3] w-full object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-4xl text-ink">Seçilen uygulamalar</h2>
          <Link to="/projeler" className="text-sm text-brass">
            Tümü
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {rest.map((project) => (
            <Link key={project.slug} to="/projeler/$slug" params={{ slug: project.slug }} className="group block">
              <div className={cardFrame(project.image)}>
                <WorkImage
                  src={project.image}
                  alt={project.alt}
                  className={`${cardFit(project.image)} transition duration-300 group-hover:scale-[1.02]`}
                />
              </div>
              <p className="mt-3 text-xs tracking-widest text-stone uppercase">{project.room}</p>
              <h3 className="font-display text-2xl text-ink">{project.title}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-foam">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[0.8fr_1.2fr] sm:py-20">
          <div>
            <p className="text-xs tracking-widest text-brass uppercase">Hizmetler</p>
            <h2 className="mt-3 font-display text-4xl text-ink">Üretim kalemleri</h2>
            <Link to="/hizmetler" className="mt-6 inline-flex text-sm text-ink">
              Hizmetlerin tümü
            </Link>
          </div>
          <ul>
            {services.map((service) => (
              <li key={service.slug} className="border-b border-line">
                <Link to="/hizmetler/$slug" params={{ slug: service.slug }} className="flex items-baseline justify-between gap-4 py-4">
                  <span className="text-xs text-brass">{service.index}</span>
                  <span className="flex-1">
                    <span className="block font-display text-2xl text-ink">{serviceSeo[service.slug]?.title ?? service.title}</span>
                    <span className="mt-1 block text-sm text-stone">{service.lead}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <h2 className="font-display text-4xl text-ink">Çalışma düzeni</h2>
        <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li key={step.index}>
              <p className="font-display text-3xl text-brass">{step.index}</p>
              <h3 className="mt-2 text-lg text-ink">{step.title}</h3>
              <p className="mt-2 text-sm text-stone">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <h2 className="font-display text-4xl text-ink">İstanbul</h2>
          <p className="mt-4 max-w-2xl text-stone">
            Duvar ve ayna uygulamaları ilçelerde yerinde yapılır. TV ünitesi de aynı atölyeden çıkar.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/istanbul" className="border border-line px-5 py-3 text-sm text-ink">
              İlçeler
            </Link>
            <Link to="/duvar-dekorasyonu" className="border border-line px-5 py-3 text-sm text-ink">
              Duvar dekorasyonu
            </Link>
            <Link to="/ayna-dekorasyonu" className="border border-line px-5 py-3 text-sm text-ink">
              Ayna dekorasyonu
            </Link>
            <Link to="/montaj" className="border border-line px-5 py-3 text-sm text-ink">
              Montaj işlemleri
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
          <h2 className="font-display text-4xl text-ink">Atölyeden not</h2>
          <p className="mt-4 text-stone">
            Müşteri adıyla yorum yazılmaz. Yapılan işin fotoğrafı proje sayfasındadır. Keşif ve fiyat için atölyeyi arayın ya da WhatsApp’tan yazın.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={whatsappHref()} className="bg-ink px-5 py-3 text-sm text-paper">
              WhatsApp
            </a>
            <a href={`tel:${contact.phoneTel}`} className="border border-line px-5 py-3 text-sm text-ink">
              {contact.phoneDisplay}
            </a>
            {contact.instagram ? (
              <a href={contact.instagram} target="_blank" rel="noreferrer" className="border border-line px-5 py-3 text-sm text-ink">
                Instagram
              </a>
            ) : null}
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
          <h2 className="font-display text-4xl text-ink">Sık sorulan sorular</h2>
          <div className="mt-6">
            {faq.map((item) => (
              <details key={item.q} className="group border-b border-line">
                <summary className="flex items-center justify-between gap-4 py-4 text-ink">
                  {item.q}
                  <span className="text-brass group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="pb-4 text-sm text-stone">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
