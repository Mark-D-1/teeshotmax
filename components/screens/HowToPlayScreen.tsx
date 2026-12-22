"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";

const chips = ["Games", "Every shot", "Payouts", "AI Coach"];

export function HowToPlayScreen() {
  const [chip, setChip] = useState("Games");

  return (
    <AppShell>
      <div className="ph" style={{ paddingBottom: 14 }}>
        <h1>
          How to <span className="ac">play</span>
        </h1>
        <p>Show up and tee off. Our patent-pending AI captures and verifies every swing.</p>
      </div>
      <div className="chips">
        {chips.map((label) => (
          <button key={label} type="button" className={`chip${chip === label ? " on" : ""}`} onClick={() => setChip(label)}>
            {label}
          </button>
        ))}
      </div>
      <section className="sec" style={{ marginTop: 20 }}>
        <div className="group">
          <div className="item">
            <span className="ico num" style={{ fontSize: 16, color: "var(--text)" }}>
              1
            </span>
            <div className="grow">
              <div className="t">Play · $20+ to enter</div>
              <div className="m">Put in your entry, pick your games and play your round.</div>
            </div>
          </div>
          <div className="item">
            <span className="ico num" style={{ fontSize: 16, color: "var(--text)" }}>
              2
            </span>
            <div className="grow">
              <div className="t">Win up to $1,000,000</div>
              <div className="m">Daily cash and prizes for Hole in One, Closest to Pin and Longest Putt.</div>
            </div>
          </div>
          <div className="item">
            <span className="ico num" style={{ fontSize: 16, color: "var(--text)" }}>
              3
            </span>
            <div className="grow">
              <div className="t">Improve your swing</div>
              <div className="m">Shareable cinematic videos and AI coaching for each swing.</div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="sec-h">
          <h2>The games</h2>
        </div>
        <div className="card">
          <div className="flex between">
            <span style={{ font: "700 17px var(--body)" }}>Hole-in-One</span>
            <span className="status s-money">Up to $1M</span>
          </div>
          <p className="small muted mt1">Sink your tee shot and win 400× what you put in.</p>
          <div className="fact">
            <div>
              <div className="v num">400×</div>
              <div className="l">Payout</div>
            </div>
            <div>
              <div className="v num">$20–2,500</div>
              <div className="l">Entry</div>
            </div>
            <div>
              <div className="v num">AI</div>
              <div className="l">Verified</div>
            </div>
          </div>
        </div>
        <div className="card mt3">
          <div className="flex between">
            <span style={{ font: "700 17px var(--body)" }}>Closest-to-Pin</span>
            <span className="status s-live">Daily pool</span>
          </div>
          <p className="small muted mt1">Land closer to the pin than anyone else that day.</p>
          <div className="fact">
            <div>
              <div className="v num">50/50</div>
              <div className="l">Prize pool</div>
            </div>
            <div>
              <div className="v num">$10</div>
              <div className="l">To play</div>
            </div>
            <div>
              <div className="v num" style={{ fontSize: 17, lineHeight: 1.6 }}>
                Daily
              </div>
              <div className="l">Resets</div>
            </div>
          </div>
        </div>
        <div className="card mt3 flex between">
          <div>
            <div style={{ font: "700 17px var(--body)" }}>Longest Putt</div>
            <p className="small muted mt1">Drain the longest putt of the day.</p>
          </div>
          <span className="status s-muted">Coming soon</span>
        </div>
      </section>
    </AppShell>
  );
}
