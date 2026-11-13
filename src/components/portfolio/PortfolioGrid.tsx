"use client";

import { useState } from "react";
import { PortfolioCard } from "@/components/portfolio/PortfolioCard";
import { PortfolioLightbox } from "@/components/portfolio/PortfolioLightbox";
import { portfolioCategories, portfolioItems } from "@/data/portfolio";
import { PortfolioCategory, PortfolioItem } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface PortfolioGridProps {
  initialCategory?: PortfolioCategory;
  limit?: number;
  showFilters?: boolean;
}

export function PortfolioGrid({
  initialCategory = "all",
  limit,
  showFilters = true,
}: PortfolioGridProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>(initialCategory);
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filteredItems = portfolioItems.filter((item) => {
    if (activeCategory === "all") return true;
    return item.category.includes(activeCategory);
  });

  const displayItems = limit ? filteredItems.slice(0, limit) : filteredItems;

  return (
    <div className="w-full space-y-10">
      {/* Category Filter Tabs */}
      {showFilters && (
        <div className="flex flex-wrap items-center gap-2 pb-2">
          {portfolioCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "px-4 py-2 font-sans uppercase tracking-widest text-[10px] transition-all duration-300 border",
                  isActive
                    ? "border-primary text-primary bg-primary-container/10 shadow-[0_0_12px_rgba(212,175,55,0.15)] font-medium"
                    : "border-border-hairline text-cream-muted hover:border-primary hover:text-text-pure hover:bg-surface-elevated"
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Asymmetric Grid Gallery with Lightbox trigger */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
        {displayItems.map((item) => (
          <PortfolioCard
            key={item.id}
            item={item}
            onOpenLightbox={(selected) => setSelectedItem(selected)}
          />
        ))}
      </div>

      {displayItems.length === 0 && (
        <div className="text-center py-20 border border-border-hairline bg-surface-elevated p-8">
          <p className="font-serif text-xl text-cream-muted italic">
            Bu kategoride henüz yayınlanmış bir proje bulunmamaktadır.
          </p>
        </div>
      )}

      {/* Interactive Lightbox / Modal Gallery */}
      <PortfolioLightbox
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
}
