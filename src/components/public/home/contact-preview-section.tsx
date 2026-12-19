"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Info } from "lucide-react";
import { ContentContainer } from "@/components/shared/content-container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";

export function ContactPreviewSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    classInterest: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    setSubmitted(true);
  };

  return (
    <section className="py-20 sm:py-28 bg-ivory border-b border-gold-500/20 relative">
      <ContentContainer>
        <div className="rounded-3xl border border-gold-500/30 bg-white p-7 sm:p-12 lg:p-16 shadow-luxury relative overflow-hidden">
          {/* Subtle Top Gold Hairline */}
          <div className="absolute top-0 inset-x-12 h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Left Column: School Contact Details (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-2">
                <span className="w-6 h-px bg-gold-600" />
                <span className="text-xs font-mono uppercase tracking-widest text-gold-700 font-bold">
                  CHAPTER XII // CAMPUS CONSULTATION & INQUIRIES
                </span>
              </div>

              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-navy-950 leading-tight">
                Connect with Our Admissions Desk
              </h2>

              <p className="text-sm text-charcoal/75 font-manrope leading-relaxed">
                Whether you wish to schedule a private architectural campus walkthrough, discuss pedagogical frameworks, or submit an exploratory admission dossier for 2027–28, our team is delighted to welcome you.
              </p>

              <div className="space-y-4 pt-2 text-sm text-charcoal/80 font-manrope">
                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-ivory border border-gold-500/20">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-950 text-gold-400">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-bold text-navy-950 text-xs font-mono uppercase tracking-wider block">Campus Address</span>
                    <span className="text-xs text-charcoal/70 leading-relaxed block mt-0.5">
                      EduNova Knowledge Campus, Institutional Boulevard, Sector 14, New Delhi NCR, India (Demonstration Address)
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-ivory border border-gold-500/20">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-950 text-gold-400">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-bold text-navy-950 text-xs font-mono uppercase tracking-wider block">Telephone Enquiries</span>
                    <span className="text-xs text-charcoal/70 leading-relaxed block mt-0.5">
                      +91 (0) 11 2345 6789 / +91 (0) 11 2345 6790
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-ivory border border-gold-500/20">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-950 text-gold-400">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-bold text-navy-950 text-xs font-mono uppercase tracking-wider block">Official Admissions Email</span>
                    <span className="text-xs text-charcoal/70 leading-relaxed block mt-0.5">
                      admissions@edunova.edu.in (Demo Contact)
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-ivory border border-gold-500/20">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-950 text-gold-400">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-bold text-navy-950 text-xs font-mono uppercase tracking-wider block">Admissions Desk Hours</span>
                    <span className="text-xs text-charcoal/70 leading-relaxed block mt-0.5">
                      Monday to Friday: 8:00 AM – 4:30 PM <br />
                      Saturday: 8:30 AM – 1:30 PM (Prior Appointment Required)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Quick Contact Enquiry Form (7 cols) */}
            <div className="lg:col-span-7 bg-ivory/50 rounded-2xl p-6 sm:p-8 border border-gold-500/25 shadow-sm">
              {submitted ? (
                <div className="text-center py-10 space-y-4 animate-fade-in">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 mx-auto border border-emerald-300">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="font-playfair text-xl sm:text-2xl font-bold text-navy-950">
                    Client-Side Validation Succeeded
                  </h3>
                  <div className="bg-amber-50 border border-amber-300 text-amber-900 rounded-xl p-4 text-xs font-manrope max-w-md mx-auto flex items-start gap-3 text-left">
                    <Info className="h-4 w-4 shrink-0 mt-0.5 text-amber-700" />
                    <span>
                      <strong>Demonstration Security Notice:</strong> Client-side input validation passed successfully. In accordance with demonstration security protocols, no personal details are persisted, tracked, or transmitted across networks.
                    </span>
                  </div>
                  <Button
                    variant="outlineGold"
                    size="sm"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", phone: "", email: "", classInterest: "", message: "" });
                    }}
                    className="mt-3 text-xs font-mono uppercase tracking-wider"
                  >
                    Reset Demonstration Form
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-950 text-gold-300 text-[10px] font-mono font-bold uppercase tracking-wider mb-2 border border-gold-500/30">
                      <Info className="h-3 w-3" />
                      <span>Interactive UI Demonstration</span>
                    </div>
                    <h3 className="font-playfair text-xl font-bold text-navy-950">
                      Request Admissions Prospectus
                    </h3>
                    <p className="text-xs text-charcoal/65 font-manrope mt-0.5">
                      Client-side demonstration inquiry form. No personal information is stored or transmitted.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono uppercase tracking-wider font-semibold text-navy-950">
                        Parent / Guardian Name *
                      </label>
                      <Input
                        required
                        placeholder="e.g. Vikram Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="bg-white border-gold-500/30 focus-visible:ring-gold-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono uppercase tracking-wider font-semibold text-navy-950">
                        Phone Number *
                      </label>
                      <Input
                        required
                        type="tel"
                        placeholder="e.g. +91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="bg-white border-gold-500/30 focus-visible:ring-gold-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono uppercase tracking-wider font-semibold text-navy-950">
                        Email Address
                      </label>
                      <Input
                        type="email"
                        placeholder="parent@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="bg-white border-gold-500/30 focus-visible:ring-gold-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono uppercase tracking-wider font-semibold text-navy-950">
                        Class of Interest *
                      </label>
                      <Select
                        required
                        value={formData.classInterest}
                        onChange={(e) => setFormData({ ...formData, classInterest: e.target.value })}
                        className="bg-white border-gold-500/30 focus-visible:ring-gold-500"
                      >
                        <option value="">Select Level</option>
                        <option value="Early Years">Early Years (Nursery / KG)</option>
                        <option value="Primary School">Primary School (Grades 1–5)</option>
                        <option value="Middle School">Middle School (Grades 6–8)</option>
                        <option value="Secondary School">Secondary School (Grades 9–10)</option>
                        <option value="Senior Secondary">Senior Secondary (Grades 11–12)</option>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider font-semibold text-navy-950">
                      Inquiry Details or Questions
                    </label>
                    <Textarea
                      placeholder="Share your areas of inquiry regarding admissions criteria, academic tracks, or campus visits..."
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="bg-white border-gold-500/30 focus-visible:ring-gold-500"
                    />
                  </div>

                  <div className="flex items-start gap-2.5 pt-1">
                    <input
                      required
                      type="checkbox"
                      id="consent-check"
                      className="mt-0.5 h-4 w-4 rounded border-gold-500/40 text-navy-950 focus:ring-gold-500 cursor-pointer"
                    />
                    <label htmlFor="consent-check" className="text-xs text-charcoal/70 font-manrope leading-tight">
                      I acknowledge this is a UI prototype validation form and no personal data is collected, logged, or persisted.
                    </label>
                  </div>

                  <Button
                    type="submit"
                    variant="gold"
                    size="lg"
                    className="w-full shadow-lg font-mono text-xs uppercase tracking-widest font-bold h-12"
                  >
                    <span>Submit Demo Inquiry (No Data Stored)</span>
                    <Send className="h-4 w-4 ml-2" />
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </ContentContainer>
    </section>
  );
}
