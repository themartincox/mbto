import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { JsonLd, generateOrganizationSchema } from '@/lib/schema';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Milk Bottle Tops | Premium Reusable Bottle Caps Made in Nottingham',
  description: 'Premium reusable milk bottle caps in bold and pastel colours. Made in Nottingham since 1993. BPA-free, dishwasher safe. Free shipping over £20.',
  keywords: 'milk bottle tops, bottle caps, reusable caps, UK made, BPA free, dishwasher safe',
  authors: [{ name: 'Milk Bottle Tops Online' }],
  creator: 'Milk Bottle Tops Online',
  publisher: 'Milk Bottle Tops Online',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.milkbottletops.online',
    siteName: 'Milk Bottle Tops',
    title: 'Milk Bottle Tops | Premium Reusable Bottle Caps Made in Nottingham',
    description: 'Premium reusable milk bottle caps in bold and pastel colours. Made in Nottingham since 1993. BPA-free, dishwasher safe. Free shipping over £20.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Milk Bottle Tops Online - Premium Reusable Bottle Caps',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Milk Bottle Tops | Premium Reusable Bottle Caps Made in Nottingham',
    description: 'Premium reusable milk bottle caps in bold and pastel colours. Made in Nottingham since 1993. BPA-free, dishwasher safe. Free shipping over £20.',
    images: ['/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const organizationSchema = generateOrganizationSchema(baseUrl);

  return (
    <html lang="en-GB">
      <head>
        <JsonLd schema={organizationSchema} />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
                `,
              }}
            />
          </>
        )}
      </head>
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col">
          <SiteHeader />
          <main className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
