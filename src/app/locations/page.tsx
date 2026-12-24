import type { Metadata } from "next";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { MobileActionBar } from "@/components/sections/MobileActionBar";
import { PageHero } from "@/components/PageHero";
import { ChambersSection } from "@/components/sections/ChambersSection";
import { AppointmentFormSection } from "@/components/sections/AppointmentFormSection";
import { CLINIC_CONFIG } from "@/config/clinic";

export const metadata: Metadata = {
  title: "Locations & Chambers in Newtown, Kolkata | Child and Wellness Care",
  description:
    "Visit Child and Wellness Care in Newtown or consult at Charnock Hospital, Apollo Clinic Baguiati, Suraksha Diagnostics, and NIDAAN Clinic.",
};

export default function LocationsPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHero
          breadcrumb="Locations"
          title="Clinic & Chamber Locations"
          description={`Our primary clinic is at ${CLINIC_CONFIG.address.full}. We also consult across four hospital and diagnostic chambers in Kolkata.`}
          primaryCtaLabel="Book Appointment"
          primaryCtaHref="/book"
          secondaryCtaLabel={`Call ${CLINIC_CONFIG.phones.primary.display}`}
          secondaryCtaHref={CLINIC_CONFIG.phones.primary.tel}
        />

        <ChambersSection />
        <AppointmentFormSection />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
