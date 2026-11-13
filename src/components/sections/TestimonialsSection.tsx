import { Quote } from "lucide-react";
import { testimonialsData } from "@/data/testimonials";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function TestimonialsSection() {
  return (
    <section className="w-full py-20 lg:py-32 px-4 sm:px-8 md:px-12 lg:px-16 bg-surface-canvas border-t border-border-hairline">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="Çiftlerimizin Sözleri"
          title="Hatıralar & Miras Yorumları"
          description="Birlikte çalıştığımız çiftlerin kalbinde kalan izler ve tecrübeleri."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonialsData.map((item) => (
            <div
              key={item.id}
              className="p-8 sm:p-10 bg-surface-elevated border border-border-hairline flex flex-col justify-between space-y-6 hover:border-primary/50 transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Quote className="w-6 h-6 text-primary" />
                  <span className="font-sans text-[10px] uppercase tracking-widest text-primary border border-primary/30 px-2.5 py-1 bg-surface-canvas">
                    {item.filmFormat}
                  </span>
                </div>
                <p className="font-serif italic text-base sm:text-lg text-cream-muted leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-border-hairline/60 flex items-center justify-between font-sans text-xs">
                <div>
                  <h4 className="text-text-pure font-normal uppercase tracking-wider">
                    {item.couple}
                  </h4>
                  <span className="text-cream-muted text-[11px] block pt-0.5">
                    {item.location}
                  </span>
                </div>
                <span className="text-secondary text-[10px] tracking-widest uppercase">
                  {item.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
