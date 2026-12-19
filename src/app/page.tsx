import React from "react";
import { AnnouncementBar } from "@/components/public/announcement-bar";
import { PublicHeader } from "@/components/public/public-header";
import { HeroSection } from "@/components/public/home/hero-section";
import { WelcomeSection } from "@/components/public/home/welcome-section";
import { HighlightsSection } from "@/components/public/home/highlights-section";
import { PrincipalSection } from "@/components/public/home/principal-section";
import { WhyChooseSection } from "@/components/public/home/why-choose-section";
import { AcademicsSection } from "@/components/public/home/academics-section";
import { FacilitiesSection } from "@/components/public/home/facilities-section";
import { InfrastructureSection } from "@/components/public/home/infrastructure-section";
import { GallerySection } from "@/components/public/home/gallery-section";
import { EventsSection } from "@/components/public/home/events-section";
import { AchievementsSection } from "@/components/public/home/achievements-section";
import { TestimonialsSection } from "@/components/public/home/testimonials-section";
import { NewsSection } from "@/components/public/home/news-section";
import { AdmissionCTA } from "@/components/public/admission-cta";
import { ContactPreviewSection } from "@/components/public/home/contact-preview-section";
import { PublicFooter } from "@/components/public/public-footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white font-manrope">
      {/* 1. Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Premium Navigation Header */}
      <PublicHeader />

      <main className="flex-1">
        {/* 3. Full-screen Cinematic Hero Section */}
        <HeroSection />

        {/* 4. Welcome to EduNova */}
        <WelcomeSection />

        {/* 5. School Highlights */}
        <HighlightsSection />

        {/* 6. Principal's Message */}
        <PrincipalSection />

        {/* 7. Why Choose EduNova */}
        <WhyChooseSection />

        {/* 8. Academic Programs */}
        <AcademicsSection />

        {/* 9. Facilities */}
        <FacilitiesSection />

        {/* 10. Infrastructure */}
        <InfrastructureSection />

        {/* 11. Campus Gallery */}
        <GallerySection />

        {/* 12. Events & Activities */}
        <EventsSection />

        {/* 13. Achievements */}
        <AchievementsSection />

        {/* 14. Parent Testimonials */}
        <TestimonialsSection />

        {/* 15. News & Notices */}
        <NewsSection />

        {/* 16. Admission CTA */}
        <div className="py-6 sm:py-8 bg-ivory">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AdmissionCTA />
          </div>
        </div>

        {/* 17. Contact Preview */}
        <ContactPreviewSection />
      </main>

      {/* 18. Premium Footer */}
      <PublicFooter />
    </div>
  );
}
