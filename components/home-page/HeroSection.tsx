"use client";

import { useEffect, useState, type CSSProperties } from "react";
import "./hero-section-style.css";

type HeroSlide = {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  secondaryDescription: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
};

const heroSlides: HeroSlide[] = [
  {
    eyebrow: "Eng & Associates",
    title: "Legal Insight, Business Confidence.",
    accent: "Trusted Representation.",
    description:
      "ENG & ASSOCIATES LAW OFFICE (E&A) is a Cambodia-based law firm specializing in Corporate Law and Litigation.",
    secondaryDescription:
      "We provide comprehensive legal services to businesses, investors, entrepreneurs, organizations, and individuals, combining legal expertise with practical understanding of our clients’ needs.",
    image: "/homepage-image/hero1.jpg",
    imageAlt: "Law office and city architecture",
    ctaLabel: "Get Started Today",
    ctaHref: "/contact",
  },
  {
    eyebrow: "OUR SERVICE",
    title: "Protecting Your Interests.",
    accent: "Moving Forward with Confidence.",
    description:
      "Our practice encompasses corporate and commercial advisory, business transactions, regulatory compliance, civil and commercial litigation, and criminal proceedings.",
    secondaryDescription:
      "We deliver practical legal guidance to help businesses and individuals navigate complex legal matters with confidence.",
    image: "/homepage-image/hero2.jpg",
    imageAlt: "Business team reviewing a legal document",
    ctaLabel: "View Our Services",
    ctaHref: "/services",
  },
  {
    eyebrow: "EXPERTISE",
    title: "Our Commitment.",
    accent: "Your Interests, Our Priority.",
    description:
      "Whether advising on business matters, protecting commercial interests, or representing clients in legal disputes, we are committed to delivering effective legal solutions.",
    secondaryDescription:
      "With professionalism, integrity, and dedication, we put our clients' interests at the center of everything we do.",
    image: "/homepage-image/hero3.jpg",
    imageAlt: "Legal books and courtroom setting",
    ctaLabel: "View Our Expertise",
    ctaHref: "/expertise",
  },
];


const SLIDE_DURATION = 6500;
const step = (i: number) => ({ "--i": i }) as CSSProperties;

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = heroSlides.length;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % total);
    }, SLIDE_DURATION);

    return () => window.clearTimeout(timer);
  }, [activeIndex, total]);

  return (
    <section className="hero" id="home" aria-label="Featured legal services">
      <div className="hero-glow" aria-hidden="true" />

      {/* ---------- left: text ---------- */}
      <div className="hero-copy">
        <div className="hero-texts">
          {heroSlides.map((slide, index) => {
            const isActive = index === activeIndex;

            return (
              <article
                className={`hero-text${isActive ? " is-active" : ""}`}
                key={slide.title}
                aria-hidden={!isActive}
              >
                <h1 className="hero-title">
                  <span className="hero-line">
                    <span className="hero-line-inner" style={step(1)}>
                      {slide.title}
                    </span>
                  </span>
                  <span className="hero-line">
                    <span className="hero-line-inner hero-title-accent" style={step(2)}>
                      {slide.accent}
                    </span>
                  </span>
                </h1>

                <p className="hero-lede" style={step(3)}>{slide.description}</p>
                <p className="hero-sub" style={step(4)}>{slide.secondaryDescription}</p>

              </article>
            );
          })}
        </div>

        <div className="hero-actions" style={step(5)}>
          <a className="hero-link" href={heroSlides[activeIndex].ctaHref}>
            <span>{heroSlides[activeIndex].ctaLabel}</span>
            <span className="hero-link-icon" aria-hidden="true">
              <span className="hero-link-arrow">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
              <span className="hero-link-arrow hero-link-arrow-in">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
            </span>
          </a>
        </div>
      </div>

      {/* ---------- right: image stage ---------- */}
      <div className="hero-stage">
        {heroSlides.map((slide, index) => (
          <div
            className={`hero-media${index === activeIndex ? " is-active" : ""}`}
            key={slide.image}
            aria-hidden={index !== activeIndex}
          >
            <div
              className="hero-media-image"
              role="img"
              aria-label={slide.imageAlt}
              style={{ backgroundImage: `url("${slide.image}")` }}
            />
          </div>
        ))}

        <div className="hero-stage-eyebrow">
          <div
            className="hero-stage-eyebrow-content"
            key={heroSlides[activeIndex].eyebrow}
          >
            <svg
              aria-hidden="true"
              className="hero-stage-eyebrow-icon"
              viewBox="0 0 32 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="16" cy="4.5" r="1.4" />
              <path d="M16 6v19" />
              <path d="M6 9.5h20" />
              <path d="M6 9.5 2.5 19M6 9.5 9.5 19" />
              <path d="M26 9.5 22.5 19M26 9.5 29.5 19" />
              <path d="M2 19h8c0 3-1.8 4.5-4 4.5S2 22 2 19Z" />
              <path d="M22 19h8c0 3-1.8 4.5-4 4.5S22 22 22 19Z" />
              <path d="M11 27.5h10M13 25h6" />
            </svg>
            <p className="hero-stage-eyebrow-text">{heroSlides[activeIndex].eyebrow}</p>
          </div>
        </div>

        <div className="hero-counter" aria-hidden="true">
          <div className="hero-counter-content" key={activeIndex}>
            <strong>{String(activeIndex + 1).padStart(2, "0")}</strong>
            <span>/ {String(total).padStart(2, "0")}</span>
          </div>
        </div>

        <div className="hero-stage-shade" />

        <div className="hero-card">
          <div className="hero-card-item">
            <span className="hero-card-label">Practice</span>
            <strong className="hero-card-value">Corporate Law &amp; Litigation</strong>
          </div>
          <span className="hero-card-divider" />
          <div className="hero-card-item">
            <span className="hero-card-label">Office</span>
            <strong className="hero-card-value">Phnom Penh, Cambodia</strong>
          </div>
        </div>
      </div>

      {/* ---------- slide indicator: centered at the bottom of the hero ---------- */}
      <div className="hero-controls">
        <div className="hero-bars" role="group" aria-label="Choose a featured slide">
          {heroSlides.map((slide, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                type="button"
                className={`hero-bar${isActive ? " is-active" : ""}`}
                key={slide.title}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show slide ${index + 1}: ${slide.title}`}
                aria-current={isActive ? "true" : undefined}
              >
                <span
                  className="hero-bar-track"
                  key={`${activeIndex}-${index}`}
                  style={{ "--slide-duration": `${SLIDE_DURATION}ms` } as CSSProperties}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}