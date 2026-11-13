import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MouseSpotlight } from "@/components/layout/MouseSpotlight";
import { CinematicParticleCanvas } from "@/components/ui/CinematicParticleCanvas";
import { JsonLd } from "@/components/seo/JsonLd";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <JsonLd type="LocalBusiness" />
      </head>
      <body className="bg-surface-canvas text-on-surface antialiased selection:bg-primary-container selection:text-surface-canvas relative min-h-screen flex flex-col justify-between">
        <CinematicParticleCanvas />
        <MouseSpotlight />
        <Header />
        <main className="flex-grow pt-0 relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
