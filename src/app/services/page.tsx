import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { MobileActionBar } from "@/components/sections/MobileActionBar";
import { PageHero } from "@/components/PageHero";
import { AppointmentFormSection } from "@/components/sections/AppointmentFormSection";
import { SERVICES, GROWTH_STAGES } from "@/data/home-content";
import { CLINIC_CONFIG } from "@/config/clinic";

export const metadata: Metadata = {
  title: "Pediatric Services in Newtown, Kolkata | Child and Wellness Care",
  description:
    "Comprehensive A–Z pediatric, newborn, neonatal, growth, nutrition, and emergency care in Newtown, Kolkata by Dr. Sovana Hoque.",
};

const CHILD_DEV_ITEMS = [
  "A–Z child development consultations and milestone monitoring",
  "Supportive communication guidance for new mothers",
  "Nutritional counseling, meal schedules, and weight tracking",
  "Early community-based childcare intervention guidance",
  "Adolescent iron-folic acid supplementation and preventive care",
  "Food allergy, intolerance, and gastrointestinal evaluation",
];

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHero
          breadcrumb="Pediatric Services"
          title="Pediatric Services in Newtown, Kolkata"
          description="Comprehensive A–Z care for newborns, infants, children, and adolescents — led by Dr. Sovana Hoque (MBBS, MD Pediatrics, 17+ years experience)."
          primaryCtaLabel="Book Appointment"
          primaryCtaHref="/book"
          secondaryCtaLabel={`Call ${CLINIC_CONFIG.phones.primary.display}`}
          secondaryCtaHref={CLINIC_CONFIG.phones.primary.tel}
        />

        {/* Core Services Alternating Editorial Splits */}
        <section className="w-full bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[1320px] space-y-20 px-5 sm:px-8 lg:px-16">
            {SERVICES.map((svc, i) => {
              const anchorId = svc.id.includes("newborn")
                ? "newborn"
                : svc.id.includes("critical")
                  ? "emergency"
                  : svc.id.includes("nutrition")
                    ? "nutrition"
                    : svc.id;
              return (
                <article
                  key={svc.id}
                  id={anchorId}
                  className="grid grid-cols-1 items-center gap-10 scroll-mt-32 lg:grid-cols-12 lg:gap-16"
                >
                  <div
                    className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-2" : ""}`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-sky/35">
                      <Image
                        src={svc.image}
                        alt={svc.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className={`object-cover ${svc.imagePosition ?? "object-center"}`}
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-1" : ""}`}
                  >
                    <p className="text-[12px] font-medium tracking-[0.12em] text-navy-muted uppercase">
                      {svc.category}
                    </p>
                    <h2 className="font-display mt-2 text-[34px] leading-[1.06] font-light text-navy lg:text-[40px]">
                      {svc.title}
                    </h2>
                    <p className="mt-4 max-w-[48ch] text-[16px] leading-[24px] text-navy-muted">
                      {svc.description}
                    </p>
                    <ul className="mt-5 space-y-2 text-[14px] text-navy">
                      {svc.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-navy" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-7">
                      <Link href="/book" className="sl-btn-navy">
                        Book Consultation
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Growth Stages on Soft Blush */}
        <section className="w-full bg-blush py-16 lg:py-24">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-16">
            <div className="max-w-[640px]">
              <h2 className="font-display text-[36px] leading-[1.03] font-light text-navy">
                A–Z Care Across Every Stage
              </h2>
              <p className="mt-3 text-[16px] leading-[24px] text-navy-muted">
                Attentive preventive check-ups and guidance tailored to each milestone.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {GROWTH_STAGES.map((stage) => (
                <div key={stage.id} className="bg-white p-8">
                  <p className="text-[12px] font-medium tracking-[0.1em] text-navy-muted uppercase">
                    {stage.stage} &middot; {stage.ageRange}
                  </p>
                  <h3 className="font-display mt-2 text-[28px] leading-[1.1] font-light text-navy">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[22px] text-navy-muted">
                    {stage.summary}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-border pt-4 text-[13px] leading-[20px] text-navy">
                    {stage.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Child Development Summary */}
        <section className="w-full bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-16">
            <h2 className="font-display text-[34px] leading-[1.06] font-light text-navy">
              Child Development &amp; Counseling
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CHILD_DEV_ITEMS.map((item) => (
                <div key={item} className="border-t border-navy/20 pt-4 text-[14px] leading-[22px] text-navy-muted">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <AppointmentFormSection />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
