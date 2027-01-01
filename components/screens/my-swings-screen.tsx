"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { MySwingsListSkeleton } from "@/components/screens/my-swings-skeleton";
import { TpPlayShell } from "@/components/tp-play/tp-play-shell";
import { TeeshotLoader } from "@/components/ui/teeshot-loader";
import { getSwings } from "@/lib/early-swings";
import type { Section } from "@/lib/section-paths";
import { basePath } from "@/lib/section-paths";
import { getUserId } from "@/lib/storage";
import { readSavedSwings, saveSwings } from "@/lib/swings-cache";
import {
  buildSwingsRowView,
  groupSwingsByMonth,
  swingsChipCounts,
  winsCardFromRows,
  type SwingsChipKey,
  type SwingsRowView,
} from "@/lib/swings-list-ui";
import type { Shot } from "@/lib/api";

type LoadState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; shots: Shot[]; rows: SwingsRowView[]; old?: boolean };

function rowVisible(row: SwingsRowView, chip: SwingsChipKey) {
  if (chip === "all") return true;
  if (chip === "won") return row.filter.won;
  if (chip === "ai") return row.filter.ai;
  if (chip === "ctp") return row.filter.ctp;
  return true;
}

export function MySwingsScreen({ variant }: { variant: Section }) {
  const b = basePath(variant);
  const [state, setState] = useState<LoadState>({ status: "loading" });
  const [chip, setChip] = useState<SwingsChipKey>("all");

  const load = useCallback(async () => {
    const uid = getUserId();
    if (!uid) {
      setState({ status: "error", message: "Sign in to see your swings." });
      return;
    }
    const ready = (shots: Shot[], old = false) =>
      setState({ status: "ready", old, shots, rows: shots.map((s) => buildSwingsRowView(s, b)) });
    const saved = readSavedSwings(uid);
    if (saved) ready(saved);
    else setState({ status: "loading" });
    try {
      const res = await getSwings(uid);
      const shots = res.shots || [];
      ready(shots);
      saveSwings(uid, shots);
    } catch (e) {
      // No connection: keep the saved list, and say it may be old.
      if (saved && (e as { status?: number })?.status == null) return ready(saved, true);
      setState({
        status: "error",
        message: e instanceof Error ? e.message : "Could not load swings",
      });
    }
  }, [b]);

  useEffect(() => {
    const uid = getUserId();
    if (!uid) {
      const next = encodeURIComponent(
        typeof window !== "undefined"
          ? window.location.pathname + window.location.search
          : `${b}/my-swings`,
      );
      window.location.assign(`${b}/login?next=${next}`);
      return;
    }
    void load();
  }, [load, b]);

  const subtitle = useMemo(() => {
    if (variant === "m") {
      // Mobile v2: no club name in the subtitle.
      if (state.status !== "ready") return "Your recorded shots & contests";
      if (state.old) return "Could not refresh. These are the swings from your last visit.";
      const n = state.shots.length;
      return `Your recorded shots & contests · ${n} recent swing${n === 1 ? "" : "s"}`;
    }
    if (state.status !== "ready" || !state.shots[0]) {
      return "Tap a swing for your result and coaching.";
    }
    const c = state.shots[0].courseName;
    return c
      ? `${c}. Tap a swing for your result and coaching.`
      : "Tap a swing for your result and coaching.";
  }, [state, variant]);

  const chips = state.status === "ready" ? swingsChipCounts(state.rows) : null;
  const wins =
    state.status === "ready" ? winsCardFromRows(state.rows) : null;

  const groups =
    state.status === "ready" ? groupSwingsByMonth(state.shots) : [];

  const rowById = useMemo(() => {
    if (state.status !== "ready") return new Map<string, SwingsRowView>();
    return new Map(state.rows.map((r) => [r.shotId, r]));
  }, [state]);

  return (
    <TpPlayShell variant={variant} activeTab="swings" drawerCurrent="my-swings">
      <div className="ph" style={{ paddingBottom: 16 }}>
        <h1>
          My <span className="ac">swings</span>
        </h1>
        <p>{subtitle}</p>
      </div>

      {variant === "m" && state.status === "loading" ? <MySwingsListSkeleton /> : null}

      {variant === "m" && !wins?.total ? null : (
      <div className="px">
        <Link
          className="card wins won"
          href={`${b}/my-wins`}
          style={{ color: "inherit", textDecoration: "none" }}
        >
          <span className="ico" style={{ color: "var(--money)" }}>
            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6" />
            </svg>
          </span>
          <div style={{ flex: 1 }}>
            <div className="small muted" style={{ fontWeight: 600 }}>
              Won from your swings
            </div>
            <div className="num money" style={{ fontSize: 30, lineHeight: 1.1 }}>
              {wins?.amount ?? "—"}
            </div>
            <div className="small muted">
              {state.status === "loading" ? "Loading…" : wins?.meta ?? "—"}
            </div>
          </div>
          <span className="link">My wins</span>
        </Link>
      </div>
      )}

      {chips && chips.all > 0 ? (
        <div className="chips mt4" role="tablist" aria-label="Filter swings">
          {(
            [
              ["all", "All", chips.all],
              ["won", "Won", chips.won],
              ["ai", "AI Coach", chips.ai],
              ["ctp", "Closest to Pin", chips.ctp],
            ] as const
          ).map(([key, label, count]) => (
            <button
              key={key}
              type="button"
              role="tab"
              className={`chip${chip === key ? " on" : ""}`}
              aria-selected={chip === key}
              onClick={() => setChip(key)}
            >
              {label} <b>{count}</b>
            </button>
          ))}
        </div>
      ) : null}

      <div className="px mt4" hidden={variant === "m" && state.status === "loading"}>
        <div className="group">
          {variant === "web" && state.status === "loading" ? <TeeshotLoader label="Loading your swings…" /> : null}
          {state.status === "error" ? (
            <p className="small muted">{state.message}</p>
          ) : null}
          {state.status === "ready" && state.rows.length === 0 ? (
            <p className="small muted">
              No swings yet. Enter a contest and tee off.
            </p>
          ) : null}
          {state.status === "ready" &&
            groups.map((g) => {
              const monthRows = g.shots
                .map((s) => rowById.get(s.shotId))
                .filter((r): r is SwingsRowView => Boolean(r))
                .filter((r) => rowVisible(r, chip));
              if (!monthRows.length) return null;
              return (
                <div key={g.month}>
                  <div className="month">{g.month}</div>
                  {monthRows.map((row) => (
                    <Link
                      key={row.shotId}
                      className="item sw"
                      href={row.href}
                      onClick={() => {
                        try {
                          sessionStorage.setItem("teeshot_shot_id", row.shotId);
                        } catch {
                          /* ignore */
                        }
                      }}
                    >
                      {row.processing ? (
                        <div className="th proc" aria-label="Video processing" />
                      ) : (
                        <div className="media th">
                          {row.poster ? (
                            <img src={row.poster} alt="" loading="lazy" decoding="async" />
                          ) : (
                            <div className="teeshot-skel" style={{ width: "100%", height: "100%" }} />
                          )}
                          <span className="dur" />
                        </div>
                      )}
                      {variant === "m" ? (
                        <div className="grow sw2-info">
                          <div className="sw2-club">{row.club || "Golf club"}</div>
                          <div className="sw2-line">
                            {row.hole ? <b>{row.hole}</b> : null}
                            {row.hole && row.dateTime ? <span className="sw2-sep"> · </span> : null}
                            {row.dateTime ? <span>{row.dateTime}</span> : null}
                          </div>
                          {row.games.length || row.statusClass === "s-money" ? (
                            <ul className="sw2-tags" aria-label="Games played">
                              {row.games.map((g) => (
                                <li key={g}>{g}</li>
                              ))}
                              {row.statusClass === "s-money" ? <li className="won">{row.status}</li> : null}
                            </ul>
                          ) : null}
                        </div>
                      ) : (
                      <div className="grow">
                        <div className="t">{row.when}</div>
                        <div className="m">{row.tagsLine}</div>
                        <div className="mt1">
                          <span className={`status ${row.statusClass}`}>
                            {row.status}
                          </span>
                        </div>
                      </div>
                      )}
                      <svg className="chev" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path d="m9 6 6 6-6 6" />
                      </svg>
                    </Link>
                  ))}
                </div>
              );
            })}
        </div>
      </div>
    </TpPlayShell>
  );
}
