'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ShoppingBag, Check } from 'lucide-react';
import { useCartStore } from '@/lib/cart';
import type { Product, ProductVariant } from '@/lib/types';

interface AddToCartButtonProps {
  product: Product;
  variant: ProductVariant;
  disabled?: boolean;
}

export function AddToCartButton({ product, variant, disabled }: AddToCartButtonProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = async () => {
    if (disabled || variant.stock === 0) return;

    setIsAdding(true);

    // Simulate a brief loading state for better UX
    await new Promise(resolve => setTimeout(resolve, 300));

    addItem({
      id: product.id,
      title: product.title,
      slug: product.slug,
      variantId: variant.id,
      variantLabel: variant.label,
      unitPriceGBP: variant.priceGBP,
      packSize: variant.packSize,
      image: product.images[0],
    });

    setIsAdding(false);
    setJustAdded(true);

    // Reset the "just added" state after 2 seconds
    setTimeout(() => setJustAdded(false), 2000);
  };

  const isOutOfStock = variant.stock === 0;
  const buttonDisabled = disabled || isOutOfStock || isAdding;

  return (
    <Button
      onClick={handleAddToCart}
      disabled={buttonDisabled}
      className={`
        w-full h-12 font-medium transition-all duration-200
        ${justAdded
          ? 'bg-green-600 hover:bg-green-700 text-white'
          : 'bg-brand-orange hover:bg-brand-orange/90 text-white'
        }
      `}
    >
      {isAdding ? (
        <span className="flex items-center space-x-2">
          <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
          <span>Adding...</span>
        </span>
      ) : justAdded ? (
        <span className="flex items-center space-x-2">
          <Check className="h-4 w-4" />
          <span>Added to cart!</span>
        </span>
      ) : isOutOfStock ? (
        'Out of Stock'
      ) : (
        <span className="flex items-center space-x-2">
          <ShoppingBag className="h-4 w-4" />
          <span>Add to Cart</span>
        </span>
      )}
    </Button>
  );
}
