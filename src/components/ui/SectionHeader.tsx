import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  badge,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "space-y-3 mb-12 md:mb-16",
        align === "center" ? "text-center max-w-3xl mx-auto" : "max-w-3xl",
        className
      )}
    >
      {badge && (
        <span className="font-sans text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-primary block font-medium">
          {badge}
        </span>
      )}
      <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-text-pure font-normal leading-tight">
        {title}
      </h2>
      {description && (
        <p className="font-sans text-sm md:text-base text-cream-muted leading-relaxed font-light">
          {description}
        </p>
      )}
    </div>
  );
}
