import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Quote,
  Mail,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Heart,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ContentContainer } from "@/components/shared/content-container";
import { SectionHeading } from "@/components/shared/section-heading";
import { AdmissionCTA } from "@/components/public/admission-cta";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Principal's Message | EduNova International School",
  description:
    "Read the welcome message and educational philosophy from Dr. Evelyn Vance, Academic Director & Head of School at EduNova International School.",
};

const leadershipTenets = [
  {
    icon: ShieldCheck,
    title: "Uncompromising Well-Being",
    description:
      "Creating an environment of emotional safety, mutual respect, and holistic physical wellness where every child is seen, valued, and encouraged.",
  },
  {
    icon: Sparkles,
    title: "Inquiry Over Memorization",
    description:
      "Guiding learners to ask incisive questions, think through first principles, and cultivate genuine intellectual independence.",
  },
  {
    icon: Heart,
    title: "Parent-School Covenant",
    description:
      "Maintaining an open, transparent, and collaborative partnership with families to nurture each scholar's distinctive developmental path.",
  },
];

export default function PrincipalMessagePage() {
  return (
    <div className="bg-white">
      {/* 1. Page Hero */}
      <PageHero
        badge="Academic Leadership"
        title="Principal's Welcome & Vision"
        description="A message to our students, parents, and community on fostering intellectual distinction, emotional resilience, and purposeful leadership."
        breadcrumbs={[
          { label: "About Us", href: "/about" },
          { label: "Principal's Message" },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button asChild variant="gold" size="sm" className="font-bold text-xs uppercase tracking-wider">
            <Link href="/admissions">Admissions Information</Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="bg-navy-900/60 border-white/20 text-white hover:bg-navy-800 text-xs">
            <Link href="/vision-mission">Vision & Mission</Link>
          </Button>
        </div>
      </PageHero>

      {/* 2. Main Editorial Letter & Portrait Section */}
      <section className="py-16 sm:py-20 bg-white border-b border-border/60">
        <ContentContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Portrait & Leadership Card (Sticky on desktop, 5 cols) */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-navy-100 aspect-[4/5] bg-navy-950">
                <Image
                  src="/images/home/principal-portrait.jpg"
                  alt="Dr. Evelyn Vance - Academic Director & Head of School"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 text-white p-4 rounded-xl bg-navy-950/85 backdrop-blur-md border border-white/10">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gold-400 block font-manrope">
                    Academic Director & Head of School
                  </span>
                  <h3 className="font-playfair text-xl font-bold text-white mt-0.5">
                    Dr. Evelyn Vance
                  </h3>
                  <span className="text-[11px] text-white/70 block font-manrope mt-1">
                    Demo Academic Leadership Persona • Illustrative Profile
                  </span>
                </div>
              </div>

              {/* Leadership Focus Areas Card */}
              <div className="bg-ivory rounded-2xl p-6 border border-border/80 space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gold-600 font-manrope">
                    Institutional Office
                  </span>
                  <h4 className="font-playfair text-base font-bold text-navy-900">
                    Office of the Principal
                  </h4>
                </div>

                <div className="space-y-3 text-xs text-charcoal/80 font-manrope">
                  <div className="flex items-start gap-2.5">
                    <Mail className="h-4 w-4 text-gold-600 mt-0.5 shrink-0" />
                    <div>
                      <span className="font-semibold block text-navy-900">Direct Inquiries:</span>
                      <span className="text-charcoal/70">principal.office@edunova.edu.in</span>
                      <span className="text-[10px] text-charcoal/50 block">(Demo Contact)</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Clock className="h-4 w-4 text-gold-600 mt-0.5 shrink-0" />
                    <div>
                      <span className="font-semibold block text-navy-900">Parent Consultations:</span>
                      <span className="text-charcoal/70">Tuesdays & Thursdays, 2:00 PM – 4:00 PM</span>
                      <span className="text-[10px] text-charcoal/50 block">(By Prior Secretariat Appointment)</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-border/60">
                  <Button asChild variant="outline" size="sm" className="w-full text-xs font-semibold">
                    <Link href="/contact">Schedule an Appointment</Link>
                  </Button>
                </div>
              </div>
            </div>

            {/* Right Column: Full Principal Letter (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-gold-600 font-manrope">
                  Executive Address
                </span>
                <h2 className="font-playfair text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-navy-900 leading-tight">
                  Educating With Discernment, Courage & Compassion
                </h2>
              </div>

              {/* Editorial Pull-Quote */}
              <div className="relative pl-6 py-3 border-l-4 border-gold-500 bg-ivory rounded-r-xl">
                <Quote className="h-5 w-5 text-gold-600/60 mb-1" />
                <p className="font-playfair text-base sm:text-lg italic text-navy-950 leading-relaxed font-medium">
                  &ldquo;True education does not merely train the intellect for professional competence;
                  it awakens the conscience, inspires lifelong wonder, and equips the spirit with the moral
                  discernment to act with nobility.&rdquo;
                </p>
              </div>

              {/* Letter Prose */}
              <div className="space-y-4 text-sm sm:text-base text-charcoal/80 font-manrope leading-relaxed">
                <p className="font-semibold text-navy-900">
                  Dear Students, Parents, and Esteemed Community Members,
                </p>

                <p>
                  It is a profound privilege to welcome you to EduNova International School. In a world
                  characterized by rapid technological change, interconnected economies, and profound social
                  transformations, the purpose of education has never been more vital—or more multifaceted.
                </p>

                <p>
                  At EduNova, our philosophy centers on the conviction that every learner is endowed with unique
                  intellectual gifts, artistic sensibilities, and moral potential. Our role as educators is not
                  to impose a rigid, standardized mold, but to cultivate fertile ground where curiosity flourishes,
                  resilience is built through constructive challenge, and academic mastery is achieved through
                  disciplined, joyful inquiry.
                </p>

                <p>
                  We have carefully assembled an academic continuum that bridges rigorous curricular standards with
                  progressive, experiential learning. From our Early Years foundation through to Senior Secondary
                  specialization, students are challenged to think deeply, analyze critically, communicate
                  persuasively, and collaborate with empathy across cultural boundaries.
                </p>

                <p>
                  Equally central to our mission is character formation. Academic brilliance without empathy or ethical
                  anchor is incomplete. At EduNova, we consciously nurture values of honesty, kindness, civic
                  responsibility, and environmental stewardship. We measure our success not merely by examinations
                  and university admissions, but by the kind of human beings our graduates become—thoughtful,
                  courageous, and compassionate contributors to our shared world.
                </p>

                <p>
                  To our prospective families: education is the most sacred triangular partnership in human life—a
                  collaborative covenant between student, family, and educators. We warmly invite you to walk our campus,
                  engage with our passionate faculty, observe our vibrant learning studios, and experience firsthand the
                  warmth, ambition, and community spirit that defines EduNova.
                </p>

                <p>
                  I look forward to partnering with each of you on this extraordinary journey of discovery.
                </p>
              </div>

              {/* Formal Sign-Off */}
              <div className="pt-6 border-t border-border space-y-2 font-manrope">
                <p className="text-xs text-charcoal/70">With warm regards and steadfast commitment,</p>
                <div className="pt-1">
                  <span className="font-playfair text-2xl font-bold text-navy-950 block italic">
                    Dr. Evelyn Vance
                  </span>
                  <span className="text-xs font-semibold text-gold-600 block mt-0.5">
                    Academic Director & Head of School
                  </span>
                  <span className="text-xs text-charcoal/60 block">
                    EduNova International School
                  </span>
                </div>
              </div>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 3. Three Core Leadership Tenets */}
      <section className="py-16 sm:py-20 bg-ivory border-b border-border/60">
        <ContentContainer>
          <SectionHeading
            tagline="Executive Commitments"
            title="Three Tenets of Our Academic Stewardship"
            subtitle="The foundational responsibilities that govern leadership decisions, faculty enrichment, and student welfare across our institution."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {leadershipTenets.map((tenet) => {
              const Icon = tenet.icon;
              return (
                <div
                  key={tenet.title}
                  className="bg-white rounded-2xl p-7 sm:p-8 border border-border shadow-xs hover:border-gold-500/40 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400 border border-gold-500/20 shadow-xs">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-playfair text-lg sm:text-xl font-bold text-navy-900">
                      {tenet.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal/70 font-manrope leading-relaxed">
                      {tenet.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Cross-Link Bar to About Us & Vision */}
          <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-white border border-border shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-600 font-manrope">
                Institutional Foundations
              </span>
              <h3 className="font-playfair text-xl sm:text-2xl font-bold text-navy-900">
                Explore Our Core Vision & Heritage
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild variant="gold" size="sm" className="font-bold text-xs uppercase tracking-wider">
                <Link href="/vision-mission">
                  <span>Vision & Mission</span>
                  <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm" className="text-xs">
                <Link href="/about">About EduNova</Link>
              </Button>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 4. Admission Call to Action */}
      <div className="py-6 sm:py-8 bg-white">
        <ContentContainer>
          <AdmissionCTA
            title="Experience the EduNova Community in Person"
            subtitle="We welcome parents and students to tour our learning studios, meet our educators, and explore our admissions criteria for the 2027–2028 academic year."
          />
        </ContentContainer>
      </div>
    </div>
  );
}
