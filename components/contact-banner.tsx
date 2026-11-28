import Image from "next/image";
import type { ReactNode } from "react";

type ContactBannerProps = {
  title: ReactNode;
  description: string;
  actionHref: string;
  actionLabel: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
};

export default function ContactBanner({
  title,
  description,
  actionHref,
  actionLabel,
  imageSrc,
  imageAlt,
  className,
}: ContactBannerProps) {
  const sectionClasses = [
    "contact-section",
    "page-width",
    imageSrc && "contact-section-with-image",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={sectionClasses}>
      <div className="contact-copy">
        <h2>{title}</h2>
        <p>{description}</p>
        <a className="button button-primary" href={actionHref}>
          {actionLabel} <span aria-hidden="true">↗</span>
        </a>
      </div>
      {imageSrc && (
        <div className="contact-visual">
          <Image
            src={imageSrc}
            alt={imageAlt ?? ""}
            fill
            sizes="(max-width: 700px) 100vw, (max-width: 980px) 45vw, 520px"
          />
        </div>
      )}
    </section>
  );
}
