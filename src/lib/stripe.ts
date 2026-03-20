import Stripe from 'stripe';

let stripeInstance: Stripe | null = null;

export function getStripe(): Stripe {
  if (!stripeInstance) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) throw new Error('STRIPE_SECRET_KEY not configured');
    stripeInstance = new Stripe(key, { apiVersion: '2025-02-24.acacia' as Stripe.LatestApiVersion });
  }
  return stripeInstance;
}

export const APPEAL_PACKAGE_PRICE = 1499; // $14.99 in cents
export const APPEAL_PACKAGE_NAME = 'Property Tax Appeal Package';
export const APPEAL_PACKAGE_DESCRIPTION = 'Professional appeal letter with state-specific legal citations, evidence checklist, filing instructions, and comparable property analysis template.';
