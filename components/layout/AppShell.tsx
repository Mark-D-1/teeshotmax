"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Icons } from "@/components/icons";
import { Logo } from "@/components/Logo";
import { MenuDrawer } from "@/components/layout/MenuDrawer";

export type TabId = "play" | "swings" | "leaderboard";

type AppShellProps = {
  children: ReactNode;
  tab?: TabId | null;
  playActive?: boolean;
  header?: "default" | "back";
  backHref?: string;
  backLabel?: string;
  headerRight?: "play" | "share";
  showTabs?: boolean;
  action?: ReactNode;
  initialMenuOpen?: boolean;
  overlay?: ReactNode;
};

export function AppShell({
  children,
  tab = null,
  playActive = false,
  header = "default",
  backHref = "/my-swings",
  backLabel = "My swings",
  headerRight = "play",
  showTabs = false,
  action,
  initialMenuOpen = false,
  overlay,
}: AppShellProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(initialMenuOpen);

  useEffect(() => {
    setMenuOpen(initialMenuOpen);
  }, [initialMenuOpen, pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <div className="stage">
      <div className="phone">
        <header className="top">
          {header === "back" ? (
            <Link className="back" href={backHref}>
              <Icons.back />
              {backLabel}
            </Link>
          ) : (
            <Link href="/" aria-label="TeeShot home">
              <Logo />
            </Link>
          )}
          <div className="right">
            {headerRight === "share" ? (
              <button className="burger" type="button" aria-label="Share this swing">
                <Icons.share />
              </button>
            ) : (
              <Link
                className={`hplay${playActive ? " on" : ""}`}
                href="/play"
                aria-current={playActive ? "page" : undefined}
              >
                Play <Icons.arrow />
              </Link>
            )}
            <button
              className="burger"
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <Icons.menu />
            </button>
          </div>
        </header>
        <main className={`scroll${showTabs ? "" : " scroll-flush"}`}>{children}</main>
        {action}
        {showTabs ? (
          <nav className="tabs" aria-label="Main">
            <Link className={`tab${tab === "play" ? " on" : ""}`} href="/play" aria-current={tab === "play" ? "page" : undefined}>
              <Icons.play />
              <span>Play</span>
            </Link>
            <Link
              className={`tab${tab === "swings" ? " on" : ""}`}
              href="/my-swings"
              aria-current={tab === "swings" ? "page" : undefined}
            >
              <Icons.swings />
              <span>Swings</span>
            </Link>
            <Link
              className={`tab${tab === "leaderboard" ? " on" : ""}`}
              href="/leaderboard"
              aria-current={tab === "leaderboard" ? "page" : undefined}
            >
              <Icons.bars />
              <span>Leaderboard</span>
            </Link>
          </nav>
        ) : null}
        {overlay}
        <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
      </div>
    </div>
  );
}
