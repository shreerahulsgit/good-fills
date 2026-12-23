import { Product, ProductReviewSummary } from '@/types';

const SITE_URL = 'https://thegoodfills.com';

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#organization`,
    name: 'Good Fills',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/logo.png`,
    description: 'Small-batch homemade food products, traditional baby nutrition, skincare and bath essentials handcrafted fresh to order in Bengaluru. 100% natural with zero chemical preservatives.',
    email: 'goodfillsproducts@gmail.com',
    telephone: '+919742068899',
    foundingDate: '2020',
    founder: {
      '@type': 'Person',
      name: 'Alankrutha',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '#61, KR Road, 7th Block, Jayanagar',
      addressLocality: 'Bengaluru',
      addressRegion: 'Karnataka',
      postalCode: '560070',
      addressCountry: 'IN',
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'Bengaluru',
      },
      {
        '@type': 'Country',
        name: 'India',
      },
    ],
    priceRange: '₹₹',
    currenciesAccepted: 'INR',
    paymentAccepted: 'UPI, Credit Card, Debit Card, Net Banking',
    knowsAbout: [
      'Homemade Food Products',
      'Artisanal Food Bengaluru',
      'Sprouted Baby Ragi Sari',
      'Infant Nutrition & Weaning',
      'Herbal Bath Ubtan',
      'South Indian Filter Coffee Powder',
      'Pure Mountain Honey',
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '19:00',
      },
    ],
    sameAs: [
      'https://www.instagram.com/goodfills2020',
      'https://www.facebook.com/share/1FMwVm7H2b',
    ],
  };
}

export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: 'Good Fills',
    description: 'Homemade Products, Traditional Food & Botanical Care in Bengaluru',
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
  };
}

export function generateProductSchema(product: Product, reviewSummary?: ProductReviewSummary | null) {
  const images = [
    product.images?.primary,
    product.images?.packaging,
    product.images?.detail,
    product.images?.lifestyle,
  ]
    .filter(Boolean)
    .map((img) => (img!.startsWith('http') ? img! : `${SITE_URL}${img}`));

  const schema: Record<string, any> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${SITE_URL}/product/${product.slug}#product`,
    name: `${product.name} (${product.packSize})`,
    description: product.shortDescription || product.description,
    image: images.length > 0 ? images : [`${SITE_URL}/logo.png`],
    sku: product.id,
    brand: {
      '@type': 'Brand',
      name: 'Good Fills',
    },
    offers: {
      '@type': 'Offer',
      url: `${SITE_URL}/product/${product.slug}`,
      priceCurrency: 'INR',
      price: product.price,
      itemCondition: 'https://schema.org/NewCondition',
      availability:
        product.availability === 'sold-out'
          ? 'https://schema.org/OutOfStock'
          : 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: 'Good Fills',
      },
    },
  };

  if (reviewSummary && reviewSummary.totalCount > 0) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: reviewSummary.averageRating,
      reviewCount: reviewSummary.totalCount,
      bestRating: 5,
      worstRating: 1,
    };

    if (reviewSummary.reviews && reviewSummary.reviews.length > 0) {
      schema.review = reviewSummary.reviews.slice(0, 5).map((r) => {
        const review = {
          '@type': 'Review',
          reviewRating: {
            '@type': 'Rating',
            ratingValue: r.rating,
            bestRating: 5,
            worstRating: 1,
          },
          author: {
            '@type': 'Person',
            name: r.authorName || 'Verified Customer',
          },
          reviewBody: r.comment || r.title,
        };

        return r.createdAt
          ? { ...review, datePublished: new Date(r.createdAt).toISOString().split('T')[0] }
          : review;
      });
    }
  }

  return schema;
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
