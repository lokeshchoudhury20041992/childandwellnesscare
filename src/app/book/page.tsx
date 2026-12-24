import type { Metadata } from "next";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { MobileActionBar } from "@/components/sections/MobileActionBar";
import { PageHero } from "@/components/PageHero";
import { AppointmentFormSection } from "@/components/sections/AppointmentFormSection";
import { ChambersSection } from "@/components/sections/ChambersSection";
import { CLINIC_CONFIG } from "@/config/clinic";

export const metadata: Metadata = {
  title: "Book Appointment | Child and Wellness Care, Newtown Kolkata",
  description:
    "Request a pediatric, vaccination, or adult medicine appointment with Dr. Sovana Hoque or Dr. Murshed Alam in Newtown, Kolkata.",
};

export default function BookPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHero
          breadcrumb="Book Appointment"
          title="Book a Consultation"
          description="Request a visit with Dr. Sovana Hoque or Dr. Murshed Alam, or reach our clinic directly by phone or WhatsApp."
          secondaryCtaLabel={`Call ${CLINIC_CONFIG.phones.primary.display}`}
          secondaryCtaHref={CLINIC_CONFIG.phones.primary.tel}
        />

        <AppointmentFormSection />
        <ChambersSection />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
