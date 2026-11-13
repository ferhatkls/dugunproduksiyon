import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="w-full min-h-[75vh] flex items-center justify-center px-4 pt-32 pb-20 bg-surface-canvas text-center">
      <div className="max-w-md space-y-6">
        <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-primary block font-medium">
          Hata 404
        </span>
        <h1 className="font-serif text-5xl sm:text-6xl text-text-pure font-normal">
          Kare Bulunamadı
        </h1>
        <p className="font-sans text-sm text-cream-muted leading-relaxed font-light">
          Aradığınız sayfa ya arşivimize kaldırılmış ya da adresi değişmiş olabilir. Lütfen ana sayfaya dönerek portfolyomuzu keşfetmeye devam edin.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="btn-shimmer inline-flex items-center gap-2 px-8 py-3.5 bg-primary-container text-surface-canvas font-sans text-xs uppercase tracking-[0.22em] font-medium hover:bg-primary transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Ana Sayfaya Dön</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
