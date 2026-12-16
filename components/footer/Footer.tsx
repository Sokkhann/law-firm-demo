
import Link from "next/link";
import "./footer-style.css";
import BackToTopButton from "./BackToTopButton";

const navigation = [
  { label: "HOME", href: "/" },
  { label: "ABOUT US", href: "/about-us" },
  { label: "OUR SERVICE", href: "/services" },
  { label: "PROFESSIONAL TEAM", href: "/professional-team" },
  { label: "EXPERTISE", href: "/expertise" },
  { label: "NEWS & EVENTS", href: "/news-events" },
  { label: "CONTACT US", href: "/contact" },
];

async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.56 3.57.56a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.24.19 2.45.56 3.57a1 1 0 01-.25 1.02l-2.19 2.2z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20 4H4a2 2 0 00-2 2v.4l10 6.25 10-6.25V6a2 2 0 00-2-2zM2 8.76V18a2 2 0 002 2h16a2 2 0 002-2V8.76l-9.47 5.92a1 1 0 01-1.06 0L2 8.76z" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a8 8 0 00-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 00-8-8zm0 11a3 3 0 110-6 3 3 0 010 6z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.3V13h2.8v8h3.4z" />
    </svg>
  );
}

export default async function Footer() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="site-footer" id="footer">

      {/* Main Footer */}
      <div className="footer-main">
        <div className="footer-container">

          {/* Navigation */}
          <div className="footer-column footer-navigation">
            <h3>Menu Navigation</h3>

            <ul>
              {navigation.map((item) => (
                <li key={item.label}>
                  <Link href={item.href}>
                    <span className="footer-nav-arrow">›</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="footer-column footer-contact">
            <h3>Contact Info</h3>

            <ul>
              <li>
                <span className="footer-icon">
                  <PhoneIcon />
                </span>

                <a href="tel:+85578828292">
                  (+855) 78 828 292 / 86 828 292 / 098 900 983
                </a>
              </li>

              <li>
                <span className="footer-icon">
                  <EmailIcon />
                </span>

                <a href="mailto:info@eng-associates.biz">
                  info@eng-associates.biz
                </a>
              </li>

              <li>
                <span className="footer-icon">
                  <LocationIcon />
                </span>

                <span>
                  No. 16A, Street 337, Sangkat Boeung Kak 1,
                  Khan Toul Kork, Phnom Penh, Cambodia
                </span>
              </li>

              <li>
                <span className="footer-icon">
                  <ClockIcon />
                </span>

                <span>7:00 AM – 6:00 PM</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Copyright Bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-inner">

          <p>
            Copyright ©{currentYear} ENG & ASSOCIATES LAW OFFICE,
            All rights reserved.
          </p>

          <div className="footer-bottom-actions">

            {/* Replace # with the firm's actual Facebook page URL */}
            <a
              href="#"
              className="footer-facebook"
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FacebookIcon />
            </a>

            <BackToTopButton />

          </div>
        </div>
      </div>

    </footer>
  );
}
