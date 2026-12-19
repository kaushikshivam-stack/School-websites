"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { X, ChevronDown, GraduationCap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavItem {
  label: string;
  href?: string;
  children?: { label: string; href: string; description?: string }[];
}

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavItem[];
}

export function MobileNav({ isOpen, onClose, navItems }: MobileNavProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      previousActiveElementRef.current = document.activeElement as HTMLElement | null;
      // Focus close button on next tick
      const timer = setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 50);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          e.preventDefault();
          onClose();
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => {
        clearTimeout(timer);
        window.removeEventListener("keydown", handleKeyDown);
        if (previousActiveElementRef.current) {
          previousActiveElementRef.current.focus();
        }
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
      className="fixed inset-0 z-50 lg:hidden"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-navy-950/70 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-white shadow-2xl flex flex-col justify-between overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-border bg-ivory/60">
          <Link href="/" onClick={onClose} className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-playfair text-lg font-bold text-navy-900 leading-tight">
                EduNova
              </span>
              <span className="text-[10px] font-semibold tracking-wider text-gold-600 uppercase font-manrope">
                International School
              </span>
            </div>
          </Link>

          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="p-2 rounded-md text-charcoal/70 hover:text-navy-900 hover:bg-navy-900/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 cursor-pointer"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <div className="py-4 px-5 flex-1 divide-y divide-border/60">
          {navItems.map((item, idx) => (
            <div key={item.label} className="py-2.5">
              {item.children ? (
                <div>
                  <button
                    onClick={() => toggleExpand(idx)}
                    className="flex w-full items-center justify-between py-2 text-base font-semibold text-navy-900 text-left font-manrope"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-charcoal/50 transition-transform duration-200 ${
                        expandedIndex === idx ? "rotate-180 text-gold-600" : ""
                      }`}
                    />
                  </button>
                  {expandedIndex === idx && (
                    <div className="mt-1 pl-3 space-y-1 border-l-2 border-gold-500/40">
                      {item.children.map((subItem) => (
                        <Link
                          key={subItem.href}
                          href={subItem.href}
                          onClick={onClose}
                          className="block py-2 text-sm text-charcoal/80 hover:text-gold-600 transition-colors font-manrope"
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href={item.href || "#"}
                  onClick={onClose}
                  className="block py-2 text-base font-semibold text-navy-900 hover:text-gold-600 transition-colors font-manrope"
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="p-5 border-t border-border bg-ivory/50 space-y-3">
          <Button asChild variant="gold" className="w-full justify-center text-sm font-bold shadow-md">
            <Link href="/apply" onClick={onClose} className="flex items-center gap-2">
              <span>Apply for Admission</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>

          <Button asChild variant="outline" className="w-full justify-center text-xs">
            <Link href="/contact" onClick={onClose}>
              Contact Admissions
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
