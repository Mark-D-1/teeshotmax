"use client";

import { useEffect } from "react";

/**
 * Same device routing as the original site index.html.
 */
export default function HomeRedirect() {
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const v = p.get("view");
    if (v === "portal") {
      window.location.replace("/portal");
      return;
    }
    if (v === "mobile") {
      window.location.replace("/m");
      return;
    }
    if (v === "desktop" || v === "web") {
      window.location.replace("/web");
      return;
    }
    const mobile = window.matchMedia("(max-width: 768px)").matches;
    window.location.replace(mobile ? "/m" : "/web");
  }, []);

  return (
    <main
      style={{
        margin: 0,
        minHeight: "100vh",
        background: "#0B2416",
        color: "#fff",
        display: "grid",
        placeItems: "center",
        font: '600 16px/1.5 system-ui, -apple-system, sans-serif',
      }}
    >
      <noscript>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", padding: 24 }}>
          <a href="/m" style={{ color: "#FFE14D" }}>
            Mobile Site
          </a>
          <a href="/web" style={{ color: "#FFE14D" }}>
            Desktop Website
          </a>
          <a href="/portal" style={{ color: "#FFE14D" }}>
            Course Portal
          </a>
        </div>
      </noscript>
      <p>Loading TeeShot…</p>
    </main>
  );
}