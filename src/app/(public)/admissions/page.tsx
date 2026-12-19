import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  Info,
  Mail,
  Phone,
  MapPin,
  Sparkles,
  ClipboardList,
  GraduationCap,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ContentContainer } from "@/components/shared/content-container";
import { SectionHeading } from "@/components/shared/section-heading";
import { AdmissionCTA } from "@/components/public/admission-cta";
import { AdmissionFAQ } from "@/components/public/admission-faq";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Admissions Overview & Guidelines (Session 2027–28) | EduNova International School",
  description:
    "Explore the admission process, age eligibility criteria, document checklists, and application guidelines for EduNova International School (Session 2027–28).",
};

const admissionJourneySteps = [
  {
    step: "01",
    title: "Discovery & Campus Walkthrough",
    description:
      "Begin by reviewing our curriculum frameworks, academic studios, and campus ethos online. Families are warmly invited to book a personalized campus walkthrough.",
    tagline: "First Impression",
  },
  {
    step: "02",
    title: "Online Application Submission",
    description:
      "Complete our intuitive 5-step digital application form. Provide foundational student records, academic history, and contact details for both parents or guardians.",
    tagline: "Formal Application",
  },
  {
    step: "03",
    title: "Interactive Dialogue & Assessment",
    description:
      "Younger applicants participate in an informal conversational play session. Students applying for Middle and Senior Secondary undergo a foundational competency review.",
    tagline: "Holistic Review",
  },
  {
    step: "04",
    title: "Provisional Offer of Admission",
    description:
      "Following the interactive review, the Admissions Committee communicates formal admission decisions accompanied by a comprehensive provisional offer packet.",
    tagline: "Committee Decision",
  },
  {
    step: "05",
    title: "Document Verification & Induction",
    description:
      "Finalize admission through verification of original certificates, fee completion, and attendance at our welcoming New Family Orientation program.",
    tagline: "Welcome to EduNova",
  },
];

const eligibilityTiers = [
  {
    stage: "Early Years Foundation",
    grades: "Nursery, LKG, UKG",
    indicativeAge: "3 to 5 Years",
    focus: "Experiential play, language immersion, motor skills, and sensory curiosity.",
  },
  {
    stage: "Primary School",
    grades: "Grades I to V",
    indicativeAge: "6 to 10 Years",
    focus: "Inquiry-led numeracy, environmental sciences, reading fluency, and creative arts.",
  },
  {
    stage: "Middle School",
    grades: "Grades VI to VIII",
    indicativeAge: "11 to 13 Years",
    focus: "Analytical discipline, empirical science labs, computational thinking, and languages.",
  },
  {
    stage: "Secondary School",
    grades: "Grades IX to X",
    indicativeAge: "14 to 15 Years",
    focus: "Scholastic rigor, board preparation, STEM specialization, and community leadership.",
  },
  {
    stage: "Senior Secondary",
    grades: "Grades XI to XII",
    indicativeAge: "16 to 18 Years",
    focus: "Pre-university streams in Science, Commerce, and Humanities with university guidance.",
  },
];

const ageGuidanceTable = [
  { grade: "Nursery", minAge: "3+ Years", cutoffDate: "As of 31st March 2027" },
  { grade: "LKG (Kindergarten 1)", minAge: "4+ Years", cutoffDate: "As of 31st March 2027" },
  { grade: "UKG (Kindergarten 2)", minAge: "5+ Years", cutoffDate: "As of 31st March 2027" },
  { grade: "Grade I", minAge: "6+ Years", cutoffDate: "As of 31st March 2027" },
  { grade: "Grade II to Grade V", minAge: "7+ to 10+ Years", cutoffDate: "Progressive Age Criteria" },
  { grade: "Grade VI to Grade VIII", minAge: "11+ to 13+ Years", cutoffDate: "Progressive Age Criteria" },
  { grade: "Grade IX to Grade X", minAge: "14+ to 15+ Years", cutoffDate: "Progressive Age Criteria" },
  { grade: "Grade XI to Grade XII", minAge: "16+ to 17+ Years", cutoffDate: "Based on Secondary Results" },
];

const documentChecklist = [
  {
    category: "Identity & Age Verification",
    items: [
      "Official Municipal Birth Certificate (Original + Self-attested copy)",
      "Recent passport-sized photographs of student (6 copies)",
      "Recent passport-sized photographs of both parents/guardians",
      "Government-issued photo identification proof of parents/guardians",
    ],
  },
  {
    category: "Academic Records",
    items: [
      "Report cards / progress records from previous 2 academic years (Grade II and above)",
      "Original Transfer Certificate (TC) from recognized institution counter-signed",
      "Character certificate from previous institution (for Secondary & Senior Secondary)",
    ],
  },
  {
    category: "Medical & Health Records",
    items: [
      "Certified immunization record and comprehensive child health certificate",
      "Special dietary or medical advisory notification form (if applicable)",
      "Blood group verification report signed by a registered physician",
    ],
  },
  {
    category: "Residence Proof",
    items: [
      "Valid proof of current residential address (Utility bill, Passport, or Registered Lease)",
      "Emergency contact local guardian declaration (for out-of-town scholars)",
    ],
  },
];

const admissionFAQs = [
  {
    question: "When do admissions open for the 2027–2028 academic session?",
    answer:
      "Online registrations and campus walkthroughs for Session 2027–28 commence in October 2026. Admissions for Nursery, Kindergarten, and Grade I remain open subject to batch intake capacity, while admissions for Grades II through XI depend on verifiable transfer seat vacancies.",
    category: "Schedule & Timeline",
  },
  {
    question: "What is the assessment criteria for admission into EduNova?",
    answer:
      "For Early Years applicants, we prioritize an informal, joyful observation session evaluating curiosity, comfort, and social readiness without formal testing. For Grades VI through XI, students undergo a constructive baseline interaction assessing linguistic articulation, mathematical reasoning, and conceptual sciences.",
    category: "Admissions Criteria",
  },
  {
    question: "What boards and curriculum frameworks are offered at EduNova?",
    answer:
      "EduNova provides an internationally aligned pedagogy blending progressive inquiry models in foundational years with a robust, nationally and globally recognized curriculum through Senior Secondary. We emphasize critical thinking, hands-on empirical experimentation, and creative arts.",
    category: "Curriculum",
  },
  {
    question: "Is student transportation available throughout the metropolitan area?",
    answer:
      "Yes. The school operates a fleet of air-conditioned, safety-regulated buses covering key residential corridors. Every bus is staffed with a certified driver and a dedicated female bus attendant.",
    category: "Facilities & Transport",
  },
  {
    question: "What student-teacher ratio is maintained in our classrooms?",
    answer:
      "To guarantee tailored pastoral attention and academic rigor, EduNova adheres to a low student-teacher ratio of 15:1 in Early Years studios and 22:1 in Middle and Senior Secondary classes.",
    category: "Academic Life",
  },
  {
    question: "Can parents tour the school campus prior to submitting an application?",
    answer:
      "Absolutely. We actively encourage families to experience our campus atmosphere, meet academic coordinators, and observe active studios firsthand. Private campus tours can be scheduled Monday through Saturday by contacting our Admissions Office.",
    category: "Campus Visit",
  },
];

export default function AdmissionsPage() {
  return (
    <div className="bg-white">
      {/* 1. Page Hero */}
      <PageHero
        badge="Admissions 2027–2028"
        title="Welcoming Future Leaders & Inquiring Minds"
        description="Join an inspiring international educational community where intellectual curiosity, moral integrity, and individual potential are cultivated with passion."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Admissions" },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button asChild variant="gold" size="sm" className="font-bold text-xs uppercase tracking-wider">
            <Link href="/apply" className="flex items-center gap-1.5">
              <span>Apply Online</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="bg-navy-900/60 border-white/20 text-white hover:bg-navy-800 text-xs">
            <Link href="#journey">Admission Journey</Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="bg-navy-900/60 border-white/20 text-white hover:bg-navy-800 text-xs">
            <Link href="#eligibility">Age & Eligibility</Link>
          </Button>
        </div>
      </PageHero>

      {/* 2. Welcome to EduNova Admissions & Demonstration Notice */}
      <section className="py-16 sm:py-20 bg-white border-b border-border/60">
        <ContentContainer>
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-600 font-manrope">
                Admissions Philosophy
              </span>
              <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-navy-900 leading-tight">
                An Intentional, Transparent & Inclusive Admission Pathway
              </h2>
              <p className="text-sm sm:text-base text-charcoal/80 font-manrope leading-relaxed max-w-3xl mx-auto">
                At EduNova International School, we look beyond mere grades. We welcome curious, compassionate,
                and spirited young learners who are excited to question the world, celebrate diverse perspectives,
                and discover their unique individual brilliance.
              </p>
            </div>

            {/* Demonstration Notice Box */}
            <div className="bg-amber-50/90 border border-amber-200/90 rounded-2xl p-6 text-amber-900 flex items-start gap-4 shadow-xs">
              <Info className="h-6 w-6 text-amber-700 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm font-manrope space-y-1.5">
                <span className="font-bold block uppercase tracking-wider text-amber-900">
                  Academic Session 2027–2028 Demonstration Notice
                </span>
                <p className="text-amber-900/90 leading-relaxed">
                  All admission policies, seat metrics, age thresholds, fee schedules, and intake dates described across this website illustrate an interactive demonstration model for EduNova International School. In accordance with project requirements, live admission processing and actual enrollment will be enabled following formal backend integration.
                </p>
              </div>
            </div>

            {/* 3 Core Admission Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              <div className="p-6 rounded-2xl bg-ivory border border-border/80 text-center space-y-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400 mx-auto">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h3 className="font-playfair text-lg font-bold text-navy-900">Merit & Character</h3>
                <p className="text-xs text-charcoal/70 font-manrope leading-relaxed">
                  We look for authentic curiosity, creative problem-solving, and a kind, cooperative spirit.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-ivory border border-border/80 text-center space-y-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400 mx-auto">
                  <CalendarCheck className="h-6 w-6" />
                </div>
                <h3 className="font-playfair text-lg font-bold text-navy-900">Transparent Stages</h3>
                <p className="text-xs text-charcoal/70 font-manrope leading-relaxed">
                  Every step of our 5-stage admission journey is clearly defined and openly communicated to parents.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-ivory border border-border/80 text-center space-y-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400 mx-auto">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <h3 className="font-playfair text-lg font-bold text-navy-900">Universal Inclusivity</h3>
                <p className="text-xs text-charcoal/70 font-manrope leading-relaxed">
                  We maintain a non-discriminatory, egalitarian admissions policy welcoming scholars from all communities.
                </p>
              </div>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 3. Step-by-Step Admission Journey */}
      <section id="journey" className="py-16 sm:py-20 bg-ivory border-b border-border/60 scroll-mt-20">
        <ContentContainer>
          <SectionHeading
            tagline="Admissions Roadmap"
            title="Your 5-Step Journey to EduNova"
            subtitle="A clear, respectful, and family-centered admission pathway designed to make joining our school community seamless."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mt-12">
            {admissionJourneySteps.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl p-6 border border-border/80 shadow-xs hover:border-gold-500/40 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-playfair text-3xl font-bold text-gold-600">
                      {item.step}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-charcoal/60 bg-ivory px-2 py-0.5 rounded border border-border/60 font-manrope">
                      {item.tagline}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-playfair text-lg font-bold text-navy-900">
                      {item.title}
                    </h3>
                    <p className="text-xs text-charcoal/70 font-manrope leading-relaxed mt-2">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-border/40 text-[11px] font-semibold text-gold-700 font-manrope flex items-center gap-1">
                  <span>Step {item.step} of 05</span>
                  <ArrowRight className="h-3 w-3" />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button asChild variant="gold" size="lg" className="w-full sm:w-auto font-bold text-xs uppercase tracking-wider shadow-sm max-w-xs">
              <Link href="/apply" className="flex items-center justify-center gap-2">
                <span>Start Online Application</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </ContentContainer>
      </section>

      {/* 4. Grade Eligibility Overview */}
      <section id="eligibility" className="py-16 sm:py-20 bg-white border-b border-border/60 scroll-mt-20">
        <ContentContainer>
          <SectionHeading
            tagline="Academic Spectrum"
            title="Grade Eligibility & Learning Horizons"
            subtitle="Explore our age continuum from Early Childhood to Pre-University Senior Secondary graduation."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {eligibilityTiers.map((tier) => (
              <div
                key={tier.stage}
                className="p-7 rounded-2xl bg-white border border-border/80 shadow-xs hover:border-gold-500/40 hover:shadow-md transition-all space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gold-700 bg-gold-500/10 px-2.5 py-0.5 rounded font-manrope">
                    {tier.indicativeAge}
                  </span>
                  <span className="text-xs font-semibold text-navy-900 font-manrope">
                    {tier.grades}
                  </span>
                </div>

                <h3 className="font-playfair text-xl font-bold text-navy-900">
                  {tier.stage}
                </h3>

                <p className="text-xs sm:text-sm text-charcoal/70 font-manrope leading-relaxed">
                  {tier.focus}
                </p>

                <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-navy-900 font-manrope">
                  <span>Admissions Open</span>
                  <Link href="/apply" className="text-gold-600 hover:text-gold-700 hover:underline flex items-center gap-1">
                    Apply <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Age Eligibility Guidance Table */}
          <div className="mt-16 bg-ivory rounded-3xl p-4 sm:p-8 lg:p-10 border border-border/80 overflow-hidden">
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-600 font-manrope">
                Illustrative Criteria
              </span>
              <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
                Age Eligibility Reference Guidelines
              </h3>
              <p className="text-xs sm:text-sm text-charcoal/70 font-manrope mt-2 leading-relaxed">
                The minimum entry ages tabulated below reflect standard national educational benchmarks as of 31st March 2027. Parents may seek guidance for special circumstances during the campus tour.
              </p>
            </div>

            <div className="w-full overflow-x-auto rounded-2xl border border-border/80 bg-white shadow-xs">
              <table className="w-full text-left text-xs sm:text-sm font-manrope">
                <thead className="bg-navy-950 text-white uppercase text-[11px] font-semibold tracking-wider">
                  <tr>
                    <th className="py-3.5 px-4 sm:px-6">Applying Grade</th>
                    <th className="py-3.5 px-4 sm:px-6">Minimum Age Guideline</th>
                    <th className="py-3.5 px-4 sm:px-6">Cut-Off Benchmark</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {ageGuidanceTable.map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-ivory/50"}>
                      <td className="py-3 px-4 sm:px-6 font-semibold text-navy-900">{row.grade}</td>
                      <td className="py-3 px-4 sm:px-6 text-charcoal/80 font-medium text-gold-700">{row.minAge}</td>
                      <td className="py-3 px-4 sm:px-6 text-charcoal/60">{row.cutoffDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-[11px] text-charcoal/60 font-manrope mt-4 italic">
              * Note: Age criteria are indicative demonstration guidelines. Formal determinations adhere to regulatory educational directives and individual developmental evaluations.
            </p>
          </div>
        </ContentContainer>
      </section>

      {/* 5. Requirements & Document Checklist */}
      <section className="py-16 sm:py-20 bg-white border-b border-border/60">
        <ContentContainer>
          <SectionHeading
            tagline="Documentation Preparedness"
            title="Required Documents & Application Checklist"
            subtitle="Keep digital scans and physical copies ready to ensure swift processing of your child's admission."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 max-w-5xl mx-auto">
            {documentChecklist.map((group) => (
              <div
                key={group.category}
                className="bg-ivory rounded-2xl p-6 sm:p-7 border border-border/80 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                    <ClipboardList className="h-5 w-5" />
                  </div>
                  <h3 className="font-playfair text-lg font-bold text-navy-900">
                    {group.category}
                  </h3>
                </div>

                <ul className="space-y-2.5 pt-2">
                  {group.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-charcoal/80 font-manrope">
                      <CheckCircle2 className="h-4 w-4 text-gold-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 p-5 rounded-2xl bg-navy-950 text-white max-w-3xl mx-auto text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-400 font-manrope">
              Digital Document Scanning
            </span>
            <p className="text-xs sm:text-sm text-white/80 font-manrope">
              During the online application, you will be invited to select PDF, JPG, or PNG files (up to 5MB). In this demonstration version, files remain entirely private on your device.
            </p>
          </div>
        </ContentContainer>
      </section>

      {/* 6. Admission FAQ Accordion */}
      <section className="py-16 sm:py-20 bg-ivory border-b border-border/60">
        <ContentContainer>
          <SectionHeading
            tagline="Frequently Asked Questions"
            title="Admission Queries Answered"
            subtitle="Find answers to common questions regarding timelines, eligibility criteria, campus visits, and academic streams."
            align="center"
          />

          <div className="mt-12">
            <AdmissionFAQ items={admissionFAQs} />
          </div>
        </ContentContainer>
      </section>

      {/* 7. Admissions Office & Contact Desk */}
      <section className="py-16 sm:py-20 bg-white border-b border-border/60">
        <ContentContainer>
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-navy-950 to-navy-900 rounded-3xl p-5 sm:p-8 lg:p-12 text-white border border-navy-800 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-gold-400 font-manrope">
                  Admissions Office & Concierge
                </span>
                <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-white">
                  Have Specific Questions? Speak With Our Admissions Deans
                </h3>
                <p className="text-xs sm:text-sm text-white/75 font-manrope leading-relaxed">
                  Our dedicated admissions counselors are available to answer your curricular inquiries, discuss transportation routes, and arrange private campus walkthroughs.
                </p>

                <div className="space-y-2.5 pt-2 text-xs sm:text-sm font-manrope text-white/90">
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 text-gold-400 shrink-0" />
                    <span>Office Hours: Monday – Friday: 8:00 AM – 4:30 PM | Saturday: 8:30 AM – 1:30 PM</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-gold-400 shrink-0" />
                    <span>Direct Helpline: +91 (0) 11 2345 6789 (Admissions Desk)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-gold-400 shrink-0" />
                    <span>Admissions Email: admissions@edunova.edu.in</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-gold-400 shrink-0" />
                    <span>Admissions Welcome Pavilion, EduNova Knowledge Campus, Institutional Boulevard, Sector 14, New Delhi NCR, India (Demonstration Campus)</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3 justify-center">
                <Button asChild variant="gold" size="lg" className="w-full font-bold text-xs uppercase tracking-wider">
                  <Link href="/apply">
                    <span>Apply for Admission</span>
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full border-white/30 text-white hover:bg-white/10 text-xs">
                  <Link href="/contact">Schedule a Campus Visit</Link>
                </Button>
              </div>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 8. Admission CTA */}
      <div className="py-6 sm:py-8 bg-white">
        <ContentContainer>
          <AdmissionCTA
            title="Ready to Take the First Step?"
            subtitle="Complete the online application today to begin your child's transformative educational journey at EduNova."
          />
        </ContentContainer>
      </div>
    </div>
  );
}
