import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ProductCard } from '@/components/product-card';
import { getAllProducts } from '@/lib/products';
import { ArrowRight, CheckCircle, Truck, Shield, Star } from 'lucide-react';

export default function HomePage() {
  const products = getAllProducts();
  const featuredProducts = products.slice(0, 6);

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-stone-50 to-stone-100 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-2">
                <Badge className="bg-brand-orange text-white">EST. 1993</Badge>
                <h1 className="text-4xl md:text-6xl font-bold text-stone-800 leading-tight">
                  Premium Milk Bottle Tops
                </h1>
                <p className="text-xl text-stone-600 leading-relaxed">
                  Handcrafted in Nottingham since 1993. Choose from bold or pastel collections
                  to stop spills and add style to your milk bottles.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-brand-orange hover:bg-brand-orange/90">
                  <Link href="/products">
                    Shop All Products
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/about">Learn Our Story</Link>
                </Button>
              </div>

              <div className="flex items-center space-x-6 text-sm text-stone-600">
                <div className="flex items-center space-x-2">
                  <Truck className="h-4 w-4" />
                  <span>Free shipping £20+</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="h-4 w-4" />
                  <span>BPA-free</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="h-4 w-4" />
                  <span>Made in Nottingham</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="w-12 h-12 bg-red-500 rounded-full mx-auto mb-4"></div>
                    <p className="text-center text-sm font-medium">Bold Red</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="w-12 h-12 bg-rose-300 rounded-full mx-auto mb-4"></div>
                    <p className="text-center text-sm font-medium">Pastel Pink</p>
                  </div>
                </div>
                <div className="space-y-4 mt-8">
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="w-12 h-12 bg-blue-600 rounded-full mx-auto mb-4"></div>
                    <p className="text-center text-sm font-medium">Bold Blue</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="w-12 h-12 bg-green-300 rounded-full mx-auto mb-4"></div>
                    <p className="text-center text-sm font-medium">Pastel Mint</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collections */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">
            Choose Your Collection
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Whether you prefer bold statement colours or soft pastel tones,
            we have the perfect bottle tops for your kitchen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="group hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-0">
              <div className="relative h-64 bg-gradient-to-br from-red-500 to-yellow-500 rounded-t-lg overflow-hidden">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Bold Collection</h3>
                  <p className="text-sm opacity-90">Vibrant colours that make a statement</p>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-stone-600 mb-2">5 vibrant colours</p>
                    <p className="text-lg font-semibold">From £3.99</p>
                  </div>
                  <Button asChild>
                    <Link href="/products#bold">
                      Shop Bold
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-0">
              <div className="relative h-64 bg-gradient-to-br from-pink-300 to-blue-300 rounded-t-lg overflow-hidden">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Pastel Collection</h3>
                  <p className="text-sm opacity-90">Soft, elegant tones for a gentle touch</p>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-stone-600 mb-2">5 beautiful pastels</p>
                    <p className="text-lg font-semibold">From £3.99</p>
                  </div>
                  <Button asChild>
                    <Link href="/products#pastel">
                      Shop Pastel
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">
            Popular Products
          </h2>
          <p className="text-lg text-stone-600">
            Our customers' favourite bottle tops
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-8">
          <Button variant="outline" size="lg" asChild>
            <Link href="/products">View All Products</Link>
          </Button>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="bg-stone-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">
              Why Choose MBTO?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-orange rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-stone-800 mb-2">Made in Nottingham Since 1993</h3>
              <p className="text-sm text-stone-600">Over 30 years of craftsmanship and quality</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-brand-orange rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-stone-800 mb-2">BPA-Free Materials</h3>
              <p className="text-sm text-stone-600">Food-grade LDPE that's safe for your family</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-brand-orange rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-stone-800 mb-2">Dishwasher Safe</h3>
              <p className="text-sm text-stone-600">Easy to clean on the top rack</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-brand-orange rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-stone-800 mb-2">Free UK Shipping</h3>
              <p className="text-sm text-stone-600">On orders over £20, delivered to your door</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
