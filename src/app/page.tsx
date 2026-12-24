import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { CareSpotlightSection } from "@/components/sections/CareSpotlightSection";
import { DoctorsSection } from "@/components/sections/DoctorsSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ChambersSection } from "@/components/sections/ChambersSection";
import { UrgentCareSection } from "@/components/sections/UrgentCareSection";
import { VaccinationSection } from "@/components/sections/VaccinationSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { FamilyBannerSection } from "@/components/sections/FamilyBannerSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { AppointmentFormSection } from "@/components/sections/AppointmentFormSection";
import { Footer } from "@/components/sections/Footer";
import { MobileActionBar } from "@/components/sections/MobileActionBar";

/**
 * Exact section rhythm modeled on https://www.skinlaundry.com/ (measured in DESIGN.md):
 * 0. Announcement Bar (45px, #EAF5F8)
 * 1. Sticky Header (72px desktop / 56px mobile, #FFFFFF)
 * 2. Full-Bleed Editorial Hero (16:9 desktop / 3:4 mobile)
 * 3. Navy Split Feature — Care Spotlight (4:5 portrait photo left, copy right)
 * 4. Blush Paired Showcase — Doctors (1:1 real portraits) & Parent Reviews
 * 5. White Locations Carousel — Clinic & Chambers (filter pills + bottom Book Now bar)
 * 6. Navy Wide Feature — Urgent & Emergency Care
 * 7. Blush 50/50 Split — WHO & IAP Vaccination Centre
 * 8. Navy 4-Column Portrait Grid — Core Pillars of Care (4:5 editorial portraits)
 * 9. Full-Bleed 3:2 Banner — Calm Space Built for Growing Families
 * 10. Pale Sky Appointment Form (honest non-fake submission handling)
 * 11. White 50/50 Split — The Care Journal (latest 3 real posts)
 * 12. Compact Navy Footer
 * + Fixed Mobile Bottom Action Bar (Call · WhatsApp · Book)
 */
export default function HomePage() {
  return (
    <>
      <Header />

      <main id="main-content">
        <Hero />
        <CareSpotlightSection />
        <DoctorsSection />
        <ReviewsSection />
        <ChambersSection />
        <UrgentCareSection />
        <VaccinationSection />
        <ServicesSection />
        <FamilyBannerSection />
        <AppointmentFormSection />
        <BlogSection />
      </main>

      <Footer />
      <MobileActionBar />
    </>
  );
}
