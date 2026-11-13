import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ServicesOverview() {
  return (
    <section
      id="hizmetler"
      className="w-full py-20 lg:py-32 px-4 sm:px-8 md:px-12 lg:px-16 bg-surface-canvas border-t border-border-hairline"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="Koleksiyonlar & Hizmetler"
          title="Zanaatkâr Düğün Çekim Paketleri"
          description="Her aşk hikâyesi; sinematik ritim, haute couture renk kalibrasyonu ve yüksek sadakatli stüdyo ses kaydıyla ölümsüzleştirilir."
        />

        {/* 3 Luxury Service Tier Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* Tier 1: Sinema Koleksiyonu */}
          <div className="p-8 bg-surface-elevated border border-border-hairline flex flex-col justify-between space-y-8 hover:border-primary-container/60 hover:-translate-y-1.5 hover:shadow-[0_16px_36px_rgba(0,0,0,0.6)] transition-all duration-500">
            <div className="space-y-6">
              <div className="space-y-1">
                <span className="font-sans text-[10px] text-primary uppercase tracking-[0.24em] font-medium block">
                  Koleksiyon I
                </span>
                <h3 className="font-serif text-2xl text-text-pure font-normal">
                  Büyük Sinema Deneyimi
                </h3>
              </div>
              <p className="font-sans text-xs text-cream-muted leading-relaxed font-light">
                Tam teşekküllü uzun metraj sinematik bir anlatı filmi ve duygusal kısa teaser&apos;lar arzulayan çiftler için özel olarak tasarlandı.
              </p>
              <ul className="space-y-3 font-sans text-xs text-on-surface-variant pt-2 border-t border-border-hairline/60">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Tüm Gün Çift Yönetmen Çekimi (4K Anamorfik)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Lisanslı 4K Hava (Drone) Sinematografisi</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>12–18 Dakika Anlatı Filmi + 90 Sn. Teaser</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Özel Ses Tasarımı & Foley Diyalog Restorasyonu</span>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-border-hairline space-y-4">
              <div className="flex items-baseline justify-between font-sans text-[10px] uppercase tracking-widest">
                <span className="text-cream-muted">Teslim Süresi</span>
                <span className="text-secondary font-medium">4–6 Hafta</span>
              </div>
              <Link
                href="/iletisim"
                className="block w-full py-3 text-center border border-primary-container text-primary font-sans text-[10px] uppercase tracking-[0.2em] hover:bg-primary-container hover:text-surface-canvas hover:shadow-[0_0_14px_rgba(212,175,55,0.3)] transition-all duration-300"
              >
                Tarih İçin Bilgi Al
              </Link>
            </div>
          </div>

          {/* Tier 2: İmza Çift Paket (Featured Signature) */}
          <div className="relative p-8 bg-surface-card border border-primary/60 flex flex-col justify-between space-y-8 shadow-2xl hover:border-primary hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(212,175,55,0.2)] transition-all duration-500">
            <div className="pulse-atelier-badge absolute -top-3.5 left-6 px-3.5 py-1 bg-primary text-surface-canvas font-sans text-[9px] uppercase tracking-[0.25em] font-semibold">
              İmza Atölye Seçimi
            </div>

            <div className="space-y-6 pt-2">
              <div className="space-y-1">
                <span className="font-sans text-[10px] text-primary uppercase tracking-[0.24em] font-medium block">
                  Koleksiyon II
                </span>
                <h3 className="font-serif text-2xl text-text-pure font-normal">
                  Editoryal Fotoğraf & Film İkilisi
                </h3>
              </div>
              <p className="font-sans text-xs text-cream-muted leading-relaxed font-light">
                Eksiksiz görsel sinerji. Eş zamanlı editoryal fotoğrafçılık ve yüksek moda düğün sineması uyum içinde çalışır.
              </p>
              <ul className="space-y-3 font-sans text-xs text-on-surface-variant pt-2 border-t border-border-hairline/60">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Baş Fotoğrafçı + Baş Sinematograf Birlikteliği</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>700+ Düzenlenmiş ve Derecelendirilmiş Sanat Karesi</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>6–8 Dakikalık Yüksek Moda Vurgu Filmi</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>İtalyan Keten Kapaklı El Yapımı Miras Albüm</span>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-border-hairline space-y-4">
              <div className="flex items-baseline justify-between font-sans text-[10px] uppercase tracking-widest">
                <span className="text-cream-muted">Ön Teslimat</span>
                <span className="text-secondary font-medium">10 Gün (Sneak Peek)</span>
              </div>
              <Link
                href="/iletisim"
                className="btn-shimmer block w-full py-3.5 text-center bg-primary-container text-surface-canvas font-sans text-[10px] uppercase tracking-[0.2em] font-semibold hover:bg-primary hover:shadow-[0_0_18px_rgba(212,175,55,0.4)] transition-all duration-300"
              >
                Atölye Broşürü Talep Et
              </Link>
            </div>
          </div>

          {/* Tier 3: Destination & Elopement */}
          <div className="p-8 bg-surface-elevated border border-border-hairline flex flex-col justify-between space-y-8 hover:border-primary-container/60 hover:-translate-y-1.5 hover:shadow-[0_16px_36px_rgba(0,0,0,0.6)] transition-all duration-500">
            <div className="space-y-6">
              <div className="space-y-1">
                <span className="font-sans text-[10px] text-primary uppercase tracking-[0.24em] font-medium block">
                  Koleksiyon III
                </span>
                <h3 className="font-serif text-2xl text-text-pure font-normal">
                  Destination & Elopement
                </h3>
              </div>
              <p className="font-sans text-xs text-cream-muted leading-relaxed font-light">
                Kapadokya, Akdeniz, İtalya veya İsviçre göllerinde samimi ve masalsı bir seyahat düğünü hayal eden çiftler için.
              </p>
              <ul className="space-y-3 font-sans text-xs text-on-surface-variant pt-2 border-t border-border-hairline/60">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Çok Günlük Çekim: Hoş Geldin Yemeği + Düğün + Day After</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Analog 35mm & Orta Format Film Ruloları Dahil</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Şehir Dışı ve Uluslararası Rota Planlaması</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>VIP Online Özel Tarama & Gösterim Odası</span>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-border-hairline space-y-4">
              <div className="flex items-baseline justify-between font-sans text-[10px] uppercase tracking-widest">
                <span className="text-cream-muted">Lokasyon</span>
                <span className="text-secondary font-medium">Şehir Dışı & Global Çekim</span>
              </div>
              <Link
                href="/iletisim"
                className="block w-full py-3 text-center border border-primary-container text-primary font-sans text-[10px] uppercase tracking-[0.2em] hover:bg-primary-container hover:text-surface-canvas hover:shadow-[0_0_14px_rgba(212,175,55,0.3)] transition-all duration-300"
              >
                Tarih İçin Bilgi Al
              </Link>
            </div>
          </div>
        </div>

        {/* View all detailed services link */}
        <div className="mt-12 text-center">
          <Link
            href="/hizmetler"
            className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.24em] text-cream-muted hover:text-primary transition-colors group"
          >
            <span>Tüm Hizmet Detaylarını ve İş Akışını İnceleyin</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
