"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icons } from "@/components/icons";
import { AppShell } from "@/components/layout/AppShell";

type GameId = "hio" | "ctp" | "lp" | "ai";

const GAME_META: Record<GameId, { code: string; title: string; price: number }> = {
  hio: { code: "H1", title: "Hole in One", price: 0 },
  ctp: { code: "CP", title: "Closest to Pin", price: 10 },
  lp: { code: "LP", title: "Longest Putt", price: 10 },
  ai: { code: "AI", title: "AI Coaching", price: 2 },
};

type PlayScreenProps = {
  initialSelected?: GameId[];
  courseSheet?: boolean;
};

export function PlayScreen({ initialSelected = ["hio"], courseSheet = false }: PlayScreenProps) {
  const router = useRouter();
  const [selected, setSelected] = useState<GameId[]>(initialSelected);
  const [entry, setEntry] = useState(20);
  const [sheetOpen, setSheetOpen] = useState(courseSheet);

  const hioOn = selected.includes("hio");
  const total = useMemo(() => {
    return selected.reduce((sum, id) => sum + (id === "hio" ? entry : GAME_META[id].price), 0);
  }, [selected, entry]);

  const toggle = (id: GameId) => {
    setSelected((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  };

  const checkoutHref = "/checkout";

  return (
    <AppShell
      tab="play"
      playActive
      showTabs={false}
      action={
        sheetOpen ? null : (
          <div className="action totalbar">
            <div className="sum">
              <div className="l">{selected.length ? `${selected.length} game${selected.length > 1 ? "s" : ""} · total` : "No games selected"}</div>
              <div className="v">
                <span className="num">${total}</span>
                {selected.length ? (
                  <span className="codes">
                    {selected.map((id) => (
                      <span key={id} className="code" title={GAME_META[id].title}>
                        {GAME_META[id].code}
                      </span>
                    ))}
                  </span>
                ) : null}
              </div>
            </div>
            {selected.length ? (
              <Link className="btn btn-cta" href={checkoutHref}>
                Enter Contest <Icons.arrow size={18} />
              </Link>
            ) : (
              <span className="btn" aria-disabled="true" style={{ width: "auto", padding: "0 22px" }}>
                Enter Contest
              </span>
            )}
          </div>
        )
      }
      overlay={
        <AnimatePresence>
          {sheetOpen ? (
            <>
              <motion.button
                type="button"
                className="scrim"
                aria-label="Close course picker"
                onClick={() => {
                  setSheetOpen(false);
                  if (courseSheet) router.push("/play");
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />
              <motion.div
                className="sheet"
                role="dialog"
                aria-label="Choose your course"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 40, opacity: 0 }}
              >
                <div className="grab" />
                <div className="flex between">
                  <h2>Choose your course</h2>
                  <button
                    className="burger"
                    type="button"
                    aria-label="Close"
                    onClick={() => {
                      setSheetOpen(false);
                      if (courseSheet) router.push("/play");
                    }}
                  >
                    <Icons.close size={20} />
                  </button>
                </div>
                <button
                  type="button"
                  className="item mt4 sheet-default"
                  style={{ borderRadius: "var(--r-lg)", width: "100%" }}
                  onClick={() => {
                    setSheetOpen(false);
                    router.push("/play");
                  }}
                >
                  <div className="grow">
                    <div className="t">Glen Eagle Golf Club</div>
                    <div className="m">Bolton, Ontario</div>
                  </div>
                  <span className="badge" style={{ background: "var(--brand)", color: "#fff" }}>
                    Default
                  </span>
                </button>
                <div
                  className="item mt2"
                  style={{
                    border: "1.5px dashed var(--line-strong)",
                    borderRadius: "var(--r-lg)",
                    color: "var(--text-3)",
                    fontWeight: 600,
                  }}
                >
                  Others coming soon
                </div>
              </motion.div>
            </>
          ) : null}
        </AnimatePresence>
      }
    >
      <div className="play-fit">
      <div className="course">
        <span className="flag">
          <Icons.flag />
        </span>
        <div className="course-copy">
          <div className="label" style={{ color: "var(--brand-hi)" }}>
            Playing at · Hole 7 · Par 3
          </div>
          <div className="course-name">Glen Eagle Golf Club</div>
        </div>
        <Link className="btn btn-2 btn-sm" href="/play-course">
          Change
        </Link>
      </div>
      <div className="ph">
        <div className="steps">
          <i className="on" />
          <i />
          <span>Step 1 of 2</span>
        </div>
        <h1>
          Select your <span className="ac">games</span>
        </h1>
        <p>One swing counts for every game you play.</p>
      </div>
      <div className="px play-games">
        <div
          className={`game${hioOn ? " sel" : ""}`}
          role="checkbox"
          aria-checked={hioOn}
          aria-label="Hole in One"
          tabIndex={0}
          onClick={() => toggle("hio")}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              toggle("hio");
            }
          }}
        >
          <div className="row hio">
            <img className="th" src="/assets/hero-greentheme.jpg" alt="" />
            <div style={{ flex: 1, minWidth: 0 }}>
              <span className="badge b-money">Jackpot · up to $1M</span>
              <div className="t big">Hole in One</div>
              <div className="m">
                An ace pays <b style={{ color: "var(--text)" }}>400×</b> your entry. $20 to $2,500.
              </div>
            </div>
            <span className="add" aria-hidden="true">
              {hioOn ? <Icons.check /> : <Icons.plus />}
            </span>
          </div>
          {hioOn ? (
            <>
              <div className="payout">
                <span>
                  <Icons.trophy size={18} /> Potential payout
                </span>
                <b className="num">${(entry * 400).toLocaleString("en-US")}</b>
              </div>
              <div className="entryrow" onClick={(event) => event.stopPropagation()}>
                <span className="el">Entry</span>
                <button type="button" aria-label="Decrease entry" onClick={() => setEntry((value) => Math.max(20, value - 5))}>
                  <Icons.minus />
                </button>
                <div className="amt num">
                  <i>$</i>
                  {entry}
                </div>
                <button type="button" aria-label="Increase entry" onClick={() => setEntry((value) => Math.min(2500, value + 5))}>
                  <Icons.plus />
                </button>
              </div>
              <div className="minmax">
                <span>Min $20</span>
                <span>Max $2,500</span>
              </div>
            </>
          ) : null}
        </div>

        {(
          [
            {
              id: "ctp" as const,
              image: "/assets/game-closest-to-pin.jpg",
              title: "Closest to Pin",
              price: "$10",
              copy: "Closest ball to the pin wins the daily pool.",
              pool: true,
            },
            {
              id: "lp" as const,
              image: "/assets/game-longest-putt.jpg",
              title: "Longest Putt",
              price: "$10",
              copy: "Longest putt wins the daily pool.",
              pool: true,
            },
            {
              id: "ai" as const,
              image: "/assets/game-ai-coaching.jpg",
              title: "AI Coaching",
              price: "+$2",
              copy: "Swing score, tips & drills for each swing.",
              pool: false,
            },
          ] as const
        ).map((game) => {
          const on = selected.includes(game.id);
          return (
            <div
              key={game.id}
              className={`game${on ? " sel" : ""}`}
              role="checkbox"
              aria-checked={on}
              aria-label={game.title}
              tabIndex={0}
              onClick={() => toggle(game.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  toggle(game.id);
                }
              }}
            >
              <div className="row">
                <img className="th" src={game.image} alt="" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="flex gap2">
                    <span className="t">{game.title}</span>
                    <span className="badge b-price">{game.price}</span>
                  </div>
                  <div className="m">{game.copy}</div>
                  {game.pool ? <div className="label lbl">Daily pool</div> : null}
                </div>
                <span className="add" aria-hidden="true">
                  {on ? <Icons.check /> : <Icons.plus />}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      </div>
    </AppShell>
  );
}
