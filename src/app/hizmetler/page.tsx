import Image from "next/image";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo";
import { servicesData } from "@/data/services";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BookingInquiryForm } from "@/components/forms/BookingInquiryForm";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Check, ArrowDown, ShieldCheck, Clock, Film } from "lucide-react";

export const metadata = constructMetadata({
  title: "Koleksiyonlar & Hizmetler — Düğün Sineması ve Fotoğraf Paketleri",
  description:
    "BORA FİLM'in ayrıcalıklı düğün sinematografisi, editoryal gelin fotoğrafçılığı, çift çekimleri ve destination wedding paket detayları.",
  path: "/hizmetler",
});

const comparisonTable = [
  {
    feature: "Baş Yönetmen & Çift Kamera",
    cinema: true,
    photo: true,
    duo: true,
    destination: true,
  },
  {
    feature: "4K Anamorfik Sinema Lensleri",
    cinema: true,
    photo: false,
    duo: true,
    destination: true,
  },
  {
    feature: "Analog 35mm & Orta Format Film",
    cinema: false,
    photo: true,
    duo: true,
    destination: true,
  },
  {
    feature: "Lisanslı 4K Hava (Drone) Sineması",
    cinema: true,
    photo: false,
    duo: true,
    destination: true,
  },
  {
    feature: "İtalyan Keten Kapaklı Miras Albüm",
    cinema: false,
    photo: true,
    duo: true,
    destination: true,
  },
  {
    feature: "Foley Ses & Yemin Restorasyonu (96kHz)",
    cinema: true,
    photo: false,
    duo: true,
    destination: true,
  },
  {
    feature: "Çok Günlük Çekim (Hoş Geldin Partisi + Day After)",
    cinema: false,
    photo: false,
    duo: false,
    destination: true,
  },
];

export default function ServicesPage() {
  return (
    <div className="w-full pt-32 pb-0 bg-surface-canvas text-on-surface">
      {/* 1. SECTION HEADER */}
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20 pb-16">
        <SectionHeader
          badge="Ayrıcalıklı Hizmet Koleksiyonlarımız"
          title="Sanat & Sinemanın Zirvesinde Düğün Çekimleri"
          description="Her bir hizmetimiz, çiftlerimizin aşk hikayesini Hollywood standartlarında renk kalibrasyonu ve editoryal kompozisyonlarla taçlandırır."
        />

        {/* 2. SERVICES CARDS */}
        <div className="space-y-16 pt-4">
          {servicesData.map((service, idx) => (
            <div
              key={service.id}
              id={service.slug}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center p-8 sm:p-12 md:p-16 bg-surface-elevated border border-border-hairline transition-all duration-500 hover:border-primary-container/60 ${
                service.isSignature ? "border-primary/50 shadow-2xl relative" : ""
              }`}
            >
              {service.isSignature && (
                <div className="pulse-atelier-badge absolute -top-3.5 left-8 px-4 py-1 bg-primary text-surface-canvas font-sans text-[9px] uppercase tracking-[0.25em] font-semibold">
                  İmza Atölye Hizmeti
                </div>
              )}

              {/* Media Preview Column */}
              <div
                className={`lg:col-span-5 relative aspect-[16/11] overflow-hidden border border-border-hairline bg-surface-canvas ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={service.coverImage}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 filter brightness-[0.88] contrast-[1.05]"
                />
              </div>

              {/* Content Column */}
              <div
                className={`lg:col-span-7 space-y-6 ${
                  idx % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-3xl text-primary font-normal">
                      {service.number}
                    </span>
                    <span className="text-border-hairline">•</span>
                    <span className="font-sans text-[10px] uppercase tracking-widest text-cream-muted">
                      {service.deliveryTime} Teslimat
                    </span>
                  </div>
                  <h3 className="font-serif text-3xl sm:text-4xl text-text-pure font-normal">
                    {service.title}
                  </h3>
                </div>

                <p className="font-sans text-sm text-cream-muted leading-relaxed font-light">
                  {service.fullDescription}
                </p>

                {/* Key Deliverables */}
                <div className="space-y-2 pt-2 border-t border-border-hairline">
                  <span className="font-sans text-[10px] uppercase tracking-widest text-primary font-medium block">
                    Öne Çıkan Teslimatlar
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans text-xs text-on-surface-variant">
                    {service.deliverables.map((deliv, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                        <span>{deliv}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Process Steps Summary */}
                <div className="pt-2">
                  <span className="font-sans text-[10px] uppercase tracking-widest text-cream-muted font-medium block mb-2">
                    İş Akışı Aşamaları
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {service.processSteps.map((step) => (
                      <div key={step.number} className="p-2.5 bg-surface-canvas/60 border border-border-hairline/60">
                        <span className="font-serif text-primary text-xs block">{step.number}</span>
                        <span className="font-sans text-[11px] text-text-pure font-light block line-clamp-1">{step.title}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Single Prominent CTA to Smooth Scroll to Form */}
                <div className="pt-4">
                  <a
                    href="#teklif-formu"
                    className="btn-shimmer inline-flex items-center gap-3 px-8 py-4 bg-primary-container text-surface-canvas font-sans text-xs uppercase tracking-[0.24em] font-medium hover:bg-primary transition-all shadow-xl hover:shadow-[0_0_24px_rgba(212,175,55,0.4)] group"
                  >
                    <span>Detaylı Bilgi ve Teklif İçin Tıklayın</span>
                    <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-1" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. COMPARISON MATRIX (KARŞILAŞTIRMA TABLOSU) */}
      <section className="w-full py-24 bg-surface-elevated/40 border-t border-border-hairline px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="max-w-[1400px] mx-auto space-y-12">
          <SectionHeader
            badge="Şeffaf Karşılaştırma Rehberi"
            title="Koleksiyon Özellikleri Karşılaştırması"
            description="Düğün gününüzün ihtiyacına en uygun görsel paketi belirlemeniz için detaylı döküm."
          />

          <div className="overflow-x-auto border border-border-hairline bg-surface-elevated">
            <table className="w-full text-left font-sans text-xs border-collapse">
              <thead>
                <tr className="border-b border-border-hairline bg-surface-card text-cream-muted uppercase tracking-widest text-[10px]">
                  <th className="p-4 sm:p-5">Paket Özelliği</th>
                  <th className="p-4 sm:p-5 text-center">Sinema Filmi</th>
                  <th className="p-4 sm:p-5 text-center">Fotoğraf</th>
                  <th className="p-4 sm:p-5 text-center text-primary">Duo (İmza)</th>
                  <th className="p-4 sm:p-5 text-center">Destination</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-hairline/60">
                {comparisonTable.map((row, i) => (
                  <tr key={i} className="hover:bg-surface-canvas/50 transition-colors">
                    <td className="p-4 sm:p-5 text-text-pure font-light">
                      {row.feature}
                    </td>
                    <td className="p-4 sm:p-5 text-center">
                      {row.cinema ? (
                        <Check className="w-4 h-4 text-primary mx-auto" />
                      ) : (
                        <span className="text-border-hairline">—</span>
                      )}
                    </td>
                    <td className="p-4 sm:p-5 text-center">
                      {row.photo ? (
                        <Check className="w-4 h-4 text-primary mx-auto" />
                      ) : (
                        <span className="text-border-hairline">—</span>
                      )}
                    </td>
                    <td className="p-4 sm:p-5 text-center bg-primary/5">
                      {row.duo ? (
                        <Check className="w-4 h-4 text-primary mx-auto" />
                      ) : (
                        <span className="text-border-hairline">—</span>
                      )}
                    </td>
                    <td className="p-4 sm:p-5 text-center">
                      {row.destination ? (
                        <Check className="w-4 h-4 text-primary mx-auto" />
                      ) : (
                        <span className="text-border-hairline">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. ATELIER GUARANTEES */}
      <section className="w-full py-24 px-6 sm:px-10 md:px-16 lg:px-20 bg-surface-canvas border-t border-border-hairline">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 bg-surface-elevated border border-border-hairline space-y-4">
            <ShieldCheck className="w-7 h-7 text-primary" />
            <h4 className="font-serif text-xl text-text-pure font-normal">
              Yedekli Kayıt Güvencesi
            </h4>
            <p className="font-sans text-xs text-cream-muted leading-relaxed font-light">
              Tüm çekimler çift hafıza kartına eş zamanlı kaydedilir ve gün sonunda atölyemizin şifreli sunucularına 3 farklı lokasyonda yedeklenir.
            </p>
          </div>

          <div className="p-8 bg-surface-elevated border border-border-hairline space-y-4">
            <Clock className="w-7 h-7 text-primary" />
            <h4 className="font-serif text-xl text-text-pure font-normal">
              10 Gün Sneak Peek Teslimatı
            </h4>
            <p className="font-sans text-xs text-cream-muted leading-relaxed font-light">
              Balayınızdayken sosyal medyada paylaşabileceğiniz ve ailenizle izleyebileceğiniz 40 karelik özel ön seçki 10 gün içinde elinizdedir.
            </p>
          </div>

          <div className="p-8 bg-surface-elevated border border-border-hairline space-y-4">
            <Film className="w-7 h-7 text-primary" />
            <h4 className="font-serif text-xl text-text-pure font-normal">
              Ömür Boyu 4K Arşiv Erişimi
            </h4>
            <p className="font-sans text-xs text-cream-muted leading-relaxed font-light">
              Size tahsis edilen özel şifreli VIP tarama salonu bağlantısı ile filmlerinize ve fotoğraflarınıza dünyanın her yerinden ömür boyu erişebilirsiniz.
            </p>
          </div>
        </div>
      </section>

      {/* 5. DEDICATED INLINE INQUIRY FORM (Smooth scroll target) */}
      <section id="teklif-formu" className="w-full py-24 bg-surface-elevated/30 border-t border-border-hairline px-6 sm:px-10 md:px-16 lg:px-20 scroll-mt-28">
        <div className="max-w-[1400px] mx-auto space-y-12">
          <SectionHeader
            badge="Rezervasyon & Fiyat Teklifi"
            title="Düğün Gününüz İçin Teklif Alın"
            description="Tarihinizi, mekanınızı ve istediğiniz hizmeti seçerek bize iletin; 24 saat içinde özel teklifimizle dönüş yapalım."
          />
          <BookingInquiryForm />
        </div>
      </section>

      <ContactCTA />
    </div>
  );
}
