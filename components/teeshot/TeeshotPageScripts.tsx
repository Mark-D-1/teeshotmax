"use client";

import { useEffect, useMemo, useState } from "react";
import { apiScriptUrls, stripDemoOnlyScripts } from "@/lib/teeshot/api-scripts";

type Props = {
  pageId: string;
  inlineBlocks: string[];
  externalSrcs: string[];
  checkoutDisabled?: boolean;
};

function normalizeScriptSrc(src: string): string {
  if (src.includes("teeshot-theme.js")) {
    return src.replace(/teeshot-theme\.js(?:\?v=\d+)?/, "teeshot-theme.js?v=17");
  }
  return src;
}

function loadScriptSrc(src: string): Promise<void> {
  src = normalizeScriptSrc(src);
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[data-teeshot-src="${src}"]`)) {
      resolve();
      return;
    }
    const el = document.createElement("script");
    el.src = src;
    el.async = false;
    el.dataset.teeshotSrc = src;
    el.onload = () => resolve();
    el.onerror = () => reject(new Error("Failed to load " + src));
    document.body.appendChild(el);
  });
}

export function TeeshotPageScripts({
  pageId,
  inlineBlocks,
  externalSrcs,
  checkoutDisabled = false,
}: Props) {
  const apiScripts = useMemo(
    () => apiScriptUrls(pageId).filter((src) => !checkoutDisabled || (src !== "/js/teeshot-static-checkout.js" && src !== "/js/fairway-stripe.js")),
    [pageId, checkoutDisabled],
  );
  const inline = useMemo(
    () => stripDemoOnlyScripts(inlineBlocks),
    [inlineBlocks],
  );
  const [apiReady, setApiReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        // Run only after React hydrate — legacy scripts mutate the DOM (theme, drawer, etc.).
        // All are requested together; `async = false` still runs them one after another in this order.
        await Promise.allSettled([...apiScripts, ...externalSrcs].map(loadScriptSrc));
        if (!cancelled) setApiReady(true);
      } catch {
        if (!cancelled) setApiReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [apiScripts, externalSrcs]);

  useEffect(() => {
    if (!apiReady) return;
    const created: HTMLScriptElement[] = [];
    for (const code of inline) {
      const el = document.createElement("script");
      el.text = code;
      document.body.appendChild(el);
      created.push(el);
    }
    return () => {
      for (const el of created) el.remove();
    };
  }, [apiReady, inline]);

  // Lets the browser download the scripts while the page itself is still starting.
  return (
    <>
      {[...apiScripts, ...externalSrcs].map(normalizeScriptSrc).map((src) => (
        <link key={src} rel="preload" as="script" href={src} />
      ))}
    </>
  );
}