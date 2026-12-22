import Link from "next/link";
import { Icons } from "@/components/icons";
import { AppShell } from "@/components/layout/AppShell";

export function HomeScreen({ initialMenuOpen = false }: { initialMenuOpen?: boolean }) {
  return (
    <AppShell initialMenuOpen={initialMenuOpen} showTabs={false}>
      <section className="lhero" aria-label="Every swing pays">
        <div className="lhero-stage">
          <img className="lhero-img" src="/assets/hero-greentheme.jpg" alt="Ball resting beside the cup on a green" />
        </div>
        <div className="lhero-scrim" aria-hidden="true" />
        <div className="rec" aria-label="Recording: closest-to-pin, 5 inches, AI measured">
          <div className="rec-top">
            <span className="rec-dot" aria-hidden="true" />
            <span className="rec-lbl">REC</span>
            <span className="rec-game">CLOSEST-TO-PIN</span>
          </div>
          <div className="rec-bot">
            <span className="rec-val num">5″</span>
            <span className="rec-ai">
              AI
              <br />
              MEASURED
            </span>
          </div>
        </div>
        <div className="lhero-copy">
          <h1 className="lhero-h1">
            <span className="one-row">Every swing</span>
            <span className="lhero-ac">pays.</span>
          </h1>
          <p className="lhero-p">
            The world’s first fully automated on-course gaming experience. Hole-in-One, Closest-to-Pin &amp; Longest Putt
            for cash, cinematic videos &amp; AI coaching.
          </p>
          <div className="lhero-btns">
            <Link className="btn btn-cta" href="/play">
              Play <Icons.arrowLg />
            </Link>
            <Link className="btn lhero-2" href="/how-to-play">
              How to play
            </Link>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
