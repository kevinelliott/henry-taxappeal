import { NextRequest, NextResponse } from 'next/server';
import { getStripe, APPEAL_PACKAGE_PRICE, APPEAL_PACKAGE_NAME, APPEAL_PACKAGE_DESCRIPTION } from '@/lib/stripe';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { propertyData, analysisData } = body;

    if (!propertyData || !analysisData) {
      return NextResponse.json({ error: 'Missing property or analysis data' }, { status: 400 });
    }

    const stripe = getStripe();
    const origin = req.headers.get('origin') || 'http://localhost:3000';

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: APPEAL_PACKAGE_NAME,
              description: APPEAL_PACKAGE_DESCRIPTION,
            },
            unit_amount: APPEAL_PACKAGE_PRICE,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/analyze?cancelled=true`,
      metadata: {
        ownerName: propertyData.ownerName,
        propertyAddress: propertyData.propertyAddress,
        state: propertyData.state,
        assessedValue: String(propertyData.assessedValue),
        estimatedMarketValue: String(propertyData.estimatedMarketValue),
        overassessedPercent: String(analysisData.overassessedPercent),
        annualSavings: String(analysisData.annualTaxSavings),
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
