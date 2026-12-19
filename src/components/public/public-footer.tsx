import React from "react";
import Link from "next/link";
import { GraduationCap, MapPin, Phone, Mail, Clock } from "lucide-react";
import { ContentContainer } from "@/components/shared/content-container";
import { SocialLinks } from "./social-links";

export function PublicFooter() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About EduNova", href: "/about" },
    { label: "Vision & Mission", href: "/vision-mission" },
    { label: "Principal's Message", href: "/principal-message" },
    { label: "Academic Programs", href: "/academics" },
    { label: "Faculty Directory", href: "/faculty" },
  ];

  const exploreLinks = [
    { label: "Admission Overview", href: "/admissions" },
    { label: "Apply for Admission", href: "/apply" },
    { label: "Frequently Asked Questions", href: "/faq" },
    { label: "Campus Infrastructure", href: "/infrastructure" },
    { label: "Campus Facilities", href: "/facilities" },
    { label: "School Photo Gallery", href: "/gallery" },
    { label: "Events & Ceremonies", href: "/events" },
    { label: "School News & Circulars", href: "/news" },
    { label: "Contact School Office", href: "/contact" },
  ];

  return (
    <footer className="bg-navy-950 text-white border-t border-navy-800/80 font-manrope">
      {/* Main 4-Column Layout */}
      <div className="py-16 sm:py-20 border-b border-white/10">
        <ContentContainer>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Column 1: School Identity (4 cols) */}
            <div className="lg:col-span-4 space-y-5">
              <Link href="/" className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400 border border-gold-500/40 shadow-sm">
                  <GraduationCap className="h-7 w-7" />
                </div>
                <div className="flex flex-col">
                  <span className="font-playfair text-2xl font-bold tracking-tight text-white leading-none">
                    EduNova
                  </span>
                  <span className="text-[11px] font-semibold tracking-widest text-gold-400 uppercase mt-1">
                    International School
                  </span>
                </div>
              </Link>

              <p className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-sm">
                Inspiring Excellence. Shaping Tomorrow. A luxury international learning sanctuary
                empowering students from Nursery to Grade XII with rigorous academics, moral integrity,
                and progressive global citizenship.
              </p>

              <div className="pt-2">
                <span className="block text-xs font-semibold uppercase tracking-wider text-gold-400/90 mb-3">
                  Connect With Us
                </span>
                <SocialLinks theme="dark" />
              </div>
            </div>

            {/* Column 2: Quick Links (2 cols) */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="font-playfair text-lg font-bold text-white tracking-wide border-b border-gold-500/30 pb-2 inline-block">
                Quick Links
              </h4>
              <ul className="space-y-2.5 text-sm text-white/75">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-gold-400 hover:underline inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Explore / Admissions (3 cols) */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="font-playfair text-lg font-bold text-white tracking-wide border-b border-gold-500/30 pb-2 inline-block">
                Admissions & Life
              </h4>
              <ul className="space-y-2.5 text-sm text-white/75">
                {exploreLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-gold-400 hover:underline inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact Information (3 cols) */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="font-playfair text-lg font-bold text-white tracking-wide border-b border-gold-500/30 pb-2 inline-block">
                School Office
              </h4>

              <div className="space-y-3 text-xs sm:text-sm text-white/75">
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" />
                  <span>
                    EduNova Knowledge Campus, Institutional Boulevard, Sector 14, New Delhi NCR, India
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-gold-400 shrink-0" />
                  <a
                    href="tel:+911123456789"
                    className="hover:text-gold-400 transition-colors"
                  >
                    +91 (0) 11 2345 6789
                  </a>
                </div>

                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-gold-400 shrink-0" />
                  <a
                    href="mailto:admissions@edunova.edu.in"
                    className="hover:text-gold-400 transition-colors"
                  >
                    admissions@edunova.edu.in
                  </a>
                </div>

                <div className="flex items-start gap-2.5 pt-1">
                  <Clock className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-white/90">Office Hours</span>
                    <span className="text-xs text-white/60">
                      Mon – Fri: 8:00 AM – 4:30 PM<br />
                      Saturday: 8:30 AM – 1:30 PM
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ContentContainer>
      </div>

      {/* Bottom Legal / Copyright Section */}
      <div className="py-6 bg-navy-950/90 text-xs text-white/60">
        <ContentContainer className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            © {currentYear} EduNova International School. All rights reserved. Demo educational showcase.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-gold-400 transition-colors">
              Privacy Policy
            </Link>
            <span className="text-white/20">•</span>
            <Link href="/terms" className="hover:text-gold-400 transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </ContentContainer>
      </div>
    </footer>
  );
}
