'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/lib/cart';

export function SiteHeader() {
  const totalItems = useCartStore((state) => state.totalItems);

  return (
    <header className="border-b border-stone-200 bg-white">
      {/* Top bar */}
      <div className="bg-stone-50 border-b border-stone-100 py-2 text-center text-sm text-stone-600">
        <p>EST. 1993 • Made in Nottingham • Free shipping over £20 • VAT included</p>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="relative w-12 h-12">
              <Image
                src="/MBT-02.png"
                alt="Milk Bottle Tops"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="hidden sm:block">
              <div className="text-xl font-bold tracking-wide text-brand-orange">
                MBT
              </div>
              <div className="text-xs text-stone-600 uppercase tracking-widest">
                Milk Bottle Tops
              </div>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/products"
              className="text-stone-700 hover:text-brand-orange font-medium transition-colors"
            >
              Products
            </Link>
            <Link
              href="/about"
              className="text-stone-700 hover:text-brand-orange font-medium transition-colors"
            >
              About
            </Link>
            <Link
              href="/delivery"
              className="text-stone-700 hover:text-brand-orange font-medium transition-colors"
            >
              Delivery
            </Link>
            <Link
              href="/contact"
              className="text-stone-700 hover:text-brand-orange font-medium transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Cart and Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Link href="/cart" className="relative">
              <Button variant="ghost" size="sm" className="p-2 hover:bg-brand-orange/10">
                <ShoppingBag className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-brand-orange text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {totalItems > 99 ? '99+' : totalItems}
                  </span>
                )}
              </Button>
            </Link>

            <Button variant="ghost" size="sm" className="p-2 md:hidden hover:bg-brand-orange/10">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
