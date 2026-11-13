import Image from "next/image";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Film, Sparkles, MapPin, Calendar, ArrowDown } from "lucide-react";

export const metadata = constructMetadata({
  title: "Portfolyo — Sinematik Düğün Filmleri ve Editoryal Fotoğraf Galerisi",
  description:
    "BORA FİLM'in Pera, Sarıyer Köşkü, Boğaziçi, Kapadokya ve Samsun'da çektiği 4K anamorfik düğün filmleri ve editoryal gelin serileri.",
  path: "/portfolyo",
});

export default function PortfolioPage() {
  return (
    <div className="w-full pt-32 pb-0 bg-surface-canvas text-on-surface">
      {/* 1. SECTION HEADER */}
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20 pb-12">
        <SectionHeader
          badge="Sinematik Film Mahzeni & Fotoğraf Galerisi"
          title="Seçilmiş Başyapıtlar ve Aşk Hikâyeleri"
          description="Ege kıyılarından tarihi İtalyan villalarına, Boğaziçi yalılarından Karadeniz sahillerine uzanan zamansız görsel arşivimizi tek bir sayfada akıcı şekilde keşfedin."
        />

        {/* 2. CURATED FEATURED VIGNETTE (SELF-CONTAINED INLINE SHOWCASE) */}
        <div className="mb-20 p-8 sm:p-12 md:p-14 bg-surface-elevated border border-border-hairline group hover:border-primary/50 transition-all duration-700 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden border border-border-hairline bg-surface-canvas">
              <Image
                src="https://www.barokfilms.com/wp-content/uploads/2026/03/buyuk-londra-hotelinde-essiz-bir-cekim-1-scaled.webp"
                alt="Elif & Mert — Büyük Londra Oteli"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="w-full h-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 filter brightness-[0.88] contrast-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-canvas via-transparent to-transparent opacity-80 pointer-events-none" />
              <div className="absolute top-4 right-4 z-10">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-canvas/85 backdrop-blur-md border border-border-hairline text-on-surface-variant font-sans text-[10px] uppercase tracking-widest">
                  <MapPin className="w-3 h-3 text-primary" />
                  <span>İstanbul, Beyoğlu</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-sans text-primary uppercase tracking-[0.2em] font-medium">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>İstanbul Beyoğlu / Tarihi Pera</span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl text-text-pure font-normal leading-tight">
                  Elif & Mert — Büyük Londra Oteli&apos;nde Nostalji
                </h3>
              </div>

              <p className="font-sans text-sm text-cream-muted leading-relaxed font-light">
                Pera&apos;nın 130 yıllık tarihi dokusunda, kadife perdelerin ve antika avizelerin süzülen ışığında kaydedilen büyüleyici bir aşk hikâyesi. 4K anamorfik sinema lensleri ve 35mm analog Portra film dokusuyla ölümsüzleştirildi.
              </p>

              <div className="p-4 bg-surface-card border border-border-hairline space-y-2 text-xs font-sans">
                <div className="flex items-center justify-between text-cream-muted">
                  <span className="uppercase tracking-wider">Format:</span>
                  <span className="text-secondary font-medium">4K Anamorphic & 35mm Film</span>
                </div>
                <div className="flex items-center justify-between text-cream-muted">
                  <span className="uppercase tracking-wider">Mekan:</span>
                  <span className="text-text-pure">Tarihi Büyük Londra Oteli Süiti</span>
                </div>
                <div className="flex items-center justify-between text-cream-muted">
                  <span className="uppercase tracking-wider">Tarih:</span>
                  <span className="text-text-pure">Eylül 2024</span>
                </div>
              </div>

              <div>
                <a
                  href="#portfolyo-galeri"
                  className="btn-shimmer inline-flex items-center gap-2.5 px-7 py-3.5 bg-primary-container text-surface-canvas font-sans text-xs uppercase tracking-[0.24em] font-medium hover:bg-primary transition-all shadow-lg hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                >
                  <span>Tüm Koleksiyonu Aşağıda İnceleyin</span>
                  <ArrowDown className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 3. FULL INTERACTIVE FILTERABLE GRID (SINGLE-PAGE SHOWCASE) */}
        <div id="portfolyo-galeri" className="scroll-mt-32">
          <PortfolioGrid showFilters={true} />
        </div>
      </div>

      <ContactCTA />
    </div>
  );
}
