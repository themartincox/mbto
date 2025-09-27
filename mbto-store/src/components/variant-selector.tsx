'use client';

import { Button } from '@/components/ui/button';
import { formatGBP } from '@/lib/money';
import type { ProductVariant } from '@/lib/types';

interface VariantSelectorProps {
  variants: ProductVariant[];
  selectedVariantId: string;
  onVariantChange: (variantId: string) => void;
}

export function VariantSelector({
  variants,
  selectedVariantId,
  onVariantChange
}: VariantSelectorProps) {
  return (
    <div className="space-y-3">
      <h3 className="font-medium text-stone-800">Pack Size</h3>
      <div className="grid grid-cols-1 gap-2">
        {variants.map((variant) => {
          const isSelected = variant.id === selectedVariantId;
          const isOutOfStock = variant.stock === 0;

          return (
            <Button
              key={variant.id}
              variant={isSelected ? "default" : "outline"}
              className={`
                justify-between p-4 h-auto text-left
                ${isSelected
                  ? 'bg-brand-orange text-white border-brand-orange'
                  : 'border-stone-200 hover:border-stone-300'
                }
                ${isOutOfStock ? 'opacity-50 cursor-not-allowed' : ''}
              `}
              onClick={() => !isOutOfStock && onVariantChange(variant.id)}
              disabled={isOutOfStock}
            >
              <div className="flex flex-col items-start">
                <span className="font-medium">{variant.label}</span>
                <span className={`text-sm ${isSelected ? 'text-stone-200' : 'text-stone-600'}`}>
                  {variant.packSize} bottle tops
                </span>
              </div>
              <div className="text-right">
                <div className="font-semibold">
                  {formatGBP(variant.priceGBP)}
                </div>
                <div className={`text-xs ${isSelected ? 'text-stone-300' : 'text-stone-500'}`}>
                  {isOutOfStock ? 'Out of stock' : `${variant.stock} in stock`}
                </div>
              </div>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
