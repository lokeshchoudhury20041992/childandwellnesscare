import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { MobileActionBar } from "@/components/sections/MobileActionBar";
import { PageHero } from "@/components/PageHero";
import { AppointmentFormSection } from "@/components/sections/AppointmentFormSection";
import { DOCTORS } from "@/data/home-content";

export const metadata: Metadata = {
  title: "Doctors — Dr. Sovana Hoque & Dr. Murshed Alam | Child and Wellness Care",
  description:
    "Meet Dr. Sovana Hoque (Pediatrician & Neonatologist, 17+ years) and Dr. Murshed Alam (Medicine Specialist, 18+ years) at Child and Wellness Care, Newtown, Kolkata.",
};

export default function DoctorsPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHero
          breadcrumb="Doctors"
          title="Experienced Specialists. Calm Guidance."
          description="Two senior physicians bringing decades of hospital and clinic experience in pediatrics, neonatology, and adult internal medicine."
          primaryCtaLabel="Book Visit"
          primaryCtaHref="/book"
        />

        <section className="w-full bg-blush py-16 lg:py-24">
          <div className="mx-auto max-w-[1200px] space-y-12 px-5 sm:px-8 lg:px-10">
            {DOCTORS.map((doc) => (
              <article
                key={doc.id}
                className="grid grid-cols-1 items-center gap-8 bg-white lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <div className="relative aspect-square w-full overflow-hidden bg-sky/40">
                    <Image
                      src={doc.photo}
                      alt={doc.photoAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className={`object-cover ${doc.photoPosition ?? "object-top"}`}
                    />
                  </div>
                </div>
                <div className="p-8 lg:col-span-7 lg:p-12">
                  <p className="text-[12px] font-medium tracking-[0.12em] text-navy-muted uppercase">
                    {doc.qualifications} &middot; {doc.experience} experience
                  </p>
                  <h2 className="font-display mt-2 text-[36px] leading-[1.06] font-light text-navy lg:text-[42px]">
                    {doc.name}
                  </h2>
                  <p className="mt-1 text-[16px] text-navy-muted">{doc.role}</p>
                  <p className="mt-5 text-[15px] leading-[24px] text-navy-muted">
                    {doc.bio}
                  </p>
                  <div className="mt-6 border-t border-border pt-5">
                    <p className="text-[12px] font-medium tracking-[0.08em] text-navy uppercase">
                      Areas of Focus
                    </p>
                    <ul className="mt-3 grid grid-cols-1 gap-2 text-[14px] text-navy sm:grid-cols-2">
                      {doc.focusAreas.map((area) => (
                        <li key={area} className="flex items-center gap-2.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-navy" aria-hidden="true" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link href="/book" className="sl-btn-navy">
                      Book Consultation
                    </Link>
                    <Link href="/locations" className="sl-btn-outline-navy">
                      View Chambers
                    </Link>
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
