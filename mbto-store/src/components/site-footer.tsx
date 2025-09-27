import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="bg-stone-50 border-t border-stone-200 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-bold text-stone-800 mb-4">Milk Bottle Tops Online</h3>
            <p className="text-sm text-stone-600 mb-4">
              Premium reusable milk bottle caps, handcrafted in Nottingham since 1993.
            </p>
            <div className="text-sm text-stone-600">
              <p>Made in Nottingham since 1993</p>
              <p>Free shipping £20+</p>
              <p>VAT included in all prices</p>
            </div>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-bold text-stone-800 mb-4">Customer Service</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/delivery" className="text-stone-600 hover:text-stone-800 transition-colors">
                  Delivery & Returns
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-stone-600 hover:text-stone-800 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-stone-600 hover:text-stone-800 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <span className="text-stone-600">Email: hello@milkbottletops.online</span>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-bold text-stone-800 mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="text-stone-600 hover:text-stone-800 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-stone-600 hover:text-stone-800 transition-colors">
                  Returns Policy
                </Link>
              </li>
              <li>
                <Link href="/delivery" className="text-stone-600 hover:text-stone-800 transition-colors">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust Signals */}
          <div>
            <h3 className="font-bold text-stone-800 mb-4">Trust & Quality</h3>
            <div className="space-y-2 text-sm text-stone-600">
              <p>✓ BPA-free food-grade LDPE</p>
              <p>✓ Dishwasher safe (top rack)</p>
              <p>✓ Made in Nottingham</p>
              <p>✓ Family business since 1993</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-stone-200 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-stone-600">
          <p>&copy; 2024 Milk Bottle Tops Online. All rights reserved.</p>
          <p>VAT Number: GB123456789 • Company Registration: 12345678</p>
        </div>
      </div>
    </footer>
  );
}
