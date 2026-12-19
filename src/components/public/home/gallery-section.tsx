"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Maximize2, X } from "lucide-react";
import { ContentContainer } from "@/components/shared/content-container";
import { Button } from "@/components/ui/button";

interface GalleryItem {
  id: number;
  title: string;
  category: "Academics" | "Athletics" | "Arts" | "Campus";
  image: string;
  caption: string;
}

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("All");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedImage) {
        setSelectedImage(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage]);

  const items: GalleryItem[] = [
    {
      id: 1,
      title: "Science Discovery Fair",
      category: "Academics",
      image: "/images/home/gallery-science.jpg",
      caption: "Senior secondary scholars demonstrating empirical scientific research and environmental modeling.",
    },
    {
      id: 2,
      title: "Aquatics Gala & Training",
      category: "Athletics",
      image: "/images/home/gallery-swimming.jpg",
      caption: "Student athletes conditioning under certified national coaches in our Olympic-length indoor aquatic pavilion.",
    },
    {
      id: 3,
      title: "Orchestral Rehearsal",
      category: "Arts",
      image: "/images/home/gallery-orchestra.jpg",
      caption: "Student symphony ensemble refining classical repertoires within our acoustically isolated music auditorium.",
    },
    {
      id: 4,
      title: "Central Discovery Library",
      category: "Campus",
      image: "/images/home/gallery-reading.jpg",
      caption: "Collaborative research atriums and archival collections supporting independent intellectual inquiry.",
    },
    {
      id: 5,
      title: "Robotics Innovation Sprint",
      category: "Academics",
      image: "/images/home/gallery-robotics.jpg",
      caption: "Hands-on rapid prototyping, autonomous rover calibration, and microcontroller programming workshops.",
    },
    {
      id: 6,
      title: "Fine Arts & Studio Practice",
      category: "Arts",
      image: "/images/home/gallery-workshop.jpg",
      caption: "Ceramic sculpture, oil painting, and mixed-media visual design under resident master artists.",
    },
  ];

  const categories = ["All", "Academics", "Athletics", "Arts", "Campus"];

  const filteredItems =
    activeFilter === "All"
      ? items
      : items.filter((item) => item.category === activeFilter);

  return (
    <section className="py-20 sm:py-28 bg-ivory border-b border-gold-500/20 relative">
      <ContentContainer>
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-6 h-px bg-gold-600" />
              <span className="text-xs font-mono uppercase tracking-widest text-gold-700 font-bold">
                CHAPTER VII // MOMENTS OF DISTINCTION
              </span>
            </div>
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-950 tracking-tight leading-tight">
              Life Across Our Campus
            </h2>
            <p className="text-sm sm:text-base text-charcoal/75 font-manrope leading-relaxed">
              A curated visual chronicle of scholarship, athletic discipline, and creative camaraderie within EduNova&apos;s collegiate environment.
            </p>
          </div>

          <Button asChild variant="outlineGold" size="default" className="shrink-0 self-start md:self-end">
            <Link href="/gallery" className="flex items-center gap-2">
              <span>View Full Gallery</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-10">
          {categories.map((cat) => {
            const isActive = activeFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider uppercase transition-all duration-300 cursor-pointer border ${
                  isActive
                    ? "bg-navy-950 text-gold-300 border-gold-500/50 shadow-md font-bold scale-[1.02]"
                    : "bg-white text-charcoal/70 border-border/80 hover:border-gold-500/40 hover:text-navy-900"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Responsive Editorial Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group relative h-72 sm:h-80 rounded-xl overflow-hidden cursor-pointer bg-navy-950 border border-gold-500/30 shadow-sm hover:shadow-luxury hover:border-gold-500/60 transition-all duration-300"
            >
              {/* Image with Luxury Ease Zoom */}
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-luxury"
              />

              {/* Multi-Stop Cinematic Vignette Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/40 to-transparent transition-opacity duration-300 group-hover:opacity-90" />

              {/* Decorative Gold Corner Hairline */}
              <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-gold-400/50 pointer-events-none transition-all duration-300 group-hover:w-8 group-hover:h-8 group-hover:border-gold-400" />

              {/* Hover Inspect Icon */}
              <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-950/80 text-gold-300 border border-gold-500/40 backdrop-blur-xs shadow-md">
                  <Maximize2 className="h-3.5 w-3.5" />
                </div>
              </div>

              {/* Content Panel */}
              <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-3.5 h-px bg-gold-400" />
                  <span className="text-[10px] font-mono uppercase tracking-widest text-gold-300 font-bold">
                    {item.category}
                  </span>
                </div>
                <h3 className="font-playfair text-lg sm:text-xl font-bold text-white group-hover:text-gold-200 transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-white/70 line-clamp-2 font-manrope mt-1.5 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ContentContainer>

      {/* Luxury Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy-950/90 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-navy-900 border border-gold-500/40 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-80 sm:h-[460px] w-full bg-navy-950">
              <Image
                src={selectedImage.image}
                alt={selectedImage.title}
                fill
                className="object-cover object-center"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-navy-950/80 text-gold-300 border border-gold-500/40 hover:bg-gold-500 hover:text-navy-950 transition-colors cursor-pointer"
                aria-label="Close image preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 bg-navy-900 border-t border-gold-500/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold">
                  {selectedImage.category} {"//"} ARCHIVE PREVIEW
                </span>
                <span className="text-[10px] font-mono text-white/50 uppercase tracking-widest">
                  Press ESC to Exit
                </span>
              </div>
              <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-white">
                {selectedImage.title}
              </h3>
              <p className="text-sm text-white/80 font-manrope leading-relaxed pt-1">
                {selectedImage.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
