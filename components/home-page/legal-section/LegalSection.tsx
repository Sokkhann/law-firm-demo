"use client";

import { useEffect, useRef } from "react";
import type { MouseEvent, PointerEvent } from "react";
import "./legal-section-style.css";

const CONTACT_URL =
  "https://webdemo.giantandro.com/eng-and-associates/contact-us/";

const practiceAreas = [
  {
    title: "Corporate Secretary",
    description:
      "Company records, authorizations, and ongoing corporate support for businesses in Cambodia.",
    icon: (
      <svg viewBox="0 0 48 48">
        <path d="M12 6h18l8 8v28H12V6Zm18 0v8h8M18 20h14M18 26h14M18 34h7" />
        <circle cx="32" cy="34" r="3" />
      </svg>
    ),
  },
  {
    title: "Investment & Corporate",
    description:
      "Counsel for investment and corporate decisions aligned with Cambodian legal frameworks.",
    icon: (
      <svg viewBox="0 0 48 48">
        <path d="M6 42h36M10 42V28h7v14M21 42V20h7v22M32 42V12h7v30M9 19 29 6m0 0h-8m8 0-2 7" />
      </svg>
    ),
  },
  {
    title: "Litigation & Dispute Settlement",
    description:
      "Representation in criminal, civil, and commercial cases at all levels of court in Cambodia.",
    icon: (
      <svg viewBox="0 0 48 48">
        <path d="M24 6v36M14 42h20M10 12h28M10 12 4 27h12l-6-15Zm28 0-6 15h12l-6-15Z" />
      </svg>
    ),
  },
];

// Repeated sets make the loop seamless in both directions.
const COPIES = 5;
const MAIN_COPY = 2;
const SPEED = 40; // pixels per second
const RESUME_DELAY = 2000; // ms of idle time after touch or wheel

const loopedAreas = Array.from({ length: COPIES }, (_, copy) =>
  practiceAreas.map((area) => ({ area, copy })),
).flat();

export default function LegalSection() {
  const copyRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const setWidthRef = useRef(0);
  const suppressClick = useRef(false);
  const drag = useRef<{ x: number; scroll: number; moved: boolean } | null>(
    null,
  );
  const pause = useRef({
    hover: false,
    touch: false,
    focus: false,
    resumeAt: 0,
  });

  // Keep the position inside the middle sets; the jump is invisible.
  const wrap = (x: number) => {
    const set = setWidthRef.current;
    if (!set) return x;
    if (x < set) return x + set;
    if (x >= set * 3) return x - set;
    return x;
  };

  useEffect(() => {
    const scroller = scrollerRef.current;
    const copy = copyRef.current;
    if (!scroller || !copy) return;

    let position = 0;
    let lastWidth = 0;
    let lastTime = performance.now();
    let frame = 0;

    const measure = () => {
      if (scroller.clientWidth === lastWidth) return;
      lastWidth = scroller.clientWidth;

      const cards = scroller.querySelectorAll<HTMLElement>(
        ".legal-section__card",
      );
      const set = cards[practiceAreas.length].offsetLeft - cards[0].offsetLeft;
      setWidthRef.current = set;

      // Start with card 01 just to the right of the left section.
      const stacked = window.matchMedia("(max-width: 900px)").matches;
      const offset = stacked
        ? copy.getBoundingClientRect().left -
          scroller.getBoundingClientRect().left
        : copy.getBoundingClientRect().right -
          scroller.getBoundingClientRect().left +
          32;

      scroller.style.setProperty("--fade-end", `${offset}px`);
      scroller.style.scrollPaddingLeft = `${offset}px`;
      position = set * MAIN_COPY - offset;
      scroller.scrollLeft = position;
    };

    const observer = new ResizeObserver(measure);
    observer.observe(scroller);
    measure();

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const tick = (time: number) => {
      const elapsed = Math.min(time - lastTime, 50);
      lastTime = time;

      const { hover, touch, focus, resumeAt } = pause.current;
      const paused =
        hover ||
        touch ||
        focus ||
        drag.current !== null ||
        time < resumeAt ||
        reducedMotion.matches;

      if (paused) {
        position = scroller.scrollLeft;
      } else {
        // Increasing scrollLeft moves the cards from right to left.
        position = wrap(position + (SPEED * elapsed) / 1000);
        scroller.scrollLeft = position;
      }

      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  const holdFor = (ms: number) => {
    pause.current.resumeAt = Math.max(
      pause.current.resumeAt,
      performance.now() + ms,
    );
  };

  const handleScroll = () => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const current = scroller.scrollLeft;
    const next = wrap(current);
    if (next !== current) {
      scroller.scrollLeft = next;
      if (drag.current) drag.current.scroll += next - current;
    }

    // Wait for swipe momentum to finish before resuming.
    if (performance.now() < pause.current.resumeAt) holdFor(1000);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    suppressClick.current = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;

    drag.current = {
      x: event.clientX,
      scroll: event.currentTarget.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state) return;
    if (event.buttons === 0) {
      drag.current = null;
      return;
    }

    const distance = event.clientX - state.x;
    if (!state.moved) {
      if (Math.abs(distance) < 5) return;
      state.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    event.currentTarget.scrollLeft = state.scroll - distance;
  };

  const endDrag = () => {
    if (drag.current?.moved) suppressClick.current = true;
    drag.current = null;
  };

  // Dragging a card must not open its link.
  const handleClickCapture = (event: MouseEvent) => {
    if (!suppressClick.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClick.current = false;
  };

  return (
    <section className="legal-section" id="about-us">
      <div className="legal-section__copy" ref={copyRef}>
        <p className="legal-section__eyebrow">
          <span /> What we do
        </p>
        <h2>
          Legal excellence,
          <br />
          <em>tailored to you.</em>
        </h2>
        <a
          className="hero-link legal-section__services-button"
          href="/services"
        >
          <span>View all services</span>
          <span className="hero-link-icon" aria-hidden="true">
            <span className="hero-link-arrow">
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
            <span className="hero-link-arrow hero-link-arrow-in">
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </span>
        </a>
      </div>

      <div
        ref={scrollerRef}
        className="legal-section__carousel"
        id="services"
        role="region"
        aria-label="Practice areas"
        tabIndex={0}
        onScroll={handleScroll}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") pause.current.hover = true;
        }}
        onPointerLeave={() => {
          pause.current.hover = false;
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={handleClickCapture}
        onDragStart={(event) => event.preventDefault()}
        onWheel={() => holdFor(RESUME_DELAY)}
        onTouchStart={() => {
          pause.current.touch = true;
        }}
        onTouchEnd={() => {
          pause.current.touch = false;
          holdFor(RESUME_DELAY);
        }}
        onTouchCancel={() => {
          pause.current.touch = false;
          holdFor(RESUME_DELAY);
        }}
        onFocus={(event) => {
          // Pause for keyboard focus only, not mouse clicks.
          pause.current.focus = event.target.matches(":focus-visible");
        }}
        onBlur={() => {
          pause.current.focus = false;
        }}
      >
        <div className="legal-section__track">
          {loopedAreas.map(({ area, copy }) => {
            const isDuplicate = copy !== MAIN_COPY;

            return (
              <a
                className="legal-section__card"
                key={`${copy}-${area.title}`}
                href={CONTACT_URL}
                aria-hidden={isDuplicate}
                tabIndex={isDuplicate ? -1 : undefined}
                draggable={false}
              >
                <span className="legal-section__card-tab" aria-hidden="true">
                  {area.icon}
                </span>
                <div className="legal-section__card-body">
                  <h3>{area.title}</h3>
                  <span className="legal-section__card-description">
                    {area.description}
                  </span>
                  <span className="legal-section__card-cta">
                    Get started today
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}