import { PortfolioCategoryMeta, PortfolioItem } from "@/types/portfolio";

export const portfolioCategories: PortfolioCategoryMeta[] = [
  {
    id: "all",
    label: "Tüm Koleksiyonlar",
    description: "Seçilmiş tüm sinematik düğün filmleri ve editoryal seriler",
  },
  {
    id: "dugun-filmleri",
    label: "Düğün Filmleri",
    description: "4K anamorfik lensler ve özgün ses tasarımıyla üretilen sinematik filmler",
  },
  {
    id: "gelin-editorial",
    label: "Editoryal & Gelin",
    description: "Moda editoryali dokunuşlu, doğal ışıkla bezenmiş ince sanat portreleri",
  },
  {
    id: "destination",
    label: "Destination Weddings",
    description: "Kapadokya, Ege kıyıları, İtalya ve İsviçre rotalarında geçen masalsı kutlamalar",
  },
  {
    id: "analog-35mm",
    label: "Analog 35mm",
    description: "Gerçek film dokusu, nostaljik gren ve zamansız renk paletleri",
  },
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: "1",
    slug: "elif-ve-mert-tarihi-londra-hoteli",
    title: "Elif & Mert — Büyük Londra Oteli'nde Nostalji",
    couple: "Elif & Mert",
    location: "İstanbul, Beyoğlu",
    venue: "Tarihi Büyük Londra Oteli & Pera",
    date: "Eylül 2024",
    category: ["all", "dugun-filmleri", "destination"],
    coverImage:
      "https://www.barokfilms.com/wp-content/uploads/2026/03/buyuk-londra-hotelinde-essiz-bir-cekim-1-scaled.webp",
    aspectRatio: "16:9",
    columnSpan: "wide",
    featured: true,
    tag: "Sinematik 4K Film",
    duration: "04:18 Teaser",
    format: "4K Anamorphic & 35mm Film",
    videoEmbedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description:
      "Pera'nın 130 yıllık tarihi dokusunda, kadife perdelerin ve antika avizelerin süzülen ışığında kaydedilen büyüleyici bir aşk hikâyesi. Elif ve Mert'in zamana meydan okuyan duruşu, 4K anamorfik lenslerin organik parlamalarıyla birleşti.",
    gallery: [
      {
        url: "https://www.barokfilms.com/wp-content/uploads/2026/03/buyuk-londra-hotelinde-essiz-bir-cekim-1-scaled.webp",
        caption: "Tarihi süitte ilk bakış ve asil zarafet",
      },
      {
        url: "https://www.barokfilms.com/wp-content/uploads/2026/03/buyuk-londra-hotelinde-essiz-bir-cekim-2-scaled.webp",
        caption: "Büyük Londra Oteli ahşap merdivenlerinde vals",
      },
      {
        url: "https://www.barokfilms.com/wp-content/uploads/2026/03/1L1A8960__02_42_47-scaled.webp",
        caption: "Akşam alacakaranlığında sinematik kadraj",
      },
    ],
    details: {
      director: "Bora Film Sinematografi Ekibi",
      cameraMaster: "Arri Alexa Mini LF & Cooke Anamorphic Primes",
      filmStock: "Kodak Portra 400 (35mm)",
      musicTrack: "Pera Twilight Whispers (Özel Kompozisyon)",
      colorGrade: "Haute Couture Warm Obsidian LUT",
    },
    clientQuote: {
      text: "Filmi izlediğimiz ilk anda gözyaşlarımızı tutamadık. Klasik bir düğün videosu değil, sanki Venedik Film Festivali'nde yarışan bir sanat filminin başrolleri gibiydik.",
      author: "Elif & Mert",
    },
  },
  {
    id: "2",
    slug: "selin-sabah-hazirliklari-sariyer-kosku",
    title: "Selin — Sarıyer Köşkü'nde Sabah Işığı",
    couple: "Selin",
    location: "İstanbul, Boğaz",
    venue: "Tarihi Sarıyer Köşkü Platosu",
    date: "Haziran 2024",
    category: ["all", "gelin-editorial", "analog-35mm"],
    coverImage:
      "https://www.barokfilms.com/wp-content/uploads/2026/03/sariyer-kosku-2-scaled.webp",
    aspectRatio: "4:5",
    columnSpan: "compact",
    featured: true,
    tag: "Gelin Editoryali",
    duration: "42 Kare Sergi",
    format: "Fine-Art Monograf & 35mm",
    description:
      "Tarihi köşk pencerelerinden süzülen doğal sabah ışığı, el yapımı Fransız dantel duvak detayları ve gelinin içsel huzuru. Poz verdirilmeyen, tamamen organik ve heykelsi kompozisyonlarla kaydedilen bir sabah hazırlığı serisi.",
    gallery: [
      {
        url: "https://www.barokfilms.com/wp-content/uploads/2026/03/sariyer-kosku-2-scaled.webp",
        caption: "Tarihi pencere önünde süzülen ışık",
      },
      {
        url: "https://www.barokfilms.com/wp-content/uploads/2026/03/askinizin-hikayesi-2-scaled.webp",
        caption: "Gelinlik kumaşı ve dantel zarafeti",
      },
      {
        url: "https://www.barokfilms.com/wp-content/uploads/2026/03/LLKM0096-2026-01-28-20.09.33-scaled.webp",
        caption: "Siyah-beyaz 35mm derinliği",
      },
    ],
    details: {
      director: "Baş Fotoğraf Sanatçısı",
      cameraMaster: "Leica SL2 & Hasselblad Medium Format",
      filmStock: "Ilford HP5 Plus Siyah & Beyaz",
      colorGrade: "Natural Light Monograph",
    },
    clientQuote: {
      text: "Her bakış, fısıldanan her yemin ve mum ışığındaki her kahkaha sinematik bir şahesere dönüştü.",
      author: "Selin — Sarıyer Köşkü Çekimi",
    },
  },
  {
    id: "3",
    slug: "zeynep-ve-emre-istanbulda-bir-ask-hikayesi",
    title: "Zeynep & Emre — Boğazın Altın Saatleri",
    couple: "Zeynep & Emre",
    location: "İstanbul, Boğaziçi",
    venue: "Adile Sultan Kasrı & Sahil Hattı",
    date: "Ağustos 2024",
    category: ["all", "dugun-filmleri", "destination"],
    coverImage:
      "https://www.barokfilms.com/wp-content/uploads/2026/03/istanbulda-bir-ask-hikayesi-1-scaled.webp",
    aspectRatio: "16:10",
    columnSpan: "wide",
    featured: true,
    tag: "Destination Düğün",
    duration: "06:12 Vurgu Filmi",
    format: "4K Sinema & Canlı Akustik Ses",
    description:
      "Boğazın altın rengi gün batımında, saray bahçesinden sahil şeridine uzanan masalsı bir kutlama. Çiftin birbirine sarıldığı rüzgarlı dakikalar, şamdan ışıkları ve canlı caz melodileriyle harmanlandı.",
    gallery: [
      {
        url: "https://www.barokfilms.com/wp-content/uploads/2026/03/istanbulda-bir-ask-hikayesi-1-scaled.webp",
        caption: "Tarihi kasır avlusunda gün batımı silüeti",
      },
      {
        url: "https://www.barokfilms.com/wp-content/uploads/2026/03/istanbulda-bir-ask-hikayesi-2-scaled.webp",
        caption: "Sahilde rüzgarla uçuşan duvak ve ilk dans",
      },
      {
        url: "https://www.barokfilms.com/wp-content/uploads/2026/03/ENES5039-2026-01-28-18.56.56-scaled.webp",
        caption: "Peri ışıkları altında gece kutlaması",
      },
    ],
    details: {
      director: "Bora Film Çift Yönetmen Ekibi",
      cameraMaster: "Sony FX6 & Cine Prime Set",
      filmStock: "Cinestill 800T (Gece Resepsiyonu)",
      musicTrack: "Bosphorus Midnight Waltz",
      colorGrade: "Warm Amber Champagne",
    },
    clientQuote: {
      text: "Bora Film ekibi çekim yaparken aramızdaki bir misafir gibiydi. Hiç kimseyi kasmadan, o büyülü gecenin ruhunu ölümsüzleştirdiler.",
      author: "Zeynep & Emre",
    },
  },
  {
    id: "4",
    slug: "miras-ve-dokular-detay-serisi",
    title: "Miras ve Dokular — Nesilden Nesile Hatıralar",
    couple: "Editoryal Seçki",
    location: "Samsun Atölye & İstanbul",
    venue: "Özel Tasarım Düğün Detayları",
    date: "2024",
    category: ["all", "gelin-editorial", "analog-35mm"],
    coverImage:
      "https://www.barokfilms.com/wp-content/uploads/2026/03/LLKM0969-2026-01-28-19.43.19-scaled.webp",
    aspectRatio: "16:10",
    columnSpan: "compact",
    featured: true,
    tag: "Hareketsiz Yaşam & Doku",
    duration: "Fine-Art Galeri",
    format: "35mm Analog Makro & Dokular",
    description:
      "El yapımı kenarı püsküllü pamuk kağıt davetiyeler, pirinç mühür mumu, antika aile pırlantaları ve vintage koku şişeleri. Düğün gününün zarafetini tamamlayan dokuların makro editoryal kaydı.",
    gallery: [
      {
        url: "https://www.barokfilms.com/wp-content/uploads/2026/03/LLKM0969-2026-01-28-19.43.19-scaled.webp",
        caption: "Vintage alyanslar ve el işi dantel dokusu",
      },
      {
        url: "https://www.barokfilms.com/wp-content/uploads/2026/03/LLKM0096-2026-01-28-20.09.33-scaled.webp",
        caption: "Analog gren tonlaması",
      },
      {
        url: "https://www.barokfilms.com/wp-content/uploads/2026/03/askinizin-hikayesi-2-scaled.webp",
        caption: "Detay kompozisyonu ve pamuk kağıt dokusu",
      },
    ],
    details: {
      director: "Sanat Yönetmeni",
      cameraMaster: "Macro 100mm f/2.8 Prime",
      filmStock: "Fujifilm Pro 400H",
      colorGrade: "Archival Linen Texture",
    },
  },
  {
    id: "5",
    slug: "irem-ve-can-doga-icinde-saf-ask",
    title: "İrem & Can — Ağaçların Gölgesinde Masal",
    couple: "İrem & Can",
    location: "Atatürk Arboretumu & Karadeniz",
    venue: "Doğal Gölet & Kadim Orman",
    date: "Ekim 2024",
    category: ["all", "dugun-filmleri", "destination", "analog-35mm"],
    coverImage:
      "https://www.barokfilms.com/wp-content/uploads/2026/03/hayalinizdeki-cekim-icin-1-scaled.webp",
    aspectRatio: "16:9",
    columnSpan: "wide",
    featured: false,
    tag: "Destination Elopement",
    duration: "05:30 Kısa Film",
    format: "4K Dron & Anamorfik Sinema",
    description:
      "Şehrin gürültüsünden uzakta, asırlık ağaçların ve göl kenarının puslu dinginliğinde edilen yeminler. Doğanın heykelsi fonunda yankılanan samimi aşk hikâyesi.",
    gallery: [
      {
        url: "https://www.barokfilms.com/wp-content/uploads/2026/03/hayalinizdeki-cekim-icin-1-scaled.webp",
        caption: "Orman patikasında romantik yürüyüş",
      },
      {
        url: "https://www.barokfilms.com/wp-content/uploads/2026/03/hayalinizdeki-cekim-icin-2-scaled.webp",
        caption: "Göl kıyısında gün batımı sarılışı",
      },
      {
        url: "https://www.barokfilms.com/wp-content/uploads/2026/01/adilesultankasri.webp",
        caption: "Doğal peyzaj ve asırlık ağaçlar altında kadraj",
      },
    ],
    details: {
      director: "Bora Film",
      cameraMaster: "Sony FX3 & DJI Inspire 3 Cine Drone",
      filmStock: "Kodak Vision3 250D",
      colorGrade: "Forest Emerald & Warm Amber",
    },
    clientQuote: {
      text: "Bora Film ekibiyle çekim yaparken zamanın nasıl geçtiğini anlamadık. Hiçbir yapmacık yönlendirme olmadan tam bir belgesel kaydettiler.",
      author: "İrem & Can",
    },
  },
  {
    id: "6",
    slug: "deniz-ve-burak-samsun-karadeniz-kiyisi",
    title: "Deniz & Burak — Karadeniz'de Gün Batımı Valsi",
    couple: "Deniz & Burak",
    location: "Samsun, Türkiye",
    venue: "Atakum Sahil & Tarihi Çarşamba Konağı",
    date: "Temmuz 2024",
    category: ["all", "dugun-filmleri", "gelin-editorial"],
    coverImage:
      "https://www.barokfilms.com/wp-content/uploads/2026/03/MHMT7797-2026-01-28-18.41.27-scaled.webp",
    aspectRatio: "16:10",
    columnSpan: "compact",
    featured: false,
    tag: "Samsun İmzası",
    duration: "04:45 Vurgu Filmi",
    format: "4K Sinema & Editoryal Fotoğraf",
    description:
      "Bora Film'in doğduğu topraklarda; Karadeniz'in hırçın dalgaları, kıyıya vuran altın sarısı gün batımı ve köklü aile mirasını taşıyan tarihi bir konakta gerçekleşen büyüleyici düğün.",
    gallery: [
      {
        url: "https://www.barokfilms.com/wp-content/uploads/2026/03/MHMT7797-2026-01-28-18.41.27-scaled.webp",
        caption: "Kıyı şeridinde gün batımı portresi",
      },
      {
        url: "https://www.barokfilms.com/wp-content/uploads/2026/03/erken-planlayan-kazanir-2-scaled.webp",
        caption: "Konak bahçesinde ilk dans",
      },
      {
        url: "https://www.barokfilms.com/wp-content/uploads/2026/01/1.webp",
        caption: "Tarihi mimaride editoryal çift duruşu",
      },
    ],
    details: {
      director: "Bora Film Kurucu Yönetmeni",
      cameraMaster: "Sony FX6 & Zeiss Cinema Primes",
      filmStock: "Cinestill 50D",
      colorGrade: "Deep Marine & Golden Silk",
    },
    clientQuote: {
      text: "Samsun'da böylesine uluslararası vizyona sahip bir ekibin olması bizim için büyük bir şanstı. Hiçbir sıradan poz olmadan tam bir sinema filmi izliyoruz.",
      author: "Deniz & Burak",
    },
  },
];
