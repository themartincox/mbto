import type { Metadata } from 'next';
import { ProductCard } from '@/components/product-card';
import { getProductsByCollection } from '@/lib/products';

export const metadata: Metadata = {
  title: 'All Products | Milk Bottle Tops Online',
  description: 'Browse our complete collection of premium reusable milk bottle caps in bold and pastel colours. Made in Nottingham since 1993.',
};

export default function ProductsPage() {
  const boldProducts = getProductsByCollection('bold');
  const pastelProducts = getProductsByCollection('pastel');

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-stone-800 mb-4">
          All Products
        </h1>
        <p className="text-lg text-stone-600 max-w-2xl mx-auto">
          Discover our complete range of premium milk bottle tops,
          handcrafted in the UK since 1993.
        </p>
      </div>

      {/* Bold Collection */}
      <section id="bold" className="mb-16">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-stone-800 mb-3">
            Bold Collection
          </h2>
          <p className="text-stone-600">
            Vibrant colours that make a statement in your kitchen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {boldProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Pastel Collection */}
      <section id="pastel" className="mb-16">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-stone-800 mb-3">
            Pastel Collection
          </h2>
          <p className="text-stone-600">
            Soft, elegant tones for a gentle touch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {pastelProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-stone-50 rounded-lg p-8 text-center">
        <h3 className="text-2xl font-bold text-stone-800 mb-4">
          Quality You Can Trust
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-stone-600">
          <div>
            <p className="font-medium text-stone-800 mb-1">Made in UK Since 1993</p>
            <p>Over 30 years of craftsmanship</p>
          </div>
          <div>
            <p className="font-medium text-stone-800 mb-1">BPA-Free Materials</p>
            <p>Food-grade LDPE for safety</p>
          </div>
          <div>
            <p className="font-medium text-stone-800 mb-1">Dishwasher Safe</p>
            <p>Easy cleaning on top rack</p>
          </div>
        </div>
      </section>
    </div>
  );
}
