import { Helmet } from "react-helmet-async";

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  imageAlt?: string;
  url?: string;
  type?: string;
  structuredData?: Array<Record<string, unknown>>;
  twitterHandle?: string;
  siteName?: string;
  locale?: string;
  author?: string;
}

export default function SEO({
  title,
  description,
  keywords,
  image,
  imageAlt = "OLU Ayurveda Beach Resort & Spa in Mirissa, Matara, Sri Lanka",
  url,
  type = "website",
  structuredData,
  twitterHandle,
  siteName,
  locale = "en_US",
  author
}: SEOProps) {
  const normalizedUrl = url ? (url.endsWith("/") ? url : `${url}/`) : undefined;
  const fullImageUrl = image && url ? `${url.replace(/\/$/, "")}${image}` : image;
  const fullTitle =
    siteName && !title.toLowerCase().includes(siteName.toLowerCase())
      ? `${title} | ${siteName}`
      : title;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      {normalizedUrl && <link rel="canonical" href={normalizedUrl} />}
      {keywords && <meta name="keywords" content={keywords} />}
      {author && <meta name="author" content={author} />}

      {/* Local Geo Meta */}
      <meta name="geo.region" content="LK-32" />
      <meta name="geo.placename" content="Mirissa, Matara, Sri Lanka" />
      <meta name="geo.position" content="5.9456;80.4525" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      {normalizedUrl && <meta property="og:url" content={normalizedUrl} />}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      {fullImageUrl && <meta property="og:image" content={fullImageUrl} />}
      {fullImageUrl && <meta property="og:image:alt" content={imageAlt} />}
      {fullImageUrl && <meta property="og:image:width" content="1200" />}
      {fullImageUrl && <meta property="og:image:height" content="630" />}
      {siteName && <meta property="og:site_name" content={siteName} />}
      {locale && <meta property="og:locale" content={locale} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      {twitterHandle && <meta name="twitter:site" content={twitterHandle} />}
      {twitterHandle && <meta name="twitter:creator" content={twitterHandle} />}
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {fullImageUrl && <meta name="twitter:image" content={fullImageUrl} />}
      {fullImageUrl && <meta name="twitter:image:alt" content={imageAlt} />}

      {/* Structured Data */}
      {structuredData &&
        structuredData.map((data, index) => (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
          />
        ))}
    </Helmet>
  );
}
