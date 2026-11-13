import { siteConfig } from "@/data/site";

interface JsonLdProps {
  type?: "LocalBusiness" | "Article" | "Breadcrumb" | "Service";
  data?: Record<string, unknown>;
}

export function JsonLd({ type = "LocalBusiness", data = {} }: JsonLdProps) {
  let schema: Record<string, unknown> = {};

  if (type === "LocalBusiness") {
    schema = {
      "@context": "https://schema.org",
      "@type": "PhotographyBusiness",
      name: siteConfig.name,
      alternateName: siteConfig.shortName,
      url: siteConfig.url,
      logo: `${siteConfig.url}/images/logo.png`,
      image:
        "https://lh3.googleusercontent.com/aida/ALJJyrAK-GKrRwqgXscpTt-QtK7p5chUOoeMMYqVCjNFTZIXLuIQkOzdPegFG7Bo0ojwQv9-z9HVnDJp03K6jZU2T33xQ8IX8SuiVyz1LoGWu7yh2yIuNysWelAOALmqvo8ruyCyzKfMqxTjo29xa_QBOj1HyYd2LwcnIsnTVSwj_Y1QQYCsnADxnPU76dvUoqyrNZ91myQv6zO-HRLO-zLA61yFQgs8KnUmfMZuiBBkVUoX",
      description: siteConfig.description,
      telephone: siteConfig.phoneRaw,
      email: siteConfig.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Samsun",
        addressRegion: "Karadeniz",
        addressCountry: "TR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 41.3268,
        longitude: 36.3197,
      },
      sameAs: [siteConfig.instagram],
      priceRange: "$$$$",
      areaServed: [
        {
          "@type": "City",
          name: "Samsun",
        },
        {
          "@type": "Country",
          name: "Türkiye",
        },
        {
          "@type": "Place",
          name: "Dünya Geneli (Worldwide)",
        },
      ],
      knowsAbout: [
        "Düğün Fotoğrafçılığı",
        "Sinematik Düğün Filmi",
        "35mm Analog Fotoğraf",
        "Destination Wedding",
        "Gelin Portresi",
      ],
      ...data,
    };
  } else if (type === "Breadcrumb") {
    schema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      ...data,
    };
  } else if (type === "Article") {
    schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      publisher: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      ...data,
    };
  } else if (type === "Service") {
    schema = {
      "@context": "https://schema.org",
      "@type": "Service",
      provider: {
        "@type": "PhotographyBusiness",
        name: siteConfig.name,
      },
      ...data,
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
