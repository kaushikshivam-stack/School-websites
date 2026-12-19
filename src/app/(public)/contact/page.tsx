"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Building,
  GraduationCap,
  Bus,
  Info,
  Compass,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ContentContainer } from "@/components/shared/content-container";
import { AdmissionCTA } from "@/components/public/admission-cta";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  category: string;
  subject: string;
  message: string;
  consent: boolean;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  category?: string;
  subject?: string;
  message?: string;
  consent?: string;
}

const initialFormData: ContactFormData = {
  fullName: "",
  email: "",
  phone: "",
  category: "",
  subject: "",
  message: "",
  consent: false,
};

const enquiryCategories = [
  "Admissions & Enrollment (2027–28)",
  "Curriculum & Academic Inquiries",
  "Campus Tours & Visit Scheduling",
  "Student Transport & Facilities",
  "Careers & Faculty Recruitment",
  "General Administration",
];

const sampleData: ContactFormData = {
  fullName: "Vikram Malhotra",
  email: "vikram.malhotra@example.com",
  phone: "+91 98765 43210",
  category: "Admissions & Enrollment (2027–28)",
  subject: "Inquiry Regarding Grade 6 Middle School Admissions",
  message:
    "Dear Admissions Directorate, we are relocating to the NCR region and would like to learn more about the middle school curriculum, STEM laboratory facilities, and upcoming diagnostic assessment sessions.",
  consent: true,
};

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [referenceCode, setReferenceCode] = useState("");

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Name must be at least 2 characters.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Contact phone number is required.";
    } else if (!/^[0-9+()\- ]{7,18}$/.test(formData.phone.trim())) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    if (!formData.category) {
      newErrors.category = "Please select an enquiry category.";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject line is required.";
    } else if (formData.subject.trim().length < 3) {
      newErrors.subject = "Subject must be at least 3 characters.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message details are required.";
    } else if (formData.message.trim().length < 15) {
      newErrors.message = "Please provide at least 15 characters describing your enquiry.";
    }

    if (!formData.consent) {
      newErrors.consent = "You must acknowledge this demonstration form.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      // Generate a mock demonstration reference code
      const randomRef = `ENQ-2027-${Math.floor(1000 + Math.random() * 9000)}`;
      setReferenceCode(randomRef);
      setIsSubmitted(true);
      window.scrollTo({ top: 350, behavior: "smooth" });
    }
  };

  const handlePrefill = () => {
    setFormData(sampleData);
    setErrors({});
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setErrors({});
    setIsSubmitted(false);
    setReferenceCode("");
  };

  return (
    <div className="bg-white">
      {/* 1. Page Hero */}
      <PageHero
        badge="Connect With EduNova"
        title="We Welcome Your Dialogue & Inquiries"
        description="Whether exploring enrollment for your child, scheduling an in-person campus walk, or connecting with our administrative departments, our team is at your service."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button asChild variant="gold" size="sm" className="font-bold text-xs uppercase tracking-wider">
            <Link href="/admissions">Admissions Overview</Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="bg-navy-900/60 border-white/20 text-white hover:bg-navy-800 text-xs">
            <Link href="/faq">Read Common FAQs</Link>
          </Button>
        </div>
      </PageHero>

      {/* 2. Key Contact Cards Strip */}
      <section className="py-12 bg-ivory border-b border-border/60">
        <ContentContainer>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-gold-600 font-manrope">
                Institutional Directory
              </span>
              <h2 className="font-playfair text-xl sm:text-2xl font-bold text-navy-900 mt-0.5">
                Campus Contact Departments
              </h2>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-900/5 text-navy-800 text-[11px] font-manrope border border-navy-900/10">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              <span>Illustrative Demonstration Directory &amp; Contacts</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Admissions Helpdesk */}
            <div className="p-6 rounded-2xl bg-white border border-border/80 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="h-10 w-10 rounded-xl bg-navy-900/5 text-navy-900 flex items-center justify-center mb-4 border border-navy-900/10">
                  <GraduationCap className="h-5 w-5 text-gold-600" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gold-600 font-manrope">
                  Admissions Office
                </span>
                <h3 className="font-playfair text-lg font-bold text-navy-900 mt-1">
                  Admissions Directorate
                </h3>
                <p className="text-xs text-charcoal/70 font-manrope mt-2 leading-relaxed">
                  Guidance on applications, diagnostic interviews, age eligibility, and campus walk appointments.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-border/60 text-xs font-manrope space-y-1.5">
                <p className="font-bold text-navy-900">
                  <a href="tel:+911123456789" className="hover:text-gold-600 transition-colors">
                    +91 (0) 11 2345 6789
                  </a>
                </p>
                <p className="text-charcoal/70">
                  <a href="mailto:admissions@edunova.edu.in" className="hover:text-gold-600 transition-colors">
                    admissions@edunova.edu.in
                  </a>
                </p>
              </div>
            </div>

            {/* General Administration */}
            <div className="p-6 rounded-2xl bg-white border border-border/80 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="h-10 w-10 rounded-xl bg-navy-900/5 text-navy-900 flex items-center justify-center mb-4 border border-navy-900/10">
                  <Building className="h-5 w-5 text-gold-600" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gold-600 font-manrope">
                  Central Campus
                </span>
                <h3 className="font-playfair text-lg font-bold text-navy-900 mt-1">
                  General Administration
                </h3>
                <p className="text-xs text-charcoal/70 font-manrope mt-2 leading-relaxed">
                  Institutional communications, public affairs, transcript requests, and parent portal assistance.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-border/60 text-xs font-manrope space-y-1.5">
                <p className="font-bold text-navy-900">
                  <a href="tel:+911123456780" className="hover:text-gold-600 transition-colors">
                    +91 (0) 11 2345 6780
                  </a>
                </p>
                <p className="text-charcoal/70">
                  <a href="mailto:info@edunova.edu.in" className="hover:text-gold-600 transition-colors">
                    info@edunova.edu.in
                  </a>
                </p>
              </div>
            </div>

            {/* Transport & Facilities */}
            <div className="p-6 rounded-2xl bg-white border border-border/80 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="h-10 w-10 rounded-xl bg-navy-900/5 text-navy-900 flex items-center justify-center mb-4 border border-navy-900/10">
                  <Bus className="h-5 w-5 text-gold-600" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gold-600 font-manrope">
                  Logistics & Safety
                </span>
                <h3 className="font-playfair text-lg font-bold text-navy-900 mt-1">
                  Transport Helpdesk
                </h3>
                <p className="text-xs text-charcoal/70 font-manrope mt-2 leading-relaxed">
                  Route planning, GPS-tracked bus networks, transit stops, and safety surveillance inquiries.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-border/60 text-xs font-manrope space-y-1.5">
                <p className="font-bold text-navy-900">
                  <a href="tel:+911123456785" className="hover:text-gold-600 transition-colors">
                    +91 (0) 11 2345 6785
                  </a>
                </p>
                <p className="text-charcoal/70">
                  <a href="mailto:transport@edunova.edu.in" className="hover:text-gold-600 transition-colors">
                    transport@edunova.edu.in
                  </a>
                </p>
              </div>
            </div>

            {/* Visiting & Office Hours */}
            <div className="p-6 rounded-2xl bg-navy-950 text-white border border-gold-500/30 shadow-xs flex flex-col justify-between">
              <div>
                <div className="h-10 w-10 rounded-xl bg-white/10 text-gold-400 flex items-center justify-center mb-4 border border-white/10">
                  <Clock className="h-5 w-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gold-400 font-manrope">
                  Hours of Operation
                </span>
                <h3 className="font-playfair text-lg font-bold text-white mt-1">
                  Campus Office Hours
                </h3>
                <div className="text-xs text-white/80 font-manrope mt-3 space-y-2 leading-relaxed">
                  <div>
                    <span className="block font-semibold text-white">Monday – Friday</span>
                    <span className="text-white/60">08:00 AM – 04:30 PM IST</span>
                  </div>
                  <div>
                    <span className="block font-semibold text-white">Saturday</span>
                    <span className="text-white/60">08:30 AM – 01:30 PM IST</span>
                  </div>
                  <div>
                    <span className="block font-semibold text-white">Sunday & Holidays</span>
                    <span className="text-white/60">Campus Closed for Public Visits</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-white/10 text-[11px] text-gold-300 font-manrope">
                Prior appointment recommended for prospective family tours.
              </div>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 3. Main Two-Column Section: Form & Campus Guide */}
      <section className="py-16 sm:py-24 bg-white border-b border-border/60">
        <ContentContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Column: Contact Enquiry Form (7 Cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-gold-600 font-manrope block">
                  Direct Inquiries
                </span>
                <h2 className="font-playfair text-2xl sm:text-4xl font-bold text-navy-900 mt-1">
                  Send an Institutional Message
                </h2>
                <p className="text-sm text-charcoal/70 font-manrope mt-2 leading-relaxed">
                  Complete this form to connect with our academic or admissions teams. For this prototype, all submissions are processed locally in demonstration mode.
                </p>
              </div>

              {/* Demo Mode Notice Box */}
              <div className="bg-amber-50/90 border border-amber-200/90 rounded-2xl p-4 sm:p-5 text-amber-900 flex items-start gap-3 shadow-xs">
                <Info className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="text-xs font-manrope space-y-1">
                  <span className="font-bold block uppercase tracking-wider text-amber-900">
                    Demonstration Form Disclosure
                  </span>
                  <p className="text-amber-900/90 leading-relaxed">
                    This form operates purely in client-side demonstration mode. No personal data, email, or telephone numbers are stored in any database or transmitted across external networks.
                  </p>
                </div>
              </div>

              {isSubmitted ? (
                /* Validation Success Confirmation Card */
                <div className="p-5 sm:p-8 rounded-3xl bg-emerald-50/90 border border-emerald-300 shadow-md space-y-6 animate-in fade-in duration-300">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 font-manrope block">
                        Client Validation Succeeded
                      </span>
                      <h3 className="font-playfair text-xl sm:text-2xl font-bold text-emerald-950">
                        Inquiry Received in Demo Mode
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed font-manrope">
                    Thank you, <span className="font-bold">{formData.fullName}</span>. Your sample enquiry regarding <span className="font-bold">&ldquo;{formData.category}&rdquo;</span> passed all client-side validation rules.
                  </p>

                  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-emerald-200 space-y-2 text-xs font-manrope text-navy-900">
                    <div className="flex justify-between border-b border-border/50 pb-2">
                      <span className="text-charcoal/60">Demonstration Reference:</span>
                      <span className="font-mono font-bold text-navy-950">{referenceCode}</span>
                    </div>
                    <div className="flex justify-between border-b border-border/50 pb-2">
                      <span className="text-charcoal/60">Contact Email:</span>
                      <span className="font-semibold">{formData.email}</span>
                    </div>
                    <div className="flex justify-between border-b border-border/50 pb-2">
                      <span className="text-charcoal/60">Subject:</span>
                      <span className="font-semibold">{formData.subject}</span>
                    </div>
                    <div className="pt-1">
                      <span className="text-charcoal/60 block mb-1">Message Preview:</span>
                      <p className="italic text-charcoal/80 bg-ivory p-3 rounded-lg border border-border/40">
                        &ldquo;{formData.message}&rdquo;
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleReset}
                      className="font-bold text-xs w-full sm:w-auto"
                    >
                      Send Another Message
                    </Button>
                    <Button asChild variant="gold" size="sm" className="font-bold text-xs w-full sm:w-auto">
                      <Link href="/admissions">Explore Admissions 2027–28</Link>
                    </Button>
                  </div>
                </div>
              ) : (
                /* Interactive Contact Form */
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex items-center justify-between pb-2">
                    <span className="text-xs text-charcoal/60 font-manrope">
                      Fields marked with <span className="text-red-500 font-bold">*</span> are required.
                    </span>
                    <button
                      type="button"
                      onClick={handlePrefill}
                      className="text-xs font-bold text-gold-700 hover:text-navy-900 underline underline-offset-4 cursor-pointer font-manrope"
                    >
                      Prefill Sample Data
                    </button>
                  </div>

                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="fullName" className="text-xs font-bold uppercase tracking-wider text-navy-900 font-manrope block">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <Input
                        id="fullName"
                        type="text"
                        placeholder="e.g. Vikram Malhotra"
                        value={formData.fullName}
                        onChange={(e) => {
                          setFormData({ ...formData, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                        }}
                        className={cn("bg-ivory/40", errors.fullName && "border-red-500 focus-visible:ring-red-500")}
                      />
                      {errors.fullName && (
                        <p className="text-xs text-red-600 font-manrope flex items-center gap-1 mt-1">
                          <AlertCircle className="h-3 w-3 shrink-0" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-navy-900 font-manrope block">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="e.g. vikram@example.com"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        className={cn("bg-ivory/40", errors.email && "border-red-500 focus-visible:ring-red-500")}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-600 font-manrope flex items-center gap-1 mt-1">
                          <AlertCircle className="h-3 w-3 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Phone & Category Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-navy-900 font-manrope block">
                        Contact Phone <span className="text-red-500">*</span>
                      </label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="e.g. +91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        className={cn("bg-ivory/40", errors.phone && "border-red-500 focus-visible:ring-red-500")}
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-600 font-manrope flex items-center gap-1 mt-1">
                          <AlertCircle className="h-3 w-3 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="category" className="text-xs font-bold uppercase tracking-wider text-navy-900 font-manrope block">
                        Enquiry Category <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="category"
                        value={formData.category}
                        onChange={(e) => {
                          setFormData({ ...formData, category: e.target.value });
                          if (errors.category) setErrors({ ...errors, category: undefined });
                        }}
                        className={cn(
                          "w-full h-11 px-3.5 py-2 rounded-md border border-input bg-ivory/40 text-xs sm:text-sm font-manrope focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500",
                          errors.category && "border-red-500 focus-visible:ring-red-500"
                        )}
                      >
                        <option value="">Select a category...</option>
                        {enquiryCategories.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                      {errors.category && (
                        <p className="text-xs text-red-600 font-manrope flex items-center gap-1 mt-1">
                          <AlertCircle className="h-3 w-3 shrink-0" />
                          <span>{errors.category}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject Line */}
                  <div className="space-y-1.5">
                    <label htmlFor="subject" className="text-xs font-bold uppercase tracking-wider text-navy-900 font-manrope block">
                      Enquiry Subject <span className="text-red-500">*</span>
                    </label>
                    <Input
                      id="subject"
                      type="text"
                      placeholder="e.g. Schedule Campus Walk for Middle School Admissions"
                      value={formData.subject}
                      onChange={(e) => {
                        setFormData({ ...formData, subject: e.target.value });
                        if (errors.subject) setErrors({ ...errors, subject: undefined });
                      }}
                      className={cn("bg-ivory/40", errors.subject && "border-red-500 focus-visible:ring-red-500")}
                    />
                    {errors.subject && (
                      <p className="text-xs text-red-600 font-manrope flex items-center gap-1 mt-1">
                        <AlertCircle className="h-3 w-3 shrink-0" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  {/* Message Body */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-navy-900 font-manrope block">
                      Detailed Message <span className="text-red-500">*</span>
                    </label>
                    <Textarea
                      id="message"
                      rows={5}
                      placeholder="Please share details regarding your inquiry, child's grade level, or specific institutional questions..."
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      className={cn("bg-ivory/40", errors.message && "border-red-500 focus-visible:ring-red-500")}
                    />
                    {errors.message && (
                      <p className="text-xs text-red-600 font-manrope flex items-center gap-1 mt-1">
                        <AlertCircle className="h-3 w-3 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Consent Checkbox */}
                  <div className="pt-2">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.consent}
                        onChange={(e) => {
                          setFormData({ ...formData, consent: e.target.checked });
                          if (errors.consent) setErrors({ ...errors, consent: undefined });
                        }}
                        className="mt-1 h-4 w-4 rounded border-gray-300 text-gold-600 focus:ring-gold-500 cursor-pointer"
                      />
                      <span className="text-xs text-charcoal/80 font-manrope leading-relaxed">
                        I acknowledge this is an illustrative demonstration form. No personal information is stored or transmitted, and sample data is validated purely within browser memory. <span className="text-red-500">*</span>
                      </span>
                    </label>
                    {errors.consent && (
                      <p className="text-xs text-red-600 font-manrope flex items-center gap-1 mt-1 ml-7">
                        <AlertCircle className="h-3 w-3 shrink-0" />
                        <span>{errors.consent}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-3 flex flex-wrap items-center gap-3">
                    <Button type="submit" variant="gold" size="lg" className="w-full sm:w-auto font-bold text-xs uppercase tracking-wider">
                      <Send className="h-4 w-4 mr-2" />
                      Validate & Submit Message
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={handleReset}
                      className="text-xs text-charcoal/60 hover:text-navy-900 w-full sm:w-auto"
                    >
                      Clear Form
                    </Button>
                  </div>
                </form>
              )}
            </div>

            {/* Right Column: Campus Location, Architecture & Transit Guide (5 Cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-gold-600 font-manrope block">
                  Campus Navigation
                </span>
                <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
                  Visiting EduNova Campus
                </h2>
                <p className="text-xs sm:text-sm text-charcoal/70 font-manrope mt-1.5 leading-relaxed">
                  Located in the Institutional Green Corridor of New Delhi NCR, our campus is designed for accessible pedestrian transit and family arrivals.
                </p>
              </div>

              {/* Architectural Campus Schematic Card (Placeholder adhering to 'do not embed live unverified map') */}
              <div className="rounded-3xl border border-border/80 bg-navy-950 text-white overflow-hidden shadow-md">
                <div className="p-6 sm:p-7 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gold-400 bg-white/10 px-3 py-1 rounded-full border border-gold-500/30 font-manrope">
                      Campus Schematic & Plan
                    </span>
                    <Compass className="h-5 w-5 text-gold-400" />
                  </div>

                  <h3 className="font-playfair text-xl font-bold text-white leading-snug">
                    EduNova Knowledge Campus Masterplan
                  </h3>

                  <p className="text-xs text-white/70 font-manrope leading-relaxed">
                    Institutional Boulevard, Sector 14, New Delhi NCR, India.
                  </p>

                  {/* Stylized Architectural Zone Layout */}
                  <div className="bg-white/5 rounded-2xl p-4 border border-white/10 space-y-2.5 text-xs font-manrope">
                    <div className="flex items-center justify-between text-white/90 pb-2 border-b border-white/10">
                      <span className="font-bold text-gold-300">Gate 1 (North Concourse):</span>
                      <span className="text-[11px] text-white/70">Main Administration & Admissions</span>
                    </div>
                    <div className="flex items-center justify-between text-white/90 pb-2 border-b border-white/10">
                      <span className="font-bold text-gold-300">Gate 2 (East Pavilion):</span>
                      <span className="text-[11px] text-white/70">Performing Arts Centre & Auditorium</span>
                    </div>
                    <div className="flex items-center justify-between text-white/90 pb-2 border-b border-white/10">
                      <span className="font-bold text-gold-300">Gate 3 (South Colonnade):</span>
                      <span className="text-[11px] text-white/70">Aquatics Pavilion & Athletics Arena</span>
                    </div>
                    <div className="flex items-center justify-between text-white/90">
                      <span className="font-bold text-gold-300">Gate 4 (West Transit):</span>
                      <span className="text-[11px] text-white/70">Authorized Student Bus Fleet Terminal</span>
                    </div>
                  </div>
                </div>

                {/* Transit Access Guidelines */}
                <div className="p-5 sm:p-6 bg-navy-900 border-t border-white/10 space-y-3 text-xs font-manrope">
                  <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
                    Transit & Visitor Access
                  </h4>
                  <ul className="space-y-2 text-white/75">
                    <li className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-400 mt-1.5 shrink-0" />
                      <span><strong>Metro Access:</strong> Within 1.8 km of Central Institutional Metro Line (Rapid feeder transit available).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-400 mt-1.5 shrink-0" />
                      <span><strong>Visitor Parking:</strong> Dedicated surface and subterranean parking stalls reserved for registered family tours.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-400 mt-1.5 shrink-0" />
                      <span><strong>Campus Security:</strong> Photo identification required at Gate 1 security reception for all prospective visitors.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Direct Admissions Quick Access Card */}
              <div className="p-6 rounded-2xl bg-ivory border border-border/80 space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-gold-600 font-manrope block">
                  Planning an Enrollment Visit?
                </span>
                <h4 className="font-playfair text-lg font-bold text-navy-900">
                  Join an Admissions Discovery Tour
                </h4>
                <p className="text-xs text-charcoal/70 font-manrope leading-relaxed">
                  Family tours take place every Tuesday and Thursday at 10:00 AM. Meet with grade-level academic coordinators and inspect our research laboratories firsthand.
                </p>
                <div className="pt-1">
                  <Button asChild variant="gold" size="sm" className="font-bold text-xs">
                    <Link href="/admissions">Admissions Procedures</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 4. Global Admissions CTA */}
      <div className="py-8 bg-white">
        <ContentContainer>
          <AdmissionCTA
            title="Begin Your Child's EduNova Journey"
            subtitle="Admissions for the 2027–28 academic cycle are underway. Contact our admissions team today to schedule your family's personal campus walk."
          />
        </ContentContainer>
      </div>
    </div>
  );
}