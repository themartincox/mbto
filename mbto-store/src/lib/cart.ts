import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Cart, CartItem } from './types';
import { formatGBP } from './money';

interface CartStore extends Cart {
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  removeItem: (variantId: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      totalItems: 0,
      totalPriceGBP: 0,

      addItem: (newItem) => {
        const { items } = get();
        const existingItem = items.find(item => item.variantId === newItem.variantId);

        let newItems: CartItem[];
        if (existingItem) {
          newItems = items.map(item =>
            item.variantId === newItem.variantId
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        } else {
          newItems = [...items, { ...newItem, quantity: 1 }];
        }

        const totalItems = newItems.reduce((sum, item) => sum + item.quantity, 0);
        const totalPriceGBP = newItems.reduce((sum, item) => sum + (item.unitPriceGBP * item.quantity), 0);

        set({ items: newItems, totalItems, totalPriceGBP });
      },

      updateQuantity: (variantId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(variantId);
          return;
        }

        const { items } = get();
        const newItems = items.map(item =>
          item.variantId === variantId ? { ...item, quantity } : item
        );

        const totalItems = newItems.reduce((sum, item) => sum + item.quantity, 0);
        const totalPriceGBP = newItems.reduce((sum, item) => sum + (item.unitPriceGBP * item.quantity), 0);

        set({ items: newItems, totalItems, totalPriceGBP });
      },

      removeItem: (variantId) => {
        const { items } = get();
        const newItems = items.filter(item => item.variantId !== variantId);

        const totalItems = newItems.reduce((sum, item) => sum + item.quantity, 0);
        const totalPriceGBP = newItems.reduce((sum, item) => sum + (item.unitPriceGBP * item.quantity), 0);

        set({ items: newItems, totalItems, totalPriceGBP });
      },

      clearCart: () => {
        set({ items: [], totalItems: 0, totalPriceGBP: 0 });
      },
    }),
    {
      name: 'mbto-cart',
    }
  )
);

export function calculateShippingCost(totalGBP: number): number {
  // Free shipping over £20
  return totalGBP >= 20 ? 0 : 3.95;
}

export function getShippingMessage(totalGBP: number): string {
  const shippingCost = calculateShippingCost(totalGBP);

  if (shippingCost === 0) {
    return 'Free shipping';
  }

  const remaining = 20 - totalGBP;
  return `Add ${formatGBP(remaining)} for free shipping`;
}
