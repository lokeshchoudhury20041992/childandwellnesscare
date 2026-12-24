import Image from "next/image";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/home-content";

/**
 * Matches Skin Laundry's "The Laundry Room" white 50/50 split band:
 * Clean white background, featured left 6:5/3:2 sharp image + right light serif H2 & dark CTA,
 * followed by the three real latest clinic health journal articles.
 */
export function BlogSection() {
  const [featured, ...morePosts] = BLOG_POSTS;

  return (
    <section
      id="journal"
      aria-labelledby="journal-heading"
      className="w-full bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        {/* Featured 50/50 Split */}
        {featured && (
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-sky/30">
                <Image
                  src={featured.image}
                  alt={featured.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <h2
                id="journal-heading"
                className="font-display text-[36px] leading-[1.03] font-light text-navy lg:text-[42px]"
              >
                The Care Journal
              </h2>
              <p className="mt-4 text-[16px] leading-[24px] text-navy-muted">
                Practical pediatric guidance on growth, immunization, seasonal illness,
                and everyday family wellness from Child &amp; Wellness Care.
              </p>
              <div className="mt-6 border-t border-border pt-5">
                <p className="text-[12px] text-navy-muted">{featured.displayDate}</p>
                <h3 className="mt-1.5 text-[18px] leading-[25px] font-medium text-navy">
                  {featured.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[22px] text-navy-muted">
                  {featured.excerpt}
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={featured.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sl-btn-navy"
                >
                  Read Article
                </a>
                <Link href="/journal" className="sl-btn-outline-navy">
                  All Guides
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Secondary latest real posts row */}
        {morePosts.length > 0 && (
          <div className="mt-16 grid grid-cols-1 gap-8 border-t border-border pt-12 md:grid-cols-2">
            {morePosts.map((post) => (
              <a
                key={post.id}
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-1 items-center gap-5 sm:grid-cols-12"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-sky/25 sm:col-span-5">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 240px"
                    className="object-contain object-center transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="sm:col-span-7">
                  <p className="text-[12px] text-navy-muted">{post.displayDate}</p>
                  <h3 className="mt-1.5 text-[16px] leading-[22px] font-medium text-navy underline-offset-4 group-hover:underline">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[13px] leading-[20px] text-navy-muted">
                    {post.excerpt}
                  </p>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
