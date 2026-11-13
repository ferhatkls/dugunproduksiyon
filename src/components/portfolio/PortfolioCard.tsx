"use client";

import Image from "next/image";
import { PortfolioItem } from "@/types/portfolio";
import { cn } from "@/lib/utils";
import { MapPin, Calendar, Sparkles, Eye } from "lucide-react";

interface PortfolioCardProps {
  item: PortfolioItem;
  className?: string;
  onOpenLightbox?: (item: PortfolioItem) => void;
}

export function PortfolioCard({
  item,
  className,
  onOpenLightbox,
}: PortfolioCardProps) {
  const handleClick = () => {
    if (onOpenLightbox) {
      onOpenLightbox(item);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      className={cn(
        "group relative bg-surface-elevated border border-border-hairline transition-all duration-500 hover:border-primary-container/70 hover:shadow-[0_20px_50px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col justify-between cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary",
        item.columnSpan === "wide" && "md:col-span-8",
        item.columnSpan === "compact" && "md:col-span-4",
        item.columnSpan === "normal" && "md:col-span-6",
        item.columnSpan === "full" && "md:col-span-12",
        className
      )}
    >
      {/* Image Container - Strictly Full Bleed with object-cover */}
      <div
        className={cn(
          "relative w-full overflow-hidden bg-surface-canvas",
          item.columnSpan === "wide" ? "aspect-[16/10]" : "aspect-[4/5]"
        )}
      >
        <Image
          src={item.coverImage}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
          className="w-full h-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] filter brightness-[0.9] contrast-[1.04]"
        />

        {/* Ambient Dark Gradient Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-surface-canvas via-surface-canvas/20 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-75 pointer-events-none" />

        {/* ONLY Location Stamp Kept — Rectangular Badges Completely Removed */}
        <div className="absolute top-4 right-4 z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-canvas/85 backdrop-blur-md border border-border-hairline text-on-surface-variant font-sans text-[10px] uppercase tracking-widest">
            <MapPin className="w-3 h-3 text-primary" />
            <span>{item.location}</span>
          </span>
        </div>

        {/* Hover Cue: "Galeriyi İncele" Center Pill */}
        <div className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-surface-canvas/90 backdrop-blur-md border border-primary text-primary font-sans text-[11px] uppercase tracking-[0.24em] font-medium shadow-2xl">
            <Eye className="w-3.5 h-3.5" />
            <span>Galeriyi İncele</span>
          </span>
        </div>

        {/* Bottom Overlay Title & Subtitle */}
        <div className="absolute bottom-5 left-5 right-5 z-10 space-y-1.5 transition-transform duration-500 group-hover:-translate-y-1">
          <h3 className="font-serif text-xl sm:text-2xl text-text-pure font-normal leading-snug">
            {item.title}
          </h3>
          {item.venue && (
            <p className="font-sans text-xs text-cream-muted font-light line-clamp-1">
              {item.venue}
            </p>
          )}
        </div>
      </div>

      {/* Narrative & Format Details Directly on the Card */}
      <div className="p-6 bg-surface-elevated/90 border-t border-border-hairline/80 space-y-3.5">
        <p className="font-sans text-xs text-on-surface-variant font-light leading-relaxed line-clamp-2">
          {item.description}
        </p>

        <div className="pt-2 border-t border-border-hairline/60 flex items-center justify-between text-[10px] font-sans uppercase tracking-widest">
          <span className="text-secondary font-medium flex items-center gap-1.5">
            <Sparkles className="w-3 h-3" />
            {item.format}
          </span>
          <span className="text-cream-muted flex items-center gap-1">
            <Calendar className="w-3 h-3 text-primary" />
            {item.date}
          </span>
        </div>
      </div>
    </div>
  );
}
