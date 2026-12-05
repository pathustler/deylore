"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { PERSONAS, type Persona, type ThemeKey } from "../_data/personas";
import { creditFor } from "../_data/photoCredits";

/* ---------- timeline ---------- */

const STEPS = [
  "Reading the reader’s profile",
  "Setting theme, tone and masthead",
  "Choosing the lead story",
  "Curating category news",
  "Setting today’s puzzle",
  "Placing the comic",
  "Edition ready for print",
];
// Start time (ms) of each step within one persona's cycle.
const AT = [0, 1800, 3200, 6600, 9000, 10800, 12800];
const CYCLE = 17500;
const FOCUS_LABELS = ["Headline", "Category news", "Games", "Comic"];

const MASTHEAD: Record<ThemeKey, string> = {
  modern: "font-display font-black tracking-[-0.02em] text-left text-[2.5rem] sm:text-[3rem]",
  broadsheet: "font-fraktur font-normal text-center text-[clamp(1.9rem,3.4vw,3.4rem)]",
  tabloid: "font-tabloid uppercase tracking-[0.01em] text-left text-[2.75rem] sm:text-[3.25rem]",
  vintage: "font-display font-bold italic tracking-[0.04em] text-center text-[2.5rem] sm:text-[3rem]",
  pastel: "font-ui font-light uppercase tracking-[0.3em] text-center text-[2rem] sm:text-[2.5rem]",
  gazette: "font-fell uppercase tracking-[0.1em] text-center text-[2.25rem] sm:text-[2.75rem]",
};
const MAST_RULE: Record<ThemeKey, string> = {
  modern: "border-b-[3px] border-ink",
  broadsheet: "border-b-[6px] border-double border-ink",
  tabloid: "border-b-[6px] border-ink",
  vintage: "border-b-[3px] border-ink",
  pastel: "border-b border-rule-heavy",
  gazette: "border-b-[6px] border-double border-ink",
};

/* ---------- helpers ---------- */

function useTyped(text: string, on: boolean, instant: boolean, cps = 48) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on) {
      setN(0);
      return;
    }
    if (instant) {
      setN(text.length);
      return;
    }
    setN(0);
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setN(i);
      if (i >= text.length) clearInterval(id);
    }, 1000 / cps);
    return () => clearInterval(id);
  }, [text, on, instant, cps]);
  return text.slice(0, n);
}

function Fade({
  delay = 0,
  className = "",
  children,
}: {
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`fade-in ${className}`} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function Skeleton({ lines = 3, label }: { lines?: number; label: string }) {
  return (
    <div aria-hidden>
      <p className="mb-3 font-ui text-xs text-ink-tertiary">{label}</p>
      <div className="flex flex-col gap-3">
        {Array.from({ length: lines }).map((_, i) => (
          <div key={i} className="h-3 bg-wash" style={{ width: `${100 - i * 14}%` }} />
        ))}
      </div>
    </div>
  );
}

function Kicker({ children, accent = false }: { children: React.ReactNode; accent?: boolean }) {
  return (
    <p
      className={`mb-1 font-ui text-xs font-semibold uppercase tracking-[0.08em] ${
        accent ? "text-accent" : "text-ink-secondary"
      }`}
    >
      {children}
    </p>
  );
}

/* ---------- puzzle + comic ---------- */

/** Puzzle grids fill the width of their box; digits and letters scale with it (container query units). */
function PuzzleGrid({ game, instant }: { game: Persona["game"]; instant: boolean }) {
  const rows = game.grid;
  const n = rows[0].length;
  const stagger = (i: number) => (instant ? 0 : i * (n === 9 ? 14 : 45));
  const cell = "puz-cell fade-in flex aspect-square items-center justify-center font-ui font-medium";
  const fs = { fontSize: `${(n === 9 ? 52 : 56) / n}cqw` };
  const wrap = "w-full [container-type:inline-size]";

  if (game.kind === "sudoku") {
    const line = (i: number) => (i === 8 ? "none" : i % 3 === 2 ? "2px solid #1d1d1b" : "1px solid #d4cfc7");
    return (
      <div className={wrap}>
        <div className="grid w-full grid-cols-9 border-2 border-ink">
          {rows.flatMap((r, y) =>
            r.split("").map((ch, x) => (
              <div
                key={`${y}-${x}`}
                className={cell}
                style={{ ...fs, animationDelay: `${stagger(y * 9 + x)}ms`, borderRight: line(x), borderBottom: line(y) }}
              >
                {ch === "." ? "" : ch}
              </div>
            )),
          )}
        </div>
      </div>
    );
  }

  if (game.kind === "crossword") {
    return (
      <div className={wrap}>
        <div className="grid w-full grid-cols-5 border border-ink">
          {rows.flatMap((r, y) =>
            r.split("").map((ch, x) => (
              <div
                key={`${y}-${x}`}
                className={`${cell} border-b border-r border-rule ${ch === "#" ? "bg-ink" : ""}`}
                style={{ ...fs, animationDelay: `${stagger(y * 5 + x)}ms` }}
              >
                {ch === "#" || ch === "." ? "" : ch}
              </div>
            )),
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={wrap}>
      <div className="grid w-full grid-cols-5 gap-[2%]">
        {rows.flatMap((r, y) =>
          r.split("").map((ch, x) => (
            <div
              key={`${y}-${x}`}
              className={`${cell} border border-rule-heavy uppercase`}
              style={{ ...fs, animationDelay: `${stagger(y * 5 + x)}ms` }}
            >
              {ch.trim()}
            </div>
          )),
        )}
      </div>
    </div>
  );
}

/* ---------- the edition sheet ---------- */

const THEME_SHORT: Record<ThemeKey, string> = {
  modern: "Modern editorial",
  broadsheet: "Broadsheet",
  tabloid: "Tabloid",
  vintage: "Vintage",
  pastel: "Pastel",
  gazette: "Fantasy gazette",
};
const NUM_WORD: Record<number, string> = { 4: "Four", 6: "Six", 8: "Eight", 10: "Ten", 12: "Twelve", 16: "Sixteen" };

/** The strip under the masthead: date, edition, and theme/tone as three quiet segments. */
function Dateline({ p }: { p: Persona }) {
  const seg =
    p.theme === "broadsheet"
      ? [
          "Vol. LXXV.…No. 25,431.",
          `${p.city}, Saturday, December 5, 2026.—${NUM_WORD[p.pages] ?? p.pages} Pages.`,
          "One Penny.",
        ]
      : [
          "Saturday, 5 December 2026",
          `${p.city} Edition · ${p.pages} pages`,
          `${THEME_SHORT[p.theme]} · ${p.tone}`,
        ];
  return (
    <div className="dateline mt-1 flex items-center justify-between gap-4 border-y border-ink py-1 uppercase">
      <span className="hidden truncate sm:block">{seg[0]}</span>
      <span className="truncate">{seg[1]}</span>
      <span className="hidden truncate sm:block">{seg[2]}</span>
    </div>
  );
}

const CONTROLLER = (
  <svg viewBox="0 0 52 34" className="h-8 w-12" aria-hidden>
    <path
      d="M12 5h28a7 7 0 0 1 7 6l3 14a5 5 0 0 1-9 3l-4-6H15l-4 6a5 5 0 0 1-9-3l3-14a7 7 0 0 1 7-6z"
      fill="none"
      stroke="#fff"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path d="M16 11v9M11.5 15.5h9" stroke="#fff" strokeWidth="2.5" />
    <circle cx="35" cy="12.5" r="2.2" fill="#fff" />
    <circle cx="40.5" cy="17" r="2.2" fill="#fff" />
  </svg>
);

/** Tabloid masthead: boxed page teasers, a red nameplate band with a centre emblem, and an edition line. */
function TabloidMasthead({ p, paper }: { p: Persona; paper: string }) {
  const split = p.paper.indexOf(" ");
  const left = paper.slice(0, split);
  const right = paper.length > split ? paper.slice(split + 1) : "";
  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        {(p.headline.teasers ?? []).map((t) => (
          <div key={t.page} className="border-2 border-ink bg-paper">
            <p className="px-2 py-1 text-center font-ui text-[0.9rem] font-extrabold leading-[1.1] text-ink">
              {t.a}
              <br />
              <span className="uppercase">{t.b}</span>
            </p>
            <p className="bg-ink text-center font-ui text-[0.65rem] font-bold uppercase leading-4 tracking-[0.08em] text-white">
              Page {t.page}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-1 font-ui text-[0.65rem] font-bold leading-3 text-ink">
        {p.city}’s favourite newspaper since 2026
      </p>
      <div className="grid h-11 grid-cols-[1fr_auto_1fr] items-center overflow-hidden border-y-2 border-ink bg-accent">
        <span className="bugle-title truncate pr-3 text-right text-[1.9rem] leading-none">{left}</span>
        <span className="flex h-full -skew-x-6 items-center bg-ink px-3">{CONTROLLER}</span>
        <span className="bugle-title truncate pl-3 text-left text-[1.9rem] leading-none">{right}</span>
      </div>
      <div className="mt-1 flex justify-between font-ui text-[0.65rem] font-bold uppercase tracking-[0.04em] text-ink">
        <span className="truncate">
          Morning edition · Saturday, 5 December 2026 · {p.pages} pages
        </span>
        <span className="hidden shrink-0 pl-3 sm:inline">{p.tone} · 12 pesos</span>
      </div>
    </div>
  );
}

/** Tabloid front page: one stretched banner word, a full-bleed photo with an overlaid headline, an INSIDE bar. */
function TabloidFront({
  p,
  stage,
  instant,
  title,
}: {
  p: Persona;
  stage: number;
  instant: boolean;
  title: string;
}) {
  const h = p.headline;
  return (
    <div className="flex min-w-0 flex-col lg:h-full lg:min-h-0">
      <div className="h-[5.5rem] shrink-0 overflow-hidden">
        {stage >= 2 && (
          <Fade className="h-full">
            <svg viewBox="0 0 400 100" preserveAspectRatio="none" className="h-full w-full" role="img" aria-label={h.banner}>
              <text
                x="0"
                y="92"
                textLength="400"
                lengthAdjust="spacingAndGlyphs"
                fontSize="112"
                fill="#1d1d1b"
                style={{ fontFamily: "var(--font-tabloid)", textTransform: "uppercase" }}
              >
                {(h.banner ?? "").toUpperCase()}
              </text>
            </svg>
          </Fade>
        )}
      </div>

      <div className="grain relative mt-2 h-72 min-h-0 flex-1 overflow-hidden border-2 border-ink bg-wash lg:h-auto">
        {stage >= 2 && (
          <Fade className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/news/${p.id}-0.jpg`} alt={h.title} className="news-img size-full object-cover object-[50%_35%]" />
          </Fade>
        )}
        <h4 className="bugle-head absolute left-3 top-2 z-10 max-w-[72%] font-ui text-[clamp(1.1rem,2.1vw,1.7rem)] font-black leading-[1.05]">
          {title}
        </h4>
        {stage >= 2 && (
          <div className="absolute -right-10 bottom-5 z-10 w-52 -rotate-[35deg] bg-accent py-1 text-center font-ui text-xs font-black uppercase tracking-[0.12em] text-white">
            Extra edition
          </div>
        )}
      </div>

      <div className="mt-2 flex h-7 min-w-0 shrink-0 items-center overflow-hidden bg-accent px-3 font-ui text-[0.8rem] font-extrabold uppercase text-white">
        {stage >= 3 ? (
          <Fade className="min-w-0 truncate">Inside: {p.category.items.map((i) => i.h).join(" · ")}</Fade>
        ) : (
          <span className="text-white/70">Inside: …</span>
        )}
      </div>
    </div>
  );
}

/** 1900s front page: banner headline, bank heads, one halftone photo, dense justified columns. */
function BroadsheetFront({
  p,
  stage,
  instant,
  title,
  titleDone,
}: {
  p: Persona;
  stage: number;
  instant: boolean;
  title: string;
  titleDone: boolean;
}) {
  const h = p.headline;
  return (
    <div className="flex min-w-0 flex-col lg:h-full lg:min-h-0">
      <div className="h-[6.5rem] shrink-0 overflow-hidden border-b border-ink pb-2 text-center">
        {stage >= 2 ? (
          <h4 className="hl-lead text-[clamp(1.2rem,2.3vw,2rem)] font-bold uppercase italic leading-[1.1]">{title}</h4>
        ) : (
          <p className="font-ui text-xs text-ink-tertiary">Setting the banner headline…</p>
        )}
      </div>

      <div className="grid min-h-0 flex-1 gap-x-4 gap-y-6 pt-3 lg:grid-cols-[1fr_1.9fr_1fr]">
        {/* Left: bank heads */}
        <div className="min-h-[18rem] min-w-0 overflow-hidden border-rule lg:min-h-0 lg:border-r lg:pr-4">
          {stage >= 3 ? (
            p.category.items.map((it, i) => (
              <Fade key={it.h} delay={instant ? 0 : i * 600} className="border-b border-rule py-1.5 text-center last:border-b-0 first:pt-0">
                <h5 className="hl-cat text-[0.9rem] font-bold uppercase leading-[1.15]">{it.h}</h5>
                <p className="mt-0.5 line-clamp-1 text-justify text-[0.75rem] leading-[1.35]">{it.b}</p>
              </Fade>
            ))
          ) : (
            <p className="font-ui text-xs text-ink-tertiary">Setting the bank heads…</p>
          )}
        </div>

        {/* Centre: halftone photograph and caption */}
        <div className="flex min-h-[18rem] min-w-0 flex-col lg:min-h-0">
          <div className="grain relative min-h-0 flex-1 bg-wash">
            {stage >= 2 && (
              <Fade className="absolute inset-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/news/${p.id}-0.jpg`} alt={h.title} className="news-img size-full object-cover" />
              </Fade>
            )}
          </div>
          <p className="mt-2 h-10 overflow-hidden text-center text-[0.95rem] italic leading-[1.2]">
            {titleDone && <Fade>{h.caption ?? h.deck}</Fade>}
          </p>
        </div>

        {/* Right: decks and a dense column of text */}
        <div className="min-h-[18rem] min-w-0 overflow-hidden border-rule lg:min-h-0 lg:border-l lg:pl-4">
          {titleDone && (
            <Fade>
              {(h.decks ?? []).map((d) => (
                <p key={d} className="hl-cat border-b border-rule py-1 text-center text-[0.85rem] font-bold leading-[1.15]">
                  {d}
                </p>
              ))}
              {(h.body ?? [h.deck]).map((t, i) => (
                <p key={i} className="mt-2 text-justify text-[0.75rem] leading-[1.35] [hyphens:auto]" style={{ textIndent: i ? "1em" : 0 }}>
                  {t}
                </p>
              ))}
            </Fade>
          )}
        </div>
      </div>
    </div>
  );
}

/** Fantasy-gazette stories that run supplied black-and-white video instead of a still. */
const VIDEOS: Record<string, Record<number, string>> = { sophie: { 0: "kelp", 2: "formula" } };

function NewsMedia({ p, n, ext, alt, className }: { p: Persona; n: number; ext: string; alt: string; className: string }) {
  const video = VIDEOS[p.id]?.[n];
  if (video && p.theme === "gazette") {
    return (
      <video
        src={`/news/${video}.mp4`}
        aria-label={alt}
        className={className}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/news/${p.id}-${n}.${ext}`} alt={alt} className={className} />;
}

function Sheet({ p, stage, instant }: { p: Persona; stage: number; instant: boolean }) {
  const paper = useTyped(p.paper, stage >= 1, instant, 22);
  const kicker = useTyped(p.headline.kicker, stage >= 2, instant, 40);
  const title = useTyped(p.headline.title, stage >= 2, instant, 55);
  const titleDone = title === p.headline.title;
  const mast = MASTHEAD[p.theme];
  // The fantasy gazette uses animated GIFs ("moving photographs"); every other theme uses stills.
  const ext = p.theme === "gazette" ? "gif" : "jpg";

  return (
    <div className={`sheet-grain theme-${p.theme} relative min-w-0 overflow-x-clip border border-rule lg:flex lg:h-full lg:flex-col`}>
      {/* Folio bar: progress through the build */}
      <div className="flex h-10 items-center justify-between gap-4 border-b border-rule bg-wash px-4 font-ui text-xs font-semibold uppercase tracking-[0.08em] text-ink-secondary">
        <span className="hidden shrink-0 whitespace-nowrap sm:inline">Sample edition</span>
        <span className="min-w-0 flex-1 truncate whitespace-nowrap text-center" aria-live="polite">
          {stage >= 6 ? `Ready for ${p.first} · ${p.pages} pages · ${p.delivery}` : STEPS[stage]}
        </span>
        <span className="shrink-0 whitespace-nowrap tabular-nums">
          {Math.min(stage + 1, 7)} / 7
        </span>
      </div>
      <div className="h-px bg-rule">
        <div
          className="build-progress h-px bg-ink"
          style={{ animationDuration: `${CYCLE}ms` }}
        />
      </div>

      {/* Every frame below has a fixed size; content only fills it, never resizes it. */}
      <div
        className={`sheet-zoom p-4 sm:p-6 lg:grid lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,1fr)] lg:gap-y-6 lg:overflow-hidden lg:py-3 ${
          p.theme === "tabloid" ? "lg:grid-rows-[9.5rem_24rem_auto]" : "lg:grid-rows-[7.25rem_26rem_auto]"
        }`}
      >
        {/* Masthead */}
        <div className={`relative overflow-hidden pb-2 lg:h-full ${p.theme === "tabloid" ? "h-[10.5rem]" : "h-[8rem]"} ${MAST_RULE[p.theme]}`}>
          {stage >= 1 ? (
            <>
              {p.theme === "tabloid" ? (
                <TabloidMasthead p={p} paper={paper} />
              ) : (
                <>
              {p.theme === "broadsheet" && (
                <>
                  <div className="absolute left-0 top-0 hidden w-32 border border-ink p-1 text-center font-display text-[0.7rem] font-bold leading-[1.15] xl:block">
                    “Facts Before Opinion, Every Morning.”
                  </div>
                  <div className="absolute right-0 top-0 hidden w-32 border border-ink p-1 text-center font-display text-[0.65rem] leading-[1.15] xl:block">
                    <span className="font-bold uppercase">The Weather.</span> Unsettled; showers at times; cooler by night.
                  </div>
                </>
              )}
              <h3 className={`h-[4rem] overflow-hidden whitespace-nowrap leading-[4rem] ${mast}`}>
                {paper}
                {paper !== p.paper && <span className="ml-1 inline-block h-[0.8em] w-px bg-ink align-baseline" />}
              </h3>
              <Dateline p={p} />
                </>
              )}
            </>
          ) : (
            <Skeleton lines={2} label={`Reading ${p.first}’s settings…`} />
          )}
        </div>

        {/* Front page */}
        {p.theme === "broadsheet" ? (
          <BroadsheetFront p={p} stage={stage} instant={instant} title={title} titleDone={titleDone} />
        ) : p.theme === "tabloid" ? (
          <TabloidFront p={p} stage={stage} instant={instant} title={title} />
        ) : (
        <div className="grid gap-x-6 gap-y-6 pt-6 md:grid-cols-3 lg:min-h-0 lg:grid-rows-[minmax(0,1fr)] lg:pt-0">
          {/* Lead: image fills the top, text sits in a fixed block beneath */}
          <article className="flex h-[30rem] flex-col md:col-span-2 lg:h-full lg:min-h-0">
            <div className="grain relative min-h-0 flex-1 bg-wash">
              {stage >= 2 ? (
                <Fade className="absolute inset-0">
                  <NewsMedia
                    p={p}
                    n={0}
                    ext={ext}
                    alt={p.headline.title}
                    className="news-img size-full object-cover object-[50%_60%]"
                  />
                </Fade>
              ) : (
                <p className="p-3 font-ui text-xs text-ink-tertiary">Waiting for the lead story…</p>
              )}
            </div>
            <div className="h-[11rem] shrink-0 overflow-hidden pt-3 sm:h-[12.5rem] lg:h-[10.5rem] xl:h-[9.25rem]">
              {stage >= 2 && (
                <>
                  <Kicker accent>{kicker}</Kicker>
                  <h4 className="hl-lead h-[5.25rem] overflow-hidden font-display text-[1.75rem] font-black leading-[1.1] tracking-[-0.015em] sm:h-[5.75rem] sm:text-[2rem] lg:text-[1.75rem] xl:h-[3.9rem]">
                    {title}
                  </h4>
                  {titleDone && (
                    <Fade>
                      <p className="mt-1 line-clamp-3 font-body text-base italic leading-[1.4] xl:line-clamp-2">
                        {p.headline.deck}
                      </p>
                    </Fade>
                  )}
                </>
              )}
            </div>
          </article>

          {/* Category news: header + three equal fixed rows */}
          <div className="grid h-[24rem] grid-rows-[1.75rem_repeat(4,minmax(0,1fr))] md:border-l md:border-rule md:pl-6 lg:h-full lg:min-h-0">
            <h4 className="font-ui text-xs font-bold uppercase tracking-[0.1em] text-ink">
              {stage >= 3 ? p.category.section : "Category news"}
            </h4>
            {[0, 1, 2, 3].map((i) => {
              const it = p.category.items[i];
              const thumb = i < 3; // the fourth story runs as a text-only brief
              return (
                <div
                  key={i}
                  className={`grid min-h-0 gap-x-3 overflow-hidden border-t border-rule py-2 ${thumb ? "grid-cols-[minmax(0,1fr)_4rem]" : "grid-cols-1"}`}
                >
                  {stage >= 3 ? (
                    <>
                      <Fade delay={instant ? 0 : i * 600} className="min-w-0">
                        <h5 className={`hl-cat line-clamp-2 font-display font-semibold leading-[1.25] ${thumb ? "text-lg" : "text-base"}`}>{it.h}</h5>
                        <p className="mt-1 line-clamp-1 font-body text-[0.9375rem] leading-[1.5] text-ink-secondary">{it.b}</p>
                      </Fade>
                      {thumb && (
                        <Fade delay={instant ? 0 : i * 600} className="grain relative size-16">
                          <NewsMedia p={p} n={i + 1} ext={ext} alt={it.h} className="news-img size-full object-cover" />
                        </Fade>
                      )}
                    </>
                  ) : (
                    <>
                      <div className="flex flex-col gap-2" aria-hidden>
                        <div className="h-3 w-full bg-wash" />
                        <div className="h-3 w-2/3 bg-wash" />
                      </div>
                      {thumb && <div className="size-16 bg-wash" aria-hidden />}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        )}

        {/* Puzzle + comic: fixed-height bottom row */}
        <div className="grid gap-x-6 gap-y-6 band-rule border-t-2 border-rule-heavy pt-6 md:grid-cols-3">
          <div className="puzzle-box border border-rule p-4">
            {stage >= 4 ? (
              <>
                <h4 className="sec-title text-center font-display text-2xl font-bold leading-[1.2] tracking-[-0.01em]">
                  {p.game.title}
                  </h4>
                <p className="mb-4 mt-1 text-center font-ui text-sm text-ink-secondary">{p.game.sub}</p>
                <div>
                  <PuzzleGrid game={p.game} instant={instant} />
                </div>
              </>
            ) : (
              <Skeleton lines={3} label="Setting the puzzle…" />
            )}
          </div>

          <div className="md:col-span-2">
            <div className="mb-4 h-[4.25rem]">
              {stage >= 5 ? (
                <Fade>
                  <h4 className="sec-title font-display text-2xl font-bold leading-[1.2] tracking-[-0.01em]">Comic: {p.comic.title}</h4>
                  <p className="mt-1 font-ui text-sm text-ink-secondary">{p.comic.sub}</p>
                </Fade>
              ) : (
                <div className="flex flex-col gap-3 pt-2" aria-hidden>
                  <div className="h-5 w-1/2 bg-wash" />
                  <div className="h-3 w-3/4 bg-wash" />
                </div>
              )}
            </div>
            {stage >= 5 ? (
              /* An eight-panel comic page: two wide panels, then two rows of three. */
              <div className="comic-frame grain relative grid grid-cols-6 grid-rows-[10rem_8rem_8rem] gap-[3px] border-2 border-ink bg-ink">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className={`relative min-h-0 overflow-hidden bg-wash ${i < 2 ? "col-span-3" : "col-span-2"}`}>
                    <Fade delay={instant ? 0 : i * 380} className="absolute inset-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`/comics/${p.id}-${i + 1}.${ext}`}
                        alt={`${p.comic.title}, panel ${i + 1}`}
                        className="comic-img size-full object-cover object-[50%_30%]"
                      />
                    </Fade>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex h-[calc(26rem+10px)] items-center justify-center border border-rule bg-wash">
                <p className="font-ui text-xs text-ink-tertiary">Loading the comic…</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- the profile sidebar ---------- */

function Sidebar({
  p,
  stage,
  idx,
  onPick,
}: {
  p: Persona;
  stage: number;
  idx: number;
  onPick: (i: number) => void;
}) {
  // During step 0, sweep through the tags as the profile is "read".
  const [scan, setScan] = useState(-1);
  useEffect(() => {
    if (stage !== 0) {
      setScan(-1);
      return;
    }
    let i = 0;
    setScan(0);
    const id = setInterval(() => {
      i += 1;
      setScan(i);
      if (i >= p.tags.length) clearInterval(id);
    }, 300);
    return () => clearInterval(id);
  }, [stage, p.id, p.tags.length]);

  const activeFocus = stage >= 2 && stage <= 5 ? stage - 2 : -1;
  const lit = new Set<number>();
  if (stage === 0 && scan >= 0) lit.add(scan);
  if (activeFocus >= 0) p.focus[activeFocus].uses.forEach((u) => lit.add(u));

  return (
    <aside className="flex flex-col border border-rule bg-wash p-5 lg:h-full lg:overflow-y-auto" aria-label="Example reader">
      <p className="font-ui text-xs font-bold uppercase tracking-[0.1em] text-ink">Edition for</p>

      <div key={p.id} className="fade-in mt-3 flex gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/avatars/${p.id}.png`}
          alt={`Portrait of ${p.first}`}
          width={80}
          height={80}
          className="size-20 shrink-0 rounded-2xl border border-rule-heavy bg-wash object-cover"
        />
        <div className="min-w-0">
          <h3 className="font-display text-xl font-semibold leading-[1.25]">{p.name}</h3>
          <p className="mt-1 font-ui text-sm text-ink-secondary">
            {p.age} · {p.location}
          </p>
        </div>
      </div>

      <p key={`${p.id}-bio`} className="fade-in mt-3 font-body text-[0.9375rem] leading-[1.5]">
        {p.bio}
      </p>

      <h4 className="mt-4 font-ui text-xs font-semibold uppercase tracking-[0.08em] text-ink-secondary">Interests</h4>
      <ul className="mt-2 flex flex-wrap gap-1">
        {p.tags.map((t, i) => (
          <li
            key={t}
            className={`border px-2 py-1 font-ui text-xs transition-colors duration-150 ${
              lit.has(i) ? "border-ink bg-ink text-paper" : "border-rule-heavy text-ink-secondary"
            }`}
          >
            {t}
          </li>
        ))}
      </ul>

      <h4 className="mt-4 font-ui text-xs font-semibold uppercase tracking-[0.08em] text-ink-secondary">Top focus</h4>
      <ol className="mt-2 flex flex-col">
        {FOCUS_LABELS.map((label, i) => {
          const done = stage - 2 > i;
          const active = activeFocus === i;
          return (
            <li
              key={label}
              className={`flex gap-3 border-l-2 py-1 pl-3 font-ui text-sm transition-colors duration-150 ${
                active ? "border-ink bg-highlight text-ink" : done ? "border-transparent text-ink" : "border-transparent text-ink-tertiary"
              }`}
            >
              <span className="w-4 tabular-nums">{i + 1}</span>
              <span>
                <span className="block text-xs uppercase tracking-[0.06em] text-ink-secondary">{label}</span>
                {p.focus[i].value}
              </span>
            </li>
          );
        })}
      </ol>

      <div className="mt-4 border-t border-rule-heavy pt-3 lg:mt-auto">
        <p className="mb-1 font-ui text-xs font-semibold uppercase tracking-[0.08em] text-ink-secondary">
          Try another reader
        </p>
        <div className="grid grid-cols-3 gap-x-2">
          {PERSONAS.map((x, i) => (
            <button
              key={x.id}
              type="button"
              onClick={() => onPick(i)}
              aria-current={i === idx}
              className={`h-9 cursor-pointer border-b-2 text-left font-ui text-sm font-medium transition-colors duration-150 ${
                i === idx ? "border-ink text-ink" : "border-transparent text-ink-secondary hover:text-ink"
              }`}
            >
              {x.first}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}

/* ---------- fold transition between editions ---------- */

/**
 * Page turn: the outgoing edition's lower half swings up over the centre crease. Its back side is the
 * upper half of the NEXT edition, so as the page lands the new front page is already there, while the
 * live (already building) next edition is revealed underneath the lifted half. No fade, no slide.
 */
function FoldOverlay({ prev, next }: { prev: Persona; next: Persona }) {
  // A copy of a sheet, clipped to its top or bottom half by sitting at the top/bottom of a 200%-tall box.
  const copy = (who: Persona, stage: number, side: "t" | "b") => (
    <div className={`absolute left-0 h-[200%] w-full ${side === "t" ? "top-0" : "bottom-0"}`}>
      <Sheet p={who} stage={stage} instant />
    </div>
  );
  return (
    <div className="fold-overlay pointer-events-none absolute inset-0 z-20" aria-hidden>
      {/* The old upper half stays put until the turning page lands on it. */}
      <div className="absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-paper">{copy(prev, 6, "t")}</div>
      <div className="fold-bottom absolute inset-x-0 bottom-0 h-1/2">
        <div className="fold-face fold-front overflow-hidden bg-paper">
          {copy(prev, 6, "b")}
          <div className="fold-shade fold-shade-front" />
        </div>
        <div className="fold-face fold-back overflow-hidden bg-paper">
          {copy(next, 0, "t")}
          <div className="fold-shade fold-shade-back" />
        </div>
      </div>
    </div>
  );
}

/* ---------- orchestrator ---------- */

export default function EditionDemo() {
  const [idx, setIdx] = useState(0);
  const [stage, setStage] = useState(0);
  const [run, setRun] = useState(0);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const root = useRef<HTMLElement>(null);
  const [fold, setFold] = useState<Persona | null>(null);
  const prevIdx = useRef(0);
  const foldTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const next = () => {
      setIdx((i) => (i + 1) % PERSONAS.length);
      setStage(0);
    };
    if (reduced) {
      setStage(6);
      const t = setTimeout(next, 9000);
      return () => clearTimeout(t);
    }
    setStage(0);
    const ids = AT.slice(1).map((ms, i) => setTimeout(() => setStage(i + 1), ms));
    ids.push(setTimeout(next, CYCLE));
    return () => ids.forEach(clearTimeout);
  }, [idx, run, visible, reduced]);

  // When the reader changes, fold the outgoing edition away (set before paint so the new one never flashes).
  useLayoutEffect(() => {
    if (prevIdx.current === idx) return;
    const old = PERSONAS[prevIdx.current];
    prevIdx.current = idx;
    if (reduced) return;
    clearTimeout(foldTimer.current);
    setFold(old);
    foldTimer.current = setTimeout(() => setFold(null), 600);
  }, [idx, reduced]);

  useEffect(() => () => clearTimeout(foldTimer.current), []);

  const pick = useCallback((i: number) => {
    setIdx(i);
    setStage(0);
    setRun((r) => r + 1);
  }, []);

  const p = PERSONAS[idx];

  return (
    <section
      id="builder"
      ref={root}
      className="grid scroll-mt-12 gap-x-6 gap-y-8 lg:h-[clamp(40rem,calc(100svh-5rem),52rem)] lg:grid-cols-[minmax(0,1fr)_24rem] lg:grid-rows-[minmax(0,1fr)]"
    >
      <div className="relative order-2 min-h-0 lg:order-1 lg:mx-auto lg:h-full lg:w-[90%]">
        <Sheet key={`${p.id}-${run}`} p={p} stage={stage} instant={reduced} />
        {fold && <FoldOverlay key={fold.id} prev={fold} next={p} />}
      </div>
      <div className="order-1 min-h-0 lg:order-2 lg:h-full">
        <Sidebar p={p} stage={stage} idx={idx} onPick={pick} />
      </div>
    </section>
  );
}
