type HeroSectionComponentProps = {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  heroImage?: string;
};

export default function HeroSectionComponent({
  eyebrow,
  title,
  highlight,
  description,
  heroImage,
}: HeroSectionComponentProps) {
  const imageClass = heroImage ? " detail-hero--custom-image" : "";

  return (
    <section className={`detail-hero${imageClass}`}>
      {heroImage && (
        <div
          className="detail-hero-image"
          style={{ backgroundImage: `url("${heroImage}")` }}
          aria-hidden="true"
        />
      )}
      <div className="detail-hero-shade" />
      <div className="detail-hero-content">
        <p className="eyebrow light">
          <span /> {eyebrow}
        </p>
        <h1>
          {title}
          <br />
          <em>{highlight}</em>
        </h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
