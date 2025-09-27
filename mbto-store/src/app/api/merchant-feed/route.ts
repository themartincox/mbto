import { NextRequest, NextResponse } from 'next/server';
import { generateMerchantFeed } from '@/lib/feed';

export async function GET(request: NextRequest) {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
    const feedItems = generateMerchantFeed(baseUrl);

    return NextResponse.json({
      title: 'Milk Bottle Tops Online Product Feed',
      description: 'Premium reusable milk bottle caps made in the UK',
      link: baseUrl,
      updated: new Date().toISOString(),
      items: feedItems,
    });
  } catch (error) {
    console.error('Merchant feed error:', error);
    return NextResponse.json(
      { error: 'Failed to generate merchant feed' },
      { status: 500 }
    );
  }
}
