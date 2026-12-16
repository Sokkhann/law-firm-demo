import "./our-team-style.css";

type Attorney = {
  name: string;
  roles: string[];
  image: string;
  href: string;
};

const attorneys: Attorney[] = [
  {
    name: "Ms. ENG SOKUNTHEA",
    roles: ["Partner | Attorney-at-Law", "Corporate & Litigation"],
    image: "/profile/eng-sokunthea.jpg",
    href: "/professional-team/eng-sokunthea",
  },
  {
    name: "Ms. LIM MAYSORY",
    roles: ["Partner | Attorney-at-Law", "Litigation and ADR"],
    image: "/profile/lim-maysory.png",
    href: "/professional-team/lim-maysory",
  },
  {
    name: "Ms. SOU SORPHEA",
    roles: ["Attorney-at-Law", "Leading Consultant"],
    image: "/profile/Sou_SOPHEA.jpg",
    href: "/professional-team/sou-sorphea",
  },
  {
    name: "Ms. SOK BONAVY",
    roles: ["Attorney-at-Law | Corporate & Banking Law"],
    image: "/profile/Sok-Bonavy.jpg",
    href: "/professional-team/sok-bonavy",
  },
];

const photoSparkles = [1, 2, 3, 4, 5, 6, 7, 8];
const gavelSparks = [1, 2, 3, 4, 5];

/* Gavel that strikes its sound block on card hover */
function Gavel() {
  return (
    <span className="team-gavel" aria-hidden="true">
      <svg viewBox="0 0 56 44" fill="currentColor" focusable="false">
        <g className="gavel-arm">
          <rect x="18" y="22.5" width="28" height="3" rx="1.5" />
          <rect x="13" y="12" width="10" height="22" rx="2.5" />
          <rect className="gavel-band" x="15" y="12" width="1.2" height="22" />
          <rect className="gavel-band" x="19.8" y="12" width="1.2" height="22" />
        </g>
        <rect className="gavel-block" x="6" y="34" width="24" height="4" rx="1" />
        <rect className="gavel-base" x="9" y="38" width="18" height="3" rx="1" />
      </svg>
      {gavelSparks.map((n) => (
        <i key={n} className={`gavel-spark k${n}`} />
      ))}
    </span>
  );
}

export default function OurTeamSection() {
  return (
    <section className="team" id="attorneys" aria-labelledby="team-heading">
      <div className="team-inner">
        <header className="team-header">
          <p className="team-eyebrow">Meet Our Team</p>
          <h2 id="team-heading">Our professional team.</h2>
          
          <div className="team-view-action">
            <a className="hero-link team-view-link" href="/professional-team">
              <span>View the team</span>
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
        </header>

        <ul className="team-grid">
          {attorneys.map((person, index) => (
            <li className="team-card" key={`${person.name}-${index}`}>
              <a className="team-photo" href={person.href}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={person.image} alt={`Portrait of ${person.name}`} loading="lazy" />
                {photoSparkles.map((n) => (
                  <span key={n} className={`team-sparkle s${n}`} aria-hidden="true" />
                ))}
              </a>
              <div className="team-info">
                <Gavel />
                <h3>{person.name}</h3>
                {person.roles.map((role) => (
                  <p key={role}>{role}</p>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}