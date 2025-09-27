import type { Metadata } from 'next';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RotateCcw, Mail, Package, CheckCircle, AlertCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Returns Policy | Milk Bottle Tops Online',
  description: 'Our 30-day returns policy ensures your complete satisfaction with our premium milk bottle tops.',
};

export default function ReturnsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-stone-800 mb-4">
          Returns Policy
        </h1>
        <p className="text-lg text-stone-600 max-w-2xl mx-auto">
          We want you to be completely satisfied with your purchase.
          If you're not happy, we'll make it right.
        </p>
      </div>

      {/* 30-Day Guarantee */}
      <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-8 mb-12 text-center">
        <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <RotateCcw className="h-8 w-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-green-800 mb-2">
          30-Day Money-Back Guarantee
        </h2>
        <p className="text-green-700 max-w-2xl mx-auto">
          Return any unused items within 30 days of delivery for a full refund.
          No questions asked.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* What You Can Return */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span>What You Can Return</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <p className="text-sm text-stone-600">
                  Any unused milk bottle tops in original packaging
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <p className="text-sm text-stone-600">
                  Items returned within 30 days of delivery
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <p className="text-sm text-stone-600">
                  Products in resaleable condition
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <p className="text-sm text-stone-600">
                  Damaged items received (we'll cover return shipping)
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Return Process */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Package className="h-5 w-5" />
              <span>How to Return</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-stone-800 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">
                  1
                </div>
                <div>
                  <h4 className="font-medium text-stone-800">Contact Us</h4>
                  <p className="text-sm text-stone-600">
                    Email hello@milkbottletops.online with your order number
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-stone-800 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">
                  2
                </div>
                <div>
                  <h4 className="font-medium text-stone-800">Get Return Label</h4>
                  <p className="text-sm text-stone-600">
                    We'll email you a prepaid return shipping label
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-stone-800 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">
                  3
                </div>
                <div>
                  <h4 className="font-medium text-stone-800">Send It Back</h4>
                  <p className="text-sm text-stone-600">
                    Pack items securely and attach the return label
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-stone-800 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">
                  4
                </div>
                <div>
                  <h4 className="font-medium text-stone-800">Get Refunded</h4>
                  <p className="text-sm text-stone-600">
                    Refund processed within 5-7 days of receipt
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Important Notes */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <AlertCircle className="h-5 w-5" />
            <span>Important Information</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-stone-800 mb-2">Refund Processing</h4>
              <p className="text-sm text-stone-600">
                Refunds are processed to your original payment method within 5-7
                working days of us receiving your return. You'll receive an email
                confirmation when your refund is processed.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-stone-800 mb-2">Return Shipping</h4>
              <p className="text-sm text-stone-600">
                We provide free return shipping for all UK returns. International
                customers are responsible for return shipping costs unless the
                item was damaged or incorrect.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-stone-800 mb-2">Exchanges</h4>
              <p className="text-sm text-stone-600">
                We don't offer direct exchanges. If you'd like a different colour
                or pack size, please return your original order and place a new one.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-stone-800 mb-2">Quality Issues</h4>
              <p className="text-sm text-stone-600">
                If you receive a damaged or defective item, contact us immediately.
                We'll arrange a replacement or full refund at no cost to you.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact for Returns */}
      <div className="bg-stone-50 rounded-lg p-8 text-center">
        <h3 className="text-xl font-bold text-stone-800 mb-4">
          Need Help with a Return?
        </h3>
        <p className="text-stone-600 mb-6">
          Our customer service team is here to help make your return as easy as possible.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild>
            <a href="mailto:hello@milkbottletops.online">
              <Mail className="h-4 w-4 mr-2" />
              Email Us
            </a>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/contact">
              View Contact Details
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
