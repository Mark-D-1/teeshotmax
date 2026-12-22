"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { leaderboardDates, leaderboardRows } from "@/lib/data";

const games = [
  { id: "hio", label: "Hole-in-One", sub: "All courses" },
  { id: "ctp", label: "Closest to Pin", sub: "Daily" },
  { id: "lp", label: "Longest Putt", sub: "Coming soon" },
] as const;

export function LeaderboardScreen() {
  const [game, setGame] = useState<(typeof games)[number]["id"]>("ctp");
  const [date, setDate] = useState("dec-3");
  const [showAll, setShowAll] = useState(false);

  return (
    <AppShell tab="leaderboard" showTabs>
      <div className="ph" style={{ paddingBottom: 16 }}>
        <h1>
          Leader<span className="ac">board</span>
        </h1>
        <p>Winners and leaders, verified by AI.</p>
      </div>
      <div className="seg" role="tablist">
        {games.map((item) => (
          <button
            key={item.id}
            role="tab"
            type="button"
            className={game === item.id ? "on" : undefined}
            aria-selected={game === item.id}
            onClick={() => setGame(item.id)}
          >
            {item.label}
            <small>{item.sub}</small>
          </button>
        ))}
      </div>
      <div className="px mt4 flex between">
        <div>
          <div style={{ font: "700 16px var(--body)" }}>Glen Eagle Golf Club</div>
          <div className="small muted">Bolton, Ontario</div>
        </div>
        <button className="link" type="button" style={{ minHeight: 44 }}>
          Change
        </button>
      </div>
      <div className="dates mt3">
        {leaderboardDates.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`date${date === item.id ? " on" : ""}`}
            onClick={() => setDate(item.id)}
          >
            {item.played ? <span className="dot" /> : null}
            <div className="d">{item.d}</div>
            <div className="n num">{item.n}</div>
            <div className="mo">{item.mo}</div>
          </button>
        ))}
      </div>
      <div className="px mt2 small faint flex gap2">
        <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--brand-hi)", display: "inline-block" }} />
        Days you played
      </div>
      <section className="sec" style={{ marginTop: 20 }}>
        <div className="sec-h">
          <h2>Thu, Dec 3 · Final</h2>
          <span className="small faint">14 players</span>
        </div>
        <div className="card winner">
          <img src="/assets/shot-dec3.jpg" alt="Winning shot on Dec 3" />
          <div>
            <div className="status s-money">1st · Daily winner</div>
            <div style={{ font: "700 17px var(--body)", marginTop: 4 }}>Ryan G.</div>
            <div className="num" style={{ fontSize: 30, lineHeight: 1.1 }}>
              11.2
              <small style={{ font: "600 15px var(--body)", color: "var(--text-2)" }}> ft from pin</small>
            </div>
          </div>
        </div>
        <div className="group mt3">
          {(showAll
            ? [
                ...leaderboardRows,
                { pos: "6", initials: "AL", name: "Alex L.", value: "19.4" },
                { pos: "7", initials: "MK", name: "Mia K.", value: "20.1" },
              ]
            : leaderboardRows
          ).map((row) => (
            <div key={row.pos} className="item rk">
              <span className="pos tnum">{row.pos}</span>
              <span className="avatar">{row.initials}</span>
              <span className="grow t">{row.name}</span>
              <span className="num" style={{ fontSize: 20 }}>
                {row.value}
                <small> ft</small>
              </span>
            </div>
          ))}
          <button
            className="item"
            type="button"
            onClick={() => setShowAll(true)}
            style={{ justifyContent: "center", color: "var(--brand-hi)", fontWeight: 700, width: "100%" }}
          >
            {showAll ? "Showing top players" : "Show all 14 players"}
          </button>
        </div>
      </section>
    </AppShell>
  );
}
