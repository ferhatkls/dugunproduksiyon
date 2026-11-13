"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Phone, Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { mainNavItems } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open to prevent background clash
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const handleBookDateClick = (e: React.MouseEvent) => {
    if (pathname === "/iletisim") {
      e.preventDefault();
      const el = document.getElementById("rezervasyon-formu");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // Normal link navigation to /iletisim#rezervasyon-formu
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 transition-all duration-500 ease-out",
          isMobileMenuOpen
            ? "z-[1000] bg-[#0B0C0E] border-b border-border-hairline py-4 sm:py-5"
            : isScrolled
            ? "z-50 bg-surface-canvas/95 backdrop-blur-2xl border-b border-border-hairline shadow-[0_10px_30px_rgba(0,0,0,0.8)] py-4 sm:py-5"
            : "z-50 bg-gradient-to-b from-surface-canvas/90 via-surface-canvas/40 to-transparent backdrop-blur-[2px] py-6 sm:py-8"
        )}
      >
        <div className="w-full max-w-[1720px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20 flex items-center justify-between">
          {/* Brand Identity */}
          <Link
            href="/"
            className="flex flex-col group transition-transform duration-300 hover:scale-[1.01] shrink-0"
          >
            <span className="font-serif text-2xl sm:text-3xl tracking-[0.22em] text-text-pure uppercase font-normal transition-colors group-hover:text-primary">
              BORA FİLM
            </span>
            <span className="font-sans text-[9px] sm:text-[10px] tracking-[0.34em] text-cream-muted uppercase font-light group-hover:text-primary/80 transition-colors mt-0.5">
              WEDDING CINEMA & FINE ART
            </span>
          </Link>

          {/* Spacious Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-10 2xl:gap-14">
            {mainNavItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative font-sans text-[12px] tracking-[0.26em] uppercase transition-all duration-300 py-1.5",
                    isActive
                      ? "text-primary font-medium"
                      : "text-on-surface-variant hover:text-text-pure"
                  )}
                >
                  <span>{item.title}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-primary shadow-[0_0_8px_rgba(242,202,80,0.6)]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Direct Action & Contacts */}
          <div className="flex items-center gap-6 sm:gap-8">
            {/* Direct Phone Line */}
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="hidden lg:flex items-center gap-2.5 font-sans text-[11px] tracking-[0.18em] text-cream-muted hover:text-primary transition-colors group border-r border-border-hairline pr-6"
            >
              <Phone className="w-3.5 h-3.5 text-primary transition-transform group-hover:scale-110" />
              <span className="font-light">{siteConfig.phone}</span>
            </a>

            {/* Book Your Date CTA with Smooth Scroll */}
            <Link
              href="/iletisim#rezervasyon-formu"
              onClick={handleBookDateClick}
              className="btn-shimmer hidden sm:inline-flex items-center justify-center px-7 py-3 border border-primary-container text-primary font-sans text-[11px] uppercase tracking-[0.26em] font-medium transition-all duration-300 hover:bg-primary-container hover:text-surface-canvas hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
            >
              Tarih Ayırtın
            </Link>

            {/* Mobile / Tablet Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-2.5 text-cream-muted hover:text-primary transition-colors border border-border-hairline bg-surface-elevated/80"
              aria-label="Menüyü Aç"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-primary" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Luxury Fullscreen Mobile & Tablet Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[999] xl:hidden bg-[#0B0C0E] flex flex-col justify-between pt-28 pb-10 px-6 sm:px-12 overflow-y-auto">
          <div className="space-y-6 max-w-xl">
            <span className="font-sans text-[10px] uppercase tracking-[0.32em] text-primary block font-medium">
              Menü & Navigasyon
            </span>
            <nav className="flex flex-col space-y-4">
              {mainNavItems.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="group flex items-center justify-between py-2.5 border-b border-border-hairline/60"
                >
                  <span className="font-serif text-2xl sm:text-3xl text-text-pure group-hover:text-primary transition-colors">
                    {item.title}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="font-sans text-xs text-cream-muted group-hover:text-primary transition-colors tracking-widest uppercase font-light">
                      0{idx + 1}
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </Link>
              ))}
            </nav>

            <div className="pt-4">
              <Link
                href="/iletisim#rezervasyon-formu"
                onClick={(e) => {
                  setIsMobileMenuOpen(false);
                  handleBookDateClick(e);
                }}
                className="w-full inline-flex items-center justify-center px-6 py-3 bg-primary text-surface-canvas font-sans text-xs uppercase tracking-[0.24em] font-medium hover:bg-gold-light transition-all"
              >
                Tarih Ayırtın
              </Link>
            </div>
          </div>

          {/* Drawer Bottom Contacts */}
          <div className="space-y-6 pt-10 border-t border-border-hairline max-w-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-sans text-xs">
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="flex items-center gap-2.5 text-text-pure tracking-wider hover:text-primary"
              >
                <Phone className="w-4 h-4 text-primary" />
                <span>{siteConfig.phone}</span>
              </a>
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary tracking-widest uppercase"
              >
                {siteConfig.instagramHandle}
              </a>
            </div>
            <p className="font-sans text-[11px] tracking-wider text-on-surface-variant font-light">
              {siteConfig.address}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
