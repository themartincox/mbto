import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | Milk Bottle Tops Online',
  description: 'Our privacy policy explains how we collect, use, and protect your personal information when you shop with us.',
};

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-4xl font-bold text-stone-800 mb-8">Privacy Policy</h1>

      <div className="prose prose-stone max-w-none">
        <p className="text-stone-600 mb-8">
          <strong>Last updated:</strong> {new Date().toLocaleDateString('en-GB')}
        </p>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-stone-800 mb-4">Introduction</h2>
            <p className="text-stone-600">
              Milk Bottle Tops Online Ltd ("we," "our," or "us") is committed to protecting
              your privacy. This privacy policy explains how we collect, use, disclose, and
              safeguard your information when you visit our website or make a purchase from us.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-800 mb-4">Information We Collect</h2>
            <h3 className="text-lg font-semibold text-stone-800 mb-2">Personal Information</h3>
            <p className="text-stone-600 mb-4">
              When you make a purchase, we collect:
            </p>
            <ul className="list-disc list-inside text-stone-600 space-y-1 mb-4">
              <li>Name and contact information (email, phone, address)</li>
              <li>Billing and shipping addresses</li>
              <li>Payment information (processed securely by Stripe)</li>
              <li>Order history and preferences</li>
            </ul>

            <h3 className="text-lg font-semibold text-stone-800 mb-2">Automatically Collected Information</h3>
            <ul className="list-disc list-inside text-stone-600 space-y-1">
              <li>IP address and browser information</li>
              <li>Website usage data and analytics</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-800 mb-4">How We Use Your Information</h2>
            <ul className="list-disc list-inside text-stone-600 space-y-1">
              <li>Process and fulfill your orders</li>
              <li>Send order confirmations and shipping updates</li>
              <li>Provide customer support</li>
              <li>Improve our website and services</li>
              <li>Send marketing communications (with your consent)</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-800 mb-4">Information Sharing</h2>
            <p className="text-stone-600 mb-4">
              We do not sell or rent your personal information. We may share your information with:
            </p>
            <ul className="list-disc list-inside text-stone-600 space-y-1">
              <li><strong>Service Providers:</strong> Stripe (payments), delivery companies, email providers</li>
              <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
              <li><strong>Business Transfers:</strong> In connection with a merger or sale of our business</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-800 mb-4">Data Security</h2>
            <p className="text-stone-600">
              We implement appropriate security measures to protect your personal information
              against unauthorized access, alteration, disclosure, or destruction. However,
              no method of transmission over the internet is 100% secure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-800 mb-4">Cookies</h2>
            <p className="text-stone-600 mb-4">
              We use cookies to enhance your browsing experience. You can control cookies
              through your browser settings, but disabling them may affect website functionality.
            </p>
            <p className="text-stone-600">
              We use Google Analytics to understand how visitors use our website. You can
              opt out of Google Analytics tracking.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-800 mb-4">Your Rights</h2>
            <p className="text-stone-600 mb-4">
              Under GDPR and UK data protection laws, you have the right to:
            </p>
            <ul className="list-disc list-inside text-stone-600 space-y-1">
              <li>Access your personal data</li>
              <li>Correct inaccurate information</li>
              <li>Delete your personal data</li>
              <li>Object to processing</li>
              <li>Data portability</li>
              <li>Withdraw consent at any time</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-800 mb-4">Data Retention</h2>
            <p className="text-stone-600">
              We retain your personal information only as long as necessary for the purposes
              outlined in this policy or as required by law. Order information is typically
              retained for 7 years for tax and accounting purposes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-800 mb-4">Children's Privacy</h2>
            <p className="text-stone-600">
              Our website is not intended for children under 13. We do not knowingly collect
              personal information from children under 13.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-800 mb-4">Changes to This Policy</h2>
            <p className="text-stone-600">
              We may update this privacy policy from time to time. We will notify you of
              any significant changes by posting the new policy on this page with an
              updated effective date.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-800 mb-4">Contact Us</h2>
            <p className="text-stone-600 mb-4">
              If you have questions about this privacy policy or wish to exercise your
              rights, please contact us:
            </p>
            <div className="bg-stone-50 rounded-lg p-4">
              <p className="text-stone-600">
                <strong>Milk Bottle Tops Online Ltd</strong><br />
                Email: privacy@milkbottletops.online<br />
                Phone: +44 (0) 123 456 7890<br />
                Address: Unit 5, Heritage Industrial Estate, Nottingham NG1 2AB<br />
                Company Registration: 12345678<br />
                ICO Registration: ZA123456
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
