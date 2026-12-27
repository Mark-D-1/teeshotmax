import type { ReactNode } from "react";
import { TeeshotBodySetup } from "@/components/teeshot/TeeshotBodySetup";
import { TeeshotPageHead } from "@/components/teeshot/TeeshotPageHead";
import * as page from "@/generated/content/web/shot-result/page-data";

const stroke = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Header and styles of the public share page: the shot page's look, for people who are not logged in. */
export function SharePageFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <TeeshotPageHead inlineStyles={page.inlineStyles} stylesheetHrefs={[...page.stylesheetHrefs]} />
      <TeeshotBodySetup className={page.bodyClass} section={page.section} page="shared-shot" />
      <svg width={0} height={0} style={{ position: "absolute" }} aria-hidden="true">
        <symbol id="i-arrow" viewBox="0 0 20 20"><path d="M3.5 10h12M11 5l5 5-5 5" strokeWidth="2.3" {...stroke} /></symbol>
        <symbol id="i-pause" viewBox="0 0 24 24"><path d="M7 4.5h3.5v15H7zM13.5 4.5H17v15h-3.5z" fill="currentColor" /></symbol>
        <symbol id="i-tri" viewBox="0 0 24 24"><path d="M7 4.5l13 7.5-13 7.5z" fill="currentColor" /></symbol>
        <symbol id="i-full" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" strokeWidth="2.4" {...stroke} /></symbol>
        <symbol id="i-mute" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" /><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" strokeWidth="2.2" {...stroke} /></symbol>
        <symbol id="i-sound" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" strokeWidth="2.2" {...stroke} /></symbol>
        <symbol id="i-flag" viewBox="0 0 24 24"><path d="M7 21.5V2.5" stroke="#fff" strokeWidth={2} strokeLinecap="round" /><path d="M7.9 2.9L18.5 7.2 7.9 11.5z" fill="#fff" /></symbol>
      </svg>
      <header className="site-head">
        <div className="head-inner" style={{ justifyContent: "space-between" }}>
          {/* "/" picks the phone or desktop site, so it needs a full page load */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a className="brand" href="/" aria-label="TeeShot.ai home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/logo-original-dark.png" alt="TeeShot.ai" width={640} height={118} />
          </a>
        </div>
      </header>
      <main id="main">
        <section className="sr" aria-labelledby="page-title">
          <div className="wrap">{children}</div>
        </section>
      </main>
    </>
  );
}

export function PlayLink() {
  return (
    // eslint-disable-next-line @next/next/no-html-link-for-pages
    <a className="btn btn-red cta" href="/">
      Play TeeShot
      <svg className="i" aria-hidden="true">
        <use href="#i-arrow" />
      </svg>
    </a>
  );
}

export function ShareMessage({ title, text }: { title: string; text: string }) {
  return (
    <SharePageFrame>
      <div style={{ maxWidth: 560, display: "grid", gap: 20 }}>
        <h1 className="display page-h1" id="page-title">{title}</h1>
        <p className="meta" style={{ margin: 0 }}>{text}</p>
        <PlayLink />
      </div>
    </SharePageFrame>
  );
}
