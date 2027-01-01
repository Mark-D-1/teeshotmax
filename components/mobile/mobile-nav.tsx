"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { api } from "@/lib/api";
import { clearSession, getUserId } from "@/lib/storage";

/** The one mobile top-bar (Play + menu) used by every /m/ page. */

const LINKS = [
  ["Play", "/m/play"],
  ["My Swings", "/m/my-swings"],
  ["My Wins", "/m/my-wins"],
  ["AI Coaching", "/m/coaching"],
  ["For Golf Courses", "/m/for-courses"],
  ["How to Play", "/m/how-to-play"],
  ["Find a Course", "/m/find-course"],
  ["Leaderboard", "/m/leaderboard"],
  ["Support", "/m/support"],
] as const;

type Theme = "light" | "dark";

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const readTheme = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((m) => m.setAttribute("content", theme === "light" ? "#F4F7F5" : "#071A0F"));
  try {
    localStorage.setItem("teeshot-theme", theme);
  } catch {
    /* private mode */
  }
}

function cachedName(): string {
  try {
    const profile = JSON.parse(localStorage.getItem("teeshot_profile") || "null");
    return profile?.name || profile?.firstName || "";
  } catch {
    return "";
  }
}

export function MobileNav() {
  const pathname = usePathname() || "";
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "dark" as Theme);
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<{ signedIn: boolean; name: string }>({ signedIn: false, name: "" });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onPlay = /^\/m\/play(\.html)?$/.test(pathname);

  const openMenu = () => {
    const uid = getUserId();
    setUser({ signedIn: Boolean(uid), name: uid ? cachedName() : "" });
    setOpen(true);
    if (uid && !cachedName()) {
      api.auth
        .me(uid)
        .then((me) => {
          const name = [me.firstName, me.lastName].filter(Boolean).join(" ") || me.name || "";
          setUser({ signedIn: true, name });
        })
        .catch(() => {});
    }
  };

  const close = useCallback(() => {
    setOpen(false);
    buttonRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!pathname.startsWith("/m/shot-result")) return;
    const openShotMenu = (e: Event) => {
      e.preventDefault();
      openMenu();
    };
    window.addEventListener("teeshot:open-shot-menu", openShotMenu);
    return () => window.removeEventListener("teeshot:open-shot-menu", openShotMenu);
  });

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const logOut = () => {
    clearSession();
    window.location.assign("/m/login");
  };

  const name = user.signedIn ? user.name || "Player" : "Guest";

  // Plain <a> on purpose: the legacy page scripts only run on a full page load.
  return (
    <div className="ts-m-actions">
      {onPlay ? null : (
        <a className="ts-m-play" href="/m/play">
          Play
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      )}
      <button
        ref={buttonRef}
        className="ts-m-burger"
        id="ts-menu-btn"
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="ts-menu"
        onClick={openMenu}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>
      {open
        ? createPortal(
            <div className="ts-m-menu" id="ts-menu" role="dialog" aria-modal="true" aria-label="Menu">
              <div className="ts-m-scrim" onClick={close} />
              <div className="ts-m-panel">
                <div className="ts-m-top">
                  <a href="/m" aria-label="TeeShot.ai home">
                    <img className="ts-logo logo-dark" src="/media/logo-original-dark.png" alt="TeeShot.ai" width={119} height={22} />
                    <img className="ts-logo logo-light" src="/media/logo-original-light.png" alt="TeeShot.ai" width={119} height={22} />
                  </a>
                  <div className="ts-m-dtools">
                    <div className="ts-m-seg-toggle" id="ts-menu-theme" role="group" aria-label="Color theme">
                      <button
                        type="button"
                        className={theme === "light" ? "ts-m-tbtn sun on" : "ts-m-tbtn sun"}
                        aria-label="Light mode"
                        aria-pressed={theme === "light"}
                        onClick={() => applyTheme("light")}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="12" cy="12" r="4" />
                          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        className={theme === "dark" ? "ts-m-tbtn moon on" : "ts-m-tbtn moon"}
                        aria-label="Dark mode"
                        aria-pressed={theme === "dark"}
                        onClick={() => applyTheme("dark")}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                        </svg>
                      </button>
                    </div>
                    <button ref={closeRef} className="ts-m-close" type="button" aria-label="Close menu" onClick={close}>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="ts-m-who">
                  <span className="ts-m-av" aria-hidden="true">{name.charAt(0).toUpperCase()}</span>
                  <span>
                    <b>{name}</b>
                    <small>{user.signedIn ? "Signed in" : "Log in to play"}</small>
                  </span>
                </div>
                <nav className="ts-m-nav" aria-label="Menu">
                  {LINKS.map(([label, href]) => (
                    <a key={href} href={href} aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined}>
                      <span>{label}</span>
                      <svg className="ts-m-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 6l6 6-6 6" />
                      </svg>
                    </a>
                  ))}
                  {user.signedIn ? (
                    <button type="button" className="ts-m-out" onClick={logOut}>
                      <span>Log out</span>
                    </button>
                  ) : (
                    <a className="ts-m-out" href="/m/login">
                      <span>Log in</span>
                    </a>
                  )}
                </nav>
                <p className="ts-m-foot">© 2026 TeeShot.ai · Players must be 16+</p>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
