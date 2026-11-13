import Link from "next/link";
import { Phone, Mail, Instagram, MapPin, ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { footerServiceLinks, footerQuickLinks } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="w-full bg-surface-canvas border-t border-border-hairline text-on-surface">
      {/* Top Pre-Footer Newsletter / Consultation Teaser */}
      <div className="w-full border-b border-border-hairline bg-surface-elevated/40 py-12 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <div className="space-y-2">
            <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-primary block">
              Özel Randevu & Konsültasyon
            </span>
            <h3 className="font-serif text-2xl md:text-3xl text-text-pure font-normal">
              Düğün gününüzün sinematik hikâyesini birlikte planlayalım.
            </h3>
          </div>
          <Link
            href="/iletisim"
            className="btn-shimmer px-8 py-3.5 bg-primary-container text-surface-canvas font-sans text-xs uppercase tracking-[0.22em] font-medium transition-all duration-300 hover:bg-primary shadow-xl hover:shadow-[0_0_24px_rgba(212,175,55,0.4)] flex items-center gap-2 group shrink-0"
          >
            <span>Tarih Uygunluğunu Sorgula</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Col 1: Brand & Philosophy */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <Link href="/" className="inline-block">
                <span className="font-serif text-2xl text-text-pure tracking-[0.16em] uppercase">
                  BORA FİLM
                </span>
                <span className="block font-sans text-[9px] tracking-[0.3em] text-cream-muted uppercase mt-0.5">
                  HAUTE COUTURE CINEMA & ATELIER
                </span>
              </Link>
              <p className="font-serif italic text-base text-cream-muted leading-relaxed max-w-sm">
                &ldquo;Yalnızca düğün fotoğrafları ve videoları çekmiyoruz; bir gün yeniden hatırlamak isteyeceğiniz en saf duyguların sinematik miras tapınağını inşa ediyoruz.&rdquo;
              </p>
            </div>

            <div className="space-y-2">
              <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-primary block">
                Atölye Merkezi & Hizmet Ağı
              </span>
              <p className="font-sans text-xs text-on-surface-variant font-light leading-relaxed">
                Samsun Merkez Atölyesi — İstanbul, Kapadokya, Ege Kıyıları, İtalya ve İsviçre genelinde küresel düğün çekimi.
              </p>
            </div>
          </div>

          {/* Col 2: Services Links */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="font-sans text-[11px] uppercase tracking-[0.24em] text-primary font-medium">
              Koleksiyonlar & Hizmetler
            </h4>
            <ul className="space-y-3 font-sans text-xs text-on-surface-variant">
              {footerServiceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-primary transition-colors tracking-wide flex items-center gap-1.5"
                  >
                    <span>{item.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Direct Contact */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="font-sans text-[11px] uppercase tracking-[0.24em] text-primary font-medium">
              Doğrudan İletişim
            </h4>
            <ul className="space-y-3 font-sans text-xs text-cream-muted">
              <li>
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="hover:text-primary transition-colors tracking-wide flex items-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>{siteConfig.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-primary transition-colors tracking-wide flex items-center gap-2"
                >
                  <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors tracking-wide flex items-center gap-2"
                >
                  <Instagram className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>{siteConfig.instagramHandle}</span>
                </a>
              </li>
              <li className="flex items-start gap-2 pt-1 text-on-surface-variant">
                <MapPin className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                <span>{siteConfig.city}, Türkiye — Dünya Çapında Çekim</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Curated Registry */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="font-sans text-[11px] uppercase tracking-[0.24em] text-primary font-medium">
              Özel Kontenjan
            </h4>
            <p className="font-sans text-xs text-cream-muted leading-relaxed">
              Her çifte hak ettiği sanatsal özeni, renk kalibrasyonunu ve ses tasarımını sunabilmek için atölyemiz yılda kesin olarak yalnızca {siteConfig.annualCommissionsLimit} özel düğün kabul etmektedir.
            </p>
            <div className="pt-2">
              <span className="inline-block px-3 py-1.5 border border-border-hairline text-on-surface-variant font-sans text-[9px] uppercase tracking-widest hover:border-primary/50 transition-colors">
                Arşiv Ref № 2025/BF
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Hairline & Legal */}
        <div className="mt-16 pt-8 border-t border-border-hairline flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="font-sans text-[10px] uppercase tracking-[0.18em] text-on-surface-variant">
            © {new Date().getFullYear()} {siteConfig.name} ATELIER. TÜM HAKLARI SAKLIDIR.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 text-[10px] font-sans uppercase tracking-[0.18em] text-on-surface-variant">
            <Link href="/hakkimizda" className="hover:text-primary transition-colors">
              Felsefe & Vizyon
            </Link>
            <span>•</span>
            <Link href="/portfolyo" className="hover:text-primary transition-colors">
              Film Arşivi
            </Link>
            <span>•</span>
            <Link href="/iletisim" className="hover:text-primary transition-colors">
              Samsun / Global
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
