import { Metadata } from 'next';

interface SEOMetadata {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'product';
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    author?: string;
  };
  product?: {
    price?: string;
    currency?: string;
    availability?: 'in stock' | 'out of stock';
  };
}

export const generateMetadata = (seo: SEOMetadata): Metadata => {
  const title = seo.title || 'HelioLabs | Science • Sun • Skin';
  const description = seo.description || 'Premium skincare products for sun protection and skin health';
  const url = seo.url || 'https://heliolabs.com';
  const image = seo.image || 'https://heliolabs.com/og-image.jpg';

  return {
    title,
    description,
    keywords: seo.keywords,
    openGraph: {
      title,
      description,
      url,
      siteName: 'HelioLabs',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      type: seo.type === 'article' ? 'article' : 'website',
      ...(seo.article && {
        publishedTime: seo.article.publishedTime,
        modifiedTime: seo.article.modifiedTime,
        authors: seo.article.author ? [seo.article.author] : undefined,
      }),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
    other: {
      'fb:app_id': 'your_fb_app_id',
    },
  };
};

export const generateSchemaMarkup = (type: string, data: any): any => {
  const baseSchema = {
    '@context': 'https://schema.org',
    '@type': type,
  };

  switch (type) {
    case 'Organization':
      return {
        ...baseSchema,
        name: 'HelioLabs',
        url: 'https://heliolabs.com',
        logo: 'https://heliolabs.com/logo.png',
        sameAs: [
          'https://instagram.com/heliolabs',
          'https://twitter.com/heliolabs',
          'https://facebook.com/heliolabs',
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'Customer Service',
          email: 'support@heliolabs.com',
          telephone: '+91-XXXXXXXXXX',
        },
      };

    case 'Product':
      return {
        ...baseSchema,
        name: data.name,
        description: data.description,
        image: data.image,
        sku: data.sku,
        brand: {
          '@type': 'Brand',
          name: 'HelioLabs',
        },
        offers: {
          '@type': 'Offer',
          url: data.url,
          priceCurrency: 'INR',
          price: data.price,
          availability: data.stock > 0 ? 'InStock' : 'OutOfStock',
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: data.rating,
          reviewCount: data.reviewCount,
        },
      };

    case 'Article':
      return {
        ...baseSchema,
        headline: data.title,
        description: data.excerpt,
        image: data.image,
        datePublished: data.publishedAt,
        dateModified: data.updatedAt,
        author: {
          '@type': 'Person',
          name: data.author?.name,
        },
      };

    case 'BreadcrumbList':
      return {
        ...baseSchema,
        itemListElement: data.map((item: any, index: number) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          item: item.url,
        })),
      };

    case 'FAQPage':
      return {
        ...baseSchema,
        mainEntity: data.map((faq: any) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      };

    default:
      return baseSchema;
  }
};
