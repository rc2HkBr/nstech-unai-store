import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'product';
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
  canonical?: string;
  structuredData?: any;
}

export const SEO: React.FC<SEOProps> = ({
  title = 'NSTECH - Celulares em Unaí | Melhores Preços e Garantia',
  description = 'Encontre os melhores celulares em Unaí com preços incríveis. iPhone, Samsung, Xiaomi e mais. Parcelamento em até 12x, entrega rápida e garantia de fábrica.',
  keywords = ['celulares', 'iPhone', 'Samsung', 'Unaí', 'smartphones', 'Xiaomi', 'Motorola', 'preços', 'ofertas'],
  image = 'https://nstech-unai.com.br/og-image.jpg',
  url = 'https://nstech-unai.com.br',
  type = 'website',
  author = 'NSTECH',
  publishedTime,
  modifiedTime,
  noIndex = false,
  canonical,
  structuredData,
}) => {
  const siteName = 'NSTECH Unaí';
  const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;
  const canonicalUrl = canonical || url;

  // Schema.org structured data
  const defaultStructuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "NSTECH",
    "description": description,
    "url": "https://nstech-unai.com.br",
    "telephone": "+5538998030547",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Centro",
      "addressLocality": "Unaí",
      "addressRegion": "MG",
      "postalCode": "38610-000",
      "addressCountry": "BR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -16.3574,
      "longitude": -46.9056
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "08:00",
      "closes": "22:00"
    },
    "priceRange": "R$",
    "paymentAccepted": [
      "Cash",
      "Credit Card",
      "Debit Card",
      "PIX"
    ],
    "currenciesAccepted": "BRL"
  };

  const productStructuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": title,
    "description": description,
    "image": image,
    "brand": {
      "@type": "Brand",
      "name": author
    },
    "offers": {
      "@type": "Offer",
      "url": url,
      "priceCurrency": "BRL",
      "availability": "https://schema.org/InStock"
    }
  };

  const finalStructuredData = structuredData || (type === 'product' ? productStructuredData : defaultStructuredData);

  return (
    <Helmet>
      {/* Meta tags básicas */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords.join(', ')} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      
      {/* Canonical URL */}
      <link rel="canonical" href={canonicalUrl} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content="pt_BR" />
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
      {author && <meta property="article:author" content={author} />}
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:site" content="@nstech_unai" />
      
      {/* Meta tags adicionais para SEO */}
      <meta name="author" content={author} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta charSet="UTF-8" />
      
      {/* Schema.org structured data */}
      <script type="application/ld+json">
        {JSON.stringify(finalStructuredData)}
      </script>
      
      {/* Favicon */}
      <link rel="icon" type="image/x-icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      <link rel="manifest" href="/site.webmanifest" />
      
      {/* Preconnect para performance */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      
      {/* Alternate language tags (se houver) */}
      <link rel="alternate" hrefLang="pt-BR" href={url} />
      <link rel="alternate" hrefLang="x-default" href={url} />
    </Helmet>
  );
};

// Componente de SEO para páginas de produto
export const ProductSEO: React.FC<{
  product: {
    name: string;
    description: string;
    price: number;
    originalPrice?: number;
    image: string;
    brand: string;
    category: string;
    inStock: boolean;
    sku?: string;
    rating?: number;
    reviewCount?: number;
  };
  url: string;
}> = ({ product, url }) => {
  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "description": product.description,
    "brand": {
      "@type": "Brand",
      "name": product.brand
    },
    "category": product.category,
    "image": product.image,
    "sku": product.sku || product.name.toLowerCase().replace(/\s+/g, '-'),
    "offers": {
      "@type": "Offer",
      "url": url,
      "priceCurrency": "BRL",
      "price": product.price.toString(),
      "priceValidUntil": new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      "availability": product.inStock 
        ? "https://schema.org/InStock" 
        : "https://schema.org/OutOfStock",
      "seller": {
        "@type": "Organization",
        "name": "NSTECH Unaí"
      }
    },
    "aggregateRating": product.rating ? {
      "@type": "AggregateRating",
      "ratingValue": product.rating.toString(),
      "reviewCount": product.reviewCount?.toString() || "0"
    } : undefined
  };

  return (
    <SEO
      title={product.name}
      description={product.description}
      image={product.image}
      url={url}
      type="product"
      author={product.brand}
      structuredData={structuredData}
    />
  );
};

// Componente de SEO para páginas de categoria
export const CategorySEO: React.FC<{
  category: {
    name: string;
    description: string;
    image?: string;
  };
  url: string;
  productCount?: number;
}> = ({ category, url, productCount }) => {
  const description = productCount 
    ? `${category.description} Encontre ${productCount} produtos em oferta.`
    : category.description;

  return (
    <SEO
      title={`${category.name} - Melhores Ofertas`}
      description={description}
      image={category.image}
      url={url}
      type="website"
    />
  );
};

export default SEO;