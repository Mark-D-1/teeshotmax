import Link from "next/link";
import { Icons } from "@/components/icons";
import { AppShell } from "@/components/layout/AppShell";

export default function SwingPage() {
  return (
    <AppShell tab="swings" header="back" headerRight="share">
      <div className="media" style={{ height: 220, borderRadius: 0 }}>
        <img src="/assets/swing-c.jpg" alt="Tee cam view of the Nov 21 swing" />
        <span className="play">
          <Icons.play />
        </span>
        <span className="cap">Tee cam · 0:10</span>
      </div>
      <div className="px mt4">
        <h1 style={{ font: "700 22px/1.25 var(--body)" }}>Hole 7 · Nov 21, 2:38 PM</h1>
        <p className="small muted mt1">Glen Eagle Golf Club · Hole in One, Closest to Pin</p>
      </div>
      <section className="px mt4">
        <div className="card won">
          <div className="status s-money">Closest to Pin · 1st place</div>
          <div className="num money" style={{ fontSize: 44, lineHeight: 1.05, marginTop: 6 }}>
            Won $250
          </div>
          <p className="sm muted mt2">
            Your ball stopped <b style={{ color: "var(--text)" }}>3 ft 8 in</b> from the pin, closest of 31 players that
            day.
          </p>
          <div className="stats">
            <div className="stat">
              <div className="l">Ball speed</div>
              <div className="v num">
                94<small>mph</small>
              </div>
            </div>
            <div className="stat">
              <div className="l">Distance</div>
              <div className="v num">
                151<small>yd</small>
              </div>
            </div>
            <div className="stat">
              <div className="l">Launch</div>
              <div className="v num">22°</div>
            </div>
          </div>
        </div>
      </section>
      <section className="px mt3">
        <div className="group">
          <Link className="item" href="/leaderboard" style={{ color: "inherit", textDecoration: "none" }}>
            <span className="ico">
              <Icons.bars size={20} />
            </span>
            <div className="grow">
              <div className="t">See the day&apos;s ranking</div>
              <div className="m">You vs 31 players on Nov 21</div>
            </div>
            <Icons.chevron />
          </Link>
          <div className="item">
            <span className="ico">
              <Icons.sparkles size={20} />
            </span>
            <div className="grow">
              <div className="t">Improve this shot</div>
              <div className="m">AI Coach tips, drills and a coaching video. +$2 when you enter.</div>
            </div>
          </div>
        </div>
      </section>
      <div className="px mt4">
        <Link className="btn btn-cta" href="/play">
          Enter with AI Coach
        </Link>
      </div>
    </AppShell>
  );
}
