"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useState,
  type ReactNode,
} from "react";
import { MobileNav } from "@/components/mobile/mobile-nav";
import type { Section } from "@/lib/section-paths";
import { basePath } from "@/lib/section-paths";

type Tab = "play" | "swings" | "leaderboard";

type Props = {
  variant: Section;
  activeTab: Tab;
  children: ReactNode;
  /** Highlight this path in the drawer (e.g. "my-swings") */
  drawerCurrent?: string;
};

function drawerLinkCurrent(
  drawerCurrent: string | undefined,
  key: string
): "page" | undefined {
  return drawerCurrent === key ? "page" : undefined;
}

export function TpPlayShell({
  variant,
  activeTab,
  children,
  drawerCurrent,
}: Props) {
  const b = basePath(variant);
  const [menuOpen, setMenuOpen] = useState(false);
  const [displayName, setDisplayName] = useState("Guest");
  const [signedIn, setSignedIn] = useState(false);

  useLayoutEffect(() => {
    const prev = document.body.className;
    document.body.className = "tp-play-body";
    document.body.dataset.section = variant === "m" ? "mobile" : "web";
    return () => {
      document.body.className = prev;
    };
  }, [variant]);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    document.body.style.overflow = "";
  }, []);

  const openMenu = useCallback(() => {
    setMenuOpen(true);
    document.body.style.overflow = "hidden";
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) closeMenu();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [menuOpen, closeMenu]);

  useEffect(() => {
    let cancelled = false;
    void import("@/lib/storage").then(({ getUserId }) => {
      const uid = getUserId();
      if (!uid) {
        setSignedIn(false);
        setDisplayName("Guest");
        return;
      }
      setSignedIn(true);
      return import("@/lib/api").then(({ api }) =>
        api.auth.me(uid).then((me) => {
          if (cancelled) return;
          const name =
            me.firstName && me.lastName
              ? `${me.firstName} ${me.lastName}`
              : me.name || me.firstName || "Player";
          setDisplayName(name);
        }).catch(() => {
          // Only the name in the menu: it keeps its placeholder.
        }),
      );
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
  <>
    <svg width={0} height={0} style={{ position: "absolute" }} aria-hidden="true">
      <symbol id="i-x" viewBox="0 0 24 24">
        <path
          d="M6 6l12 12M18 6L6 18"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </symbol>
    </svg>
    <div className="tp-play swings-screen" id="tp-play">
      <header className="top">
        <a href={b} aria-label="TeeShot home">
          <img
            className={`${variant === "m" ? "ts-logo " : ""}logo logo-light`}
            src="/media/logo-original-light.png"
            alt="TeeShot.ai"
            width={119}
            height={22}
          />
          <img
            className={`${variant === "m" ? "ts-logo " : ""}logo logo-dark`}
            src="/media/logo-original-dark.png"
            alt="TeeShot.ai"
            width={119}
            height={22}
          />
        </a>
        {variant === "m" ? <MobileNav /> : (
        <div className="right">
          <Link className="hplay ts-head-play" href={`${b}/play`}>
            Play{" "}
            <svg
              width={16}
              height={16}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
          <button
            className="burger"
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="drawer"
            onClick={openMenu}
          >
            <svg
              width={22}
              height={22}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
        )}
      </header>

      <main className="scroll">{children}</main>

      <nav className="tabs" aria-label="Main">
        <a className={`tab${activeTab === "play" ? " on" : ""}`} href={`${b}/play`}>
          <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <circle cx={12} cy={12} r={9} />
            <path d="m10 8.5 5.5 3.5-5.5 3.5z" fill="currentColor" />
          </svg>
          <span>Play</span>
        </a>
        <Link
          className={`tab${activeTab === "swings" ? " on" : ""}`}
          href={`${b}/my-swings`}
          aria-current={activeTab === "swings" ? "page" : undefined}
        >
          <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <rect x={3} y={5} width={18} height={14} rx={2} />
            <path d="m10.5 9.5 4 2.5-4 2.5z" fill="currentColor" />
          </svg>
          <span>Swings</span>
        </Link>
        <a className={`tab${activeTab === "leaderboard" ? " on" : ""}`} href={`${b}/leaderboard`}>
          <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path d="M7 21V11M12 21V5M17 21v-7" />
          </svg>
          <span>Leaderboard</span>
        </a>
      </nav>

      {variant === "m" ? null : (
      <div
        className={`sheet drawer${menuOpen ? " open" : ""}`}
        id="drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!menuOpen}
      >
        <div className="scrim" data-close="" onClick={closeMenu} aria-hidden="true" />
        <div className="panel">
          <div className="top">
            <button
              className="icon-btn"
              type="button"
              aria-label="Close menu"
              data-close=""
              onClick={closeMenu}
            >
              <svg aria-hidden="true">
                <use href="#i-x" />
              </svg>
            </button>
          </div>
          <div className="who">
            <span className="av" aria-hidden="true">
              {signedIn
                ? displayName.charAt(0).toUpperCase() || "T"
                : "G"}
            </span>
            <span>
              <b>{displayName}</b>
              <small>{signedIn ? "Signed in" : "Log in to play"}</small>
            </span>
          </div>
          <nav aria-label="Menu">
            <Link
              href={`${b}/play`}
              onClick={closeMenu}
              aria-current={drawerLinkCurrent(drawerCurrent, "play")}
            >
              Play
            </Link>
            <Link
              href={`${b}/my-swings`}
              onClick={closeMenu}
              aria-current={
                drawerCurrent === "my-swings" || activeTab === "swings"
                  ? "page"
                  : undefined
              }
            >
              My Swings
            </Link>
            <Link
              href={`${b}/my-wins`}
              onClick={closeMenu}
              aria-current={drawerLinkCurrent(drawerCurrent, "my-wins")}
            >
              My Wins
            </Link>
            <Link
              href={`${b}/how-to-play`}
              onClick={closeMenu}
              aria-current={drawerLinkCurrent(drawerCurrent, "how-to-play")}
            >
              How to play
            </Link>
            <Link
              href={`${b}/find-course`}
              onClick={closeMenu}
              aria-current={drawerLinkCurrent(drawerCurrent, "find-course")}
            >
              Find a Course
            </Link>
            <Link
              href={`${b}/leaderboard`}
              onClick={closeMenu}
              aria-current={drawerLinkCurrent(drawerCurrent, "leaderboard")}
            >
              Leaderboard
            </Link>
            <Link
              href={`${b}/support`}
              onClick={closeMenu}
              aria-current={drawerLinkCurrent(drawerCurrent, "support")}
            >
              Support
            </Link>
            {signedIn ? (
              <Link
                className="out"
                href={`${b}/login`}
                onClick={(e) => {
                  e.preventDefault();
                  closeMenu();
                  void import("@/lib/storage").then(({ clearSession }) => {
                    clearSession();
                    window.location.assign(`${b}/login`);
                  });
                }}
              >
                Log out
              </Link>
            ) : (
              <Link href={`${b}/login`} onClick={closeMenu}>
                Log in
              </Link>
            )}
          </nav>
        </div>
      </div>
      )}
    </div>
  </>
  );
}