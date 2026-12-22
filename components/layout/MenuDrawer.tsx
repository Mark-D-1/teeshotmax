"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Icons } from "@/components/icons";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

type MenuDrawerProps = {
  open: boolean;
  onClose: () => void;
};

const playLinks = [
  { href: "/play", label: "Play", icon: Icons.play },
  { href: "/how-to-play", label: "How to play", icon: Icons.book },
  { href: "/find", label: "Find a course", icon: Icons.pin },
  { href: "/leaderboard", label: "Leaderboard", icon: Icons.bars },
];

const accountLinks = [
  { href: "/my-swings", label: "My swings", icon: Icons.swings },
  { href: "/my-wins", label: "My wins", icon: Icons.trophy },
];

export function MenuDrawer({ open, onClose }: MenuDrawerProps) {
  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            className="scrim"
            aria-label="Close menu"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
          <motion.aside
            className="drawer"
            role="dialog"
            aria-label="Menu"
            aria-modal="true"
            initial={{ x: 328 }}
            animate={{ x: 0 }}
            exit={{ x: 328 }}
            transition={{ type: "tween", duration: 0.24, ease: "easeOut" }}
          >
            <div className="dh">
              <Logo />
              <button className="burger" type="button" aria-label="Close menu" onClick={onClose}>
                <Icons.close />
              </button>
            </div>
            <div className="body">
              <div className="card flex gap3" style={{ background: "var(--bg)" }}>
                <span className="avatar" style={{ width: 40, height: 40 }}>
                  <Icons.user />
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ font: "700 16px var(--body)" }}>Guest</div>
                  <div className="small muted">Log in to play</div>
                </div>
                <Link className="btn btn-cta btn-sm" href="/account" onClick={onClose}>
                  Log in
                </Link>
              </div>

              <div className="gl">Play</div>
              <div className="group">
                {playLinks.map((item) => (
                  <Link key={item.href} className="item" href={item.href} onClick={onClose}>
                    <span className="ico">{item.icon()}</span>
                    <div className="grow">
                      <div className="t">{item.label}</div>
                    </div>
                    <Icons.chevron />
                  </Link>
                ))}
              </div>

              <div className="gl">Your account</div>
              <div className="group">
                {accountLinks.map((item) => (
                  <Link key={item.href} className="item" href={item.href} onClick={onClose}>
                    <span className="ico">{item.icon()}</span>
                    <div className="grow">
                      <div className="t">{item.label}</div>
                    </div>
                    <Icons.chevron />
                  </Link>
                ))}
              </div>

              <div className="gl">Appearance</div>
              <ThemeToggle />

              <div className="gl">Help</div>
              <div className="group">
                <Link className="item" href="/support" onClick={onClose}>
                  <span className="ico">
                    <Icons.help />
                  </span>
                  <div className="grow">
                    <div className="t">Support</div>
                  </div>
                  <Icons.chevron />
                </Link>
              </div>

              <p className="small faint" style={{ margin: "16px 4px 0" }}>
                For golf courses · Tournaments · Terms · Privacy
                <br />© 2026 TeeShot.ai · Players must be 16+
              </p>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
