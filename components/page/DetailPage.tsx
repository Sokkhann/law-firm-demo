import Link from "next/link";

type DetailCard = {
  title: string;
  description: string;
};

type DetailPageProps = {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  sectionTitle: string;
  sectionDescription: string;
  cards: DetailCard[];
  ctaTitle: string;
  ctaDescription: string;
  ctaHref?: string;
  ctaLabel?: string;
};

export default function DetailPage({
  eyebrow,
  title,
  highlight,
  description,
  sectionTitle,
  sectionDescription,
  cards,
  ctaTitle,
  ctaDescription,
  ctaHref = "/contact",
  ctaLabel = "Start a conversation",
}: DetailPageProps) {
  return (
    <>
      <main className="detail-page">
        <section className="detail-hero">
          <div className="detail-hero-shade" />
          <div className="detail-hero-content">
            <p className="eyebrow light"><span /> {eyebrow}</p>
            <h1>{title}<br /><em>{highlight}</em></h1>
            <p>{description}</p>
          </div>
        </section>

        <section className="detail-intro">
          <div>
            <p className="eyebrow"><span /> Overview</p>
            <h2>{sectionTitle}</h2>
          </div>
          <p>{sectionDescription}</p>
        </section>

        <section className="detail-grid" aria-label={`${eyebrow} details`}>
          {cards.map((card, index) => (
            <article className="detail-card" key={card.title}>
              <p className="detail-card-number">{String(index + 1).padStart(2, "0")}</p>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </section>

        <section className="detail-cta">
          <div>
            <p className="eyebrow light"><span /> Begin a conversation</p>
            <h2>{ctaTitle}</h2>
            <p>{ctaDescription}</p>
          </div>
          <Link className="button button-gold" href={ctaHref}>{ctaLabel} <span>→</span></Link>
        </section>
      </main>
    </>
  );
}
