"use client";

import Link from "next/link";
import { useState } from "react";
import { Icons } from "@/components/icons";
import { AppShell } from "@/components/layout/AppShell";

export function FindScreen() {
  const [chip, setChip] = useState("Near me");

  return (
    <AppShell>
      <div className="ph" style={{ paddingBottom: 16 }}>
        <h1>
          Find a <span className="ac">course</span>
        </h1>
        <p>Courses where you can play TeeShot.</p>
      </div>
      <div className="px flex gap2">
        <div className="input" style={{ flex: 1 }}>
          <Icons.search />
          <span>Search city or zip</span>
        </div>
        <button
          className="iconbtn"
          type="button"
          style={{
            margin: 0,
            background: "var(--surface-2)",
            border: "1px solid var(--line-strong)",
            width: 52,
            height: 52,
          }}
          aria-label="Use my location"
        >
          <Icons.locate />
        </button>
      </div>
      <div className="chips mt3">
        {["Near me", "Open now"].map((label) => (
          <button key={label} type="button" className={`chip${chip === label ? " on" : ""}`} onClick={() => setChip(label)}>
            {label}
          </button>
        ))}
      </div>
      <div className="px mt4">
        <div className="media" style={{ height: 150 }}>
          <img src="/assets/course-map.jpg" alt="Map showing Glen Eagle Golf Club" />
          <span className="cap" style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <span className="status s-live" />
            Glen Eagle GC
          </span>
        </div>
        <div className="small faint mt1" style={{ textAlign: "right" }}>
          © OpenStreetMap contributors
        </div>
      </div>
      <section className="sec" style={{ marginTop: 12 }}>
        <div className="sec-h">
          <h2>1 course near you</h2>
        </div>
        <div className="card">
          <div className="flex between">
            <div>
              <div style={{ font: "700 18px var(--body)" }}>Glen Eagle Golf Club</div>
              <div className="small muted">Caledon, ON</div>
            </div>
            <span className="pill-live">Live</span>
          </div>
          <div className="small muted mt2 flex gap2">
            <Icons.flag size={16} /> Hole 6 · Par 3 open now
          </div>
          <div className="row-btns mt4">
            <Link className="btn btn-cta" href="/play">
              Play here
            </Link>
            <a className="btn btn-2" href="#">
              <Icons.nav /> Directions
            </a>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="group">
          <div className="item">
            <span className="ico">
              <Icons.bell />
            </span>
            <div className="grow">
              <div className="t">No course near you?</div>
              <div className="m">We&apos;ll text you when one goes live.</div>
            </div>
            <button className="link" type="button" style={{ minHeight: 44 }}>
              Notify me
            </button>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
