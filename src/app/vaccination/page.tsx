import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { MobileActionBar } from "@/components/sections/MobileActionBar";
import { PageHero } from "@/components/PageHero";
import { AppointmentFormSection } from "@/components/sections/AppointmentFormSection";
import {
  VACCINATION_PILLARS,
  VACCINES_ADDITIONAL,
  VACCINES_CORE,
} from "@/data/home-content";
import { CLINIC_CONFIG } from "@/config/clinic";

export const metadata: Metadata = {
  title: "Child Vaccination Centre in Newtown, Kolkata | Child and Wellness Care",
  description:
    "WHO and IAP-guideline child, adolescent, and adult vaccinations with strict cold chain compliance and complete digital records in Newtown, Kolkata.",
};

export default function VaccinationPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHero
          breadcrumb="Vaccination"
          title="Safe Immunization for a Healthy Future"
          description="Child, adolescent, and adult vaccination strictly aligned with WHO and IAP guidelines under rigorous cold chain storage and gentle aftercare."
          primaryCtaLabel="Book Vaccination"
          primaryCtaHref="/book"
          secondaryCtaLabel={`Call ${CLINIC_CONFIG.phones.primary.display}`}
          secondaryCtaHref={CLINIC_CONFIG.phones.primary.tel}
        />

        {/* Intro Split */}
        <section className="w-full bg-white py-16 lg:py-24">
          <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-16">
            <div className="lg:col-span-6">
              <div className="relative aspect-square w-full overflow-hidden bg-sky/35">
                <Image
                  src="/images/editorial/vaccination.png"
                  alt="Calm young child on a parent's lap with a neat upper-arm bandage"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <h2 className="font-display text-[36px] leading-[1.06] font-light text-navy">
                Why Choose Our Vaccination Centre?
              </h2>
              <p className="mt-4 text-[16px] leading-[24px] text-navy-muted">
                We understand parents have questions about vaccine safety, schedules, and
                mild side effects. Our team answers every question patiently and makes
                every visit as calm and gentle as possible.
              </p>

              <ul className="mt-8 space-y-5">
                {VACCINATION_PILLARS.map((pillar) => (
                  <li key={pillar.title} className="flex items-start gap-3">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-navy"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-[15px] font-medium text-navy">{pillar.title}</h3>
                      <p className="mt-1 text-[13px] leading-[20px] text-navy-muted">
                        {pillar.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Core & Additional Vaccines Lists on Blush */}
        <section className="w-full bg-blush py-16 lg:py-24">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-16">
            <h2 className="font-display text-[36px] leading-[1.03] font-light text-navy">
              Available Vaccines (WHO &amp; IAP Guidelines)
            </h2>
            <p className="mt-3 max-w-[60ch] text-[16px] leading-[24px] text-navy-muted">
              Complete routine immunization, booster doses, and catch-up schedules.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="bg-white p-8">
                <h3 className="font-display text-[28px] font-light text-navy">
                  Core Immunization
                </h3>
                <ul className="mt-5 space-y-3 border-t border-border pt-5 text-[15px] text-navy">
                  {VACCINES_CORE.map((v) => (
                    <li key={v} className="flex items-center gap-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-navy" aria-hidden="true" />
                      <span>{v}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-8">
                <h3 className="font-display text-[28px] font-light text-navy">
                  Additional &amp; Booster Vaccines
                </h3>
                <ul className="mt-5 grid grid-cols-1 gap-3 border-t border-border pt-5 text-[15px] text-navy sm:grid-cols-2">
                  {VACCINES_ADDITIONAL.map((v) => (
                    <li key={v} className="flex items-center gap-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-navy" aria-hidden="true" />
                      <span>{v}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10">
              <Link href="/book" className="sl-btn-navy">
                Schedule Your Child’s Vaccine
              </Link>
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
