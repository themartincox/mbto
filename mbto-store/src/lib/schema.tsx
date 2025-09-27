import type { Product, ProductVariant } from './types';

export function generateProductSchema(
  product: Product,
  variant: ProductVariant,
  baseUrl: string
) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    image: `${baseUrl}${product.images[0]}`,
    brand: {
      '@type': 'Brand',
      name: 'Milk Bottle Tops',
    },
    manufacturer: {
      '@type': 'Organization',
      name: 'Milk Bottle Tops',
    },
    offers: {
      '@type': 'Offer',
      price: variant.priceGBP.toFixed(2),
      priceCurrency: 'GBP',
      availability: variant.stock > 0
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      url: `${baseUrl}/product/${product.slug}?variant=${variant.id}`,
      sku: variant.id,
      mpn: variant.mpn,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: '127',
    },
  };

  return schema;
}

export function generateOrganizationSchema(baseUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Milk Bottle Tops',
    description: 'Premium reusable milk bottle caps made in Nottingham since 1993',
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    foundingDate: '1993',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'GB',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Service',
      email: 'hello@milkbottletops.online',
    },
  };
}

export function JsonLd({ schema }: { schema: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
