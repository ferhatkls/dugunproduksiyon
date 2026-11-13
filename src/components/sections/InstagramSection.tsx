import Image from "next/image";
import { Instagram, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";

const instagramPhotos = [
  {
    url: "https://www.barokfilms.com/wp-content/uploads/sb-instagram-feed-images/892759121_18353345341269597_4057091478048387585_n.heicfull.webp",
    caption: "Romantik düğün dansı ve sarılma anı",
  },
  {
    url: "https://www.barokfilms.com/wp-content/uploads/sb-instagram-feed-images/890716444_1457679142993247_8586957481289356098_nfull.webp",
    caption: "Zarif gelinlik ve doğal ışık portresi",
  },
  {
    url: "https://www.barokfilms.com/wp-content/uploads/sb-instagram-feed-images/890716514_30122451180691587_4021487825544699268_nfull.webp",
    caption: "Boğaz kıyısında gün batımı yürüyüşü",
  },
  {
    url: "https://www.barokfilms.com/wp-content/uploads/sb-instagram-feed-images/890716518_1471425968288306_3048299993813410131_nfull.webp",
    caption: "Tarihi köşkte ilk bakış duygusu",
  },
  {
    url: "https://www.barokfilms.com/wp-content/uploads/sb-instagram-feed-images/890716535_18353342569269597_4368169801985659363_n.heicfull.webp",
    caption: "35mm analog doku ve detay serisi",
  },
];

export function InstagramSection() {
  return (
    <section className="w-full py-20 bg-surface-canvas border-t border-border-hairline">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20 mb-10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <span className="font-sans text-[10px] uppercase tracking-[0.32em] text-primary block font-medium">
            Resmi Instagram Günlüğü
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl text-text-pure font-normal">
            Canlı Kamera Arkası & Günlük Kareler
          </h3>
        </div>

        <a
          href={siteConfig.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.22em] text-primary hover:text-text-pure transition-colors border-b border-primary/40 pb-1"
        >
          <Instagram className="w-4 h-4 text-primary" />
          <span>{siteConfig.instagramHandle} Takip Et</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* Grid of 5 real Instagram images */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1.5 sm:gap-2">
        {instagramPhotos.map((photo, i) => (
          <a
            key={i}
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block aspect-square overflow-hidden bg-surface-elevated"
          >
            <Image
              src={photo.url}
              alt={photo.caption}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110 filter brightness-[0.88] contrast-[1.05]"
            />
            <div className="absolute inset-0 bg-surface-canvas/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
              <Instagram className="w-6 h-6 text-primary transition-transform duration-300 group-hover:scale-110" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
