import Script from "next/script";

export function TeeshotStripeKey() {
  const pk = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.trim() || "";
  if (!pk) return null;
  return (
    <Script id="teeshot-stripe-pk" strategy="beforeInteractive">
      {`window.__STRIPE_PK__=${JSON.stringify(pk)};`}
    </Script>
  );
}