import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";

import { CV } from "../../content/profile";
import { buildTunnel } from "../../content/tunnel";
import { useContent } from "../../lib/content";
import { useReducedMotion } from "../../lib/useReducedMotion";
import "../../styles/stack.css";
import LiveBadge from "../home/LiveBadge";
import Icon from "../Icons";
import { FeaturedFace } from "./faces";
import InsideDialog from "./InsideDialog";

/* The first screen of the home page on a phone: the same seven cards as the
 * tunnel, one under the other. Each card is pinned a little below the one before
 * it, so as you scroll the next card slides up and covers the last, which shrinks
 * and dims a little as it goes. There is no 3D, so there is nothing for a phone
 * to run out of memory on, and every card is plain text you can read.
 *
 * The scroll effect is one number per card, --p, saying how much of that card
 * the next one has covered. The stylesheet turns it into the shrink and the dim. */

/* The width the miniature page on each card is drawn at (see tunnel.css). It is
   scaled down to fit the card. */
const FACE_WIDTH = 600;

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

export default function CardStack() {
  const reduced = useReducedMotion();
  const content = useContent();
  const data = useMemo(() => buildTunnel(content), [content]);
  const cards = data.cards;
  const N = cards.length;

  const [open, setOpen] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  /* Fit the miniature page to the width of its card, before the first paint so
     it never shows at the wrong size. */
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const fit = () => {
      const art = list.querySelector<HTMLElement>(".cs-art");
      const width = art ? art.clientWidth : list.clientWidth;
      if (width > 0) list.style.setProperty("--s", String(width / FACE_WIDTH));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(list);
    return () => ro.disconnect();
  }, [N]);

  /* How much of each card the next one has covered. Only while the stack is on
     screen, and at most once a frame. */
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const els = Array.from(list.querySelectorAll<HTMLElement>(".cs-card"));
    let raf = 0;
    let visible = true;

    const update = () => {
      raf = 0;
      if (!visible) return;
      els.forEach((el, i) => {
        const next = els[i + 1];
        if (!next || reduced) {
          el.style.setProperty("--p", "0");
          return;
        }
        const a = el.getBoundingClientRect();
        const b = next.getBoundingClientRect();
        el.style.setProperty("--p", clamp((a.bottom - b.top) / a.height, 0, 1).toFixed(3));
      });
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry?.isIntersecting ?? true;
        if (visible) schedule();
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(list);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced, N]);

  const active = (open !== null ? cards[open] : undefined) ?? cards[0];
  if (!active) return null;

  return (
    <section id="home" className="cs" data-still={reduced ? "true" : undefined} aria-labelledby="cs-heading">
      <h1 id="cs-heading" className="sr-only">
        Animesh Samal, Analyst, AI &amp; Data at Deloitte. Machine learning, data engineering and DevOps
      </h1>

      <div className="cs-live">
        <LiveBadge />
      </div>

      <div className="cs-list" ref={listRef}>
        {cards.map((c, i) => (
          <article key={c.id} className="cs-card" style={{ "--i": i } as CSSProperties} aria-labelledby={`cs-t-${c.id}`}>
            {/* The picture of the card. Its words are in the text below and in the
                detail panel, so it is hidden from screen readers. */}
            <div className="cs-art" aria-hidden="true">
              <div className="tn-card tn-feat cs-face" data-face={c.face} data-tone={c.tone % 4}>
                <FeaturedFace card={c} data={data} />
              </div>
            </div>

            <div className="cs-meta">
              <p className="cs-count mono">
                <span>
                  {String(i + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
                </span>
                <span>{c.kind}</span>
              </p>
              <h2 id={`cs-t-${c.id}`} className="cs-title">
                {c.name}
              </h2>
              <p className="cs-say">{c.say}</p>
              <button type="button" className="cs-step" onClick={() => setOpen(i)}>
                Step inside
                <Icon name="arrow-right" size={14} />
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="cs-foot">
        <a href={CV} download className="cs-cv">
          <Icon name="download" size={14} />
          Download CV
        </a>
        <Link className="cs-skip" to="/#about">
          Skip to the short version
        </Link>
      </div>

      <InsideDialog card={active} open={open !== null} onClose={() => setOpen(null)} />
    </section>
  );
}
