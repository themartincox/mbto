'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Minus, Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCartStore, calculateShippingCost, getShippingMessage } from '@/lib/cart';
import { formatGBP } from '@/lib/money';

interface CartSummaryProps {
  showCheckoutButton?: boolean;
}

export function CartSummary({ showCheckoutButton = true }: CartSummaryProps) {
  const { items, totalPriceGBP, updateQuantity, removeItem } = useCartStore();

  const shippingCost = calculateShippingCost(totalPriceGBP);
  const totalWithShipping = totalPriceGBP + shippingCost;
  const shippingMessage = getShippingMessage(totalPriceGBP);

  if (items.length === 0) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p className="text-stone-600 mb-4">Your cart is empty</p>
          <Link href="/products">
            <Button>Browse Products</Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Cart</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.map((item) => (
          <div key={item.variantId} className="flex items-center space-x-4 py-4 border-b border-stone-100 last:border-b-0">
            <div className="relative w-16 h-16 bg-stone-100 rounded-md overflow-hidden flex-shrink-0">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-stone-800 truncate">
                {item.title}
              </h4>
              <p className="text-sm text-stone-600">
                {item.variantLabel} • {item.packSize} tops
              </p>
              <p className="text-sm font-medium text-stone-800">
                {formatGBP(item.unitPriceGBP)}
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
              >
                <Minus className="h-3 w-3" />
              </Button>
              <span className="w-8 text-center text-sm font-medium">
                {item.quantity}
              </span>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
              >
                <Plus className="h-3 w-3" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-stone-500 hover:text-red-600"
                onClick={() => removeItem(item.variantId)}
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          </div>
        ))}

        <div className="space-y-3 pt-4">
          <div className="flex justify-between text-sm">
            <span>Subtotal</span>
            <span>{formatGBP(totalPriceGBP)}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span>Shipping</span>
            <span>{shippingCost === 0 ? 'Free' : formatGBP(shippingCost)}</span>
          </div>

          <div className="text-xs text-stone-600 text-center">
            {shippingMessage}
          </div>

          <div className="border-t border-stone-200 pt-3">
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>{formatGBP(totalWithShipping)}</span>
            </div>
            <p className="text-xs text-stone-600 mt-1">VAT included</p>
          </div>

          {showCheckoutButton && (
            <Button className="w-full mt-4" asChild>
              <Link href="/checkout">
                Proceed to Checkout
              </Link>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
