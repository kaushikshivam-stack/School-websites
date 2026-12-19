"use client";

import React, { useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface LightboxImage {
  id: string;
  src: string;
  title: string;
  category: string;
  caption?: string;
}

interface ImageLightboxProps {
  images: LightboxImage[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function ImageLightbox({
  images,
  currentIndex,
  onClose,
  onNavigate,
}: ImageLightboxProps) {
  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < images.length;
  const currentImage = isOpen ? images[currentIndex] : null;

  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  const handleNext = useCallback(() => {
    if (currentIndex === null) return;
    onNavigate((currentIndex + 1) % images.length);
  }, [currentIndex, images.length, onNavigate]);

  const handlePrev = useCallback(() => {
    if (currentIndex === null) return;
    onNavigate((currentIndex - 1 + images.length) % images.length);
  }, [currentIndex, images.length, onNavigate]);

  // Focus management & keyboard accessibility
  useEffect(() => {
    if (isOpen) {
      previousActiveElementRef.current = document.activeElement as HTMLElement | null;
      closeButtonRef.current?.focus();

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          onClose();
        } else if (e.key === "ArrowRight") {
          handleNext();
        } else if (e.key === "ArrowLeft") {
          handlePrev();
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = originalOverflow;
        if (previousActiveElementRef.current) {
          previousActiveElementRef.current.focus();
        }
      };
    }
  }, [isOpen, onClose, handleNext, handlePrev]);

  if (!isOpen || !currentImage) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo Preview: ${currentImage.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/95 backdrop-blur-md p-4 sm:p-6 md:p-8 animate-fade-in"
      onClick={onClose}
    >
      {/* Top Header Controls */}
      <div
        className="absolute top-4 left-4 right-4 flex items-center justify-between text-white z-50 font-manrope"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400 bg-navy-900/80 px-3 py-1 rounded-full border border-gold-500/30">
            {currentImage.category}
          </span>
          <span className="text-xs text-white/70 hidden sm:inline">
            Image {currentIndex + 1} of {images.length}
          </span>
        </div>

        <button
          ref={closeButtonRef}
          onClick={onClose}
          type="button"
          aria-label="Close image preview"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900/80 text-white hover:bg-gold-500 hover:text-navy-950 border border-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Image Container */}
      <div
        className="relative max-w-5xl w-full max-h-[80vh] flex flex-col items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] max-h-[68vh] rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-navy-900">
          <Image
            src={currentImage.src}
            alt={currentImage.title}
            fill
            sizes="(max-width: 1024px) 100vw, 80vw"
            className="object-contain"
            priority
          />
        </div>

        {/* Caption & Navigation Footer */}
        <div className="w-full mt-4 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-3 bg-navy-900/80 backdrop-blur-sm p-4 rounded-xl border border-white/10 font-manrope">
          <div>
            <h3 className="font-playfair text-base sm:text-lg font-bold text-white">
              {currentImage.title}
            </h3>
            {currentImage.caption && (
              <p className="text-xs text-white/75 mt-0.5 max-w-2xl leading-relaxed">
                {currentImage.caption}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handlePrev}
              aria-label="Previous image"
              className="h-9 w-9 p-0 rounded-full bg-navy-950/80 border-white/20 text-white hover:bg-gold-500 hover:text-navy-950 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-xs font-semibold text-white/80 px-2 sm:hidden">
              {currentIndex + 1} / {images.length}
            </span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleNext}
              aria-label="Next image"
              className="h-9 w-9 p-0 rounded-full bg-navy-950/80 border-white/20 text-white hover:bg-gold-500 hover:text-navy-950 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Floating Side Arrow Controls for Desktop */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          handlePrev();
        }}
        type="button"
        aria-label="Previous photo"
        className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 h-12 w-12 items-center justify-center rounded-full bg-navy-900/70 hover:bg-gold-500 text-white hover:text-navy-950 border border-white/20 transition-all cursor-pointer shadow-lg"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          handleNext();
        }}
        type="button"
        aria-label="Next photo"
        className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 h-12 w-12 items-center justify-center rounded-full bg-navy-900/70 hover:bg-gold-500 text-white hover:text-navy-950 border border-white/20 transition-all cursor-pointer shadow-lg"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </div>
  );
}