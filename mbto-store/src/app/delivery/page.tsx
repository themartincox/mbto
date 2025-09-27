import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Truck, Package, RotateCcw, Shield, Clock, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Delivery & Returns | Milk Bottle Tops Online',
  description: 'Learn about our UK delivery options and 30-day returns policy for our premium milk bottle tops.',
};

export default function DeliveryPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-stone-800 mb-4">
          Delivery & Returns
        </h1>
        <p className="text-lg text-stone-600 max-w-2xl mx-auto">
          Everything you need to know about getting your order delivered
          and our hassle-free returns policy.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Delivery Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Truck className="h-5 w-5" />
              <span>UK Delivery</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-semibold text-green-800 mb-1">Free Shipping</h4>
              <p className="text-sm text-green-700">
                Orders over £20 qualify for free standard UK delivery
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-stone-100">
                <span className="font-medium">Standard Delivery</span>
                <span className="text-stone-600">£3.95</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-stone-100">
                <span className="font-medium">Free Delivery Threshold</span>
                <span className="text-stone-600">£20.00</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="font-medium">Delivery Time</span>
                <span className="text-stone-600">2-4 working days</span>
              </div>
            </div>

            <div className="flex items-start space-x-3 mt-4">
              <MapPin className="h-5 w-5 text-stone-600 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-medium text-stone-800">UK Only</h4>
                <p className="text-sm text-stone-600">
                  We currently deliver to addresses within the United Kingdom only.
                  International shipping coming soon.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Returns Policy */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <RotateCcw className="h-5 w-5" />
              <span>Returns Policy</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-800 mb-1">30-Day Guarantee</h4>
              <p className="text-sm text-blue-700">
                Full refund if you're not completely satisfied
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Shield className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <p className="text-sm text-stone-600">
                  Items must be unused and in original packaging
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <Shield className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <p className="text-sm text-stone-600">
                  Return shipping costs covered by us
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <Shield className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <p className="text-sm text-stone-600">
                  Refunds processed within 5-7 working days
                </p>
              </div>
            </div>

            <div className="bg-stone-50 rounded-lg p-3 mt-4">
              <p className="text-sm text-stone-600">
                <strong>To return an item:</strong> Email us at
                hello@milkbottletops.online with your order number
                and reason for return.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Order Processing */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Package className="h-5 w-5" />
            <span>Order Processing</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-stone-800 rounded-full flex items-center justify-center mx-auto mb-3">
                <Package className="h-6 w-6 text-white" />
              </div>
              <h4 className="font-semibold text-stone-800 mb-2">Order Received</h4>
              <p className="text-sm text-stone-600">
                We'll send you a confirmation email as soon as your order is placed
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-stone-800 rounded-full flex items-center justify-center mx-auto mb-3">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <h4 className="font-semibold text-stone-800 mb-2">Processing</h4>
              <p className="text-sm text-stone-600">
                Orders are packed and processed within 1-2 working days
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-stone-800 rounded-full flex items-center justify-center mx-auto mb-3">
                <Truck className="h-6 w-6 text-white" />
              </div>
              <h4 className="font-semibold text-stone-800 mb-2">Dispatched</h4>
              <p className="text-sm text-stone-600">
                You'll receive tracking information once your order ships
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Terms & Conditions */}
      <Card>
        <CardHeader>
          <CardTitle>Terms & Conditions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-semibold text-stone-800 mb-2">Payment</h4>
            <p className="text-sm text-stone-600">
              Payment is required at the time of order. We accept all major credit
              and debit cards through our secure Stripe payment system. All prices
              include VAT at the current rate.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-stone-800 mb-2">Damaged Items</h4>
            <p className="text-sm text-stone-600">
              If your order arrives damaged, please contact us within 48 hours with
              photos of the damage. We'll arrange a replacement or full refund at
              no cost to you.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-stone-800 mb-2">Company Information</h4>
            <p className="text-sm text-stone-600">
              Milk Bottle Tops Online Ltd<br />
              Company Registration: 12345678<br />
              VAT Number: GB123456789<br />
              Registered Address: Unit 5, Heritage Industrial Estate, Nottingham NG1 2AB
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
