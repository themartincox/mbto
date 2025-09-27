import { NextRequest, NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { stripe, STRIPE_WEBHOOK_SECRET } from '@/lib/stripe';
import type { Order } from '@/lib/types';
import { writeFile } from 'fs/promises';
import { join } from 'path';

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const headersList = await headers();
    const signature = headersList.get('stripe-signature');

    if (!signature || !STRIPE_WEBHOOK_SECRET) {
      return NextResponse.json(
        { error: 'Missing signature or webhook secret' },
        { status: 400 }
      );
    }

    let event;
    try {
      event = stripe.webhooks.constructEvent(
        body,
        signature,
        STRIPE_WEBHOOK_SECRET
      );
    } catch (err) {
      console.error('Webhook signature verification failed:', err);
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 400 }
      );
    }

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;

      // Create order record
      const order: Order = {
        id: session.id,
        email: session.customer_details?.email || '',
        amount_total: session.amount_total || 0,
        currency: session.currency || 'gbp',
        created: Date.now(),
        line_items: [],
        shipping: {
          name: (session as any).shipping_details?.name || session.customer_details?.name || '',
          address: {
            line1: (session as any).shipping_details?.address?.line1 || '',
            line2: (session as any).shipping_details?.address?.line2 || '',
            city: (session as any).shipping_details?.address?.city || '',
            postal_code: (session as any).shipping_details?.address?.postal_code || '',
            country: (session as any).shipping_details?.address?.country || 'GB',
          },
        },
      };

      // Parse cart items from metadata
      try {
        const cartItems = JSON.parse(session.metadata?.cartItems || '[]');
        order.line_items = cartItems.map((item: any) => ({
          sku: item.productId,
          variant: item.variantId,
          quantity: item.quantity,
          price: 0, // Will be filled from actual Stripe data
          packSize: 0, // Will be filled from product data
        }));
      } catch (err) {
        console.error('Failed to parse cart items:', err);
      }

      // Save order to file system (for MVP)
      try {
        const orderPath = join(process.cwd(), 'data', 'orders', `${order.id}.json`);
        await writeFile(orderPath, JSON.stringify(order, null, 2));
        console.log(`Order saved: ${order.id}`);
      } catch (err) {
        console.error('Failed to save order:', err);
      }

      // TODO: Send order confirmation email
      console.log('TODO: Send order confirmation email to:', order.email);

      // TODO: Trigger fulfillment process
      console.log('TODO: Trigger fulfillment for order:', order.id);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    );
  }
}
