import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/site";

export function ContactCTA() {
  return (
    <section className="relative w-full py-24 lg:py-36 px-4 sm:px-8 md:px-12 lg:px-16 bg-surface-canvas border-t border-border-hairline overflow-hidden text-center">
      {/* Background Subtle Gradient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-primary-container/30 bg-surface-elevated/80">
          <Sparkles className="w-3.5 h-3.5 text-primary" />
          <span className="font-sans text-[10px] uppercase tracking-[0.26em] text-cream-muted font-medium">
            Yeni Sezon Rezervasyonları
          </span>
        </div>

        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-text-pure font-normal tracking-tight leading-tight">
          Aşkınızın Zamansız Hikâyesini Birlikte Anlatalım.
        </h2>

        <p className="font-sans text-base md:text-lg text-cream-muted max-w-2xl mx-auto font-light leading-relaxed">
          Tarihlerimiz hızla dolmaktadır. Düğün gününüzü, hayal ettiğiniz atmosferi ve destinasyonunuzu paylaşarak tarih uygunluğunuzu hemen sorgulayın.
        </p>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <Link
            href="/iletisim"
            className="btn-shimmer px-8 sm:px-10 py-4 bg-primary-container text-surface-canvas font-sans text-xs uppercase tracking-[0.24em] font-medium transition-all duration-300 hover:bg-primary shadow-xl hover:shadow-[0_0_24px_rgba(212,175,55,0.4)] flex items-center gap-2 group"
          >
            <span>Bizimle İletişime Geçin</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>

          <a
            href={`tel:${siteConfig.phoneRaw}`}
            className="px-8 sm:px-10 py-4 border border-border-hairline text-cream-muted font-sans text-xs uppercase tracking-[0.24em] transition-all duration-300 hover:border-primary hover:text-text-pure hover:bg-surface-elevated"
          >
            {siteConfig.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
