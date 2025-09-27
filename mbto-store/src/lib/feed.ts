import type { Product } from './types';
import { getAllProducts } from './products';

interface MerchantFeedItem {
  id: string;
  title: string;
  description: string;
  link: string;
  image_link: string;
  price: string;
  availability: 'in_stock' | 'out_of_stock';
  brand: string;
  condition: 'new';
  item_group_id: string;
  identifier_exists: boolean;
  mpn?: string;
  gtin?: string;
}

export function generateMerchantFeed(baseUrl: string): MerchantFeedItem[] {
  const products = getAllProducts();
  const feedItems: MerchantFeedItem[] = [];

  for (const product of products) {
    for (const variant of product.variants) {
      const feedItem: MerchantFeedItem = {
        id: variant.id,
        title: `${product.title} - ${variant.label}`,
        description: product.description,
        link: `${baseUrl}/product/${product.slug}?variant=${variant.id}`,
        image_link: `${baseUrl}${product.images[0]}`,
        price: `${variant.priceGBP.toFixed(2)} GBP`,
        availability: variant.stock > 0 ? 'in_stock' : 'out_of_stock',
        brand: 'Milk Bottle Tops',
        condition: 'new',
        item_group_id: product.id,
        identifier_exists: product.identifierExists,
      };

      if (variant.mpn) {
        feedItem.mpn = variant.mpn;
      }

      if (variant.gtin) {
        feedItem.gtin = variant.gtin;
      }

      feedItems.push(feedItem);
    }
  }

  return feedItems;
}
