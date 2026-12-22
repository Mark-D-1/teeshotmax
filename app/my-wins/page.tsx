import Link from "next/link";
import { Icons } from "@/components/icons";
import { AppShell } from "@/components/layout/AppShell";

export default function MyWinsPage() {
  return (
    <AppShell tab="swings" header="back">
      <div className="ph">
        <h1>
          My <span className="ac">wins</span>
        </h1>
        <p>Prizes from your verified swings.</p>
      </div>
      <div className="px">
        <div className="card won">
          <div className="small muted" style={{ fontWeight: 600 }}>
            Total won
          </div>
          <div className="num money" style={{ fontSize: 44, lineHeight: 1.05 }}>
            $250
          </div>
          <div className="small muted mt1">1 win from 6 swings</div>
        </div>
      </div>
      <section className="sec">
        <div className="sec-h">
          <h2>Wins</h2>
        </div>
        <div className="group">
          <Link className="item" href="/swing" style={{ color: "inherit", textDecoration: "none" }}>
            <div className="media" style={{ width: 96, height: 64, borderRadius: 10, flex: "none" }}>
              <img src="/assets/swing-c-sm.jpg" alt="" />
            </div>
            <div className="grow">
              <div className="t">Closest to Pin · 1st</div>
              <div className="m">Glen Eagle · Hole 7 · Nov 21</div>
              <div className="m">3 ft 8 in from the pin</div>
            </div>
            <span className="num money" style={{ fontSize: 20 }}>
              $250
            </span>
          </Link>
        </div>
        <p className="small faint mt3">Winnings are sent to your account once the win is verified.</p>
      </section>
      <section className="sec">
        <div className="group">
          <Link className="item" href="/support" style={{ color: "inherit", textDecoration: "none" }}>
            <span className="ico">
              <Icons.help />
            </span>
            <div className="grow">
              <div className="t">Question about a payout?</div>
              <div className="m">Open a support ticket</div>
            </div>
            <Icons.chevron />
          </Link>
        </div>
      </section>
    </AppShell>
  );
}
