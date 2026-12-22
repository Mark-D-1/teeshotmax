import Link from "next/link";
import { Icons } from "@/components/icons";
import { AppShell } from "@/components/layout/AppShell";

export default function SupportTicketsPage() {
  return (
    <AppShell>
      <div className="ph" style={{ paddingBottom: 16 }}>
        <h1>
          Support <span className="ac">tickets</span>
        </h1>
        <p>Tell us what went wrong. We&apos;ll text you updates.</p>
      </div>
      <div className="seg">
        <Link
          href="/support"
          style={{
            minHeight: 44,
            borderRadius: 9,
            font: "700 15px var(--body)",
            color: "var(--text-2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          New ticket
        </Link>
        <button className="on" type="button">
          Your tickets · 2
        </button>
      </div>
      <div className="px mt5">
        <div className="group">
          <a className="item" href="#" style={{ color: "inherit", textDecoration: "none", alignItems: "flex-start" }}>
            <div className="grow">
              <div className="flex between">
                <span className="t">Payout not received</span>
                <span className="status s-live" style={{ color: "var(--warn)" }}>
                  Open
                </span>
              </div>
              <div className="m">Payment or billing · Updated 2h ago</div>
              <div className="small faint mt1 tnum">TKT-482910</div>
            </div>
          </a>
          <a className="item" href="#" style={{ color: "inherit", textDecoration: "none", alignItems: "flex-start" }}>
            <div className="grow">
              <div className="flex between">
                <span className="t">Can&apos;t log in on my new phone</span>
                <span className="status s-muted">Resolved</span>
              </div>
              <div className="m">Account or login · Oct 20, 2026</div>
              <div className="small faint mt1 tnum">TKT-471305</div>
            </div>
          </a>
        </div>
        <Link className="btn btn-2 mt4" href="/support">
          <Icons.plus size={18} /> New ticket
        </Link>
      </div>
    </AppShell>
  );
}
