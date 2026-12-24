"use client"

import { loadStripe, type Stripe } from "@stripe/stripe-js"

const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.trim() || ""

export const stripePromise: Promise<Stripe | null> = publishableKey
  ? loadStripe(publishableKey).catch(() => null)
  : Promise.resolve(null)

export const isStripeConfigured = () => Boolean(publishableKey)

export const isStripeTestMode = () => publishableKey.startsWith("pk_test_")

/** Must match your Stripe account country (Dashboard → Settings → Account). */
export const stripeAccountCountry = () => {
  const raw = (process.env.NEXT_PUBLIC_STRIPE_ACCOUNT_COUNTRY || "CA").trim().toUpperCase()
  return /^[A-Z]{2}$/.test(raw) ? raw : "CA"
}
