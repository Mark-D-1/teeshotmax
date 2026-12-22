"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Icons } from "@/components/icons";
import { AppShell } from "@/components/layout/AppShell";
import { swings } from "@/lib/data";

const filters = [
  { id: "all", label: "All", count: 6 },
  { id: "won", label: "Won", count: 1 },
  { id: "coach", label: "AI Coach", count: 3 },
  { id: "ctp", label: "Closest to Pin", count: 5 },
] as const;

export function MySwingsScreen() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const visible = useMemo(
    () => swings.filter((swing) => filter === "all" || swing.filters.includes(filter)),
    [filter],
  );
  const months = [...new Set(visible.map((swing) => swing.month))];

  return (
    <AppShell tab="swings" showTabs>
      <div className="ph" style={{ paddingBottom: 16 }}>
        <h1>
          My <span className="ac">swings</span>
        </h1>
        <p>Glen Eagle Golf Club · Hole 7. Tap a swing for your result and coaching.</p>
      </div>
      <div className="px">
        <Link className="card wins won" href="/my-wins" style={{ color: "inherit", textDecoration: "none" }}>
          <span className="ico" style={{ color: "var(--money)" }}>
            <Icons.trophy />
          </span>
          <div style={{ flex: 1 }}>
            <div className="small muted" style={{ fontWeight: 600 }}>
              Won from your swings
            </div>
            <div className="num money" style={{ fontSize: 30, lineHeight: 1.1 }}>
              $250
            </div>
            <div className="small muted">1 win from 6 swings</div>
          </div>
          <span className="link">My wins</span>
          <Icons.chevron />
        </Link>
      </div>
      <div className="chips mt4">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`chip${filter === item.id ? " on" : ""}`}
            onClick={() => setFilter(item.id)}
          >
            {item.label} <b>{item.count}</b>
          </button>
        ))}
      </div>
      <div className="px mt4">
        <div className="group">
          {months.map((month) => (
            <div key={month}>
              <div className="month">{month}</div>
              {visible
                .filter((swing) => swing.month === month)
                .map((swing) => (
                  <Link key={swing.id} className="item sw" href="/swing">
                    {swing.image ? (
                      <div className="media th">
                        <img src={swing.image} alt="" />
                        <span className="dur">{swing.duration}</span>
                      </div>
                    ) : (
                      <div className="th proc" aria-label="Video processing" />
                    )}
                    <div className="grow">
                      <div className="t">{swing.date}</div>
                      <div className="m">{swing.meta}</div>
                      <div className="mt1">
                        <span className={`status s-${swing.status}`}>{swing.statusLabel}</span>
                      </div>
                    </div>
                    <Icons.chevron />
                  </Link>
                ))}
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
