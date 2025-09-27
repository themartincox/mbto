import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatGBP } from '@/lib/money';
import type { Product } from '@/lib/types';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const minPrice = Math.min(...product.variants.map(v => v.priceGBP));
  const maxPrice = Math.max(...product.variants.map(v => v.priceGBP));

  const priceDisplay = minPrice === maxPrice
    ? formatGBP(minPrice)
    : `From ${formatGBP(minPrice)}`;

  return (
    <Link href={`/product/${product.slug}`}>
      <Card className="group hover:shadow-lg transition-shadow duration-200 border-stone-200">
        <CardContent className="p-0">
          <div className="relative aspect-square overflow-hidden rounded-t-lg bg-stone-100">
            <Image
              src={product.images[0]}
              alt={product.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-200"
            />
            <div className="absolute top-3 left-3">
              <Badge
                variant="secondary"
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

          <div className="p-4">
            <h3 className="font-medium text-stone-800 mb-2 group-hover:text-stone-600 transition-colors">
              {product.title}
            </h3>
            <p className="text-sm text-stone-600 mb-3 line-clamp-2">
              {product.description}
            </p>
            <div className="flex items-center justify-between">
              <p className="font-semibold text-stone-800">
                {priceDisplay}
              </p>
              <p className="text-xs text-stone-500">
                {product.variants.length} pack sizes
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
