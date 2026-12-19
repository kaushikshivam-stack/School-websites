import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Info, HelpCircle, Phone, Mail } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ContentContainer } from "@/components/shared/content-container";
import { AdmissionForm } from "@/components/forms/admission-form";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Apply for Admission (Session 2027–28) | EduNova International School",
  description:
    "Submit your five-step online admission application for Nursery to Grade XII at EduNova International School for the 2027–28 academic session.",
};

export default function ApplyPage() {
  return (
    <div className="bg-ivory min-h-screen">
      {/* 1. Page Hero */}
      <PageHero
        badge="Session 2027–2028"
        title="Apply for Admission"
        description="Begin your child's educational journey with EduNova. Complete our structured five-step online application to register for the 2027–2028 academic year."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Admissions", href: "/admissions" },
          { label: "Apply Online" },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button asChild variant="outline" size="sm" className="bg-navy-900/60 border-white/20 text-white hover:bg-navy-800 text-xs">
            <Link href="/admissions#eligibility">Check Age Eligibility</Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="bg-navy-900/60 border-white/20 text-white hover:bg-navy-800 text-xs">
            <Link href="/admissions">Admissions Overview</Link>
          </Button>
        </div>
      </PageHero>

      {/* 2. Demonstration Environment Notice */}
      <section className="pt-8 sm:pt-10">
        <ContentContainer>
          <div className="max-w-4xl mx-auto bg-amber-50/90 border border-amber-200/90 rounded-2xl p-5 sm:p-6 text-amber-900 flex items-start gap-3.5 shadow-xs">
            <Info className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm font-manrope space-y-1">
              <span className="font-bold block uppercase tracking-wider text-amber-900">
                Interactive Demonstration Application Mode
              </span>
              <p className="text-amber-900/90 leading-relaxed">
                This five-step admission application is an interactive frontend demonstration. In accordance with development protocols, <strong>no student or parent information will be stored or persisted in databases</strong>, and selected files will remain solely within local browser memory.
              </p>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 3. Five-Step Interactive Admission Form */}
      <section className="pb-16 sm:pb-24">
        <ContentContainer>
          <AdmissionForm />
        </ContentContainer>
      </section>

      {/* 4. Help & Admissions Assistance Desk */}
      <section className="py-12 bg-white border-t border-border/60">
        <ContentContainer>
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 p-6 sm:p-8 rounded-2xl bg-ivory border border-border/80">
            <div className="space-y-1.5 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 text-gold-700 text-xs font-bold uppercase tracking-wider font-manrope">
                <HelpCircle className="h-4 w-4" />
                <span>Application Assistance Desk</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-navy-900">
                Need Help Completing Your Application?
              </h3>
              <p className="text-xs text-charcoal/70 font-manrope max-w-md">
                Our admissions officers are available to assist with document specifications, grade selection, and sibling application inquiries.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 font-manrope text-xs font-semibold">
              <div className="flex items-center gap-2 text-navy-900 bg-white px-4 py-2.5 rounded-xl border border-border/70 shadow-2xs">
                <Phone className="h-4 w-4 text-gold-600" />
                <span>+91 (0) 11 2345 6789</span>
              </div>
              <div className="flex items-center gap-2 text-navy-900 bg-white px-4 py-2.5 rounded-xl border border-border/70 shadow-2xs">
                <Mail className="h-4 w-4 text-gold-600" />
                <span>admissions@edunova.edu.in</span>
              </div>
            </div>
          </div>
        </ContentContainer>
      </section>
    </div>
  );
}
