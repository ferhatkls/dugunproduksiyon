import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function FeaturedPortfolio() {
  return (
    <section
      id="portfolyo"
      className="w-full py-20 lg:py-32 px-4 sm:px-8 md:px-12 lg:px-16 bg-surface-canvas border-t border-border-hairline"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            badge="Seçilmiş Sinematik Mahzen"
            title="Öne Çıkan Başyapıtlar"
            description="Her biri özenle renk derecelendirmesinden geçmiş, özgün müziklerle donatılmış seçkin düğün filmleri ve editoryal seriler."
            className="mb-0"
          />

          <Link
            href="/portfolyo"
            className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.24em] text-primary hover:text-text-pure transition-colors shrink-0 group border-b border-primary/40 pb-1"
          >
            <span>Tüm Portfolyoyu Görüntüle</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <PortfolioGrid limit={4} showFilters={true} />
      </div>
    </section>
  );
}
