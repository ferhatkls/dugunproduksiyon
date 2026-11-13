import { Metadata } from "next";
import { siteConfig } from "@/data/site";

interface SEOProps {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  keywords?: string[];
  type?: "website" | "article";
}

export function constructMetadata({
  title,
  description = siteConfig.description,
  path = "",
  image = "https://lh3.googleusercontent.com/aida/ALJJyrAK-GKrRwqgXscpTt-QtK7p5chUOoeMMYqVCjNFTZIXLuIQkOzdPegFG7Bo0ojwQv9-z9HVnDJp03K6jZU2T33xQ8IX8SuiVyz1LoGWu7yh2yIuNysWelAOALmqvo8ruyCyzKfMqxTjo29xa_QBOj1HyYd2LwcnIsnTVSwj_Y1QQYCsnADxnPU76dvUoqyrNZ91myQv6zO-HRLO-zLA61yFQgs8KnUmfMZuiBBkVUoX",
  keywords = [],
  type = "website",
}: SEOProps = {}): Metadata {
  const metaTitle = title
    ? `${title} | ${siteConfig.name}`
    : `${siteConfig.name} — Haute Couture Düğün Sineması & Fotoğraf Atölyesi`;

  const canonicalUrl = `${siteConfig.url}${path}`;

  const defaultKeywords = [
    "Samsun düğün fotoğrafçısı",
    "Samsun düğün videografisi",
    "Samsun düğün klibi",
    "Türkiye düğün fotoğrafçısı",
    "Destination wedding photographer Turkey",
    "Sinematik düğün filmi",
    "Bora Film",
    "borafilm",
    "Lüks düğün fotoğrafçısı",
    "35mm analog düğün fotoğrafı",
    "Atakum düğün fotoğrafçısı",
    "Kapadokya düğün fotoğrafçısı",
  ];

  return {
    title: metaTitle,
    description,
    keywords: [...keywords, ...defaultKeywords],
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: metaTitle,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: "tr_TR",
      type,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: metaTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description,
      images: [image],
      creator: siteConfig.instagramHandle,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}
