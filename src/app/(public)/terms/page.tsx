"use client";

import React from "react";
import Link from "next/link";
import {
  FileText,
  Info,
  AlertTriangle,
  Scale,
  ShieldAlert,
  GraduationCap,
  Sparkles,
  ExternalLink,
  Mail,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ContentContainer } from "@/components/shared/content-container";
import { AdmissionCTA } from "@/components/public/admission-cta";
import { Button } from "@/components/ui/button";

const termsSections = [
  { id: "purpose-scope", title: "1. Website Purpose & Scope of Terms" },
  { id: "demo-disclaimer", title: "2. Demonstration Content & Fictional Persona Notice" },
  { id: "institutional-claims", title: "3. Illustrative Institutional Information" },
  { id: "acceptable-use", title: "4. Acceptable Website Usage & Visitor Conduct" },
  { id: "intellectual-property", title: "5. Intellectual Property & Licensed Educational Media" },
  { id: "admissions-disclaimer", title: "6. Admissions & Application Form Legal Disclaimer" },
  { id: "external-links", title: "7. External References & Third-Party Services" },
  { id: "liability-warranty", title: "8. Limitation of Liability & Prototype Warranty" },
  { id: "terms-amendments", title: "9. Terms Amendments & Jurisdictional Framework" },
  { id: "contact-information", title: "10. Institutional Contact Information" },
];

export default function TermsPage() {
  return (
    <div className="bg-white">
      {/* 1. Page Hero */}
      <PageHero
        badge="Institutional Terms Document"
        title="Terms & Conditions of Service"
        description="Terms governing the access, review, and interaction with the EduNova International School digital demonstration portal."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button asChild variant="gold" size="sm" className="font-bold text-xs uppercase tracking-wider">
            <Link href="/privacy">Privacy Policy</Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="bg-navy-900/60 border-white/20 text-white hover:bg-navy-800 text-xs">
            <Link href="/contact">Contact Legal Office</Link>
          </Button>
        </div>
      </PageHero>

      {/* 2. Prominent Legal Draft / Prototype Notice */}
      <section className="py-6 bg-amber-50 border-b border-amber-200">
        <ContentContainer>
          <div className="flex items-start gap-4 max-w-4xl mx-auto">
            <AlertTriangle className="h-6 w-6 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-xs font-manrope space-y-1.5 text-amber-950">
              <span className="font-bold uppercase tracking-wider text-amber-900 block">
                DRAFT TERMS NOTICE — DEMONSTRATION PROTOTYPE ONLY
              </span>
              <p className="leading-relaxed">
                These terms govern usage of the conceptual website prototype of <strong>EduNova International School</strong>. In accordance with strict development roadmap controls, <strong>this website represents a demonstration interface</strong>. All interactive forms, circular numbers, and student profiles are illustrative. Formal legally binding terms and admission contracts will be enacted by the EduNova Governing Council upon campus commissioning.
              </p>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 3. Main Terms Content Layout */}
      <section className="py-16 sm:py-24 bg-white border-b border-border/60">
        <ContentContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Table of Contents Sticky Sidebar (4 Cols) */}
            <aside className="lg:col-span-4 hidden lg:block">
              <div className="sticky top-28 p-6 rounded-2xl bg-ivory border border-border/80 space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-gold-600 font-manrope block">
                  Contents & Index
                </span>
                <h3 className="font-playfair text-xl font-bold text-navy-900">
                  Terms of Use
                </h3>
                <nav className="space-y-1.5 pt-2">
                  {termsSections.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="block text-xs font-manrope text-charcoal/80 hover:text-gold-700 py-1.5 transition-colors border-l-2 border-transparent hover:border-gold-500 pl-2.5"
                    >
                      {sec.title}
                    </a>
                  ))}
                </nav>
                <div className="pt-4 border-t border-border/60 text-[11px] font-manrope text-charcoal/60">
                  Document Version: Draft 1.0 (Demo Cycle)<br />
                  Effective Date: October 2027
                </div>
              </div>
            </aside>

            {/* Main Terms Body (8 Cols) */}
            <div className="lg:col-span-8 space-y-12 font-manrope text-charcoal/85 leading-relaxed text-sm">
              {/* Section 1 */}
              <article id="purpose-scope" className="space-y-4 pt-2">
                <div className="flex items-center gap-2 text-gold-600">
                  <Scale className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Section 01</span>
                </div>
                <h2 className="font-playfair text-2xl font-bold text-navy-900">
                  1. Website Purpose & Scope of Terms
                </h2>
                <p>
                  These Terms and Conditions (&ldquo;Terms&rdquo;) govern your access to and review of the digital showcase website for EduNova International School (&ldquo;EduNova&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;). By accessing, viewing, or interacting with any page of this website, you acknowledge that you have read, understood, and agreed to these terms.
                </p>
                <p>
                  If you do not agree with any aspect of these terms, your sole recourse is to discontinue viewing and interacting with the website prototype.
                </p>
              </article>

              {/* Section 2 */}
              <article id="demo-disclaimer" className="space-y-4 pt-6 border-t border-border/60">
                <div className="flex items-center gap-2 text-gold-600">
                  <Info className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Section 02</span>
                </div>
                <h2 className="font-playfair text-2xl font-bold text-navy-900">
                  2. Demonstration Content & Fictional Persona Notice
                </h2>
                <p>
                  Visitors acknowledge and agree that this website serves as a functional demonstration of educational web architecture:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                  <li><strong>Illustrative Leadership Persona:</strong> References to Dr. Evelyn Vance, Head of School, represent conceptual institutional personas crafted for demonstration purposes.</li>
                  <li><strong>Illustrative Circulars & Notices:</strong> Administrative circular numbers (e.g. <code>CIR-2027-042 (Demo)</code>) and dates simulate school communications and do not constitute certified statutory notices.</li>
                  <li><strong>Illustrative Student Achievements:</strong> Award showcases, student competition honors, and recognitions represent illustrative educational examples rather than certified historical records.</li>
                </ul>
              </article>

              {/* Section 3 */}
              <article id="institutional-claims" className="space-y-4 pt-6 border-t border-border/60">
                <div className="flex items-center gap-2 text-gold-600">
                  <GraduationCap className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Section 03</span>
                </div>
                <h2 className="font-playfair text-2xl font-bold text-navy-900">
                  3. Illustrative Institutional Information
                </h2>
                <p>
                  Campus architecture descriptions, laboratory equipment inventories, and scholastic curricular pathways represent conceptual institutional planning for the 2027–28 academic cycle.
                </p>
                <p>
                  EduNova expressly disclaims any warranty that every described facility or educational program will operate precisely as configured in this digital prototype without administrative adjustments during campus launch.
                </p>
              </article>

              {/* Section 4 */}
              <article id="acceptable-use" className="space-y-4 pt-6 border-t border-border/60">
                <div className="flex items-center gap-2 text-gold-600">
                  <ShieldAlert className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Section 04</span>
                </div>
                <h2 className="font-playfair text-2xl font-bold text-navy-900">
                  4. Acceptable Website Usage & Visitor Conduct
                </h2>
                <p>
                  Visitors to the EduNova demonstration portal agree to use the Service solely for lawful, non-malicious, and informational purposes. You agree not to:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                  <li>Attempt to bypass, defeat, or manipulate client-side validation logic or prototype security boundaries.</li>
                  <li>Deploy automated scrapers, data-mining spiders, or denial-of-service scripts against the host web server.</li>
                  <li>Transmit fraudulent, defamatory, or abusive content through the demonstration contact or application forms.</li>
                  <li>Misrepresent the demonstration content as verified regulatory claims or legally certified accreditation documents.</li>
                </ul>
              </article>

              {/* Section 5 */}
              <article id="intellectual-property" className="space-y-4 pt-6 border-t border-border/60">
                <div className="flex items-center gap-2 text-gold-600">
                  <Sparkles className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Section 05</span>
                </div>
                <h2 className="font-playfair text-2xl font-bold text-navy-900">
                  5. Intellectual Property & Licensed Educational Media
                </h2>
                <p>
                  All website designs, layouts, graphics, typography scales, brand tokens, and software code are the intellectual property of EduNova International School and its technical development contributors.
                </p>
                <p>
                  Photographs and visual assets displayed on the website are licensed for conceptual educational presentation. No media asset may be extracted, redistributed, or repurposed for commercial exploitation without prior written authorization.
                </p>
              </article>

              {/* Section 6 */}
              <article id="admissions-disclaimer" className="space-y-4 pt-6 border-t border-border/60">
                <div className="flex items-center gap-2 text-gold-600">
                  <FileText className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Section 06</span>
                </div>
                <h2 className="font-playfair text-2xl font-bold text-navy-900">
                  6. Admissions & Application Form Legal Disclaimer
                </h2>
                <p>
                  Completion of the 5-step online admission form at <Link href="/apply" className="text-gold-700 font-semibold hover:underline">/apply</Link> operates strictly as an in-browser prototype interaction:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                  <li>Submission of the demonstration application form does <strong>not</strong> constitute a binding admission contract, nor does it guarantee student enrollment.</li>
                  <li>No fee transaction, deposit, or registration fee is collected or requested through this demonstration prototype.</li>
                  <li>Official enrollment offers are executed exclusively through formal written documentation issued by the Admissions Directorate following in-person campus verification.</li>
                </ul>
              </article>

              {/* Section 7 */}
              <article id="external-links" className="space-y-4 pt-6 border-t border-border/60">
                <div className="flex items-center gap-2 text-gold-600">
                  <ExternalLink className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Section 07</span>
                </div>
                <h2 className="font-playfair text-2xl font-bold text-navy-900">
                  7. External References & Third-Party Services
                </h2>
                <p>
                  This website may contain hyperlinks to educational bodies, examination councils, or community partner portals. EduNova has no operational control over external websites and accepts no responsibility or legal liability for the content, privacy practices, or availability of third-party platforms.
                </p>
              </article>

              {/* Section 8 */}
              <article id="liability-warranty" className="space-y-4 pt-6 border-t border-border/60">
                <div className="flex items-center gap-2 text-gold-600">
                  <Scale className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Section 08</span>
                </div>
                <h2 className="font-playfair text-2xl font-bold text-navy-900">
                  8. Limitation of Liability & Prototype Warranty
                </h2>
                <p>
                  This website prototype is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind, whether express or implied.
                </p>
                <p>
                  To the maximum extent permitted by applicable law, EduNova International School, its trustees, officers, and developers shall not be liable for any indirect, incidental, or consequential damages resulting from your use of or inability to access this demonstration website.
                </p>
              </article>

              {/* Section 9 */}
              <article id="terms-amendments" className="space-y-4 pt-6 border-t border-border/60">
                <div className="flex items-center gap-2 text-gold-600">
                  <FileText className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Section 09</span>
                </div>
                <h2 className="font-playfair text-2xl font-bold text-navy-900">
                  9. Terms Amendments & Jurisdictional Framework
                </h2>
                <p>
                  EduNova reserves the right to modify or replace these Terms at any time prior to institutional launch. These Terms shall be construed and interpreted in accordance with the substantive laws of the National Capital Territory of Delhi, India, without regard to conflict of law principles.
                </p>
              </article>

              {/* Section 10 */}
              <article id="contact-information" className="space-y-4 pt-6 border-t border-border/60">
                <div className="flex items-center gap-2 text-gold-600">
                  <Mail className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Section 10</span>
                </div>
                <h2 className="font-playfair text-2xl font-bold text-navy-900">
                  10. Institutional Contact Information
                </h2>
                <p>
                  For formal inquiries regarding institutional terms, legal policies, or governance matters, please contact:
                </p>
                <div className="p-5 rounded-2xl bg-ivory border border-border/80 space-y-2 text-xs">
                  <p className="font-bold text-navy-900 text-sm">EduNova Legal Affairs & Institutional Secretariat</p>
                  <p>Institutional Boulevard, Sector 14, New Delhi NCR, India</p>
                  <p>Email: <a href="mailto:legal@edunova.edu.in" className="text-gold-700 font-semibold hover:underline">legal@edunova.edu.in</a></p>
                  <p>Administrative Phone: +91 (0) 11 2345 6780</p>
                </div>
              </article>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 4. Global Admissions CTA */}
      <div className="py-8 bg-white">
        <ContentContainer>
          <AdmissionCTA
            title="Experience the EduNova Difference"
            subtitle="Walk through our campus, explore our progressive learning studios, and begin your child's journey toward distinction."
          />
        </ContentContainer>
      </div>
    </div>
  );
}