import { createFileRoute, notFound } from "@tanstack/react-router";
import { NotFoundPage } from "@/components/site/shell";
import { site } from "@/lib/site";

export const Route = createFileRoute("/$")({
  beforeLoad: () => {
    throw notFound();
  },
  head: () => ({
    meta: [
      { title: `Sayfa bulunamadı · ${site.name}` },
      {
        name: "description",
        content: "Aradığınız sayfa yok. Zerafet İç Dekorasyon proje ve hizmetlerine dönebilirsiniz.",
      },
      { name: "robots", content: "noindex, follow" },
    ],
  }),
  notFoundComponent: NotFoundPage,
});
