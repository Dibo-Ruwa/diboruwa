import Image from "next/image";

type PageIntroHeroProps = {
  title: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  actionHref?: string;
  actionLabel?: string;
};

export default function PageIntroHero({
  title,
  summary,
  imageSrc,
  imageAlt,
  actionHref,
  actionLabel,
}: PageIntroHeroProps) {
  return (
    <section className="page-intro-section">
      <div className="page-width page-intro page-intro-grid">
        <div className="page-intro-copy">
          <h1 className="page-title">{title}</h1>
          <p className="page-summary">{summary}</p>
          {actionHref && actionLabel && (
            <a className="button button-primary page-intro-action" href={actionHref}>
              {actionLabel} <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
        <div className="page-intro-image">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority
            sizes="(max-width: 700px) 100vw, (max-width: 980px) 48vw, 520px"
          />
        </div>
      </div>
    </section>
  );
}
