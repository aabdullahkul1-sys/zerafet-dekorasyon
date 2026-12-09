export type Tag = "lambri" | "mermer" | "ahsap" | "vitrin" | "somine" | "ayna";

export type Project = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  alt: string;
  tags: Tag[];
  room: string;
  story: string;
  specs: { label: string; value: string }[];
  featured?: boolean;
};

export type Service = {
  slug: string;
  index: string;
  title: string;
  lead: string;
  body: string[];
  points: string[];
  tag: Tag;
};

export const filters: { id: Tag | "tumu"; label: string }[] = [
  { id: "tumu", label: "Tümü" },
  { id: "lambri", label: "Lambri" },
  { id: "mermer", label: "Mermer" },
  { id: "ahsap", label: "Ahşap" },
  { id: "vitrin", label: "Vitrin" },
  { id: "somine", label: "Şömine" },
  { id: "ayna", label: "Ayna" },
];

export const projects: Project[] = [
  {
    slug: "isikli-kemer-cita",
    title: "Işıklı kemer ve çıtalar",
    excerpt: "Kemer ayna, iki daire ve arkadan aydınlatmalı dikey çıtalar. Altta asma dresuar.",
    image: "/works/isikli-kemer-cita.jpg",
    alt: "LED konturlu kemer ayna, iki yuvarlak ayna, beyaz asma dresuar ve ışıklı dikey çıtalar",
    tags: ["ayna", "lambri"],
    room: "Antre",
    story:
      "Antre duvarı bir ayna kompozisyonu. Solda boydan kemer, üstte iki daire, ışık kontur boyunca iniyor. Sağdaki çıtalar duvardan kopuk ve arkadan aydınlatılıyor. Dresuar iki çekmeceli ve asma.",
    specs: [
      { label: "Ayna", value: "Kemer ve iki daire" },
      { label: "Işık", value: "Kontur ve çıta arkası" },
      { label: "Dresuar", value: "Asma, iki çekmece" },
      { label: "Yan", value: "Dikey çıta" },
    ],
  },
  {
    slug: "halka-ayna-konsol",
    title: "Halka ayna, asma konsol",
    excerpt: "Yuvarlak LED ayna, tek çekmeceli konsol ve boydan flüt panel.",
    image: "/works/halka-ayna-konsol.jpg",
    alt: "Halka LED ışıklı yuvarlak ayna, bej asma konsol ve flütlü duvar paneli",
    tags: ["ayna", "lambri"],
    room: "Antre",
    story:
      "Ayna kendi ışığını taşıyor. Halka LED yüzü çevreliyor, konsol tek çekmece ve asma. Sağda boydan flüt panel kapı kotuna kadar iniyor.",
    specs: [
      { label: "Ayna", value: "Yuvarlak, halka LED" },
      { label: "Konsol", value: "Asma, tek çekmece" },
      { label: "Panel", value: "Boydan flüt" },
      { label: "Yer", value: "Kapı yanı" },
    ],
  },
  {
    slug: "siyah-organik-ayna",
    title: "Siyah flüt, organik ayna",
    excerpt: "Koyu flüt panelin içinde kenarı serbest, konturu ışıklı ayna.",
    image: "/works/siyah-organik-ayna.jpg",
    alt: "Siyah flütlü duvarda LED konturlu organik form ayna ve asma raf",
    tags: ["ayna", "lambri"],
    room: "Antre",
    story:
      "Koridor duvarı siyah flütle kaplı. Ayna düz bir dikdörtgen değil; kenar serbest bırakıldı ve kontur sıcak LED ile çizildi. Altında dar asma raf var.",
    specs: [
      { label: "Duvar", value: "Siyah flüt" },
      { label: "Ayna", value: "Organik form" },
      { label: "Işık", value: "Kontur LED" },
      { label: "Raf", value: "Asma" },
    ],
  },
  {
    slug: "krem-yuzer-konsol",
    title: "Krem duvar, yüzer konsol",
    excerpt: "İki yanda krem flüt ve dikey ışık. Ortada TV, altta ışıklı asma konsol.",
    image: "/works/krem-yuzer-konsol.jpg",
    alt: "Krem flütlü TV duvarı, dikey LED çizgileri ve alttan aydınlatmalı yüzer konsol",
    tags: ["lambri"],
    room: "Salon",
    story:
      "Duvar baştan sona krem. Flüt kanatların içinde dikey ışık iniyor. Televizyon orta panelde, konsol duvardan kopuk ve altı aydınlık.",
    specs: [
      { label: "Duvar", value: "Krem flüt" },
      { label: "Işık", value: "Dikey LED" },
      { label: "Konsol", value: "Yüzer, alttan ışık" },
      { label: "Panel", value: "Düz krem" },
    ],
  },
  {
    slug: "mese-isikli-raf",
    title: "Meşe duvar, ışıklı raf",
    excerpt: "Tam duvar meşe flüt, sağda aydınlatmalı raflar ve beyaz asma konsol.",
    image: "/works/mese-isikli-raf.jpg",
    alt: "Meşe flütlü TV duvarı, ışıklı niş raflar ve beyaz asma konsol",
    tags: ["ahsap", "lambri", "vitrin"],
    room: "Salon",
    story:
      "Duvarın tamamı meşe flüt. Televizyon askı koluyla panele bağlanıyor. Sağda beş gözlü niş içeriden aydınlatılıyor. Konsol beyaz, üç gözlü ve asma.",
    specs: [
      { label: "Duvar", value: "Meşe flüt, tam boy" },
      { label: "TV", value: "Askı kolu" },
      { label: "Raf", value: "Beş göz, ışıklı" },
      { label: "Konsol", value: "Beyaz, asma" },
    ],
  },
  {
    slug: "mese-dikey-isik",
    title: "Meşe flüt, dikey ışık",
    excerpt: "İki yanda meşe flüt, arada gri zemin ve arkadan aydınlatmalı TV nişi.",
    image: "/works/mese-dikey-isik.jpg",
    alt: "Meşe flütlü TV duvarı, dikey LED çizgileri, ahşap tablalı beyaz konsol",
    tags: ["ahsap", "lambri"],
    room: "Salon",
    story:
      "Yan kanatlar meşe flüt. Ortadaki gri zemin televizyonu öne alıyor, nişin arkası sıcak ışıkla yıkanıyor. Dikey LED çizgileri flütün içinde iniyor. Konsol beyaz, üst tablası ahşap.",
    specs: [
      { label: "Yanlar", value: "Meşe flüt" },
      { label: "Niş", value: "Arkadan aydınlatmalı" },
      { label: "Işık", value: "Dikey LED çizgileri" },
      { label: "Konsol", value: "Beyaz, ahşap tabla" },
    ],
  },
  {
    slug: "altin-flut-duvar",
    title: "Sıcak ışık, flütlü duvar",
    excerpt: "Flütlü yanlar sıcak ışıkla yıkanıyor. Beyaz panel ve uzun asma konsol.",
    image: "/works/altin-flut-duvar.jpg",
    alt: "Sıcak ışıklı flütlü TV duvarı, beyaz panel ve uzun asma konsol",
    tags: ["lambri"],
    room: "Salon",
    story:
      "Flüt duvarın iki yanında. Işık çıtaların arasından ve panelin çevresinden geliyor. Televizyon beyaz panelin üzerinde, altta uzun asma konsol.",
    specs: [
      { label: "Duvar", value: "Flütlü lambri" },
      { label: "Panel", value: "Beyaz, çevresi ışıklı" },
      { label: "Işık", value: "Sıcak, dikey" },
      { label: "Konsol", value: "Uzun, asma" },
    ],
  },
  {
    slug: "beyaz-kemer-halka",
    title: "Beyaz kemer ve halka ayna",
    excerpt: "Antrede boydan kemer ayna, halka ayna ve iki çekmeceli asma dresuar.",
    image: "/works/beyaz-kemer-halka.jpg",
    alt: "Beyaz flütlü duvarda LED’li kemer ayna, halka ayna ve asma dresuar",
    tags: ["ayna", "lambri"],
    room: "Antre",
    story:
      "Duvar beyaz flüt. Solda boydan kemer ayna, ışık kontur boyunca iniyor. Sağ üstte halka ayna, altta iki çekmeceli asma dresuar. Ölçü kapı boşluğuna göre alındı.",
    specs: [
      { label: "Ayna", value: "Kemer ve halka" },
      { label: "Işık", value: "Ayna konturu" },
      { label: "Dresuar", value: "Asma, iki çekmece" },
      { label: "Duvar", value: "Beyaz flüt" },
    ],
  },
  {
    slug: "antre-kemer-led",
    title: "Antrede ışıklı kemer ayna",
    excerpt: "Bej flüt duvarda kemer ayna, asma konsol ve duvar dolabı.",
    image: "/works/antre-kemer-led.jpg",
    alt: "Bej flütlü antre duvarı, LED konturlu kemer ayna ve asma konsol",
    tags: ["ayna", "lambri"],
    room: "Antre",
    story:
      "Antre duvarı baştan sona bej flüt. Sağda kemer ayna, konturu sıcak LED. Altında iki çekmeceli asma konsol. Solda duvar dolabı ve askılık, kapı payı boş bırakıldı.",
    specs: [
      { label: "Duvar", value: "Bej flüt" },
      { label: "Ayna", value: "Kemer, LED kontur" },
      { label: "Konsol", value: "Asma, iki çekmece" },
      { label: "Yan", value: "Duvar dolabı" },
    ],
  },
  {
    slug: "bej-flut-panel",
    title: "Bej flüt, gizli ışık",
    excerpt: "TV’nin iki yanında bej flüt, panelin çevresinde ince ışık çizgisi.",
    image: "/works/bej-flut-panel.jpg",
    alt: "Bej flütlü salon duvarı, gizli ışıklı TV paneli ve uzun asma konsol",
    tags: ["lambri"],
    room: "Salon",
    story:
      "Panel duvardan bir kademe içeride. Işık üstten ve alttan ince bir çizgi olarak geliyor. İki yanda bej flüt aynı ritmi tutuyor. Konsol uzun, kapaklı ve duvardan kopuk.",
    specs: [
      { label: "Yanlar", value: "Bej flüt" },
      { label: "Panel", value: "Gizli ışık çerçevesi" },
      { label: "Konsol", value: "Uzun, asma" },
      { label: "Zemin", value: "Düz bej" },
    ],
  },
  {
    slug: "organik-ayna",
    title: "Organik form ayna",
    excerpt: "Düz duvarda boydan, kenarı serbest biçimli ayna.",
    image: "/works/organik-ayna.jpg",
    alt: "Açık renk salonda boydan organik form ayna",
    tags: ["ayna"],
    room: "Salon",
    story:
      "Çerçevesiz, kenarı düz bir geometriye bağlı olmayan boydan ayna. Duvar sade bırakıldı; ayna tek parça olarak ölçülür.",
    specs: [
      { label: "Ayna", value: "Boydan, organik form" },
      { label: "Çerçeve", value: "Yok" },
      { label: "Duvar", value: "Düz, açık renk" },
      { label: "Ölçü", value: "Duvara göre" },
    ],
  },
  {
    slug: "mermer-somine",
    title: "Mermer panel, şömineli konsol",
    excerpt: "Beyaz mermer görünümlü panel, iki yanda krem lambri, ortada elektrikli şömine.",
    image: "/works/mermer-somine.jpg",
    alt: "Beyaz mermer TV duvarı, yanlarda krem lambri, şömineli asma konsol ve dikey aplikler",
    tags: ["mermer", "somine", "lambri"],
    room: "Salon",
    featured: true,
    story:
      "Televizyon mermer görünümlü panelin içinde duruyor. İki yanda flütlü lambri, altta üç bölmeli asma konsolun ortasında elektrikli şömine. Tavan kotunda gizli ışık bandı, yanlarda ince dikey aplikler.",
    specs: [
      { label: "Panel", value: "Mermer görünümlü" },
      { label: "Yanlar", value: "Flütlü krem lambri" },
      { label: "Konsol", value: "Asma, şömineli orta göz" },
      { label: "Işık", value: "Tavan bandı ve dikey aplik" },
    ],
  },
  {
    slug: "cubuk-led",
    title: "Çubuk LED, krem lambri",
    excerpt: "Krem flütün üstünde ayrı boylarda dikey çubuk LED. TV çerçevesi ve asma konsol aynı ışıkta.",
    image: "/works/cubuk-led.jpg",
    alt: "Krem lambri TV duvarı, farklı boylarda dikey çubuk LED, ışıklı TV çerçevesi ve asma konsol",
    tags: ["lambri"],
    room: "Salon",
    featured: true,
    story:
      "Duvarın tamamı krem flüt. Işık, panelin üstünden inen çubuk LED’lerle geliyor; boylar bilinçli olarak aynı değil. Televizyon ince bir ışık çerçevesinin içinde, konsol duvardan kopuk ve altı da aydınlık.",
    specs: [
      { label: "Duvar", value: "Krem flütlü lambri" },
      { label: "Işık", value: "Dikey çubuk LED" },
      { label: "TV", value: "Işıklı çerçeve" },
      { label: "Konsol", value: "Asma, kapaklı" },
    ],
  },
  {
    slug: "antrasit-somine",
    title: "Antrasit lambri, ateş çizgisi",
    excerpt: "Koyu dikey çıtalar, beyaz aplikler ve konsolun içinde elektrikli şömine.",
    image: "/works/antrasit-somine.jpg",
    alt: "Antrasit lambri TV duvarı, dikey aplikler, ışıklı vitrin ve şömineli konsol",
    tags: ["lambri", "somine", "vitrin"],
    room: "Salon",
    featured: true,
    story:
      "Tüm duvar antrasit flütle kaplı. TV paneli ince bir ışık çerçevesiyle ayrılıyor. Solda boydan ışıklı vitrin, konsolun ortasında elektrikli şömine, iki yanda dikey aplik.",
    specs: [
      { label: "Duvar", value: "Antrasit flütlü lambri" },
      { label: "Vitrin", value: "Boydan, sıcak ışık" },
      { label: "Konsol", value: "Asma, şömineli" },
      { label: "Aplik", value: "Çift, dikey" },
    ],
  },
  {
    slug: "ceviz-duvar",
    title: "Ceviz kaplama, tam duvar",
    excerpt: "Duvarın tamamı ceviz. TV nişi arkadan ışık alıyor, yanlarda ince metal çizgi.",
    image: "/works/ceviz-duvar.jpg",
    alt: "Tam duvar ceviz kaplama TV ünitesi, arkadan aydınlatmalı niş ve asma konsol",
    tags: ["ahsap", "lambri"],
    room: "Salon",
    featured: true,
    story:
      "Panel, konsol ve yan kanatlar aynı ceviz kaplamada. Televizyon nişi geriden yıkanıyor. Dar dikey şeritler metal çıta ile ritmi kırıyor.",
    specs: [
      { label: "Kaplama", value: "Ceviz, tam duvar" },
      { label: "Niş", value: "Arkadan aydınlatmalı" },
      { label: "Konsol", value: "Asma, çok gözlü" },
      { label: "Detay", value: "Dikey metal çizgi" },
    ],
  },
  {
    slug: "yesil-lambri",
    title: "Adaçayı lambri",
    excerpt: "Yeşil flütlü duvar, beyaz TV paneli ve boydan ışıklı vitrin.",
    image: "/works/yesil-lambri.jpg",
    alt: "Adaçayı yeşil lambri duvar, beyaz LED çerçeveli TV paneli ve ışıklı cam vitrin",
    tags: ["lambri", "vitrin"],
    room: "Salon",
    featured: true,
    story:
      "Renk burada duvarın kendisi. Adaçayı flüt, beyaz panel ve sıcak vitrin ışığı tek kompozisyonda duruyor. TV çerçevesi gizli LED ile ayrılıyor.",
    specs: [
      { label: "Duvar", value: "Adaçayı flütlü lambri" },
      { label: "Panel", value: "Beyaz, LED çerçeve" },
      { label: "Vitrin", value: "Boydan, camlı" },
      { label: "Konsol", value: "Beyaz, alçak" },
    ],
  },
  {
    slug: "altin-mermer",
    title: "Gri mermer, altın damar",
    excerpt: "Altın damarlı mermer, meşe şerit ve altın raflı açık vitrin.",
    image: "/works/altin-mermer.jpg",
    alt: "Altın damarlı gri mermer TV duvarı, ahşap şerit ve altın raflı vitrin",
    tags: ["mermer", "vitrin", "ahsap"],
    room: "Salon",
    story:
      "Gri mermer görünümlü yüzey altın damarla kesiliyor. Solda ahşap flüt ve aplik, sağda altın profilli açık raflar. Alt konsol sade ve beyaz.",
    specs: [
      { label: "Panel", value: "Gri mermer, altın damar" },
      { label: "Sol", value: "Ahşap flüt ve aplik" },
      { label: "Sağ", value: "Altın raflı vitrin" },
      { label: "Konsol", value: "Beyaz, çok gözlü" },
    ],
  },
  {
    slug: "krem-cizgi",
    title: "Düşen ışık çizgileri",
    excerpt: "Krem lambri üzerinde iki yanda farklı boyda dikey LED hatları.",
    image: "/works/krem-cizgi.jpg",
    alt: "Krem lambri duvarda düşen LED çizgileri, ışıklı TV çerçevesi ve asma konsol",
    tags: ["lambri"],
    room: "Salon",
    featured: true,
    story:
      "Duvar baştan sona krem flüt. Televizyonun iki yanında boyları değişen dikey ışık çizgileri ritmi kuruyor. Konsol beş gözlü ve duvardan kopuk.",
    specs: [
      { label: "Duvar", value: "Krem flütlü lambri" },
      { label: "Işık", value: "Dikey LED hatları" },
      { label: "Çerçeve", value: "Gizli LED" },
      { label: "Konsol", value: "Asma, beş göz" },
    ],
  },
  {
    slug: "krem-aplik",
    title: "Çift aplik, açık raf",
    excerpt: "Yukarı-aşağı aplikler flütü yıkıyor; sağda boydan açık raf.",
    image: "/works/krem-aplik.jpg",
    alt: "Krem lambri TV ünitesi, çift duvar aplik ve boydan açık raf",
    tags: ["lambri", "vitrin"],
    room: "Salon",
    story:
      "Aplikler ışığı hem tavana hem konsola bırakıyor. TV paneli duvardan bir kademe önde. Sağ kanat açık raflı, alttaki konsol geniş ve sade.",
    specs: [
      { label: "Duvar", value: "Krem flüt" },
      { label: "Aplik", value: "Çift, yukarı-aşağı" },
      { label: "Raf", value: "Boydan açık" },
      { label: "Konsol", value: "Geniş, kapaklı" },
    ],
  },
  {
    slug: "gri-vitrin",
    title: "Gri lambri, ışıklı nişler",
    excerpt: "İki yanda sıcak ışıklı niş, ortada gri panel ve uzun konsol.",
    image: "/works/gri-vitrin.jpg",
    alt: "Gri flütlü TV duvarı, iki yanda ışıklı nişler ve uzun konsol",
    tags: ["lambri", "vitrin"],
    room: "Salon",
    story:
      "Gri flüt duvarın tamamını kaplıyor. Nişler panelin iki yanında, içleri sıcak ışıkla. Konsol alçak ve kesintisiz.",
    specs: [
      { label: "Duvar", value: "Gri flütlü lambri" },
      { label: "Niş", value: "İki yanda, ışıklı" },
      { label: "Panel", value: "LED çerçeveli" },
      { label: "Konsol", value: "Uzun, kapaklı" },
    ],
  },
  {
    slug: "cam-vitrin",
    title: "Cam kapaklı ikiz vitrin",
    excerpt: "TV’nin iki yanında boydan cam vitrin, içinde dikey LED.",
    image: "/works/cam-vitrin.jpg",
    alt: "Bej lambri duvarda cam kapaklı ışıklı ikiz vitrin ve TV paneli",
    tags: ["vitrin", "lambri"],
    room: "Salon",
    story:
      "Simetrik kurulum. İki cam vitrin aynı ritmi tekrarlıyor, dikey ışık rafları ayırıyor. Orta panel sade, konsol dört gözlü.",
    specs: [
      { label: "Vitrin", value: "Cam kapaklı, ikiz" },
      { label: "Işık", value: "Dikey LED" },
      { label: "Duvar", value: "Bej flüt" },
      { label: "Konsol", value: "Dört göz" },
    ],
  },
  {
    slug: "beton-ahsap",
    title: "Beton panel, ceviz çerçeve",
    excerpt: "Ceviz duvarın içinde beton görünümlü panel, kitaplık ve ses barı.",
    image: "/works/beton-ahsap.jpg",
    alt: "Ceviz kaplama duvarda beton görünümlü TV paneli, kitaplık ve ses barı",
    tags: ["ahsap", "vitrin"],
    room: "Salon",
    featured: true,
    story:
      "Yaşayan bir salon. Ceviz kaplama duvar, beton görünümlü panel ve sıcak LED çerçeve. Solda kitaplık, konsolun üstünde ses barı.",
    specs: [
      { label: "Duvar", value: "Ceviz kaplama" },
      { label: "Panel", value: "Beton görünümlü" },
      { label: "Depolama", value: "Açık kitaplık" },
      { label: "Işık", value: "Panel çevresi LED" },
    ],
  },
  {
    slug: "gece-isik",
    title: "Gece senaryosu",
    excerpt: "Karanlıkta yalnızca aplikler, vitrinler ve panel çerçevesi yanıyor.",
    image: "/works/gece-isik.jpg",
    alt: "Gece ışığında lambri TV duvarı, ışıklı vitrinler ve yere düşen aplik ışığı",
    tags: ["lambri", "vitrin"],
    room: "Salon",
    story:
      "Aydınlatma senaryosu gündüzden ayrı düşünülüyor. Aplikler yere iki damla bırakıyor, vitrinler içeriden yanıyor, panel çerçevesi tavana doğru yükseliyor.",
    specs: [
      { label: "Senaryo", value: "Gece, loş" },
      { label: "Aplik", value: "Yukarı-aşağı" },
      { label: "Vitrin", value: "Siyah çerçeve, ışıklı" },
      { label: "Konsol", value: "Asma, açık orta göz" },
    ],
  },
  {
    slug: "beyaz-lambri",
    title: "Beyaz, baştan sona",
    excerpt: "Duvarın tümü beyaz flüt. İki yanda kısa ışık çizgileri, ortada yüzen konsol.",
    image: "/works/beyaz-lambri.jpg",
    alt: "Beyaz flütlü tam duvar, dikey LED çizgileri ve asma beyaz konsol",
    tags: ["lambri"],
    room: "Salon",
    story:
      "Süs az, ritim çok. Beyaz flüt kapıdan kapıya sürüyor. Dikey ışıklar simetrik değil; biri uzun, diğeri kısa. Konsol duvardan kopuk.",
    specs: [
      { label: "Duvar", value: "Beyaz flüt, tam boy" },
      { label: "Işık", value: "Asimetrik dikey LED" },
      { label: "Panel", value: "Gizli çerçeve ışığı" },
      { label: "Konsol", value: "Asma, üç göz" },
    ],
  },
  {
    slug: "mermer-halo",
    title: "Mermer ve halo",
    excerpt: "Mermer yüzeyin önünde yüzen beyaz panel, çevresi kesintisiz ışık.",
    image: "/works/mermer-halo.jpg",
    alt: "Mermer duvarda halo ışıklı beyaz TV paneli ve asma konsol",
    tags: ["mermer", "lambri"],
    room: "Salon",
    story:
      "Mermer görünümlü zemin düz, panel ondan bir katman önde. Işık panelin arkasından taşıyor. Sağda flüt, altta sade asma konsol.",
    specs: [
      { label: "Zemin", value: "Mermer görünümlü" },
      { label: "Panel", value: "Halo LED" },
      { label: "Yan", value: "Flütlü şerit" },
      { label: "Konsol", value: "Asma, üç göz" },
    ],
  },
  {
    slug: "mermer-konsol",
    title: "Mermer niş, bombeli konsol",
    excerpt: "Antre duvarı: mermer orta, flütlü yanlar, ayaklı bombeli konsol.",
    image: "/works/mermer-konsol.jpg",
    alt: "Mermer niş, flütlü yan paneller, aplikler ve bombeli ayaklı konsol",
    tags: ["mermer", "lambri"],
    room: "Antre",
    story:
      "Her iş televizyon olmak zorunda değil. Antrede mermer niş, iki yanda flüt ve aplik, önde bombeli ayaklı konsol. Avize ışığı mermere düşüyor.",
    specs: [
      { label: "Niş", value: "Mermer görünümlü" },
      { label: "Yanlar", value: "Flütlü panel" },
      { label: "Konsol", value: "Bombeli, ayaklı" },
      { label: "Işık", value: "Çift aplik" },
    ],
  },
  {
    slug: "ayna-kemer",
    title: "Kemer ayna, ışıklı daireler",
    excerpt: "Antre duvarı: kemer ayna, iki ışıklı daire ve asma dresuar. Sağda aydınlatmalı dikey çıtalar.",
    image: "/works/ayna-kemer.jpg",
    alt: "LED’li kemer ayna, iki yuvarlak ışıklı ayna, beyaz asma dresuar ve arkadan aydınlatmalı dikey çıtalar",
    tags: ["ayna", "lambri"],
    room: "Antre",
    featured: true,
    story:
      "Duvar bir ayna kompozisyonu olarak çizildi. Solda boydan kemer, üstte iki daire, altta iki çekmeceli asma dresuar. Sağdaki çıtalar duvardan kopuk ve arkadan ışık alıyor. Ölçü, kapı ve tavan kotuna göre alındı.",
    specs: [
      { label: "Ayna", value: "Kemer ve iki daire" },
      { label: "Işık", value: "Ayna çevresi ve çıta arkası" },
      { label: "Dresuar", value: "Asma, iki çekmece" },
      { label: "Yan", value: "Dikey çıta" },
    ],
  },
  {
    slug: "flut-dresuar",
    title: "Flütlü dresuar",
    excerpt: "Beyaz flüt panellerin arasında boydan ayna, asma dresuar ve puf.",
    image: "/works/flut-dresuar.jpg",
    alt: "Beyaz flütlü yan paneller, boydan ayna, iki çekmeceli asma dresuar ve oturmalı puf",
    tags: ["ayna", "lambri"],
    room: "Antre",
    featured: true,
    story:
      "Ayna iki flüt kanadın arasına oturuyor. Dresuar duvardan kopuk, iki eşit çekmece. Altında oturmalık var. Kapı ve koridor payı çizimde bırakıldı.",
    specs: [
      { label: "Ayna", value: "Boydan, düz" },
      { label: "Yanlar", value: "Beyaz flüt" },
      { label: "Dresuar", value: "Asma, iki çekmece" },
      { label: "Oturuş", value: "Puf" },
    ],
  },
  {
    slug: "led-ayna",
    title: "Işıklı yuvarlak ayna",
    excerpt: "Yatak odasında halka LED’li ayna ve pirinç kulplu makyaj konsolu.",
    image: "/works/led-ayna.jpg",
    alt: "Halka LED ışıklı yuvarlak ayna ve pirinç kulplu asma makyaj konsolu",
    tags: ["ayna"],
    room: "Yatak odası",
    featured: true,
    story:
      "Ayna kendi ışığını taşıyor. Halka LED yüzü eşit aydınlatıyor, konsolun ön kenarında ikinci bir çizgi var. Çekmeceler pirinç kulpla bitiyor.",
    specs: [
      { label: "Ayna", value: "Yuvarlak, halka LED" },
      { label: "Konsol", value: "Asma, iki çekmece" },
      { label: "Metal", value: "Pirinç kulp" },
      { label: "Işık", value: "Ayna ve ön kenar" },
    ],
  },
  {
    slug: "mese-raf",
    title: "Meşe vitrin, ceviz şerit",
    excerpt: "Beyaz duvarda ceviz dikey şerit, meşe açık raf ve arkadan ışık.",
    image: "/works/mese-raf.jpg",
    alt: "Beyaz duvarda ceviz şerit, meşe ışıklı raf ve LED çerçeveli TV paneli",
    tags: ["ahsap", "vitrin"],
    room: "Salon",
    story:
      "Duvar boyanmış bırakılmıyor; iki ahşap parça onu tutuyor. Solda dar ceviz flüt, sağda meşe raflar içten aydınlatılıyor. Panelin arkası sıcak ışık.",
    specs: [
      { label: "Sol", value: "Ceviz dikey şerit" },
      { label: "Sağ", value: "Meşe ışıklı raf" },
      { label: "Panel", value: "Arkadan LED" },
      { label: "Konsol", value: "Beyaz, dört göz" },
    ],
  },
  {
    slug: "kristal",
    title: "Kristal tavan, dikey ışık",
    excerpt: "Koyu asma konsol, iki yanda düşen ışık, yanda ahşap kaplama.",
    image: "/works/kristal.jpg",
    alt: "Kristal avize altında dikey LED çizgili TV duvarı ve koyu asma konsol",
    tags: ["lambri", "ahsap"],
    room: "Salon",
    story:
      "Tavan kristal avizeyle soğuk, duvar sıcak. Dikey ışıklar panelin iki yanında iniyor. Konsol koyu ve yüzer; yanda ahşap kaplama duvarı bitiriyor.",
    specs: [
      { label: "Duvar", value: "Krem flüt" },
      { label: "Işık", value: "Dikey LED hatları" },
      { label: "Konsol", value: "Koyu, asma" },
      { label: "Yan", value: "Ahşap kaplama" },
    ],
  },
  {
    slug: "sade-cerceve",
    title: "Sade krem çerçeve",
    excerpt: "Az parça: ışıklı çerçeve, üç gözlü konsol, alttaki flüt bant.",
    image: "/works/sade-cerceve.jpg",
    alt: "Krem flüt duvarda sade LED çerçeveli televizyon ve üç gözlü asma konsol",
    tags: ["lambri"],
    room: "Salon",
    story:
      "Dar duvarda fazlalık yok. Çerçeve ışığı paneli duvardan ayırıyor, konsol üç eşit göze bölünüyor, altında flüt bant sürüyor.",
    specs: [
      { label: "Duvar", value: "Krem flüt" },
      { label: "Çerçeve", value: "İnce LED" },
      { label: "Konsol", value: "Asma, üç göz" },
      { label: "Alt", value: "Flüt bant" },
    ],
  },
  {
    slug: "ahsap-merkez",
    title: "Ahşap merkez, cam kanatlar",
    excerpt: "Ortada ahşap flüt, iki yanda cam vitrin ve aplik.",
    image: "/works/ahsap-merkez.jpg",
    alt: "Ahşap flüt merkezli TV duvarı, cam vitrinler, aplikler ve ayaklı konsol",
    tags: ["ahsap", "vitrin", "lambri"],
    room: "Salon",
    story:
      "Kompozisyon simetrik. Ahşap flüt ortaya oturuyor, krem flütler onu yanlardan tutuyor. Cam vitrinler siyah ince çerçeveli, konsol ayak üzerinde.",
    specs: [
      { label: "Merkez", value: "Ahşap flüt" },
      { label: "Yanlar", value: "Krem flüt ve aplik" },
      { label: "Vitrin", value: "Cam, siyah çerçeve" },
      { label: "Konsol", value: "Ayaklı, dört göz" },
    ],
  },
  {
    slug: "cift-dolap",
    title: "Aplik ve siyah çerçeve",
    excerpt: "Krem flüt, çift aplik ve siyah profilli ışıklı dolap.",
    image: "/works/cift-dolap.jpg",
    alt: "Krem lambri TV duvarı, duvar aplikleri ve siyah çerçeveli ışıklı dolap",
    tags: ["lambri", "vitrin"],
    room: "Salon",
    story:
      "Aplik ışığı flütün üzerinde yelpaze gibi açılıyor. Sağdaki dolap siyah çerçeveyle duvardan ayrılıyor, raflar içeriden yanıyor.",
    specs: [
      { label: "Duvar", value: "Krem flüt" },
      { label: "Aplik", value: "Çift" },
      { label: "Dolap", value: "Siyah çerçeve, ışıklı" },
      { label: "Konsol", value: "Geniş, kapaklı" },
    ],
  },
  {
    slug: "asimetrik",
    title: "Tek taraflı vitrin",
    excerpt: "Solda kapalı dolap ve ışıklı niş, sağda gri flüt kanat.",
    image: "/works/asimetrik.jpg",
    alt: "Asimetrik TV duvarı, solda ışıklı niş ve sağda gri lambri kanat",
    tags: ["lambri", "vitrin"],
    room: "Salon",
    story:
      "İki yan birbirinin kopyası değil. Solda depolama ve ışık, sağda yalnızca flüt. TV paneli bu dengesizliğin ortasında sakin duruyor.",
    specs: [
      { label: "Sol", value: "Kapaklı dolap ve niş" },
      { label: "Sağ", value: "Gri flüt kanat" },
      { label: "Panel", value: "LED çerçeve" },
      { label: "Konsol", value: "Asma, dört göz" },
    ],
  },
  {
    slug: "beton-raf",
    title: "Gri gövde, ceviz raf",
    excerpt: "Beton görünümlü gövde, ceviz kitaplık ve ışıklı raf kolu.",
    image: "/works/beton-raf.jpg",
    alt: "Gri beton görünümlü TV ünitesi, ceviz kitaplık ve ışıklı raf",
    tags: ["ahsap", "vitrin"],
    room: "Salon",
    story:
      "Gövde gri ve tok. Üst bant ceviz kaplama, sağ kol ışıklı raflarla iniyor. Ses barı panelin altında, konsolun üstünde duruyor.",
    specs: [
      { label: "Gövde", value: "Beton görünümlü" },
      { label: "Üst", value: "Ceviz kaplama" },
      { label: "Raf", value: "Işıklı, açık" },
      { label: "Sol", value: "Ceviz kitaplık" },
    ],
  },
  {
    slug: "nis-cerceve",
    title: "Çerçeve içinde lambri",
    excerpt: "Kahverengi bir çerçeve, içinde ışıklı flüt ve yüzen konsol.",
    image: "/works/nis-cerceve.jpg",
    alt: "Çerçeve içine alınmış krem lambri TV nişi ve asma konsol",
    tags: ["lambri"],
    room: "Salon",
    story:
      "Duvarın bir parçası niş gibi içeri alınıyor. Flüt yalnızca çerçevenin içinde. Işık panelin arkasından taşıyor, konsol iki göze bölünüyor.",
    specs: [
      { label: "Çerçeve", value: "Gömme niş" },
      { label: "İç", value: "Krem flüt" },
      { label: "Işık", value: "Arkadan halo" },
      { label: "Konsol", value: "Asma" },
    ],
  },
];

export const services: Service[] = [
  {
    slug: "tv-unitesi",
    index: "01",
    title: "Özel ölçü TV ünitesi",
    lead: "Panel ve konsol, duvar genişliği ile ekran ölçüsüne göre üretilir.",
    body: [
      "Priz, anten ve askı payı çizimde belirlenir. Panel, ekrandan bir kademe büyük olur; ışık çerçevesi televizyonun kenarına yapışmaz.",
      "Konsol asma ya da ayaklı olabilir. Göz sayısı, kapak yönü ve açık niş, odaya göre planlanır.",
    ],
    points: ["TV ölçüsüne göre panel", "Priz ve kablo payı", "Asma veya ayaklı konsol", "Yerinde hizalama"],
    tag: "lambri",
  },
  {
    slug: "lambri",
    index: "02",
    title: "Dekoratif lambri",
    lead: "Flütlü duvar kaplaması. Krem, beyaz, gri, adaçayı ve antrasit seçenekleri vardır.",
    body: [
      "Çıta aralığı ve derinlik, ışığın duvarda nasıl duracağını belirler. Aplik ve dikey LED, flütün üzerine ayrıca yerleştirilebilir.",
      "Lambri tek başına uygulanabilir ya da mermer görünümlü ve ahşap panelle birlikte kullanılabilir.",
    ],
    points: ["Flüt aralığı çizimde netleşir", "Mat lake renk", "Tam duvar veya niş", "Kapı ve tavan kotuna göre biter"],
    tag: "lambri",
  },
  {
    slug: "mermer-panel",
    index: "03",
    title: "Mermer görünümlü panel",
    lead: "Beyaz, gri ve altın damarlı panel. TV arkası ve antre nişi için üretilir.",
    body: [
      "Mermer görünümlü plaka, televizyonun arkasına ya da antre nişine uygulanır. Yanında flüt veya sade bir panel bırakılarak damar öne çıkarılır.",
      "Derz ve damar yönü çizimde işaretlenir. Montajda damar rastgele kesilmez.",
    ],
    points: ["Damar yönü korunur", "TV arkası veya antre nişi", "Halo ışık ile birlikte", "Yan flüt ile dengelenir"],
    tag: "mermer",
  },
  {
    slug: "aydinlatma",
    index: "04",
    title: "Gizli LED ve çubuk ışık",
    lead: "Dikey çubuk LED, gizli çerçeve ve aplik. Aydınlatma, panelin içinde planlanır.",
    body: [
      "Dikey çubukların boyu ve aralığı duvar genişliğine göre belirlenir. Çerçeve LED’i televizyonun çevresini aydınlatır, konsolun altı ayrı bir hat olabilir.",
      "Şeritler servis boşluğuyla gizlenir. Gece aydınlatması gündüzden bağımsız açılır.",
    ],
    points: ["Dikey çubuk LED", "TV çevresi çerçevesi", "Ayrı senaryo", "Servis payı"],
    tag: "lambri",
  },
  {
    slug: "vitrin",
    index: "05",
    title: "Işıklı vitrin ve raf",
    lead: "Cam kapaklı veya açık raf. İç aydınlatma, kitap ve obje ölçüsüne göre ayarlanır.",
    body: [
      "Raf aralığı konulacak eşyaya göre değişir. Cam kapakta ince siyah veya gövde renginde profil kullanılır.",
      "İç ışık rafın altından ya da dikey bir hattan gelir; göz almaması için panelin içinde kalır.",
    ],
    points: ["Cam veya açık raf", "İçten sıcak ışık", "Simetrik veya tek kanat", "Kitaplık ölçüsü"],
    tag: "vitrin",
  },
  {
    slug: "somine",
    index: "06",
    title: "Şömineli konsol",
    lead: "Elektrikli dekoratif şömine. Baca gerektirmez, konsolun orta bölümüne yerleşir.",
    body: [
      "Şömine ölçüsü, konsol çizilirken belirlenir. Alev efekti ve panel aydınlatması ayrı kontrol edilir.",
      "Isı payı ve priz, gövdenin içinde çözülür. Gerçek yanma yoktur.",
    ],
    points: ["Elektrikli dekoratif ünite", "Baca gerekmez", "Orta göze gömme", "Ayrı priz"],
    tag: "somine",
  },
  {
    slug: "ayna-unitesi",
    index: "07",
    title: "Işıklı ayna ve dresuar",
    lead: "180×80 cm LED’li ayna 3.500 TL’den başlar. Kemer, yuvarlak ayna ve flütlü dresuar ayrıca fiyatlanır.",
    body: [
      "3.500 TL yalnızca 180×80 cm LED’li ayna içindir. Kemer, ikinci ayna, flüt, dresuar ve puf bu fiyata girmez. Duvar ölçülünce her biri kendi fiyatıyla teklife eklenir.",
      "Işık aynanın çevresinde kalır. Dresuar derinliği oturma payına göre kısalır. Kompozisyon kapı, priz ve tavan kotuna göre biter.",
    ],
    points: ["180×80 cm, 3.500 TL’den", "Kemer ve yuvarlak ayna", "Asma dresuar", "Flütlü yan panel"],
    tag: "ayna",
  },
  {
    slug: "asma-konsol",
    index: "08",
    title: "Asma konsol",
    lead: "Ayak kullanılmadan duvara asılan konsol. Taşıyıcı gizlenir, zemin boş kalır.",
    body: [
      "Göz sayısı duvar boyuna göre bölünür. Kapaklar kulpsuz ya da gömme kulplu olabilir. Üst tabla, TV ünitesiyle aynı renkte ya da ayrı bir kaplamada üretilebilir.",
    ],
    points: ["Gizli taşıyıcı", "Eşit veya serbest göz", "Mat lake veya ahşap", "Üst tabla aydınlatması"],
    tag: "lambri",
  },
];

export const steps = [
  {
    index: "01",
    title: "Keşif",
    text: "Duvar genişliği, tavan yüksekliği, priz yeri ve televizyon ölçüsü yerinde alınır.",
  },
  {
    index: "02",
    title: "Çizim",
    text: "Panel, niş, aydınlatma ve konsol aynı planda çözülür. Renk ve kaplama bu aşamada netleşir.",
  },
  {
    index: "03",
    title: "Üretim",
    text: "Kesim, lake, LED tesisatı ve vitrin atölyede tamamlanır.",
  },
  {
    index: "04",
    title: "Montaj",
    text: "Terazi, askı ve aydınlatma yerinde kontrol edilir. Teslim, ekran yerine oturunca tamamlanır.",
  },
];

export const faq = [
  {
    q: "Hazır ölçü ile çalışıyor musunuz?",
    a: "Hayır. Her duvar yerinde ölçülür. Hazır modül, priz ve ekran ölçüsüne uymadığında duvarda boşluk bırakır. Bu boşluk çizimde kapatılır.",
  },
  {
    q: "TV ünitesinin fiyatı neden baştan belli değil?",
    a: "Metraj, kaplama, cam, şömine ve aydınlatma fiyatı değiştirir. Ölçü ve çizimden sonra yazılı teklif verilir. 180×80 cm LED’li aynanın başlangıç fiyatı ayrıca belirtilmiştir.",
  },
  {
    q: "Televizyonu siz mi takıyorsunuz?",
    a: "Panel, seçilen ekranın ölçüsüne göre hazırlanır. Montajda askı hizalanır. Televizyon ayrıca temin edilir.",
  },
  {
    q: "LED arızalanırsa duvar sökülür mü?",
    a: "Hayır. Şeritler servis boşluğuyla gizlenir. Amaç, bir arızada tüm kaplamayı sökmeye gerek kalmamasıdır.",
  },
  {
    q: "Şömine baca ister mi?",
    a: "Hayır. Konsola oturan ünite elektrikli ve dekoratiftir. Gerçek yanma yoktur, ısı ve priz payı çizimde bırakılır.",
  },
  {
    q: "Mermer panel gerçek taş mı?",
    a: "Hayır. Görünüm mermerdir, malzeme duvar panelidir. Damar yönü çizimde işaretlenir ve montajda korunur.",
  },
  {
    q: "Asma konsol her duvara olur mu?",
    a: "Taşıyıcı ya da sağlam dolu duvar gerekir. Alçıpan bölmede konsol ayaklı yapılır ya da arkaya taşıyıcı profil konur. Keşifte duvar cinsi bakılır.",
  },
  {
    q: "LED’li TV duvarı ayrı tesisat ister mi?",
    a: "Panelin içinde şerit ve sürücü için pay bırakılır. Priz, TV ile ışığın ayrı açılabilmesi için çizimde iki hat olarak işaretlenir.",
  },
  {
    q: "Ne kadar sürer?",
    a: "Süre, çizimin netleşmesine ve malzeme sırasına bağlıdır. Keşifte gün sayısı belirtilir.",
  },
  {
    q: "180×80 ayna ne kadar?",
    a: "180×80 cm LED’li ayna 3.500 TL’den başlar. Kemer, ikinci ayna, flüt, dresuar ve puf bu fiyata girmez. Onlar duvar ölçülünce ayrıca fiyatlanır.",
  },
  {
    q: "Lambri nemli duvarda durur mu?",
    a: "Bu kaplama ıslak hacim için değildir. Salon ve antre için üretilir. Duvar nemliyse önce kaynak kurutulur; ıslak yüzeye kaplama yapılmaz.",
  },
  {
    q: "İstanbul’da hangi ilçelere geliyorsunuz?",
    a: "Atölye Sultangazi Habipler’dedir: 2723. Sokak No: 27A. Keşif, İstanbul’un Avrupa ve Anadolu yakasında, işin yapılacağı adreste yapılır. Kadıköy, Üsküdar, Ataşehir, Beşiktaş, Şişli, Bakırköy, Başakşehir ve Beylikdüzü bu bölgededir. Diğer ilçelerde şube yoktur.",
  },
  {
    q: "Duvar dekorasyonu hazır ürün mü?",
    a: "Hayır. Lambri, mermer görünümlü panel, çubuk LED ve şömineli konsol duvarın ölçüsüne göre üretilir.",
  },
];

export const istanbulDistricts = {
  avrupa: [
    "Arnavutköy",
    "Avcılar",
    "Bağcılar",
    "Bahçelievler",
    "Bakırköy",
    "Başakşehir",
    "Bayrampaşa",
    "Beşiktaş",
    "Beylikdüzü",
    "Beyoğlu",
    "Büyükçekmece",
    "Çatalca",
    "Esenler",
    "Esenyurt",
    "Eyüpsultan",
    "Fatih",
    "Gaziosmanpaşa",
    "Güngören",
    "Kağıthane",
    "Küçükçekmece",
    "Sarıyer",
    "Silivri",
    "Sultangazi",
    "Şişli",
    "Zeytinburnu",
  ],
  anadolu: [
    "Adalar",
    "Ataşehir",
    "Beykoz",
    "Çekmeköy",
    "Kadıköy",
    "Kartal",
    "Maltepe",
    "Pendik",
    "Sancaktepe",
    "Sultanbeyli",
    "Şile",
    "Tuzla",
    "Ümraniye",
    "Üsküdar",
  ],
} as const;

export function projectBySlug(slug: string) {
  return projects.find((item) => item.slug === slug);
}

export function serviceBySlug(slug: string) {
  return services.find((item) => item.slug === slug);
}

export function projectsForTag(tag: Tag) {
  return projects.filter((item) => item.tags.includes(tag));
}

export function relatedProjects(slug: string, limit = 3) {
  const current = projectBySlug(slug);
  if (!current) return [];
  return projects
    .filter((item) => item.slug !== slug && item.tags.some((tag) => current.tags.includes(tag)))
    .slice(0, limit);
}

export const featuredProjects = projects.filter((item) => item.featured);

export const serviceSeo: Record<
  string,
  { title: string; description: string; note: string }
> = {
  "tv-unitesi": {
    title: "Özel ölçü TV ünitesi",
    description:
      "Özel ölçü TV ünitesi: ekran eni, duvar genişliği ve priz yerine göre panel ile konsol. Hazır modül yok. Atölyede üretilir, yerinde monte edilir.",
    note: "İlk üç ölçü ekranın eni, duvarın net genişliği ve prizin yeridir. Panel, askı payı kalacak kadar büyük çizilir.",
  },
  lambri: {
    title: "Dekoratif lambri kaplama",
    description:
      "Dekoratif lambri: krem, beyaz, gri, adaçayı ve antrasit flüt. TV duvarı, niş veya tam duvar. Işık, çıta aralığına göre çizilir.",
    note: "Flüt aralığı, ışığın ince bir çizgi mi yoksa düz bir gölge mi bırakacağını belirler. Renk, gündüz ve gece senaryosunda birlikte bakılır.",
  },
  "mermer-panel": {
    title: "Mermer görünümlü TV paneli",
    description:
      "Mermer görünümlü TV paneli ve antre nişi. Beyaz, gri ve altın damar. Damar yönü korunur, halo ışıkla birlikte uygulanır.",
    note: "Bu bir duvar paneli görünümüdür, doğal taş değildir. Damarın sürekliliği kesim planında korunur.",
  },
  aydinlatma: {
    title: "Çubuk LED TV duvarı",
    description:
      "Çubuk LED TV duvarı: krem lambri üzerinde dikey ışık çubukları, ışıklı TV çerçevesi ve asma konsol. Özel ölçüde üretilir.",
    note: "Çubukların boyu ve aralığı duvar genişliğine göre belirlenir. Aydınlatma, kaplamadan sonra eklenmez.",
  },
  vitrin: {
    title: "Işıklı vitrin",
    description:
      "Işıklı vitrin ve açık raf. Cam kapak veya açık niş, içten sıcak LED. Kitaplık ve obje ölçüsüne göre raf aralığı.",
    note: "Raf yüksekliği konulacak eşyaya göre değişir. Cam kapakta ince profil kullanılır; iç ışık göz hizasını yakmaz.",
  },
  somine: {
    title: "Şömineli TV ünitesi",
    description:
      "Şömineli TV ünitesi: elektrikli dekoratif ünite, konsolun orta gözünde. Baca gerekmez. Isı payı ve priz çizimde bırakılır.",
    note: "Alev efekti ve panel aydınlatması ayrı kontrol edilir. Ünite dekoratiftir, gerçek yanma yoktur.",
  },
  "ayna-unitesi": {
    title: "Özel ölçü LED’li ayna",
    description:
      "180×80 cm LED’li ayna 3.500 TL’den başlar. Kemer, yuvarlak ayna ve flütlü dresuar ayrıca fiyatlanır. Zerafet İç Dekorasyon.",
    note: "3.500 TL, 180×80 cm LED’li ayna içindir. Duvar kompozisyonu ve dresuar bu fiyata girmez.",
  },
  "asma-konsol": {
    title: "Asma TV sehpası",
    description:
      "Asma TV sehpası: ayaksız, gizli taşıyıcılı konsol. Göz sayısı duvar boyuna bölünür. Mat lake veya ahşap kaplama.",
    note: "Alçıpan bölmede konsol ayaklı yapılır ya da arkaya taşıyıcı profil konur. Dolu duvarda taşıyıcı görünmez, yer boş kalır.",
  },
};

export const serviceImage: Record<string, string> = {
  "tv-unitesi": "/works/cubuk-led.jpg",
  lambri: "/works/krem-cizgi.jpg",
  "mermer-panel": "/works/mermer-somine.jpg",
  aydinlatma: "/works/cubuk-led.jpg",
  vitrin: "/works/cam-vitrin.jpg",
  somine: "/works/antrasit-somine.jpg",
  "ayna-unitesi": "/works/ayna-kemer.jpg",
  "asma-konsol": "/works/krem-yuzer-konsol.jpg",
};

export const tagLinks: { tag: Tag; to: "/hizmetler/$slug" | "/atolye"; slug?: string; label: string }[] = [
  { tag: "lambri", to: "/hizmetler/$slug", slug: "lambri", label: "Dekoratif lambri" },
  { tag: "mermer", to: "/hizmetler/$slug", slug: "mermer-panel", label: "Mermer görünümlü panel" },
  { tag: "vitrin", to: "/hizmetler/$slug", slug: "vitrin", label: "Işıklı vitrin" },
  { tag: "somine", to: "/hizmetler/$slug", slug: "somine", label: "Şömineli ünite" },
  { tag: "ayna", to: "/hizmetler/$slug", slug: "ayna-unitesi", label: "LED’li ayna" },
  { tag: "ahsap", to: "/atolye", label: "Ahşap kaplama" },
];

export function linksForProject(tags: Tag[]) {
  return tagLinks.filter((item) => tags.includes(item.tag));
}

const updated = "2026-12-09";

export function sitemapEntries() {
  const pages: { path: string; priority: string; image?: string; caption?: string }[] = [
    { path: "/", priority: "1.0", image: "/works/cubuk-led.jpg", caption: "Krem lambri TV duvarı, çubuk LED" },
    { path: "/istanbul", priority: "0.9" },
    { path: "/duvar-dekorasyonu", priority: "0.9" },
    { path: "/ayna-dekorasyonu", priority: "0.9" },
    { path: "/montaj", priority: "0.8" },
    { path: "/hizmetler", priority: "0.9" },
    { path: "/projeler", priority: "0.9" },
    { path: "/atolye", priority: "0.7" },
    { path: "/iletisim", priority: "0.6" },
    { path: "/kvkk", priority: "0.3" },
    ...services.map((item) => ({ path: `/hizmetler/${item.slug}`, priority: "0.8" })),
    ...projects.map((item) => ({
      path: `/projeler/${item.slug}`,
      priority: "0.6",
      image: item.image,
      caption: item.alt,
    })),
  ];
  return { updated, pages };
}
