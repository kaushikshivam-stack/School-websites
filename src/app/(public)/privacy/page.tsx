"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldAlert,
  Info,
  Lock,
  FileText,
  UserCheck,
  Database,
  Eye,
  RefreshCw,
  Mail,
  AlertTriangle,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ContentContainer } from "@/components/shared/content-container";
import { AdmissionCTA } from "@/components/public/admission-cta";
import { Button } from "@/components/ui/button";

const policySections = [
  { id: "demo-status", title: "1. Website & Demonstration Status" },
  { id: "future-collection", title: "2. Information a Future Operational Site May Collect" },
  { id: "processing-purposes", title: "3. Intended Data Processing Purposes" },
  { id: "minor-safeguards", title: "4. Student & Minor Information Safeguards" },
  { id: "document-handling", title: "5. Document Handling & Verification Procedures" },
  { id: "security-principles", title: "6. Security Principles & Technical Architecture" },
  { id: "retention-deletion", title: "7. Retention, Archival & Deletion Principles" },
  { id: "cookies-storage", title: "8. Cookies, Local Storage & Analytical Tools" },
  { id: "privacy-contacts", title: "9. Contact for Privacy & Data Protection Enquiries" },
  { id: "policy-updates", title: "10. Policy Evolution & Statutory Reviews" },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white">
      {/* 1. Page Hero */}
      <PageHero
        badge="Institutional Policy Document"
        title="Privacy Policy & Data Principles"
        description="Our institutional commitment to transparent, responsible, and privacy-first information handling for prospective families, students, and community members."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button asChild variant="gold" size="sm" className="font-bold text-xs uppercase tracking-wider">
            <Link href="/terms">Terms & Conditions</Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="bg-navy-900/60 border-white/20 text-white hover:bg-navy-800 text-xs">
            <Link href="/contact">Contact Data Office</Link>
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
                DRAFT DOCUMENT NOTICE — PROTOTYPE REVIEW ONLY
              </span>
              <p className="leading-relaxed">
                This document represents a conceptual privacy policy prepared exclusively for the <strong>EduNova International School demonstration prototype</strong>. In compliance with strict project integrity guidelines, <strong>no live personal data is gathered, transmitted, or stored by this demonstration portal</strong>. This policy framework is subject to comprehensive legal review and statutory regulatory audit prior to production commissioning.
              </p>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 3. Main Policy Content Layout */}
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
                  Policy Framework
                </h3>
                <nav className="space-y-1.5 pt-2">
                  {policySections.map((sec) => (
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

            {/* Main Policy Body (8 Cols) */}
            <div className="lg:col-span-8 space-y-12 font-manrope text-charcoal/85 leading-relaxed text-sm">
              {/* Section 1 */}
              <article id="demo-status" className="space-y-4 pt-2">
                <div className="flex items-center gap-2 text-gold-600">
                  <Info className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Section 01</span>
                </div>
                <h2 className="font-playfair text-2xl font-bold text-navy-900">
                  1. Website & Demonstration Status
                </h2>
                <p>
                  This website (the &ldquo;Service&rdquo;) is an interactive design and engineering prototype developed to showcase the digital presence and user experience of EduNova International School. Currently, all admissions forms, contact forms, search queries, and interactive dialogs run entirely client-side in browser memory.
                </p>
                <p>
                  The current prototype does not connect to live backend databases, third-party marketing trackers, or customer relationship management (CRM) software. Consequently, no real personal identifying information is harvested, processed, or persisted during your interaction with this demonstration platform.
                </p>
              </article>

              {/* Section 2 */}
              <article id="future-collection" className="space-y-4 pt-6 border-t border-border/60">
                <div className="flex items-center gap-2 text-gold-600">
                  <Database className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Section 02</span>
                </div>
                <h2 className="font-playfair text-2xl font-bold text-navy-900">
                  2. Information a Future Operational Site May Collect
                </h2>
                <p>
                  Upon full administrative deployment, an operational school portal will responsibly collect necessary categories of data to administer academic, admission, and pastoral responsibilities:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                  <li><strong>Student Information:</strong> Legal name, date of birth, gender, nationality, previous scholastic records, language spoken, and medical or dietary advisories.</li>
                  <li><strong>Parent/Guardian Information:</strong> Full names, residential addresses, primary contact telephone numbers, email addresses, and emergency contact designations.</li>
                  <li><strong>Verification Documents:</strong> Certified birth certificates, academic transcripts, proof of residential address, and immunization records as required by local educational authorities.</li>
                  <li><strong>Portal Telemetry:</strong> Authenticated account login records, IP addresses, and secure audit trails to safeguard account access.</li>
                </ul>
              </article>

              {/* Section 3 */}
              <article id="processing-purposes" className="space-y-4 pt-6 border-t border-border/60">
                <div className="flex items-center gap-2 text-gold-600">
                  <FileText className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Section 03</span>
                </div>
                <h2 className="font-playfair text-2xl font-bold text-navy-900">
                  3. Intended Data Processing Purposes
                </h2>
                <p>
                  In a production environment, personal data will be processed strictly under legitimate institutional grounds, including:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-ivory border border-border/60 space-y-1">
                    <span className="font-bold text-navy-900 text-xs block">Academic Administration</span>
                    <p className="text-xs text-charcoal/70">Coordinating admissions diagnostic assessments, classroom grouping, timetabling, and scholastic examinations.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-ivory border border-border/60 space-y-1">
                    <span className="font-bold text-navy-900 text-xs block">Health & Well-Being</span>
                    <p className="text-xs text-charcoal/70">Managing school infirmary care, medical emergency protocols, allergy awareness, and dietary safeguards.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-ivory border border-border/60 space-y-1">
                    <span className="font-bold text-navy-900 text-xs block">Parent Communication</span>
                    <p className="text-xs text-charcoal/70">Delivering circulars, academic progress portfolios, parent-teacher consultation schedules, and emergency transit updates.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-ivory border border-border/60 space-y-1">
                    <span className="font-bold text-navy-900 text-xs block">Statutory Compliance</span>
                    <p className="text-xs text-charcoal/70">Fulfilling mandatory scholastic audits, regulatory child protection reporting, and education board certifications.</p>
                  </div>
                </div>
              </article>

              {/* Section 4 */}
              <article id="minor-safeguards" className="space-y-4 pt-6 border-t border-border/60">
                <div className="flex items-center gap-2 text-gold-600">
                  <UserCheck className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Section 04</span>
                </div>
                <h2 className="font-playfair text-2xl font-bold text-navy-900">
                  4. Student & Minor Information Safeguards
                </h2>
                <p>
                  EduNova recognizes the paramount importance of protecting minors&rsquo; privacy. Our foundational policy dictates:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                  <li>Direct enrollment inquiries for children must always be submitted by legal parents or guardians.</li>
                  <li>No commercial advertising, behavioural profiling, or algorithmic marketing will ever be conducted using student records.</li>
                  <li>Public visual media, campus photography, and student work will only be published with explicit written consent from parents or guardians.</li>
                </ul>
              </article>

              {/* Section 5 */}
              <article id="document-handling" className="space-y-4 pt-6 border-t border-border/60">
                <div className="flex items-center gap-2 text-gold-600">
                  <Lock className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Section 05</span>
                </div>
                <h2 className="font-playfair text-2xl font-bold text-navy-900">
                  5. Document Handling & Verification Procedures
                </h2>
                <p>
                  During the prototype phase, uploaded files on the admissions application remain purely inside your browser session and are wiped immediately upon tab closure.
                </p>
                <p>
                  In the future operational system, digital documents will be stored in isolated, access-controlled document buckets. Verification is conducted solely by appointed Registrar officers, and access privileges are revoked upon completion of admission evaluations.
                </p>
              </article>

              {/* Section 6 */}
              <article id="security-principles" className="space-y-4 pt-6 border-t border-border/60">
                <div className="flex items-center gap-2 text-gold-600">
                  <ShieldAlert className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Section 06</span>
                </div>
                <h2 className="font-playfair text-2xl font-bold text-navy-900">
                  6. Security Principles & Technical Architecture
                </h2>
                <p>
                  To maintain absolute truthfulness, EduNova does not claim certifications or security seals that have not been audited. Our planned technical architecture embodies modern defensive standards:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                  <li>Transport-layer encryption (HTTPS/TLS) across all digital endpoints.</li>
                  <li>Strict role-based access control (RBAC) preventing unauthorized educator or staff access to confidential medical or financial records.</li>
                  <li>Principle of least privilege applied to all administrative database accounts and internal API services.</li>
                </ul>
              </article>

              {/* Section 7 */}
              <article id="retention-deletion" className="space-y-4 pt-6 border-t border-border/60">
                <div className="flex items-center gap-2 text-gold-600">
                  <RefreshCw className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Section 07</span>
                </div>
                <h2 className="font-playfair text-2xl font-bold text-navy-900">
                  7. Retention, Archival & Deletion Principles
                </h2>
                <p>
                  Institutional data retention schedules will balance academic archival obligations with data minimization:
                </p>
                <p>
                  Unsuccessful applicant dossiers will be securely purged following the close of the annual admissions cycle. Permanent scholastic records (such as graduation certificates and official transcripts) will be retained in accordance with national education board mandates.
                </p>
              </article>

              {/* Section 8 */}
              <article id="cookies-storage" className="space-y-4 pt-6 border-t border-border/60">
                <div className="flex items-center gap-2 text-gold-600">
                  <Eye className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Section 08</span>
                </div>
                <h2 className="font-playfair text-2xl font-bold text-navy-900">
                  8. Cookies, Local Storage & Analytical Tools
                </h2>
                <p>
                  This prototype website utilizes only strictly necessary functional cookies and in-memory state required for navigation responsiveness, announcement bar dismissal, and form preview.
                </p>
                <p>
                  We do not embed third-party tracking pixels, ad-tech cookies, or social media tracking beacons. Any future analytical metrics will use privacy-preserving, aggregated telemetry that does not profile individual households.
                </p>
              </article>

              {/* Section 9 */}
              <article id="privacy-contacts" className="space-y-4 pt-6 border-t border-border/60">
                <div className="flex items-center gap-2 text-gold-600">
                  <Mail className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Section 09</span>
                </div>
                <h2 className="font-playfair text-2xl font-bold text-navy-900">
                  9. Contact for Privacy & Data Protection Enquiries
                </h2>
                <p>
                  For inquiries regarding institutional data principles, privacy policy reviews, or prospective student records, please contact:
                </p>
                <div className="p-5 rounded-2xl bg-ivory border border-border/80 space-y-2 text-xs">
                  <p className="font-bold text-navy-900 text-sm">EduNova Data Governance & Compliance Desk</p>
                  <p>Institutional Boulevard, Sector 14, New Delhi NCR, India</p>
                  <p>Email: <a href="mailto:privacy@edunova.edu.in" className="text-gold-700 font-semibold hover:underline">privacy@edunova.edu.in</a></p>
                  <p>Administrative Phone: +91 (0) 11 2345 6780</p>
                </div>
              </article>

              {/* Section 10 */}
              <article id="policy-updates" className="space-y-4 pt-6 border-t border-border/60">
                <div className="flex items-center gap-2 text-gold-600">
                  <FileText className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Section 10</span>
                </div>
                <h2 className="font-playfair text-2xl font-bold text-navy-900">
                  10. Policy Evolution & Statutory Reviews
                </h2>
                <p>
                  This draft will be updated following formal legal and regulatory reviews by the EduNova Governing Council ahead of the 2027–28 academic session inauguration. When revisions occur, the updated effective date will be prominently displayed atop this document.
                </p>
              </article>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 4. Global Admissions CTA */}
      <div className="py-8 bg-white">
        <ContentContainer>
          <AdmissionCTA
            title="Discover the EduNova Standard of Learning"
            subtitle="Explore our academic philosophy, state-of-the-art laboratories, and admissions roadmap for the 2027–28 academic cycle."
          />
        </ContentContainer>
      </div>
    </div>
  );
}