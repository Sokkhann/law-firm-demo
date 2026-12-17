"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./GetInTouchComponent.module.css";

const contactOptions = [
  {
    label: "Message Us",
    detail: "Contact form",
    href: "/contact",
    icon: "message",
  },
  {
    label: "Email",
    detail: "info@eng-associates.biz",
    href: "mailto:info@eng-associates.biz",
    icon: "email",
  },
  {
    label: "Phone",
    detail: "(+855) 78 828 292",
    href: "tel:+85578828292",
    icon: "phone",
  },
  {
    label: "Phone",
    detail: "(+855) 86 828 292",
    href: "tel:+85586828292",
    icon: "phone",
  },
  {
    label: "Phone",
    detail: "(+855) 98 900 983",
    href: "tel:+85598900983",
    icon: "phone",
  },
] as const;

function ContactIcon({ name }: { name: string }) {
  if (name === "message") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.5-3.5A7.5 7.5 0 1 1 20 11.5Z" />
      </svg>
    );
  }

  if (name === "email") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.6 3.8h3l1.5 4-2 1.7a15 15 0 0 0 5.4 5.4l1.7-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 6a2 2 0 0 1 2-2.2Z" />
    </svg>
  );
}

export default function GetInTouchComponent() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className={styles.widget}>
      <section
        className={styles.panel}
        id="get-in-touch-panel"
        aria-labelledby="get-in-touch-title"
        hidden={!isOpen}
      >
        <h2 className={styles.title} id="get-in-touch-title">
          Get in Touch
        </h2>
        <ul className={styles.options}>
          {contactOptions.map((option, index) => (
            <li className={styles.option} key={`${option.href}-${index}`}>
              <span className={styles.optionIcon}>
                <ContactIcon name={option.icon} />
              </span>
              <Link
                className={styles.optionLink}
                href={option.href}
                onClick={() => setIsOpen(false)}
              >
                <span className={styles.optionLabel}>{option.label}</span>
                <span className={styles.optionDetail}>{option.detail}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <button
        className={`${styles.toggle} ${isOpen ? styles.toggleOpen : ""}`}
        type="button"
        aria-label={isOpen ? "Close contact options" : "Open contact options"}
        aria-expanded={isOpen}
        aria-controls="get-in-touch-panel"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? (
          <svg className={styles.closeIcon} viewBox="0 0 24 24" aria-hidden="true">
            <path d="m5 5 14 14M19 5 5 19" />
          </svg>
        ) : (
          <span className={styles.rotatingIcons} aria-hidden="true">
            <span className={styles.rotatingIcon}>
              <ContactIcon name="message" />
            </span>
            <span className={`${styles.rotatingIcon} ${styles.rotatingEmail}`}>
              <ContactIcon name="email" />
            </span>
            <span className={`${styles.rotatingIcon} ${styles.rotatingPhone}`}>
              <ContactIcon name="phone" />
            </span>
          </span>
        )}
      </button>
    </div>
  );
}
