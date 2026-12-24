import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { MobileActionBar } from "@/components/sections/MobileActionBar";
import { PageHero } from "@/components/PageHero";
import { AppointmentFormSection } from "@/components/sections/AppointmentFormSection";
import { BLOG_POSTS } from "@/data/home-content";

export const metadata: Metadata = {
  title: "Health Journal & Parent Guides | Child and Wellness Care",
  description:
    "Practical pediatric health guides on child growth, holistic wellness, vaccinations, and seasonal flu from Child and Wellness Care.",
};

export default function JournalPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHero
          breadcrumb="Journal"
          title="The Care Journal"
          description="Practical advice on proactive child healthcare, nutrition, seasonal illnesses, and everyday parenting from Child and Wellness Care."
        />

        <section className="w-full bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[1280px] space-y-14 px-5 sm:px-8 lg:px-16">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                className="grid grid-cols-1 items-center gap-8 border-b border-border pb-14 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-5">
                  <div className="relative aspect-[3/2] w-full overflow-hidden bg-sky/25">
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className="object-contain object-center"
                    />
                  </div>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-[12px] text-navy-muted">{post.displayDate}</p>
                  <h2 className="font-display mt-2 text-[32px] leading-[1.1] font-light text-navy lg:text-[36px]">
                    {post.title}
                  </h2>
                  <p className="mt-4 max-w-[60ch] text-[15px] leading-[24px] text-navy-muted">
                    {post.excerpt}
                  </p>
                  <div className="mt-6">
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sl-btn-navy"
                    >
                      Read Full Guide
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <AppointmentFormSection />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
