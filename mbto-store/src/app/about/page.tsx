import type { Metadata } from 'next';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Shield, Truck, Award } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us | Milk Bottle Tops Online',
  description: 'Learn about Milk Bottle Tops Online - a family business making premium reusable bottle caps in the UK since 1993.',
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-stone-800 mb-4">
          Our Story
        </h1>
        <p className="text-xl text-stone-600 max-w-3xl mx-auto">
          Family-owned and operated since 1993, we've been crafting premium
          milk bottle tops in the heart of the UK for over three decades.
        </p>
      </div>

      {/* Story Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-stone-800">
            Three Decades of Craftsmanship
          </h2>
          <div className="space-y-4 text-stone-600">
            <p>
              What started as a simple solution to a common problem has grown into
              the UK's leading supplier of premium milk bottle tops. In 1993, our
              founder noticed that traditional bottle caps often leaked or didn't
              fit properly, leading to wasted milk and frustrated customers.
            </p>
            <p>
              Determined to create a better solution, we developed our signature
              design using food-grade LDPE that provides a perfect seal while
              being completely safe for families. Our commitment to quality means
              every bottle top is manufactured to the highest standards.
            </p>
            <p>
              Today, we're proud to offer our products in both bold and pastel
              collections, allowing customers to add a touch of personality to
              their kitchen while solving a practical need.
            </p>
          </div>
        </div>

        <div className="bg-stone-50 rounded-lg p-8">
          <h3 className="text-xl font-bold text-stone-800 mb-6">Our Values</h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <Star className="h-6 w-6 text-stone-600 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-stone-800">Quality First</h4>
                <p className="text-sm text-stone-600">
                  Every product is made to last and exceed expectations.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Shield className="h-6 w-6 text-stone-600 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-stone-800">Family Safe</h4>
                <p className="text-sm text-stone-600">
                  BPA-free materials that are completely safe for your family.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Award className="h-6 w-6 text-stone-600 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-stone-800">British Made</h4>
                <p className="text-sm text-stone-600">
                  Proudly manufactured in the UK supporting local jobs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-stone-800 mb-2">30+</div>
            <p className="text-stone-600">Years in Business</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-stone-800 mb-2">10</div>
            <p className="text-stone-600">Colour Variations</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-stone-800 mb-2">100%</div>
            <p className="text-stone-600">UK Manufactured</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-stone-800 mb-2">0%</div>
            <p className="text-stone-600">BPA Content</p>
          </CardContent>
        </Card>
      </div>

      {/* Manufacturing */}
      <div className="bg-gradient-to-br from-stone-50 to-stone-100 rounded-lg p-8 md:p-12">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-stone-800 mb-4">
            Made with Care
          </h3>
          <p className="text-stone-600 mb-6">
            Each milk bottle top is carefully manufactured in our UK facility
            using the finest food-grade materials. Our attention to detail
            ensures every product meets our exacting standards for quality
            and safety.
          </p>
          <div className="flex items-center justify-center space-x-6 text-sm text-stone-600">
            <div className="flex items-center space-x-2">
              <Truck className="h-4 w-4" />
              <span>Carbon Neutral Shipping</span>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="h-4 w-4" />
              <span>Quality Guarantee</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
