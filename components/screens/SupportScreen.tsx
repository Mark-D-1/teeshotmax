"use client";

import Link from "next/link";
import { useState } from "react";
import { Icons } from "@/components/icons";
import { AppShell } from "@/components/layout/AppShell";
import { supportTopics } from "@/lib/data";

const topicIcons = {
  card: Icons.card,
  trophy: Icons.trophy,
  video: Icons.video,
  user: Icons.user,
  flag: Icons.flag,
  more: Icons.more,
};

export function SupportScreen() {
  const [topic, setTopic] = useState("payment");

  return (
    <AppShell>
      <div className="ph" style={{ paddingBottom: 16 }}>
        <h1>
          Support <span className="ac">tickets</span>
        </h1>
        <p>Tell us what went wrong. We&apos;ll text you updates.</p>
      </div>
      <div className="seg">
        <button className="on" type="button">
          New ticket
        </button>
        <Link
          href="/support-tickets"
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
          Your tickets · 2
        </Link>
      </div>
      <div className="px mt5">
        <div style={{ font: "600 15px var(--body)", marginBottom: 8 }}>What&apos;s it about?</div>
        <div className="group">
          {supportTopics.map((item) => {
            const Icon = topicIcons[item.icon];
            return (
              <label key={item.id} className="item" style={{ minHeight: 52, padding: "10px 16px" }}>
                <span className="ico" style={{ width: 32, height: 32 }}>
                  <Icon size={18} />
                </span>
                <span className="grow t" style={{ fontSize: 15 }}>
                  {item.label}
                </span>
                <button
                  type="button"
                  className={`radio${topic === item.id ? " on" : ""}`}
                  aria-label={item.label}
                  onClick={() => setTopic(item.id)}
                />
              </label>
            );
          })}
        </div>
        <label className="field">
          <span>How can we help?</span>
          <div className="input area">Describe the issue in a sentence or two</div>
          <div className="help">
            <span>At least 10 characters</span>
            <span className="tnum">0</span>
          </div>
        </label>
        <label className="field">
          <span>Mobile number</span>
          <div className="input">
            <span style={{ color: "var(--text)", fontWeight: 700, paddingRight: 10, borderRight: "1px solid var(--line-strong)" }}>
              +1
            </span>
            <span>(416) 555-0198</span>
          </div>
          <div className="help">
            <span>We text ticket updates here</span>
          </div>
        </label>
        <label className="field">
          <span>
            Your name <i>(optional)</i>
          </span>
          <div className="input">Your name</div>
        </label>
        <label className="field">
          <span>
            Subject <i>(optional)</i>
          </span>
          <div className="input">Short summary</div>
        </label>
        <button className="btn btn-cta mt6" type="button">
          Submit ticket
        </button>
      </div>
    </AppShell>
  );
}
