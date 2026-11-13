import { constructMetadata } from "@/lib/seo";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BookingInquiryForm } from "@/components/forms/BookingInquiryForm";
import { siteConfig } from "@/data/site";
import { HelpCircle, Phone, Instagram, MapPin, MessageCircle } from "lucide-react";

export const metadata = constructMetadata({
  title: "İletişim & Rezervasyon — Düğün Tarihinizi Belirleyin",
  description:
    "BORA FİLM Samsun atölyesi ile doğrudan iletişime geçin. Düğün tarihi uygunluğu, fiyat teklifi ve randevu talepleriniz için formu doldurun veya WhatsApp hattımızdan yazın.",
  path: "/iletisim",
});

const faqs = [
  {
    q: "Düğünümüzden ne kadar önce rezervasyon yapmalıyız?",
    a: "Her yıl sınırlı sayıda (14 özel çekim) düğün kabul ettiğimiz için özellikle Mayıs-Ekim ayları arasındaki popüler tarihler 6 ila 12 ay öncesinden dolmaktadır. İstediğiniz tarihin müsaitliğini teyit etmek için erkenden iletişime geçmenizi öneririz.",
  },
  {
    q: "Samsun dışındaki ve yurt dışındaki düğünlere geliyor musunuz?",
    a: "Evet. BORA FİLM Samsun merkezli bir atölyedir ancak çekimlerimizin büyük bölümü Kapadokya, İstanbul, Ege kıyıları, İtalya, İsviçre ve dünyanın farklı rotalarında gerçekleşmektedir. Şehir dışı ve uluslararası çekimler için bizimle iletişime geçebilirsiniz; seyahat planlaması düğün rotanıza ve takviminize göre karşılıklı olarak organize edilir.",
  },
  {
    q: "Teslimat süresi ne kadardır?",
    a: "Fotoğraflarınız için çekimden sonraki 10 gün içinde 40 karelik 'Sneak Peek' ön teslimat yapılır. Tamamlanan fotoğraf arşivi 3-4 hafta, master renk ve ses miksajı yapılan sinematik filmler ise 4-6 hafta içinde teslim edilir.",
  },
  {
    q: "Hem fotoğraf hem video (film) hizmetini birlikte alabilir miyiz?",
    a: "Kesinlikle. Çiftlerimizin %85'i 'İmza Koleksiyon II — Editoryal Fotoğraf & Film İkilisi' paketimizi tercih etmektedir. Ekibimiz düğün günü birbiriyle tam bir ahenk içinde çalışarak aynı dili konuşan bir görsel miras üretir.",
  },
];

export default function ContactPage() {
  return (
    <div className="w-full pt-32 pb-0 bg-surface-canvas text-on-surface">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20 pb-20">
        <SectionHeader
          badge="BORA FİLM Atölyesi — Randevu & İletişim"
          title="Hikâyenizi Bizimle Paylaşın"
          description="Aşkınızın sinematik vizyonunu konuşmak, kahve eşliğinde tanışmak veya doğrudan tarih teklifi almak için bize ulaşın."
        />

        {/* WhatsApp Fast Track & Tarih Ayırtın Banner */}
        <div className="mb-14 p-6 sm:p-8 bg-surface-elevated border border-border-hairline flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="font-sans text-[10px] uppercase tracking-[0.26em] text-primary block font-medium">
              Rezervasyon & Hızlı Yanıt
            </span>
            <p className="font-serif text-xl sm:text-2xl text-text-pure">
              Düğün tarihinizi takvimimize hemen kaydetmek ister misiniz?
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="#rezervasyon-formu"
              className="px-6 py-3.5 bg-primary text-surface-canvas font-sans text-xs uppercase tracking-[0.22em] font-medium hover:bg-gold-light transition-all flex items-center gap-2"
            >
              <span>Tarih Ayırtın</span>
            </a>
            <a
              href={`https://wa.me/${siteConfig.phoneRaw.replace(/[^0-9]/g, "")}?text=Merhaba%20Bora%20Film%2C%20d%C3%BC%C4%9F%C3%BCn%20tarihimiz%20i%C3%A7in%20bilgi%20almak%20istiyoruz.`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 border border-border-subtle text-cream-soft hover:text-primary hover:border-primary font-sans text-xs uppercase tracking-[0.22em] font-medium transition-all flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Master Inquiry Form & Contacts */}
        <div id="rezervasyon-formu" className="scroll-mt-32">
          <BookingInquiryForm />
        </div>

        {/* Sıkça Sorulan Sorular (FAQ) */}
        <div className="mt-28 pt-16 border-t border-border-hairline space-y-12">
          <SectionHeader
            badge="Merak Edilenler"
            title="Sıkça Sorulan Sorular"
            description="Rezervasyon, teslimat ve çekim süreci hakkında en çok yöneltilen sorular."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="p-8 bg-surface-elevated border border-border-hairline space-y-3"
              >
                <div className="flex items-center gap-2 text-primary">
                  <HelpCircle className="w-4 h-4" />
                  <span className="font-sans text-[10px] uppercase tracking-widest font-medium">
                    Soru 0{i + 1}
                  </span>
                </div>
                <h3 className="font-serif text-xl text-text-pure font-normal">
                  {faq.q}
                </h3>
                <p className="font-sans text-xs text-cream-muted leading-relaxed font-light">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
