"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ChevronDown, GraduationCap, ArrowRight } from "lucide-react";
import { ContentContainer } from "@/components/shared/content-container";
import { Button } from "@/components/ui/button";
import { MobileNav } from "./mobile-nav";
import { cn } from "@/lib/utils";

export const publicNavItems = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    children: [
      {
        label: "About EduNova",
        href: "/about",
        description: "History, vision, and institutional excellence.",
      },
      {
        label: "Vision & Mission",
        href: "/vision-mission",
        description: "Our guiding principles and core philosophy.",
      },
      {
        label: "Principal's Message",
        href: "/principal-message",
        description: "A welcome note from the Principal's desk.",
      },
    ],
  },
  { label: "Academics", href: "/academics" },
  {
    label: "Facilities",
    children: [
      {
        label: "Campus Facilities",
        href: "/facilities",
        description: "Modern labs, smart classrooms, and libraries.",
      },
      {
        label: "Infrastructure",
        href: "/infrastructure",
        description: "Architectural overview and learning spaces.",
      },
      {
        label: "Faculty",
        href: "/faculty",
        description: "Our certified and dedicated team of educators.",
      },
    ],
  },
  {
    label: "Admissions",
    children: [
      {
        label: "Admission Information",
        href: "/admissions",
        description: "Criteria, procedures, and required documents.",
      },
      {
        label: "Apply Online",
        href: "/apply",
        description: "Submit a 5-step online application form.",
      },
      {
        label: "Frequently Asked Questions",
        href: "/faq",
        description: "Answers to common queries on admissions and campus life.",
      },
    ],
  },
  {
    label: "Campus Life",
    children: [
      {
        label: "Gallery",
        href: "/gallery",
        description: "Photographs and moments from campus life.",
      },
      {
        label: "Events & Activities",
        href: "/events",
        description: "Calendar of school ceremonies and programs.",
      },
      {
        label: "Achievements",
        href: "/achievements",
        description: "Student honors and institutional milestones.",
      },
    ],
  },
  { label: "News & Notices", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export function PublicHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300",
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border/80 py-3"
            : "bg-white border-b border-border/60 py-4"
        )}
      >
        <ContentContainer className="flex items-center justify-between">
          {/* School Brand / Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-md"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-400 shadow-sm group-hover:bg-navy-800 transition-colors border border-gold-500/30">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-playfair text-xl sm:text-2xl font-bold tracking-tight text-navy-900 group-hover:text-navy-800 transition-colors leading-none">
                EduNova
              </span>
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-widest text-gold-600 uppercase font-manrope mt-1">
                International School
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden xl:flex items-center space-x-1 xl:space-x-2"
          >
            {publicNavItems.map((item) => {
              const hasChildren = Boolean(item.children);
              const isActive =
                item.href === pathname ||
                item.children?.some((child) => child.href === pathname);

              if (hasChildren) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(item.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      className={cn(
                        "flex items-center gap-1 px-3 py-2 text-sm font-semibold rounded-md transition-colors font-manrope cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500",
                        isActive
                          ? "text-navy-900 font-bold"
                          : "text-charcoal/80 hover:text-navy-900 hover:bg-ivory"
                      )}
                      aria-expanded={activeDropdown === item.label}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-200",
                          activeDropdown === item.label && "rotate-180 text-gold-600"
                        )}
                      />
                    </button>

                    {/* Dropdown Menu */}
                    {activeDropdown === item.label && (
                      <div className="absolute top-full left-0 w-64 pt-2 z-50">
                        <div className="rounded-xl border border-border bg-white p-2 shadow-xl ring-1 ring-black/5 animate-fade-in">
                          {item.children?.map((subItem) => (
                            <Link
                              key={subItem.href}
                              href={subItem.href}
                              onClick={() => setActiveDropdown(null)}
                              className="block rounded-lg px-3.5 py-2.5 text-left transition-colors hover:bg-ivory hover:text-navy-900 group/sub"
                            >
                              <div className="text-sm font-semibold text-navy-900 group-hover/sub:text-gold-600 font-manrope">
                                {subItem.label}
                              </div>
                              {subItem.description && (
                                <p className="text-xs text-charcoal/60 leading-tight mt-0.5 font-manrope">
                                  {subItem.description}
                                </p>
                              )}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href || "#"}
                  className={cn(
                    "px-3 py-2 text-sm font-semibold rounded-md transition-colors font-manrope",
                    isActive
                      ? "text-navy-900 font-bold bg-ivory"
                      : "text-charcoal/80 hover:text-navy-900 hover:bg-ivory"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Action Button & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Button
              asChild
              variant="gold"
              size="sm"
              className="hidden sm:inline-flex items-center gap-1.5 shadow-xs font-bold text-xs uppercase tracking-wider"
            >
              <Link href="/apply">
                <span>Apply Now</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileNavOpen(true)}
              className="xl:hidden p-2 rounded-md text-navy-900 hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </ContentContainer>
      </header>

      {/* Mobile Navigation Drawer */}
      <MobileNav
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        navItems={publicNavItems}
      />
    </>
  );
}
