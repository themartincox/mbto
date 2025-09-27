export interface ProductVariant {
  id: string;
  label: string;
  priceGBP: number;
  stock: number;
  packSize: number;
  gtin: string | null;
  mpn: string;
}

export interface Product {
  id: string;
  title: string;
  collection: 'bold' | 'pastel';
  slug: string;
  description: string;
  images: string[];
  variants: ProductVariant[];
  attributes: {
    material: string;
    madeIn: string;
    since: number;
  };
  identifierExists: boolean;
}

export interface CartItem {
  id: string;
  title: string;
  slug: string;
  variantId: string;
  variantLabel: string;
  quantity: number;
  unitPriceGBP: number;
  packSize: number;
  image: string;
}

export interface Cart {
  items: CartItem[];
  totalItems: number;
  totalPriceGBP: number;
}

export interface Order {
  id: string;
  email: string;
  amount_total: number;
  currency: string;
  created: number;
  line_items: Array<{
    sku: string;
    variant: string;
    quantity: number;
    price: number;
    packSize: number;
  }>;
  shipping: {
    name: string;
    address: {
      line1: string;
      line2?: string;
      city: string;
      postal_code: string;
      country: string;
    };
  };
}
