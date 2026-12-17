"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "Professional Team", href: "/professional-team" },
  { label: "Expertise", href: "/expertise" },
  { label: "News & Events", href: "/news-events" },
];

function Sparkles() {
  return (
    <span className="nav-sparkles" aria-hidden="true">
      <i /><i /><i /><i /><i /><i /><i /><i />
    </span>
  );
}

export default function NavbarComponent() {
  const [isCompact, setIsCompact] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hitLink, setHitLink] = useState<string | null>(null);
  const [hitCycle, setHitCycle] = useState(0);
  const pathname = usePathname();
  const router = useRouter();
  const hitTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const updateScrollState = () => {
      const currentScrollY = window.scrollY;
      const isScrollingUp = currentScrollY < lastScrollY.current;

      if (isScrollingUp || currentScrollY <= 60) {
        setIsCompact(false);
      } else if (currentScrollY > lastScrollY.current) {
        setIsCompact(true);
      }

      lastScrollY.current = currentScrollY;
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      if (hitTimer.current) clearTimeout(hitTimer.current);
    };
  }, []);

  const triggerHit = (
    event: React.MouseEvent<HTMLAnchorElement>,
    label: string,
    href: string,
  ) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) return;

    event.preventDefault();
    if (hitTimer.current) clearTimeout(hitTimer.current);
    setHitLink(null);
    setHitCycle((cycle) => cycle + 1);
    requestAnimationFrame(() => setHitLink(label));
    router.push(href);
    hitTimer.current = setTimeout(() => setHitLink(null), 1600);
  };

  return (
    <header
      className={`nav${isCompact && !isHovered && !isMenuOpen ? " is-compact" : ""}${isMenuOpen ? " is-menu-open" : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={(event) => {
        if (event.key === "Escape") setIsMenuOpen(false);
      }}
    >
      <Link className="brand" href="/" aria-label="ENG & Associates Law Office home">
        <Image
          className="brand-logo"
          src="/logo/logo.png"
          alt=""
          width={505}
          height={505}
          priority
        />
      </Link>

      <nav
        className={`nav-links${isMenuOpen ? " is-open" : ""}`}
        id="primary-navigation"
        aria-label="Main navigation"
      >
        {navItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.label}
              className={`${hitLink === item.label ? "is-hit " : ""}${isActive ? "is-active" : ""}`}
              href={item.href}
              onClick={(event) => {
                setIsMenuOpen(false);
                triggerHit(event, item.label, item.href);
              }}
              aria-current={isActive ? "page" : undefined}
            >
              {item.label}
              <Sparkles key={hitCycle} />
            </Link>
          );
        })}
      </nav>

      <button
        className="nav-toggle"
        type="button"
        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isMenuOpen}
        aria-controls="primary-navigation"
        onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
      >
        <span />
        <span />
        <span />
      </button>

      <div className="nav-actions">
        <span className="nav-sun" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="3.5" />
            <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
          </svg>
        </span>
        <Link
          className={`consult-link${hitLink === "Contact Us" ? " is-hit " : ""}${pathname === "/contact" ? " is-active" : ""}`}
          href="/contact"
          onClick={(event) => {
            setIsMenuOpen(false);
            triggerHit(event, "Contact Us", "/contact");
          }}
          aria-current={pathname === "/contact" ? "page" : undefined}
        >
          Contact Us
          <Sparkles key={hitCycle} />
        </Link>
      </div>
    </header>
  );
}