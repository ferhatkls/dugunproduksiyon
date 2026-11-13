"use client";

import { useState } from "react";
import { Phone, Instagram, MapPin, Send, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/data/site";

export function BookingInquiryForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    names: "",
    email: "",
    date: "",
    phone: "",
    venue: "",
    coverage: "duo",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulated API call (ready for webhook, CRM or Resend/Sendgrid)
    await new Promise((resolve) => setTimeout(resolve, 800));

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      {/* Left Column: Direct Contacts & Exclusivity Note */}
      <div className="lg:col-span-5 space-y-8">
        <div className="space-y-3">
          <span className="font-sans text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-primary block font-medium">
            Özel Rezervasyon & Randevu
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-text-pure font-normal leading-tight">
            Düğün Tarihinizi Güvenceye Alın
          </h2>
        </div>

        <p className="font-sans text-sm md:text-base text-cream-muted leading-relaxed font-light">
          Yoğun renk kalibrasyonu, el yapımı albüm dizaynı ve özel ses miksajı süreçlerimiz sebebiyle atölyemiz her yıl kesin olarak sınırlı sayıda ({siteConfig.annualCommissionsLimit} özel çekim) düğün kabul etmektedir.
        </p>

        {/* Direct Contact Cards */}
        <div className="space-y-4 pt-2">
          <a
            href={`tel:${siteConfig.phoneRaw}`}
            className="flex items-center gap-4 p-4 bg-surface-elevated border border-border-hairline hover:border-primary-container/60 hover:-translate-x-0.5 transition-all duration-300 group"
          >
            <div className="w-10 h-10 bg-primary-container/10 border border-primary-container/30 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-surface-canvas transition-colors">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <span className="font-sans text-[9px] uppercase tracking-widest text-cream-muted block">
                Telefon & WhatsApp Doğrudan Hat
              </span>
              <span className="font-sans text-sm text-text-pure group-hover:text-primary transition-colors tracking-wide">
                {siteConfig.phone}
              </span>
            </div>
          </a>

          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-4 bg-surface-elevated border border-border-hairline hover:border-primary-container/60 hover:-translate-x-0.5 transition-all duration-300 group"
          >
            <div className="w-10 h-10 bg-primary-container/10 border border-primary-container/30 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-surface-canvas transition-colors">
              <Instagram className="w-4 h-4" />
            </div>
            <div>
              <span className="font-sans text-[9px] uppercase tracking-widest text-cream-muted block">
                Resmi Instagram Portfolyosu
              </span>
              <span className="font-sans text-sm text-text-pure group-hover:text-primary transition-colors tracking-wide">
                {siteConfig.instagramHandle}
              </span>
            </div>
          </a>

          <div className="flex items-center gap-4 p-4 bg-surface-elevated border border-border-hairline">
            <div className="w-10 h-10 bg-primary-container/10 border border-primary-container/30 flex items-center justify-center text-primary">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <span className="font-sans text-[9px] uppercase tracking-widest text-cream-muted block">
                Stüdyo Merkezi & Hareket Kabiliyeti
              </span>
              <span className="font-sans text-sm text-text-pure tracking-wide">
                {siteConfig.city} Atölye — Dünya Çapında Çekim
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Bespoke Inquiry Form */}
      <div className="lg:col-span-7 bg-surface-elevated p-8 sm:p-10 border border-border-hairline shadow-2xl">
        {isSubmitted ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-14 h-14 mx-auto border border-primary text-primary flex items-center justify-center bg-primary/10">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl text-text-pure font-normal">
              Talebiniz Başarıyla Alındı
            </h3>
            <p className="font-sans text-sm text-cream-muted max-w-md mx-auto leading-relaxed">
              BORA FİLM atölye ekibimiz talebinizi inceleyerek en geç 24 saat içerisinde WhatsApp veya e-posta üzerinden özel teklif ve uygunluk bilgisiyle dönüş yapacaktır.
            </p>
            <button
              onClick={() => {
                setIsSubmitted(false);
                setFormData({
                  names: "",
                  email: "",
                  date: "",
                  phone: "",
                  venue: "",
                  coverage: "duo",
                  message: "",
                });
              }}
              className="mt-4 px-6 py-2.5 border border-primary-container text-primary font-sans text-xs uppercase tracking-widest hover:bg-primary-container hover:text-surface-canvas transition-colors"
            >
              Yeni Form Gönder
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1">
              <h3 className="font-serif text-2xl text-text-pure font-normal">
                Rezervasyon & Teklif Başvurusu
              </h3>
              <p className="font-sans text-xs text-on-surface-variant font-light">
                Hayalinizdeki düğünü, mekanınızı ve tercih ettiğiniz tarihi bize iletin.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              {/* Couple Names */}
              <div className="space-y-1 group">
                <label className="block font-sans text-[10px] text-cream-muted uppercase tracking-widest group-focus-within:text-primary transition-colors">
                  Çiftin İsimleri *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Örn: Selin & Mert"
                  value={formData.names}
                  onChange={(e) => setFormData({ ...formData, names: e.target.value })}
                  className="w-full bg-surface-canvas border-b border-border-hairline px-3 py-2.5 text-text-pure font-sans text-sm focus:border-primary focus:bg-surface-elevated/50 focus:outline-none transition-all duration-300 placeholder:text-on-surface-variant/40"
                />
              </div>

              {/* Email */}
              <div className="space-y-1 group">
                <label className="block font-sans text-[10px] text-cream-muted uppercase tracking-widest group-focus-within:text-primary transition-colors">
                  E-posta Adresi *
                </label>
                <input
                  type="email"
                  required
                  placeholder="ornek@domain.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-surface-canvas border-b border-border-hairline px-3 py-2.5 text-text-pure font-sans text-sm focus:border-primary focus:bg-surface-elevated/50 focus:outline-none transition-all duration-300 placeholder:text-on-surface-variant/40"
                />
              </div>

              {/* Wedding Date */}
              <div className="space-y-1 group">
                <label className="block font-sans text-[10px] text-cream-muted uppercase tracking-widest group-focus-within:text-primary transition-colors">
                  Düğün Tarihi (veya Ay) *
                </label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full bg-surface-canvas border-b border-border-hairline px-3 py-2.5 text-text-pure font-sans text-sm focus:border-primary focus:bg-surface-elevated/50 focus:outline-none transition-all duration-300"
                />
              </div>

              {/* Phone / WhatsApp */}
              <div className="space-y-1 group">
                <label className="block font-sans text-[10px] text-cream-muted uppercase tracking-widest group-focus-within:text-primary transition-colors">
                  Telefon / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="0544 108 55 15"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-surface-canvas border-b border-border-hairline px-3 py-2.5 text-text-pure font-sans text-sm focus:border-primary focus:bg-surface-elevated/50 focus:outline-none transition-all duration-300 placeholder:text-on-surface-variant/40"
                />
              </div>
            </div>

            {/* Destination Location */}
            <div className="space-y-1 group">
              <label className="block font-sans text-[10px] text-cream-muted uppercase tracking-widest group-focus-within:text-primary transition-colors">
                Kutlama Şehri & Mekan Adı *
              </label>
              <input
                type="text"
                required
                placeholder="Örn: Samsun Sahil, Çırağan Sarayı, Kapadokya, Bodrum"
                value={formData.venue}
                onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                className="w-full bg-surface-canvas border-b border-border-hairline px-3 py-2.5 text-text-pure font-sans text-sm focus:border-primary focus:bg-surface-elevated/50 focus:outline-none transition-all duration-300 placeholder:text-on-surface-variant/40"
              />
            </div>

            {/* Coverage Option Radio Group */}
            <div className="space-y-2 pt-1">
              <label className="block font-sans text-[10px] text-cream-muted uppercase tracking-widest">
                İlgilendiğiniz Hizmet Türü
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <label
                  onClick={() => setFormData({ ...formData, coverage: "duo" })}
                  className={`flex items-center gap-2.5 p-3 border cursor-pointer transition-all duration-300 ${
                    formData.coverage === "duo"
                      ? "border-primary bg-primary-container/10 text-primary"
                      : "border-border-hairline bg-surface-canvas text-text-pure hover:border-primary/50"
                  }`}
                >
                  <input
                    type="radio"
                    name="coverage"
                    checked={formData.coverage === "duo"}
                    onChange={() => {}}
                    className="accent-primary"
                  />
                  <span className="font-sans text-[10px] uppercase tracking-wider">
                    Fotoğraf + Film İkilisi
                  </span>
                </label>

                <label
                  onClick={() => setFormData({ ...formData, coverage: "cinema" })}
                  className={`flex items-center gap-2.5 p-3 border cursor-pointer transition-all duration-300 ${
                    formData.coverage === "cinema"
                      ? "border-primary bg-primary-container/10 text-primary"
                      : "border-border-hairline bg-surface-canvas text-text-pure hover:border-primary/50"
                  }`}
                >
                  <input
                    type="radio"
                    name="coverage"
                    checked={formData.coverage === "cinema"}
                    onChange={() => {}}
                    className="accent-primary"
                  />
                  <span className="font-sans text-[10px] uppercase tracking-wider">
                    Yalnızca Sinema Filmi
                  </span>
                </label>

                <label
                  onClick={() => setFormData({ ...formData, coverage: "destination" })}
                  className={`flex items-center gap-2.5 p-3 border cursor-pointer transition-all duration-300 ${
                    formData.coverage === "destination"
                      ? "border-primary bg-primary-container/10 text-primary"
                      : "border-border-hairline bg-surface-canvas text-text-pure hover:border-primary/50"
                  }`}
                >
                  <input
                    type="radio"
                    name="coverage"
                    checked={formData.coverage === "destination"}
                    onChange={() => {}}
                    className="accent-primary"
                  />
                  <span className="font-sans text-[10px] uppercase tracking-wider">
                    Destination & Elopement
                  </span>
                </label>
              </div>
            </div>

            {/* Vision / Message */}
            <div className="space-y-1 group">
              <label className="block font-sans text-[10px] text-cream-muted uppercase tracking-widest group-focus-within:text-primary transition-colors">
                Vizyonunuz ve Hayal Ettiğiniz Atmosfer
              </label>
              <textarea
                rows={3}
                placeholder="Nasıl tanıştınız, düğün stiliniz nedir ve sizin için en değerli an ne olacak?..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-surface-canvas border-b border-border-hairline px-3 py-2.5 text-text-pure font-sans text-sm focus:border-primary focus:bg-surface-elevated/50 focus:outline-none transition-all duration-300 placeholder:text-on-surface-variant/40"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-shimmer w-full py-4 bg-primary-container text-surface-canvas font-sans text-xs uppercase tracking-[0.24em] font-medium hover:bg-primary transition-all duration-300 flex items-center justify-center gap-2 shadow-xl hover:shadow-[0_0_24px_rgba(212,175,55,0.4)] disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>
                  {isSubmitting
                    ? "İletiliyor..."
                    : "Atölye Broşürü & Uygunluk Talep Et"}
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
