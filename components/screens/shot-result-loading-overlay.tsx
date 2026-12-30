"use client";

import { useEffect, useState } from "react";
import { TeeshotLoader } from "@/components/ui/teeshot-loader";

export function ShotResultLoadingOverlay() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => {
      setVisible(root.classList.contains("teeshot-shot-pending"));
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <div className="teeshot-page-loading" role="status" aria-live="polite">
      <TeeshotLoader label="Loading your shot…" />
    </div>
  );
}