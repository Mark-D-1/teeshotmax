import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ReelPlayer } from "@/components/share/reel-player";
import { PlayLink, ShareMessage, SharePageFrame } from "@/components/share/share-page-frame";
import type { Shot } from "@/lib/api";
import { shotSummary } from "@/lib/share-link";
import { getMainVideo } from "@/lib/shot-reel";
import {
  ballSpeedHtml,
  formatResultMeta,
  holeChyLine,
  launchHtml,
  pinDisplayHtml,
  totalDistHtml,
} from "@/lib/shot-result-view";

type Props = { params: Promise<{ shotId: string }> };

const backendUrl = (process.env.NEXT_PUBLIC_BACKEND_URL || "https://api.sitro.in").replace(/\/$/, "");
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/** The shot when its player shared it, "missing" when not, null when the backend cannot say right now. */
const loadSharedShot = cache(async (shotId: string): Promise<Shot | "missing" | null> => {
  if (!UUID.test(shotId)) return "missing";
  try {
    const res = await fetch(`${backendUrl}/public/shots/${shotId}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (res.status === 404) return "missing";
    if (!res.ok) return null;
    return ((await res.json()) as { shot?: Shot }).shot ?? null;
  } catch {
    return null;
  }
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const shot = await loadSharedShot((await params).shotId);
  const robots = { index: false };
  if (!shot || shot === "missing") return { title: "TeeShot.ai · Shared shot", robots };
  const title = "Watch this TeeShot.ai shot";
  const description = shotSummary(shot) || "Play. Win. Improve.";
  const poster = getMainVideo(shot)?.posterUrl;
  return {
    title,
    description,
    robots,
    openGraph: { title, description, siteName: "TeeShot.ai", ...(poster ? { images: [poster] } : {}) },
    twitter: { card: poster ? "summary_large_image" : "summary", title, description },
  };
}

export default async function Page({ params }: Props) {
  const { shotId } = await params;
  const shot = await loadSharedShot(shotId);
  if (shot === "missing") notFound();
  if (!shot) {
    return <ShareMessage title="Try again" text="This shot could not be loaded right now. Please open the link again in a minute." />;
  }
  const video = getMainVideo(shot);
  const hole = holeChyLine(shot);
  const numbers = [
    { label: "Ball speed", html: ballSpeedHtml(shot) },
    { label: "Total distance", html: totalDistHtml(shot) },
    { label: "Launch angle", html: launchHtml(shot) },
  ].filter((n): n is { label: string; html: string } => Boolean(n.html));

  return (
    <SharePageFrame>
      <div className="sr-grid">
        <div className="sr-head">
          <p className="chy">
            <span>Tee shot</span>
            <span>{hole}</span>
          </p>
          <h1 className="display page-h1" id="page-title">
            Watch the <span className="red-word">shot</span>
          </h1>
          <p className="meta">{formatResultMeta(shot)}</p>
        </div>
        <div className="sr-media">
          {video ? (
            <ReelPlayer shotId={shotId} {...video} />
          ) : (
            <p className="shot-note">The video of this shot is not ready yet.</p>
          )}
        </div>
        <div className="sr-data">
          <section className="stats" aria-label="Shot data">
            <div className="pin">
              <div>
                <small className="lbl">Distance to pin</small>
                <b className="display" dangerouslySetInnerHTML={{ __html: pinDisplayHtml(shot) }} />
              </div>
              <span className="flag" aria-hidden="true">
                <svg>
                  <use href="#i-flag" />
                </svg>
              </span>
            </div>
            {numbers.length ? (
              <div className="trio">
                {numbers.map(({ label, html }) => (
                  <div key={label}>
                    <small className="lbl">{label}</small>
                    <b className="display" dangerouslySetInnerHTML={{ __html: html }} />
                  </div>
                ))}
              </div>
            ) : null}
          </section>
          <PlayLink />
        </div>
      </div>
    </SharePageFrame>
  );
}
