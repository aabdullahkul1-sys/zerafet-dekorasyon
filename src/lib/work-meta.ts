export const workMeta: Record<string, { w: number; h: number }> = {
  "/works/ahsap-merkez.jpg": { w: 1600, h: 1200 },
  "/works/altin-flut-duvar.jpg": { w: 1732, h: 1299 },
  "/works/altin-mermer.jpg": { w: 1009, h: 821 },
  "/works/antrasit-somine.jpg": { w: 1600, h: 1200 },
  "/works/antre-kemer-led.jpg": { w: 1357, h: 1159 },
  "/works/asimetrik.jpg": { w: 1600, h: 1200 },
  "/works/ayna-kemer.jpg": { w: 1200, h: 1600 },
  "/works/bej-flut-panel.jpg": { w: 1408, h: 768 },
  "/works/beton-ahsap.jpg": { w: 1600, h: 1200 },
  "/works/beton-raf.jpg": { w: 1600, h: 1200 },
  "/works/beyaz-kemer-halka.jpg": { w: 1112, h: 1686 },
  "/works/beyaz-lambri.jpg": { w: 1600, h: 1200 },
  "/works/cam-vitrin.jpg": { w: 1600, h: 1200 },
  "/works/ceviz-duvar.jpg": { w: 1600, h: 1200 },
  "/works/cift-dolap.jpg": { w: 1600, h: 1200 },
  "/works/cubuk-led.jpg": { w: 1376, h: 1200 },
  "/works/flut-dresuar.jpg": { w: 946, h: 1698 },
  "/works/gece-isik.jpg": { w: 1600, h: 1200 },
  "/works/gri-vitrin.jpg": { w: 1600, h: 1200 },
  "/works/halka-ayna-konsol.jpg": { w: 1299, h: 1732 },
  "/works/isikli-kemer-cita.jpg": { w: 1026, h: 1600 },
  "/works/krem-aplik.jpg": { w: 1600, h: 1200 },
  "/works/krem-cizgi.jpg": { w: 1600, h: 1200 },
  "/works/krem-yuzer-konsol.jpg": { w: 1600, h: 1200 },
  "/works/kristal.jpg": { w: 1200, h: 1600 },
  "/works/led-ayna.jpg": { w: 1037, h: 1389 },
  "/works/mermer-halo.jpg": { w: 968, h: 682 },
  "/works/mermer-konsol.jpg": { w: 1080, h: 849 },
  "/works/mermer-somine.jpg": { w: 1032, h: 1394 },
  "/works/mese-dikey-isik.jpg": { w: 1732, h: 1299 },
  "/works/mese-isikli-raf.jpg": { w: 1600, h: 1200 },
  "/works/mese-raf.jpg": { w: 1600, h: 1200 },
  "/works/nis-cerceve.jpg": { w: 1200, h: 1600 },
  "/works/organik-ayna.jpg": { w: 1492, h: 1508 },
  "/works/renk-kartela.jpg": { w: 738, h: 802 },
  "/works/sade-cerceve.jpg": { w: 1200, h: 1600 },
  "/works/siyah-organik-ayna.jpg": { w: 1299, h: 1732 },
  "/works/yesil-lambri.jpg": { w: 1080, h: 929 },
};

export function isPortrait(src: string) {
  const meta = workMeta[src];
  if (!meta) return false;
  return meta.h / meta.w > 1.05;
}

export function cardFrame(src: string) {
  return isPortrait(src) ? "aspect-[3/4] overflow-hidden bg-panel" : "aspect-[4/3] overflow-hidden bg-panel";
}

export function cardFit(src: string) {
  return isPortrait(src) ? "h-full w-full object-contain" : "h-full w-full object-cover object-center";
}
