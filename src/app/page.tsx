import { HeroSection } from "@/components/hero/HeroSection";
import { BrandPhilosophy } from "@/components/sections/BrandPhilosophy";
import { FeaturedPortfolio } from "@/components/sections/FeaturedPortfolio";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { InstagramSection } from "@/components/sections/InstagramSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContactCTA } from "@/components/sections/ContactCTA";

export default function HomePage() {
  return (
    <div className="w-full flex flex-col">
      {/* 1. Cinematic Hero with Framer Motion Parallax */}
      <HeroSection heroImage="https://www.barokfilms.com/wp-content/uploads/2026/03/kapak-scaled.jpeg" />

      {/* 2. Atelier Philosophy & Story */}
      <BrandPhilosophy />

      {/* 3. Curated Masterworks Portfolio Showcase */}
      <FeaturedPortfolio />

      {/* 4. Luxury Artisanal Services & Collections */}
      <ServicesOverview />

      {/* 5. Highlighted Instagram Atelier Journal (Moved Up to Replace YouTube Showreel) */}
      <InstagramSection />

      {/* 6. Real Couple Words & Testimonials */}
      <TestimonialsSection />

      {/* 7. Call To Action */}
      <ContactCTA />
    </div>
  );
}
