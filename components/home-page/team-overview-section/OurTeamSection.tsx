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

function ScalesOfJustice() {
  return (
    <span className="team-scales" aria-hidden="true">
      <svg viewBox="0 0 56 48" fill="none" focusable="false">
        <g className="scales-beam">
          <path d="M9 13h38M13 13 7 28m6-15 6 15m24-15-6 15m6-15 6 15" />
          <path d="M6 28h14l-2.5 5h-9zm30 0h14l-2.5 5h-9z" />
        </g>
        <path d="M28 13v27m-9 4h18m-14-4h10" />
        <circle cx="28" cy="13" r="2.5" fill="currentColor" />
      </svg>
    </span>
  );
}

export default function OurTeamSection({
  showViewLink = true,
}: {
  showViewLink?: boolean;
}) {
  return (
    <section className="team" id="attorneys" aria-labelledby="team-heading">
      <div className="team-inner">
        <header className="team-header">
          <p className="team-eyebrow">Meet Our Team</p>
          <h2 id="team-heading">
            Our <em>professional team.</em>
          </h2>
          
          {showViewLink && (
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
          )}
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
                <ScalesOfJustice />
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