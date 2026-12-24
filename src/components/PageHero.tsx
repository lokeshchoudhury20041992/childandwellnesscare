import Link from "next/link";

interface PageHeroProps {
  breadcrumb: string;
  title: string;
  description: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export function PageHero({
  breadcrumb,
  title,
  description,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
}: PageHeroProps) {
  return (
    <section className="w-full bg-navy py-16 text-white lg:py-20">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-16">
        <nav aria-label="Breadcrumb" className="text-[12px] text-sky-accent/85">
          <Link href="/" className="hover:text-white hover:underline">
            Home
          </Link>
          <span className="mx-2 text-white/40">/</span>
          <span className="text-white">{breadcrumb}</span>
        </nav>

        <h1 className="font-display mt-5 max-w-[18ch] text-[40px] leading-[1.03] font-light text-white sm:text-[48px] lg:text-[54px]">
          {title}
        </h1>
        <span className="sl-accent-rule mt-5" aria-hidden="true" />
        <p className="mt-5 max-w-[56ch] text-[16px] leading-[25px] text-white/85">
          {description}
        </p>

        {(primaryCtaLabel || secondaryCtaLabel) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {primaryCtaLabel && primaryCtaHref && (
              <Link href={primaryCtaHref} className="sl-btn-white">
                {primaryCtaLabel}
              </Link>
            )}
            {secondaryCtaLabel && secondaryCtaHref && (
              <a
                href={secondaryCtaHref}
                className="inline-flex h-[52px] items-center justify-center rounded-[4px] border border-white/45 px-8 text-[16px] font-normal text-white transition-colors hover:bg-white/10"
              >
                {secondaryCtaLabel}
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
