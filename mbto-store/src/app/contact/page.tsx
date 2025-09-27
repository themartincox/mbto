import type { Metadata } from 'next';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us | Milk Bottle Tops Online',
  description: 'Get in touch with Milk Bottle Tops Online. We\'re here to help with any questions about our premium reusable bottle caps.',
};

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-stone-800 mb-4">
          Contact Us
        </h1>
        <p className="text-lg text-stone-600 max-w-2xl mx-auto">
          We're here to help! Get in touch with any questions about our products
          or your order.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Information */}
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MessageCircle className="h-5 w-5" />
                <span>Get in Touch</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-stone-600" />
                <div>
                  <p className="font-medium">Email</p>
                  <a
                    href="mailto:hello@milkbottletops.online"
                    className="text-stone-600 hover:text-stone-800"
                  >
                    hello@milkbottletops.online
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-stone-600" />
                <div>
                  <p className="font-medium">Phone</p>
                  <a
                    href="tel:+441234567890"
                    className="text-stone-600 hover:text-stone-800"
                  >
                    +44 (0) 123 456 7890
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-stone-600 mt-1" />
                <div>
                  <p className="font-medium">Address</p>
                  <p className="text-stone-600">
                    Milk Bottle Tops Online Ltd<br />
                    Unit 5, Heritage Industrial Estate<br />
                    Nottingham Road<br />
                    Nottingham NG1 2AB<br />
                    United Kingdom
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span>Business Hours</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="font-medium">9:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-medium">10:00 AM - 2:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-medium">Closed</span>
                </div>
              </div>
              <p className="text-xs text-stone-500 mt-4">
                Response time: Usually within 24 hours on business days
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Links & FAQ */}
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Quick Links</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link href="/delivery">
                  Delivery & Returns Information
                </Link>
              </Button>

              <Button variant="outline" className="w-full justify-start" asChild>
                <Link href="/products">
                  Browse Our Products
                </Link>
              </Button>

              <Button variant="outline" className="w-full justify-start" asChild>
                <Link href="/about">
                  Learn About Our Company
                </Link>
              </Button>

              <Button variant="outline" className="w-full justify-start" asChild>
                <Link href="/privacy">
                  Privacy Policy
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium text-stone-800 mb-1">
                  Do your bottle tops fit all milk bottles?
                </h4>
                <p className="text-sm text-stone-600">
                  Our tops are designed to fit standard UK glass milk bottles
                  from major dairies and suppliers.
                </p>
              </div>

              <div>
                <h4 className="font-medium text-stone-800 mb-1">
                  Are they dishwasher safe?
                </h4>
                <p className="text-sm text-stone-600">
                  Yes! Place them on the top rack of your dishwasher for
                  easy cleaning.
                </p>
              </div>

              <div>
                <h4 className="font-medium text-stone-800 mb-1">
                  What's your return policy?
                </h4>
                <p className="text-sm text-stone-600">
                  We offer a 30-day money-back guarantee on all products.
                  See our returns policy for full details.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Google Business Profile CTA */}
      <div className="mt-16 text-center bg-stone-50 rounded-lg p-8">
        <h3 className="text-xl font-bold text-stone-800 mb-2">
          Find Us on Google
        </h3>
        <p className="text-stone-600 mb-4">
          Read reviews and get directions to our facility
        </p>
        <Button variant="outline" asChild>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2"
          >
            <span>View on Google Business Profile</span>
            <span className="text-xs">(TODO: Add actual link)</span>
          </a>
        </Button>
      </div>
    </div>
  );
}
