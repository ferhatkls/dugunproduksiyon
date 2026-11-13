"use client";

import Image from "next/image";
import Link from "next/link";
import { Quote, ArrowRight } from "lucide-react";
import { studioStats } from "@/data/site";

export function BrandPhilosophy() {
  return (
    <section
      id="felsefe"
      className="relative w-full py-24 lg:py-36 px-6 sm:px-10 md:px-16 lg:px-20 bg-surface-canvas overflow-hidden border-t border-border-hairline"
    >
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        {/* Left Editorial Text & Stats */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <span className="font-sans text-[11px] uppercase tracking-[0.32em] text-primary block font-medium">
              Sinematik Monograf № 01 — Atölye Felsefesi
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-text-pure font-normal leading-tight">
              Gelip Geçici Anların Şiirini & Zamansız Aşk Hikâyelerini Mühürlüyoruz.
            </h2>
          </div>

          <p className="font-sans text-base md:text-lg text-cream-muted leading-relaxed font-light">
            Samsun&apos;un Karadeniz kıyılarında kurulan <strong className="text-text-pure font-normal">BORA FİLM</strong>, saf sinemaya ve belgesel sahiciliğine duyulan derin tutkudan doğdu. Biz fabrikasyon pozlar verdirmiyoruz; sessizliğin ve şefkatin kendi başına konuştuğu anıtsal kareler besteliyoruz.
          </p>

          <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed font-light">
            İster Kapadokya&apos;nın tüf taşlarına oyulmuş tarihi kiliselerinde samimi bir nikah töreni, ister Boğaz&apos;ın tarihi yalılarında bir gün batımı kutlaması, ister Karadeniz sahilinde dalgaların ritmi olsun... Yaklaşımımız 4K anamorfik sinema ile doğal grenli 35mm analog filmin büyüleyici ahengini bir araya getirir.
          </p>

          {/* Stats Pillars */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-border-hairline">
            {studioStats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`space-y-1 ${
                  idx > 0 ? "sm:border-l sm:border-border-hairline sm:pl-6" : ""
                }`}
              >
                <span className="font-serif text-3xl sm:text-4xl text-primary font-normal block leading-none">
                  {stat.value}
                </span>
                <span className="font-sans text-[10px] uppercase tracking-wider text-cream-muted block pt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <Link
              href="/hakkimizda"
              className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.24em] text-primary hover:text-text-pure transition-colors group"
            >
              <span>Atölyemizin Tam Hikâyesini Okuyun</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Right Editorial Monolith Image */}
        <div className="lg:col-span-5 relative">
          <div className="relative w-full aspect-[3/4] bg-surface-elevated overflow-hidden border border-border-hairline shadow-2xl group transition-all duration-500 hover:border-primary-container/60 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)]">
            <Image
              src="https://www.barokfilms.com/wp-content/uploads/2026/03/sariyer-kosku-2-scaled.webp"
              alt="BORA FİLM — Editoryal Gelin Portresi"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 filter brightness-[0.85] contrast-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-canvas via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-60" />

            {/* Floating Editorial Quote Badge */}
            <div className="absolute bottom-6 left-6 right-6 p-6 bg-surface-elevated/95 backdrop-blur-xl border border-primary-container/30 space-y-2 transition-all duration-500 group-hover:border-primary/50 group-hover:-translate-y-1">
              <div className="flex items-center gap-2 text-primary">
                <Quote className="w-4 h-4" />
                <span className="font-sans text-[9px] uppercase tracking-[0.25em] font-medium">
                  Arşiv Notu
                </span>
              </div>
              <p className="font-serif italic text-sm md:text-base text-text-pure">
                &ldquo;Her bakış, fısıldanan her yemin ve mum ışığındaki her kahkaha sinematik bir başyapıta dönüştü.&rdquo;
              </p>
              <span className="font-sans text-cream-muted text-[9px] uppercase tracking-widest block pt-1">
                Selin — Tarihi Köşk Çekimi, 35mm Portra
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
