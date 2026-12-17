"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import "./service-section-overview-style.css";

const INTERVAL = 5000; // ms each slide stays on screen

const slides = [
  {
    title: "Legal strategy,",
    highlight: "counsel and execution.",
    description:
      "We counsel, we represent, and we document, with urgency, priority, and focus.",
    image:
      "/homepage-image/execute-case.jpg",
    alt: "Lawyers reviewing documents together in a meeting room",
  },
  {
    title: "Work with experienced counsel",
    highlight: "in Cambodia.",
    description:
      "Our professional team offers depth of legal expertise, efficiency, and high-quality work.",
    image:
      "/homepage-image/professional-team.jpg",
    alt: "Legal books and courtroom setting",
  },
];

export default function ServiceOverviewSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // People who prefer reduced motion get manual control only.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const next = () => setActive((current) => (current + 1) % slides.length);

  const classes = [
    "service-overview",
    paused ? "service-overview--paused" : "",
    reducedMotion ? "service-overview--manual" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      className={classes}
      style={{ "--interval": `${INTERVAL}ms` } as CSSProperties}
      aria-roledescription="carousel"
      aria-label="Service overview"
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="service-overview__media">
        {slides.map((slide, index) => (
          <Image
            key={slide.image}
            className={`service-overview__image${
              index === active ? " is-active" : ""
            }`}
            src={slide.image}
            alt={slide.alt}
            fill
            unoptimized
            sizes="(max-width: 900px) 92vw, 50vw"
            priority={index === 0}
            aria-hidden={index !== active}
          />
        ))}

        <div className="service-overview__nav">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              className="service-overview__dot"
              aria-label={`Show slide ${index + 1}: ${slide.title} ${slide.highlight}`}
              aria-current={index === active}
              onClick={() => setActive(index)}
            >
              <span className="service-overview__bar">
                {index === active && (
                  <span
                    className="service-overview__fill"
                    onAnimationEnd={next}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="service-overview__content">
        <div className="service-overview__slides" aria-live="off">
          {slides.map((slide, index) => (
            <div
              key={slide.title}
              className={`service-overview__slide${
                index === active ? " is-active" : ""
              }`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
              aria-hidden={index !== active}
            >
              <h2>
                {slide.title} <em>{slide.highlight}</em>
              </h2>
              <p>{slide.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}