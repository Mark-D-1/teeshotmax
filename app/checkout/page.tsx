import Link from "next/link";
import { Icons } from "@/components/icons";
import { AppShell } from "@/components/layout/AppShell";

export default function CheckoutPage() {
  return (
    <AppShell tab="play" playActive>
      <div className="px mt3">
        <Link className="back link" href="/play" style={{ color: "var(--brand-hi)", fontSize: 15 }}>
          <Icons.back size={18} /> Back to contest
        </Link>
      </div>
      <div className="ph" style={{ paddingTop: 4 }}>
        <div className="flex gap2" style={{ marginBottom: 10, gap: 6 }}>
          <i style={{ height: 4, width: 22, borderRadius: 2, background: "var(--line-strong)" }} />
          <i style={{ height: 4, width: 30, borderRadius: 2, background: "var(--brand-hi)" }} />
          <span style={{ font: "700 13px var(--body)", color: "var(--brand-hi)", marginLeft: 6 }}>Step 2 of 2</span>
        </div>
        <h1>Checkout</h1>
        <p>Glen Eagle Golf Club</p>
      </div>
      <div className="px">
        <div className="group">
          <div className="item">
            <div className="grow t">Hole in One</div>
            <span className="num" style={{ fontSize: 20 }}>
              $20.00
            </span>
          </div>
          <div className="item">
            <div className="grow t" style={{ fontWeight: 800 }}>
              Total
            </div>
            <span className="num" style={{ fontSize: 28 }}>
              $20.00
            </span>
          </div>
        </div>
      </div>
      <section className="sec">
        <div className="card">
          <div className="label">Or pay with card</div>
          <div className="input mt3" style={{ justifyContent: "space-between" }}>
            <Icons.card />
            <span style={{ flex: 1 }}>Card number</span>
            <span>MM / YY · CVC</span>
          </div>
          <p className="help">Card form is Stripe&apos;s own Payment Element.</p>
          <a className="btn btn-cta mt4" href="#">
            Pay $20.00 <Icons.arrow size={18} />
          </a>
          <p className="small faint mt3 flex gap2" style={{ justifyContent: "center" }}>
            <Icons.lock /> Secure payment by Stripe
          </p>
        </div>
      </section>
    </AppShell>
  );
}
