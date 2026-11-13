"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Calendar,
  Sparkles,
  Camera,
  Film,
  ArrowRight,
} from "lucide-react";
import { PortfolioItem } from "@/types/portfolio";

interface PortfolioLightboxProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

export function PortfolioLightbox({ item, onClose }: PortfolioLightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Reset index when item changes
  useEffect(() => {
    if (item) {
      setCurrentIndex(0);
    }
  }, [item]);

  // Unified image list: gallery items or fallback to cover
  const images = item?.gallery && item.gallery.length > 0
    ? item.gallery
    : item
    ? [{ url: item.coverImage, caption: item.title }]
    : [];

  const handleNext = useCallback(() => {
    if (images.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const handlePrev = useCallback(() => {
    if (images.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  // Keyboard navigation & body scroll lock
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, handleNext, handlePrev, onClose]);

  if (!item) return null;

  const currentImage = images[currentIndex] || images[0];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-surface-canvas/95 backdrop-blur-2xl p-3 sm:p-6 md:p-8"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
      >
        {/* Main Lightbox Frame */}
        <motion.div
          initial={{ scale: 0.96, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.96, opacity: 0, y: 15 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-7xl max-h-[96vh] flex flex-col bg-surface-elevated border border-border-hairline shadow-[0_25px_70px_rgba(0,0,0,0.95)] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-5 sm:px-8 py-4 border-b border-border-hairline bg-surface-canvas/90 shrink-0">
            <div className="space-y-1 pr-4">
              <div className="flex flex-wrap items-center gap-3 text-[10px] sm:text-xs font-sans uppercase tracking-[0.22em] text-primary">
                <span className="flex items-center gap-1 font-medium">
                  <MapPin className="w-3.5 h-3.5" />
                  {item.location}
                </span>
                {item.venue && (
                  <>
                    <span className="text-border-hairline">•</span>
                    <span className="text-cream-muted line-clamp-1">{item.venue}</span>
                  </>
                )}
              </div>
              <h3 className="font-serif text-lg sm:text-xl md:text-2xl text-text-pure font-normal line-clamp-1">
                {item.title}
              </h3>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              {/* Image Counter */}
              {images.length > 1 && (
                <div className="font-sans text-xs tracking-widest text-cream-muted uppercase hidden sm:block">
                  <span className="text-primary font-medium">0{currentIndex + 1}</span> / 0{images.length}
                </div>
              )}

              {/* Close Button */}
              <button
                onClick={onClose}
                aria-label="Kapat"
                className="p-2 sm:p-2.5 text-cream-muted hover:text-primary hover:bg-surface-elevated border border-border-hairline transition-colors flex items-center gap-1.5 text-xs uppercase tracking-widest font-sans"
              >
                <X className="w-5 h-5 text-current" />
                <span className="hidden sm:inline">Kapat</span>
              </button>
            </div>
          </div>

          {/* Central Image Stage */}
          <div className="relative flex-1 min-h-[320px] sm:min-h-[440px] md:min-h-[520px] lg:min-h-[580px] bg-black/60 flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="relative w-full h-full flex items-center justify-center p-2 sm:p-4"
              >
                {currentImage?.url && (
                  <div className="relative w-full h-full max-h-[64vh] aspect-[16/10]">
                    <Image
                      src={currentImage.url}
                      alt={currentImage.caption || item.title}
                      fill
                      priority
                      sizes="(max-width: 1280px) 95vw, 1200px"
                      className="object-contain object-center"
                    />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            {images.length > 1 && (
              <>
                <button
                  onClick={handlePrev}
                  aria-label="Önceki Fotoğraf"
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-3 sm:p-3.5 bg-surface-canvas/80 hover:bg-surface-canvas border border-border-hairline hover:border-primary text-cream-muted hover:text-primary transition-all duration-200 backdrop-blur-md z-20 group"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:-translate-x-0.5" />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Sonraki Fotoğraf"
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-3 sm:p-3.5 bg-surface-canvas/80 hover:bg-surface-canvas border border-border-hairline hover:border-primary text-cream-muted hover:text-primary transition-all duration-200 backdrop-blur-md z-20 group"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:translate-x-0.5" />
                </button>
              </>
            )}

            {/* Caption Overlay */}
            {currentImage?.caption && (
              <div className="absolute bottom-3 left-4 right-4 sm:left-6 sm:right-6 pointer-events-none z-10 flex justify-center">
                <div className="px-4 py-2 bg-surface-canvas/90 backdrop-blur-md border border-border-hairline max-w-xl text-center">
                  <p className="font-sans text-xs sm:text-sm text-cream-soft font-light">
                    {currentImage.caption}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Bar: Thumbnail Strip & Project Meta */}
          <div className="px-5 sm:px-8 py-4 border-t border-border-hairline bg-surface-canvas/95 flex flex-col md:flex-row items-center justify-between gap-4 shrink-0">
            {/* Thumbnails */}
            <div className="flex items-center gap-2.5 overflow-x-auto max-w-full pb-1 md:pb-0">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`relative w-14 h-10 sm:w-16 sm:h-12 overflow-hidden border transition-all shrink-0 ${
                    currentIndex === idx
                      ? "border-primary ring-1 ring-primary scale-105"
                      : "border-border-hairline opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img.url}
                    alt={img.caption || `Kare ${idx + 1}`}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Meta & CTA */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs font-sans">
              <div className="hidden lg:flex items-center gap-4 text-cream-muted">
                <span className="flex items-center gap-1.5 text-secondary">
                  <Sparkles className="w-3.5 h-3.5" />
                  {item.format}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-primary" />
                  {item.date}
                </span>
              </div>

              <a
                href="/iletisim#rezervasyon-formu"
                onClick={onClose}
                className="btn-shimmer px-5 py-2.5 bg-primary text-surface-canvas font-sans text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-gold-light transition-all flex items-center gap-2 shrink-0"
              >
                <span>Benzer Çekim İçin Teklif Alın</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
