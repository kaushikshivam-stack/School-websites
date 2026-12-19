"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ZoomIn,
  Info,
  Filter,
  Image as ImageIcon,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ContentContainer } from "@/components/shared/content-container";
import { AdmissionCTA } from "@/components/public/admission-cta";
import { ImageLightbox, type LightboxImage } from "@/components/public/image-lightbox";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// 15 distinct, verified local image assets representing diverse educational experiences
const galleryImages: LightboxImage[] = [
  {
    id: "g1",
    src: "/images/home/hero-campus.jpg",
    title: "Panoramic Campus Masterplan & Green Courtyards",
    category: "Campus & Architecture",
    caption:
      "Conceptual aerial perspective illustrating EduNova's sustainable masterplan, pedestrian colonnades, and central gardens.",
  },
  {
    id: "g2",
    src: "/images/home/science-lab.jpg",
    title: "Experimental Physics & Chemistry Science Suites",
    category: "STEM & Innovation",
    caption:
      "Demonstration laboratory environment outfitted with digital data probes, safety fume hoods, and analytical workstations.",
  },
  {
    id: "g3",
    src: "/images/home/robotics-lab.jpg",
    title: "Robotics & Microcontroller Prototyping Hub",
    category: "STEM & Innovation",
    caption:
      "Collaborative maker suite designed for sensor circuit assembly, autonomous robotics, and applied computing.",
  },
  {
    id: "g4",
    src: "/images/home/performing-arts.jpg",
    title: "Acoustic Recital Studio & Theatrical Stage",
    category: "Performing Arts",
    caption:
      "Sound-engineered studio space facilitating dramatic arts rehearsals, chamber ensembles, and vocal training.",
  },
  {
    id: "g5",
    src: "/images/home/event-symphony.jpg",
    title: "Symphonic Gala & Grand Youth Orchestra Hall",
    category: "Performing Arts",
    caption:
      "Main stage performance auditorium hosting student orchestral ensembles, choral festivals, and musical productions.",
  },
  {
    id: "g6",
    src: "/images/home/sports-arena.jpg",
    title: "Indoor Multi-Sport Hardwood Athletic Arena",
    category: "Sports & Athletics",
    caption:
      "Impact-absorbing wooden court facility accommodating basketball, badminton, gymnastics, and physical education.",
  },
  {
    id: "g7",
    src: "/images/home/event-sports.jpg",
    title: "Track & Field Athletic Championship Grounds",
    category: "Sports & Athletics",
    caption:
      "All-weather running track and field grounds configured for inter-house sprint relays, long jump, and athletic meets.",
  },
  {
    id: "g8",
    src: "/images/home/library.jpg",
    title: "Scholarly Knowledge Commons & Reading Sanctuary",
    category: "Academic Studios",
    caption:
      "Architectural library housing curated literature collections, digital catalog stations, and collaborative study pods.",
  },
  {
    id: "g9",
    src: "/images/home/smart-classroom.jpg",
    title: "Interactive 4K Multimedia Smart Classroom",
    category: "Academic Studios",
    caption:
      "Digitally enhanced classroom suite featuring touch-interactive displays, ergonomic modular seating, and natural daylight.",
  },
  {
    id: "g10",
    src: "/images/home/campus-architecture.jpg",
    title: "Low-Rise Academic Wings & Open Walkways",
    category: "Campus & Architecture",
    caption:
      "Eco-conscious architectural design encouraging natural airflow, ambient light harvesting, and green shaded plazas.",
  },
  {
    id: "g11",
    src: "/images/home/early-years.jpg",
    title: "Early Childhood Play-Based Learning Environment",
    category: "Academic Studios",
    caption:
      "Warm, welcoming foundation classroom fostering sensory exploration, early phonics, and guided collaborative play.",
  },
  {
    id: "g12",
    src: "/images/home/middle-school.jpg",
    title: "Middle Years Collaborative Inquiry Studio",
    category: "Academic Studios",
    caption:
      "Dynamic seminar space supporting group project discussions, peer critique, and interdisciplinary humanities research.",
  },
  {
    id: "g13",
    src: "/images/home/senior-secondary.jpg",
    title: "Senior Secondary Research & Computing Seminar",
    category: "STEM & Innovation",
    caption:
      "Dedicated senior secondary learning suite supporting advanced calculus, data analysis, and university-prep seminars.",
  },
  {
    id: "g14",
    src: "/images/home/primary-school.jpg",
    title: "Creative Arts, Design & Clay Modeling Workshop",
    category: "Performing Arts",
    caption:
      "Hands-on studio space where younger scholars explore sculpture, painting, textile crafts, and visual storytelling.",
  },
  {
    id: "g15",
    src: "/images/home/welcome-campus.jpg",
    title: "Welcome Reception Concourse & Campus Gateway",
    category: "Campus & Architecture",
    caption:
      "The front entrance gates and welcoming concourse connecting families and visitors to the academic campus.",
  },
];

const categories = [
  "All Categories",
  "Campus & Architecture",
  "STEM & Innovation",
  "Performing Arts",
  "Sports & Athletics",
  "Academic Studios",
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All Categories");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages =
    activeCategory === "All Categories"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const handleImageClick = (image: LightboxImage) => {
    const fullIndex = galleryImages.findIndex((img) => img.id === image.id);
    if (fullIndex !== -1) {
      setLightboxIndex(fullIndex);
    }
  };

  return (
    <div className="bg-white">
      {/* 1. Page Hero */}
      <PageHero
        badge="Campus Visual Archive"
        title="Life, Learning & Moments at EduNova"
        description="Experience conceptual perspectives of our learning community — where modern science laboratories, expressive arts pavilions, and sprawling athletic facilities inspire every learner."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Campus Life", href: "/gallery" },
          { label: "Photo Gallery" },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button asChild variant="gold" size="sm" className="font-bold text-xs uppercase tracking-wider">
            <Link href="/admissions">Admissions Overview</Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="bg-navy-900/60 border-white/20 text-white hover:bg-navy-800 text-xs">
            <Link href="/facilities">Explore Facilities</Link>
          </Button>
        </div>
      </PageHero>

      {/* 2. Gallery Header & Category Filter Bar */}
      <section className="py-12 sm:py-16 bg-ivory border-b border-border/60">
        <ContentContainer>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-border/60">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-gold-600 font-manrope block">
                Visual Showcase
              </span>
              <h2 className="font-playfair text-2xl sm:text-4xl font-bold text-navy-900 mt-1">
                Explore Campus Life by Category
              </h2>
            </div>
            <div className="text-xs font-manrope text-charcoal/70">
              Showing <span className="font-bold text-navy-900">{filteredImages.length}</span> of{" "}
              <span className="font-bold text-navy-900">{galleryImages.length}</span> photographs
            </div>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-900 pr-2 font-manrope">
              <Filter className="h-3.5 w-3.5 text-gold-600" />
              <span>Filter:</span>
            </div>
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  type="button"
                  className={cn(
                    "px-4 py-2 rounded-full text-xs font-bold font-manrope transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500",
                    isActive
                      ? "bg-navy-950 text-white shadow-sm ring-1 ring-gold-500/40"
                      : "bg-white text-charcoal/80 border border-border/80 hover:bg-gold-500/10 hover:border-gold-500/30"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </ContentContainer>
      </section>

      {/* 3. Responsive Gallery Grid */}
      <section className="py-16 sm:py-20 bg-white border-b border-border/60">
        <ContentContainer>
          {filteredImages.length === 0 ? (
            <div className="text-center py-20 bg-ivory rounded-3xl border border-dashed border-border/80 p-8 space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-gold-400 mx-auto">
                <ImageIcon className="h-6 w-6" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-navy-900">
                No Photographs in This Category
              </h3>
              <p className="text-xs text-charcoal/70 font-manrope max-w-sm mx-auto">
                There are currently no published photographs matching &ldquo;{activeCategory}&rdquo;. Try selecting another category above.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setActiveCategory("All Categories")}
                className="mt-2 text-xs font-bold"
              >
                Reset Filter
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredImages.map((img) => (
                <div
                  key={img.id}
                  onClick={() => handleImageClick(img)}
                  className="group relative rounded-2xl overflow-hidden border border-border/80 shadow-xs hover:shadow-xl hover:border-gold-500/50 transition-all duration-300 bg-navy-950 cursor-pointer aspect-[4/3]"
                >
                  <Image
                    src={img.src}
                    alt={img.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                  {/* Top Category Badge */}
                  <div className="absolute top-3.5 left-3.5 z-10 flex flex-col gap-1 items-start">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gold-400 bg-navy-950/80 px-2.5 py-1 rounded-full border border-white/10 font-manrope backdrop-blur-xs">
                      {img.category}
                    </span>
                  </div>

                  {/* Hover Zoom Icon Indicator */}
                  <div className="absolute top-3.5 right-3.5 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-500 text-navy-950 shadow-md">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </div>

                  {/* Bottom Title & Caption */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 z-10 text-white font-manrope">
                    <h3 className="font-playfair text-base sm:text-lg font-bold text-white group-hover:text-gold-300 transition-colors line-clamp-1">
                      {img.title}
                    </h3>
                    <p className="text-xs text-white/70 line-clamp-2 mt-1 leading-relaxed">
                      {img.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Fictional Demonstration Notice */}
          <div className="mt-16 bg-amber-50/90 border border-amber-200/90 rounded-2xl p-5 sm:p-6 text-amber-900 flex items-start gap-3.5 shadow-xs max-w-4xl mx-auto">
            <Info className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-xs font-manrope space-y-1">
              <span className="font-bold block uppercase tracking-wider text-amber-900">
                Illustrative Campus Gallery Notice
              </span>
              <p className="text-amber-900/90 leading-relaxed">
                All photographs displayed in this gallery illustrate conceptual educational environments, architectural masterplans, and student learning spaces curated exclusively for the EduNova demonstration prototype. In compliance with strict institutional integrity standards, these images represent conceptual facilities rather than verified school facilities or actual enrolled students. Live photography feeds and verified permissions will be administered upon campus deployment.
              </p>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 4. Lightbox Modal */}
      <ImageLightbox
        images={galleryImages}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(newIndex) => setLightboxIndex(newIndex)}
      />

      {/* 5. Admission CTA */}
      <div className="py-6 sm:py-8 bg-white">
        <ContentContainer>
          <AdmissionCTA
            title="Experience the EduNova Campus in Person"
            subtitle="Walk through our laboratories, performing arts auditoriums, and botanical courtyards. Schedule a personalized campus visit today."
          />
        </ContentContainer>
      </div>
    </div>
  );
}