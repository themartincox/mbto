import type { Product, ProductVariant } from './types';
import productsData from '../../data/products.json';

export const products: Product[] = productsData as Product[];

export function getAllProducts(): Product[] {
  return products;
}

export function getProductsByCollection(collection: 'bold' | 'pastel'): Product[] {
  return products.filter(product => product.collection === collection);
}

export function getProductBySlug(slug: string): Product | null {
  return products.find(product => product.slug === slug) || null;
}

export function getProductById(id: string): Product | null {
  return products.find(product => product.id === id) || null;
}

export function getVariantById(productId: string, variantId: string): ProductVariant | null {
  const product = getProductById(productId);
  if (!product) return null;

  return product.variants.find(variant => variant.id === variantId) || null;
}

export function validateCartItem(productId: string, variantId: string, quantity: number = 1): {
  isValid: boolean;
  product?: Product;
  variant?: ProductVariant;
  error?: string;
} {
  if (quantity < 1) {
    return { isValid: false, error: 'Quantity must be at least 1' };
  }

  const product = getProductById(productId);
  if (!product) {
    return { isValid: false, error: 'Product not found' };
  }

  const variant = getVariantById(productId, variantId);
  if (!variant) {
    return { isValid: false, error: 'Variant not found' };
  }

  if (variant.stock < quantity) {
    return { isValid: false, error: 'Insufficient stock' };
  }

  return { isValid: true, product, variant };
}

export function generateProductSlugs(): string[] {
  return products.map(product => product.slug);
}
