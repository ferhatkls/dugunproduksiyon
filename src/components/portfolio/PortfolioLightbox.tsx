"use client";

import { useEffect, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Calendar,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { PortfolioItem } from "@/types/portfolio";

interface PortfolioLightboxProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

export function PortfolioLightbox({ item, onClose }: PortfolioLightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Reset index when item changes
  useEffect(() => {
    if (item) {
      setCurrentIndex(0);
    }
  }, [item]);

  // Unified image list: gallery items or fallback to cover
  const images =
    item?.gallery && item.gallery.length > 0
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

  if (!mounted || !item) return null;

  const currentImage = images[currentIndex] || images[0];

  // Render directly into document.body to break out of any parent stacking context
  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 backdrop-blur-2xl p-3 sm:p-6 md:p-8 lg:p-10"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
      >
        {/* Main Lightbox Frame - Strictly Centered with generous breathing space above and below */}
        <motion.div
          initial={{ scale: 0.96, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.96, opacity: 0, y: 15 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-6xl h-full max-h-[86vh] sm:max-h-[88vh] flex flex-col bg-surface-elevated border border-border-hairline shadow-[0_25px_80px_rgba(0,0,0,0.98)] overflow-hidden my-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Bar (Header) - Completely visible, never covered by page header */}
          <div className="flex items-center justify-between px-5 sm:px-8 py-3.5 sm:py-4 border-b border-border-hairline bg-surface-canvas/98 shrink-0 z-20">
            <div className="space-y-1 pr-4">
              <div className="flex flex-wrap items-center gap-2.5 text-[10px] sm:text-xs font-sans uppercase tracking-[0.24em] text-primary">
                <span className="flex items-center gap-1.5 font-medium">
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

              {/* Prominent Close Button */}
              <button
                onClick={onClose}
                aria-label="Kapat"
                className="px-3 py-1.5 sm:px-4 sm:py-2 text-cream-muted hover:text-primary hover:bg-surface-elevated border border-border-hairline hover:border-primary/60 transition-colors flex items-center gap-1.5 text-xs uppercase tracking-widest font-sans bg-surface-canvas"
              >
                <X className="w-4 h-4 text-primary" />
                <span>Kapat</span>
              </button>
            </div>
          </div>

          {/* Central Image Stage - Flex-1 with min-h-0 so it adapts to remaining space */}
          <div className="relative flex-1 min-h-0 w-full bg-black/80 flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="relative w-full h-full p-2 sm:p-4 flex items-center justify-center"
              >
                {currentImage?.url && (
                  <div className="relative w-full h-full flex items-center justify-center">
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
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 bg-surface-canvas/80 hover:bg-surface-canvas border border-border-hairline hover:border-primary text-cream-muted hover:text-primary transition-all duration-200 backdrop-blur-md z-30 group"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:-translate-x-0.5" />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Sonraki Fotoğraf"
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 bg-surface-canvas/80 hover:bg-surface-canvas border border-border-hairline hover:border-primary text-cream-muted hover:text-primary transition-all duration-200 backdrop-blur-md z-30 group"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:translate-x-0.5" />
                </button>
              </>
            )}
          </div>

          {/* Clean Dedicated Caption Strip */}
          {currentImage?.caption && (
            <div className="px-4 py-2 border-t border-border-hairline/60 bg-surface-canvas/95 text-center shrink-0 z-20">
              <p className="font-sans text-xs sm:text-sm text-cream-soft font-light line-clamp-1">
                {currentImage.caption}
              </p>
            </div>
          )}

          {/* Bottom Bar: Thumbnail Strip & Project Meta / CTA */}
          <div className="px-4 sm:px-6 py-2.5 sm:py-3 border-t border-border-hairline bg-surface-canvas/98 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0 z-20">
            {/* Thumbnails */}
            <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1 sm:pb-0">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`relative w-12 h-8 sm:w-14 sm:h-10 overflow-hidden border transition-all shrink-0 ${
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
            <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 sm:gap-5 text-xs font-sans w-full sm:w-auto">
              <div className="hidden md:flex items-center gap-3 text-cream-muted text-[11px]">
                <span className="flex items-center gap-1.5 text-secondary">
                  <Sparkles className="w-3 h-3" />
                  {item.format}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-primary" />
                  {item.date}
                </span>
              </div>

              <a
                href="/iletisim#rezervasyon-formu"
                onClick={onClose}
                className="btn-shimmer w-full sm:w-auto text-center px-4 py-2 bg-primary text-surface-canvas font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-gold-light transition-all flex items-center justify-center gap-1.5 shrink-0"
              >
                <span>Teklif Alın</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}
