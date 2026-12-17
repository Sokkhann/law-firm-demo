import Link from "next/link";
import HeroSectionComponent from "@/components/hero-components/HeroSectionComponent";

type DetailCard = {
  title: string;
  description: string;
  href?: string;
};

type DetailPageSectionProps = {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  sectionTitle: string;
  sectionDescription: string;
  cards: DetailCard[];
  cardsId?: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaHref?: string;
  ctaLabel?: string;
};

export default function DetailPageSectionComponent({
  eyebrow,
  title,
  highlight,
  description,
  sectionTitle,
  sectionDescription,
  cards,
  cardsId,
  ctaTitle,
  ctaDescription,
  ctaHref = "/contact",
  ctaLabel = "Start a conversation",
}: DetailPageSectionProps) {
  return (
    <main className="detail-page">
      <HeroSectionComponent
        eyebrow={eyebrow}
        title={title}
        highlight={highlight}
        description={description}
      />

      <section className="detail-intro">
        <div>
          <p className="eyebrow"><span /> Overview</p>
          <h2>{sectionTitle}</h2>
        </div>
        <p>{sectionDescription}</p>
      </section>

      <section
        className="detail-grid"
        id={cardsId}
        aria-label={`${eyebrow} details`}
      >
        {cards.map((card, index) => {
          const content = (
            <>
              <p className="detail-card-number">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </>
          );

          return card.href ? (
            <a
              className="detail-card detail-card-link"
              href={card.href}
              key={`${card.title}-${index}`}
            >
              {content}
            </a>
          ) : (
            <article className="detail-card" key={`${card.title}-${index}`}>
              {content}
            </article>
          );
        })}
      </section>

      <section className="detail-cta">
        <div>
          <p className="eyebrow light"><span /> Begin a conversation</p>
          <h2>{ctaTitle}</h2>
          <p>{ctaDescription}</p>
        </div>
        <Link className="button button-gold" href={ctaHref}>
          {ctaLabel} <span>→</span>
        </Link>
      </section>
    </main>
  );
}
