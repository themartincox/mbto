'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CartSummary } from '@/components/cart-summary';
import { useCartStore } from '@/lib/cart';

export default function CartPage() {
  const { items } = useCartStore();
  const [isLoading, setIsLoading] = useState(false);

  const handleCheckout = async () => {
    if (items.length === 0) return;

    setIsLoading(true);

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: items.map(item => ({
            productId: item.id,
            variantId: item.variantId,
            quantity: item.quantity,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create checkout session');
      }

      const { url } = await response.json();

      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/products"
          className="inline-flex items-center text-stone-600 hover:text-stone-800 transition-colors mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Continue Shopping
        </Link>

        <div className="flex items-center space-x-3">
          <ShoppingBag className="h-8 w-8 text-stone-600" />
          <h1 className="text-3xl md:text-4xl font-bold text-stone-800">
            Shopping Cart
          </h1>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-16">
          <div className="max-w-md mx-auto">
            <div className="w-24 h-24 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="h-12 w-12 text-stone-400" />
            </div>
            <h2 className="text-2xl font-bold text-stone-800 mb-4">
              Your cart is empty
            </h2>
            <p className="text-stone-600 mb-8">
              Looks like you haven't added any bottle tops to your cart yet.
            </p>
            <Button asChild size="lg">
              <Link href="/products">
                Start Shopping
              </Link>
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <CartSummary showCheckoutButton={false} />
          </div>

          {/* Checkout Summary */}
          <div className="space-y-6">
            <div className="bg-stone-50 p-6 rounded-lg">
              <h3 className="font-semibold text-stone-800 mb-4">Order Summary</h3>

              {/* Promotion Message */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                <p className="text-sm font-medium text-green-800 mb-1">
                  Volume Discounts Available
                </p>
                <p className="text-xs text-green-700">
                  Buy 2 save 10% • Buy 3+ save 15%
                </p>
                <p className="text-xs text-green-600 mt-1">
                  TODO: Implement via Stripe promotion codes
                </p>
              </div>

              <Button
                onClick={handleCheckout}
                disabled={isLoading || items.length === 0}
                className="w-full"
                size="lg"
              >
                {isLoading ? (
                  <span className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                    <span>Processing...</span>
                  </span>
                ) : (
                  'Proceed to Checkout'
                )}
              </Button>

              <p className="text-xs text-stone-500 text-center mt-3">
                Secure checkout powered by Stripe
              </p>
            </div>

            {/* Trust Signals */}
            <div className="bg-white border border-stone-200 rounded-lg p-6">
              <h4 className="font-medium text-stone-800 mb-3">Why Shop With Us?</h4>
              <ul className="space-y-2 text-sm text-stone-600">
                <li>✓ Made in UK since 1993</li>
                <li>✓ Free shipping over £20</li>
                <li>✓ BPA-free materials</li>
                <li>✓ 30-day money-back guarantee</li>
                <li>✓ Secure payment processing</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
