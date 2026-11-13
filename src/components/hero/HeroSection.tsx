"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MapPin, Sparkles, ChevronDown } from "lucide-react";
import { siteConfig } from "@/data/site";

interface HeroSectionProps {
  heroImage?: string;
}

export function HeroSection({ heroImage }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll Parallax via Framer Motion
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Smooth cinematic transforms on scroll
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.0]);
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.65], [0, -50]);

  const activeHeroImage =
    heroImage ||
    "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2000&auto=format&fit=crop";

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[96vh] min-h-[700px] max-h-[1100px] flex items-end justify-center overflow-hidden pb-12 sm:pb-16 pt-32"
    >
      {/* Background Image Container with Scroll-based Parallax */}
      <motion.div
        style={{ scale: backgroundScale, y: backgroundY }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src={activeHeroImage}
          alt="BORA FİLM — Luxury Wedding Cinematography"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center filter brightness-[0.82] contrast-[1.05]"
        />
      </motion.div>

      {/* Cinematic Vignettes & Editorial Scrim Layers */}
      <div className="absolute inset-0 bg-gradient-to-t from-surface-canvas via-surface-canvas/50 to-surface-canvas/30 pointer-events-none z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-r from-surface-canvas/70 via-transparent to-surface-canvas/70 pointer-events-none z-[1]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(11,12,14,0.7)_100%)] pointer-events-none z-[1]" />

      {/* Ambient Film Light Sweep */}
      <div
        className="absolute -inset-full w-[200%] h-[200%] pointer-events-none bg-gradient-to-r from-transparent via-primary/5 to-transparent mix-blend-screen z-[2] animate-film-glow"
        aria-hidden="true"
      />

      {/* Hero Content Container with Framer Motion Entrance Animation */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-16 lg:px-20 flex flex-col items-center text-center space-y-6 sm:space-y-8"
      >
        {/* Subtle Atelier Monogram Tag */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-surface-canvas/70 backdrop-blur-md border border-primary-container/30"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          <span className="font-sans text-[10px] tracking-[0.32em] text-cream-muted uppercase font-medium">
            Samsun & Worldwide Commissions
          </span>
        </motion.div>

        {/* Master Headline - Elegant Editorial Serif */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          className="space-y-4 max-w-5xl"
        >
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-normal text-text-pure tracking-tight leading-[0.95] drop-shadow-2xl">
            BORA FİLM
          </h1>
          <p className="font-serif italic text-xl sm:text-2xl md:text-3xl text-secondary font-normal max-w-3xl mx-auto leading-relaxed">
            &ldquo;Aşkın zamansız hikâyesini sinematik karelerle anlatıyoruz.&rdquo;
          </p>
        </motion.div>

        {/* Tagline / Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.35, ease: "easeOut" }}
          className="font-sans text-xs sm:text-sm tracking-[0.24em] uppercase text-cream-muted font-light max-w-2xl"
        >
          Wedding Photography & Videography Team based in Samsun, travel over the world
        </motion.p>

        {/* Dual Luxury Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
          className="pt-2 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
        >
          <Link
            href="/portfolyo"
            className="btn-shimmer px-8 sm:px-10 py-4 bg-primary-container text-surface-canvas font-sans text-xs uppercase tracking-[0.26em] font-medium transition-all duration-300 hover:bg-primary shadow-2xl hover:shadow-[0_0_28px_rgba(212,175,55,0.45)] flex items-center gap-2.5 group"
          >
            <span>Portfolyoyu Keşfet</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <Link
            href="/iletisim"
            className="px-8 sm:px-10 py-4 border border-primary-container/40 text-cream-muted font-sans text-xs uppercase tracking-[0.26em] transition-all duration-300 hover:border-primary hover:text-text-pure hover:bg-surface-elevated/70 backdrop-blur-sm hover:shadow-[0_0_20px_rgba(212,175,55,0.2)]"
          >
            Bizimle İletişime Geç
          </Link>
        </motion.div>

        {/* Bottom Minimalist Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.7 }}
          className="pt-8 sm:pt-12"
        >
          <a
            href="#felsefe"
            className="inline-flex flex-col items-center gap-2 text-cream-muted hover:text-primary transition-colors group cursor-pointer"
          >
            <span className="font-sans text-[9px] uppercase tracking-[0.3em] font-light">
              Keşfetmek İçin Kaydırın
            </span>
            <div className="w-[1px] h-8 bg-gradient-to-b from-primary/80 to-transparent animate-pulse" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
