import Image from "next/image";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";
import { ContactCTA } from "@/components/sections/ContactCTA";
import {
  Camera,
  Film,
  Sparkles,
  Award,
  ArrowRight,
  Quote,
  CheckCircle2,
} from "lucide-react";

export const metadata = constructMetadata({
  title: "Hakkımızda — Sinematik Düğün Atölyesi ve Sanat Felsefesi",
  description:
    "BORA FİLM'in kuruluş manifestosu, saf sinema anlayışı, 35mm analog film zanaatı ve her yıl yalnızca 14 özel düğün kabul eden atölye felsefesi.",
  path: "/hakkimizda",
});

export default function AboutPage() {
  return (
    <div className="w-full pt-32 pb-0 bg-surface-canvas text-on-surface">
      {/* 1. TIGHT & BALANCED EDITORIAL SPREAD (MAGAZINE ESSAY & VISUAL CLUSTER) */}
      <section className="max-w-[1500px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20 pb-16">
        {/* Compact, Focused Title Header */}
        <div className="border-b border-border-hairline pb-8 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <span className="font-sans text-[11px] uppercase tracking-[0.34em] text-primary block font-medium">
                Atölye Manifestosu & Kuruluş Hikâyesi
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-text-pure font-normal leading-[1.08]">
                Zamanı Durdurmak Değil, Bir Gün Hatırlanacak Duyguları Mühürlemek.
              </h1>
            </div>

            <div className="font-sans text-xs tracking-widest uppercase text-cream-muted space-y-1 lg:text-right shrink-0">
              <p className="text-secondary font-medium">SAMSUN MERKEZ ATÖLYESİ</p>
              <p className="text-on-surface-variant font-light">EST. 2013 — DÜNYA ÇAPINDA ÇEKİM</p>
            </div>
          </div>
        </div>

        {/* Integrated 12-Column Grid: Text & Visuals Flowing Harmoniously */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column (5 Cols): Rich Narrative, Director's Quote & Atelier Stats */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="font-sans text-[10px] uppercase tracking-[0.28em] text-primary block font-medium">
                  BORA FİLM Sanat Yaklaşımı
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-text-pure font-light leading-snug">
                  Gerçek bir aşk hikâyesi, yapay pozlara veya şablon senaryolara sığmaz.
                </h2>
              </div>

              <div className="font-sans text-xs sm:text-sm text-cream-muted leading-relaxed font-light space-y-4">
                <p>
                  2013 yılında Samsun&apos;da kurulan <strong className="text-text-pure font-medium">BORA FİLM</strong>, düğün belgeselciliğine ve sinematografisine editoryal bir sanat vizyonu kazandırmak amacıyla yola çıktı. Karadeniz sahil şeridinden Boğaziçi&apos;nin tarihi yalılarına, Kapadokya&apos;nın masalsı vadilerinden İtalya ve İsviçre&apos;nin eşsiz göllerine kadar dünyanın dört bir yanında çiftlerimizle buluşuyoruz.
                </p>
                <p>
                  Temel ilkemiz kameranın varlığını unutturmaktır: En samimi bakışları, saklanan heyecan dolu tebessümleri ve gecenin coşkulu anlarını Hollywood standartlarında optik lensler ve kimyasal 35mm dokusuyla zamansızlaştırıyoruz.
                </p>
              </div>

              {/* Founder's Thought Box */}
              <div className="p-6 sm:p-7 bg-surface-elevated border border-border-hairline space-y-3">
                <div className="flex items-center gap-2 text-primary">
                  <Quote className="w-4 h-4" />
                  <span className="font-sans text-[10px] uppercase tracking-[0.24em] font-medium">
                    Kurucu Düşünce
                  </span>
                </div>
                <p className="font-serif italic text-sm sm:text-base text-text-pure leading-relaxed">
                  &ldquo;Klasik düğün fotoğrafçılığı insanlara poz verdirir. Biz ise hayatın kendi içinde akıp gittiği, kimsenin kameraya bakmadığı o en hakiki anların peşindeyiz.&rdquo;
                </p>
                <span className="font-sans text-[10px] uppercase tracking-widest text-secondary block pt-1">
                  BORA FİLM Kurucu Yönetmeni
                </span>
              </div>
            </div>

            {/* Atelier Key Metrics Strip */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border-hairline text-center">
              <div className="p-3 bg-surface-elevated/70 border border-border-hairline/60">
                <span className="font-serif text-lg sm:text-xl text-primary block font-normal">12+ Yıl</span>
                <span className="font-sans text-[9px] uppercase tracking-wider text-cream-muted">Atölye Deneyimi</span>
              </div>
              <div className="p-3 bg-surface-elevated/70 border border-border-hairline/60">
                <span className="font-serif text-lg sm:text-xl text-primary block font-normal">14 Düğün</span>
                <span className="font-sans text-[9px] uppercase tracking-wider text-cream-muted">Yıllık Özel Kontenjan</span>
              </div>
              <div className="p-3 bg-surface-elevated/70 border border-border-hairline/60">
                <span className="font-serif text-lg sm:text-xl text-primary block font-normal">%100</span>
                <span className="font-sans text-[9px] uppercase tracking-wider text-cream-muted">Özgün Sinema Kurgusu</span>
              </div>
            </div>
          </div>

          {/* Right Column (7 Cols): Curated Diptych & Stills Cluster */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
            {/* Master Landscape Cinema Still */}
            <div className="relative w-full aspect-[16/10] overflow-hidden border border-border-hairline bg-surface-elevated shadow-2xl">
              <Image
                src="https://www.barokfilms.com/wp-content/uploads/2026/03/ANASAYFA-HAKKIMIZDA-YATAY-scaled.webp"
                alt="BORA FİLM Sinema Atölyesi Çekimi"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center filter brightness-[0.9] contrast-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-canvas/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-5 right-5 flex items-baseline justify-between text-[10px] font-sans uppercase tracking-widest text-cream-muted">
                <span>Sinematik Anlatı Kare № 01</span>
                <span className="text-primary font-medium">4K Anamorfik & Doğal Işık</span>
              </div>
            </div>

            {/* Paired Editorial Stills Grid (Filling the space completely without any blank void) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Still A: Intimate Portrait */}
              <div className="relative aspect-[3/4] overflow-hidden border border-border-hairline bg-surface-elevated shadow-xl">
                <Image
                  src="https://www.barokfilms.com/wp-content/uploads/2026/10/asdasdasd-scaled-2026-10-16-02.41.38-scaled.jpg"
                  alt="Gelin & Damat İntim An"
                  fill
                  sizes="(max-width: 1024px) 50vw, 30vw"
                  className="object-cover object-center filter brightness-[0.88] contrast-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-canvas/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[9px] font-sans uppercase tracking-widest text-cream-muted">
                  <span>Editoryal Portre</span>
                  <span className="text-secondary font-medium">35mm Doku</span>
                </div>
              </div>

              {/* Still B: Historic Venue Atmosphere */}
              <div className="relative aspect-[3/4] overflow-hidden border border-border-hairline bg-surface-elevated shadow-xl">
                <Image
                  src="https://www.barokfilms.com/wp-content/uploads/2026/01/1.webp"
                  alt="Tarihi Kasırda Zamansız Duruş"
                  fill
                  sizes="(max-width: 1024px) 50vw, 30vw"
                  className="object-cover object-center filter brightness-[0.88] contrast-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-canvas/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[9px] font-sans uppercase tracking-widest text-cream-muted">
                  <span>Mekan Hafızası</span>
                  <span className="text-secondary font-medium">Tarihi Kasır</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE THREE CHAPTERS OF CINEMA (MANİFESTO) */}
      <section className="w-full py-20 bg-surface-elevated/40 border-t border-border-hairline px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="max-w-[1400px] mx-auto space-y-12">
          <div className="max-w-2xl space-y-2">
            <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-primary block font-medium">
              Atölye Temelleri
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-text-pure font-normal">
              Üç Bölümlük Sinematik Yaklaşımımız
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Chapter 1 */}
            <div className="p-8 bg-surface-card border border-border-hairline space-y-5 relative group hover:border-primary/50 transition-colors">
              <div className="flex items-center justify-between border-b border-border-hairline pb-4">
                <span className="font-serif text-3xl text-primary font-normal">I</span>
                <span className="font-sans text-[10px] uppercase tracking-widest text-cream-muted">
                  Bölüm 01
                </span>
              </div>
              <h3 className="font-serif text-2xl text-text-pure font-normal">
                Belgesel Sahiciliği & Pozsuz Ritim
              </h3>
              <p className="font-sans text-xs sm:text-sm text-cream-muted leading-relaxed font-light">
                Günün akışını durdurup yapay gülümsemeler sipariş etmiyoruz. Gelinin sabah hazırlığında annesiyle paylaştığı sessiz tebessümü, damadın ilk bakıştaki heyecanını ve gecenin çılgın danslarını sanki orada hiç kamera yokmuş gibi görünmez bir zarafetle kayda geçiriyoruz.
              </p>
            </div>

            {/* Chapter 2 */}
            <div className="p-8 bg-surface-card border border-border-hairline space-y-5 relative group hover:border-primary/50 transition-colors">
              <div className="flex items-center justify-between border-b border-border-hairline pb-4">
                <span className="font-serif text-3xl text-primary font-normal">II</span>
                <span className="font-sans text-[10px] uppercase tracking-widest text-cream-muted">
                  Bölüm 02
                </span>
              </div>
              <h3 className="font-serif text-2xl text-text-pure font-normal">
                Anamorfik Mercekler & Ses Simyası
              </h3>
              <p className="font-sans text-xs sm:text-sm text-cream-muted leading-relaxed font-light">
                Bir filmi unutulmaz kılan görüntünün yanı sıra sestir. Hollywood kalitesinde anamorfik sinema lensleriyle ışığı büküyor; çiftlerimizin nikah yeminlerini, fısıltılarını ve kadeh seslerini stüdyo düzeyinde 96kHz foley restorasyon ile miksliyoruz.
              </p>
            </div>

            {/* Chapter 3 */}
            <div className="p-8 bg-surface-card border border-border-hairline space-y-5 relative group hover:border-primary/50 transition-colors">
              <div className="flex items-center justify-between border-b border-border-hairline pb-4">
                <span className="font-serif text-3xl text-primary font-normal">III</span>
                <span className="font-sans text-[10px] uppercase tracking-widest text-cream-muted">
                  Bölüm 03
                </span>
              </div>
              <h3 className="font-serif text-2xl text-text-pure font-normal">
                Analog 35mm & Miras Değeri
              </h3>
              <p className="font-sans text-xs sm:text-sm text-cream-muted leading-relaxed font-light">
                Milyonlarca dijital pikselin soğuk mükemmelliğine karşın, Kodak ve Ilford kimyasal film emülsiyonları karelere zamansız bir ruh üfler. İtalyan keten kapaklı el yapımı albümlerimiz ise 50 yıl sonra dahi solmayacak aile miraslarıdır.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TECHNICAL ATELIER MASTERY */}
      <section className="w-full py-20 px-6 sm:px-10 md:px-16 lg:px-20 bg-surface-canvas border-t border-border-hairline">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-primary block font-medium">
              Ekipman & Sanatsal Hassasiyet
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-text-pure font-normal leading-tight">
              Sinema Endüstrisinin Zirve Standartları
            </h2>
            <p className="font-sans text-xs sm:text-sm text-cream-muted font-light leading-relaxed">
              Her düğün prodüksiyonu; bağımsız bir sinema filmi gibi pre-prodüksiyon, renk profilleme ve optik kalibrasyondan geçer.
            </p>

            <div className="space-y-3 pt-1 font-sans text-xs">
              <div className="p-4 bg-surface-elevated border border-border-hairline flex items-center justify-between">
                <span className="text-text-pure font-medium">Optik Sinema Lensleri</span>
                <span className="text-secondary">Cooke & Atlas Anamorphic Primes</span>
              </div>
              <div className="p-4 bg-surface-elevated border border-border-hairline flex items-center justify-between">
                <span className="text-text-pure font-medium">Sinema Kameraları</span>
                <span className="text-secondary">Arri Alexa & Sony FX Cine Line</span>
              </div>
              <div className="p-4 bg-surface-elevated border border-border-hairline flex items-center justify-between">
                <span className="text-text-pure font-medium">Analog Fotoğraf</span>
                <span className="text-secondary">Leica M & Hasselblad 500 C/M</span>
              </div>
              <div className="p-4 bg-surface-elevated border border-border-hairline flex items-center justify-between">
                <span className="text-text-pure font-medium">Renk Kalibrasyonu</span>
                <span className="text-secondary">DaVinci Resolve Studio 35mm LUTs</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="relative aspect-[3/4] overflow-hidden border border-border-hairline bg-surface-elevated shadow-lg">
              <Image
                src="https://www.barokfilms.com/wp-content/uploads/2026/01/adilesultankasri.webp"
                alt="Tarihi Kasır Bahçesi"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover object-center filter brightness-[0.88]"
              />
            </div>
            <div className="relative aspect-[3/4] overflow-hidden border border-border-hairline bg-surface-elevated shadow-lg sm:mt-6">
              <Image
                src="https://www.barokfilms.com/wp-content/uploads/2026/03/hayalinizdeki-cekim-icin-2-scaled.webp"
                alt="Doğal Işık ve Romantik Kadraj"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover object-center filter brightness-[0.88]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. ANNUAL REGISTRY PHILOSOPHY */}
      <section className="w-full py-20 bg-surface-elevated/50 border-t border-border-hairline px-6 sm:px-10 md:px-16 lg:px-20 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="inline-block px-4 py-1.5 border border-primary text-primary font-sans text-[10px] uppercase tracking-[0.28em] bg-primary/10">
            Küratörlü Özel Sicil
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl text-text-pure font-normal leading-tight">
            Neden Yılda Kesin Olarak Sadece 14 Düğün Kabul Ediyoruz?
          </h2>

          <p className="font-sans text-sm sm:text-base text-cream-muted leading-relaxed font-light max-w-2xl mx-auto">
            Çünkü gerçek sanat seri üretim kabul etmez. Bir filmin rengini üç hafta boyunca tek tek kare kare boyamak, her müziği o çiftin bakışına göre bestelemek ve bir albümü Floransa&apos;daki atölyede elle diktirmek zaman ve ruh ister. Her çiftimizle bizzat kurucu yönetmenimiz ilgilenir.
          </p>

          <div className="pt-4">
            <Link
              href="/iletisim#rezervasyon-formu"
              className="btn-shimmer inline-flex items-center gap-2 px-9 py-4 bg-primary-container text-surface-canvas font-sans text-xs uppercase tracking-[0.24em] font-medium hover:bg-primary transition-all"
            >
              <span>Sezon Kontenjanınızı Sorgulayın</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <ContactCTA />
    </div>
  );
}
