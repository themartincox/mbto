'use client';

import { useState } from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Check, Truck, Shield, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { VariantSelector } from '@/components/variant-selector';
import { AddToCartButton } from '@/components/add-to-cart-button';
import { getProductBySlug } from '@/lib/products';
import { formatGBP } from '@/lib/money';

interface ProductPageProps {
  params: {
    slug: string;
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0].id);
  const selectedVariant = product.variants.find(v => v.id === selectedVariantId)!;

  const otherCollection = product.collection === 'bold' ? 'pastel' : 'bold';
  const mixedProductSlug = `${product.collection}-mixed`;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="mb-8">
        <Link
          href="/products"
          className="inline-flex items-center text-stone-600 hover:text-stone-800 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Products
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Image */}
        <div className="space-y-4">
          <div className="relative aspect-square bg-stone-100 rounded-lg overflow-hidden">
            <Image
              src={product.images[0]}
              alt={product.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute top-4 left-4">
              <Badge
                className={`${
                  product.collection === 'bold'
                    ? 'bg-brand-orange text-white'
                    : 'bg-brand-blue/10 text-brand-blue'
                }`}
              >
                {product.collection}
              </Badge>
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-stone-800 mb-2">
              {product.title}
            </h1>
            <p className="text-lg text-stone-600 mb-4">
              {product.description}
            </p>
            <div className="text-3xl font-bold text-stone-800">
              {formatGBP(selectedVariant.priceGBP)}
            </div>
            <p className="text-sm text-stone-600 mt-1">VAT included • Free shipping over £20</p>
          </div>

          {/* Variant Selector */}
          <VariantSelector
            variants={product.variants}
            selectedVariantId={selectedVariantId}
            onVariantChange={setSelectedVariantId}
          />

          {/* Add to Cart */}
          <AddToCartButton
            product={product}
            variant={selectedVariant}
          />

          {/* Mixed Pack Link */}
          <div className="bg-stone-50 p-4 rounded-lg">
            <p className="text-sm text-stone-700 mb-2">
              Looking for variety?
            </p>
            <Link
              href={`/product/${mixedProductSlug}`}
              className="text-stone-800 hover:text-stone-600 font-medium underline underline-offset-4"
            >
              Shop {product.collection} mixed packs →
            </Link>
          </div>

          {/* Product Features */}
          <div className="space-y-4">
            <h3 className="font-semibold text-stone-800">Product Features</h3>
            <ul className="space-y-2 text-sm text-stone-600">
              <li className="flex items-center space-x-2">
                <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                <span>Spill-proof design keeps milk fresh</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                <span>Made in the UK since 1993</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                <span>Dishwasher safe (top rack only)</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                <span>BPA-free food-grade LDPE material</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                <span>Fits standard UK glass milk bottles</span>
              </li>
            </ul>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-stone-200">
            <div className="text-center">
              <Truck className="h-6 w-6 text-stone-600 mx-auto mb-2" />
              <p className="text-xs text-stone-600">Free UK Shipping</p>
              <p className="text-xs text-stone-500">Orders over £20</p>
            </div>
            <div className="text-center">
              <Shield className="h-6 w-6 text-stone-600 mx-auto mb-2" />
              <p className="text-xs text-stone-600">BPA-Free</p>
              <p className="text-xs text-stone-500">Food-grade safe</p>
            </div>
            <div className="text-center">
              <RotateCcw className="h-6 w-6 text-stone-600 mx-auto mb-2" />
              <p className="text-xs text-stone-600">30-Day Returns</p>
              <p className="text-xs text-stone-500">Full refund</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
