import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { MobileActionBar } from "@/components/sections/MobileActionBar";
import { PageHero } from "@/components/PageHero";
import { AppointmentFormSection } from "@/components/sections/AppointmentFormSection";
import { CLINIC_CONFIG } from "@/config/clinic";

export const metadata: Metadata = {
  title: "Adult Medicine & Endocrine Care | Child and Wellness Care",
  description:
    "Comprehensive adult healthcare by Dr. Murshed Alam (MBBS, DMRD, MD Medicine) covering diabetes, hypertension, thyroid, respiratory, cardiology, and gastro care.",
};

const ADULT_SERVICES = [
  {
    id: "diabetes",
    title: "Diabetes Care",
    description:
      "Diagnosis, ongoing glucose management, medication optimization, and personalized diabetes diet consultation.",
    image: "/images/imgi_5_Diabetes.jpeg",
    alt: "Blood glucose monitoring for diabetes care",
  },
  {
    id: "hypertension",
    title: "Hypertension & Blood Pressure",
    description:
      "Structured blood pressure evaluation, risk reduction, and long-term monitoring to protect heart and organ health.",
    image: "/images/imgi_6_Bloof-pressure-and-hypertension.jpeg",
    alt: "Blood pressure monitoring cuff",
  },
  {
    id: "respiratory",
    title: "Respiratory Diseases",
    description:
      "Evaluation and management of asthma, COPD, seasonal infections, and chronic breathing concerns.",
    image: "/images/imgi_8_Respiratory.jpeg",
    alt: "Respiratory evaluation and lung care",
  },
  {
    id: "thyroid",
    title: "Thyroid Care",
    description:
      "Screening, diagnosis, and balanced long-term management of thyroid and endocrine conditions.",
    image: "/images/imgi_7_thyroid.jpg",
    alt: "Thyroid endocrine consultation",
  },
  {
    id: "gastro",
    title: "Gastrointestinal Diseases",
    description:
      "Care for GERD, digestive discomfort, metabolic concerns, and acute or chronic gastrointestinal conditions.",
    image: "/images/imgi_9_gastro-1.jpeg",
    alt: "Gastrointestinal medical consultation",
  },
  {
    id: "cardiology",
    title: "Cardiology",
    description:
      "Preventive cardiovascular screening, risk assessment, and ongoing heart health consultation.",
    image: "/images/imgi_10_Cardio.jpeg",
    alt: "Cardiology heart care evaluation",
  },
  {
    id: "emergency-adult",
    title: "Emergency & Critical Care",
    description:
      "Prompt clinical judgment for acute illness, preventing gross metabolic problems and multi-organ dysfunction.",
    image: "/images/imgi_11_emergency-and-critical-care.jpeg",
    alt: "Critical care pulse oximetry monitoring",
  },
];

export default function AdultCarePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHero
          breadcrumb="Adult Care"
          title="Adult Medicine & Endocrine Care"
          description="Comprehensive internal medicine led by Dr. Murshed Alam (MBBS, DMRD Radio, MD Medicine — 18+ years experience) for diabetes, heart, lung, thyroid, and digestive health."
          primaryCtaLabel="Book Consultation"
          primaryCtaHref="/book"
          secondaryCtaLabel={`Call ${CLINIC_CONFIG.phones.primary.display}`}
          secondaryCtaHref={CLINIC_CONFIG.phones.primary.tel}
        />

        <section className="w-full bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-16">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {ADULT_SERVICES.map((svc) => (
                <article
                  key={svc.id}
                  id={svc.id}
                  className="flex flex-col border border-border bg-white"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-sky/30">
                    <Image
                      src={svc.image}
                      alt={svc.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h2 className="font-display text-[28px] leading-[1.1] font-light text-navy">
                        {svc.title}
                      </h2>
                      <p className="mt-3 text-[14px] leading-[22px] text-navy-muted">
                        {svc.description}
                      </p>
                    </div>
                    <div className="mt-6">
                      <Link
                        href="/book"
                        className="text-[13px] font-medium text-navy underline decoration-navy/40 underline-offset-4 hover:decoration-navy"
                      >
                        Request Appointment
                      </Link>
                    </div>
                  </div>
                </article>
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
