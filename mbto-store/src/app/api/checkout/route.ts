import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { validateCartItem } from '@/lib/products';
import { gbpToPence } from '@/lib/money';
import { calculateShippingCost } from '@/lib/cart';

export async function POST(request: NextRequest) {
  try {
    const { items } = await request.json();

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'Invalid cart items' },
        { status: 400 }
      );
    }

    // Validate cart items and calculate total
    const lineItems = [];
    let subtotal = 0;

    for (const item of items) {
      const validation = validateCartItem(
        item.productId,
        item.variantId,
        item.quantity
      );

      if (!validation.isValid) {
        return NextResponse.json(
          { error: `Invalid item: ${validation.error}` },
          { status: 400 }
        );
      }

      const { product, variant } = validation;
      const lineTotal = variant!.priceGBP * item.quantity;
      subtotal += lineTotal;

      lineItems.push({
        price_data: {
          currency: 'gbp',
          product_data: {
            name: `${product!.title} - ${variant!.label}`,
            description: product!.description,
            images: [`${process.env.NEXT_PUBLIC_SITE_URL}${product!.images[0]}`],
            metadata: {
              productId: product!.id,
              variantId: variant!.id,
              packSize: variant!.packSize.toString(),
            },
          },
          unit_amount: gbpToPence(variant!.priceGBP),
        },
        quantity: item.quantity,
      });
    }

    // Add shipping if needed
    const shippingCost = calculateShippingCost(subtotal);
    if (shippingCost > 0) {
      lineItems.push({
        price_data: {
          currency: 'gbp',
          product_data: {
            name: 'UK Shipping',
            description: 'Standard UK delivery',
          },
          unit_amount: gbpToPence(shippingCost),
        },
        quantity: 1,
      });
    }

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      currency: 'gbp',
      billing_address_collection: 'required',
      shipping_address_collection: {
        allowed_countries: ['GB'],
      },
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/cart`,
      automatic_tax: {
        enabled: true,
      },
      metadata: {
        cartItems: JSON.stringify(items),
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
