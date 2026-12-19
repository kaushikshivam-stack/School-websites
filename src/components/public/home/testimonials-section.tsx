import React from "react";
import { Star, Quote } from "lucide-react";
import { ContentContainer } from "@/components/shared/content-container";

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "R. & S. Mehra",
      relation: "Parents of Grade X Scholar",
      program: "Secondary Academic Wing",
      comment:
        "The dedicated faculty at EduNova nurture genuine intellectual curiosity rather than mechanical rote learning. Our daughter has developed profound analytical confidence and an independent passion for empirical inquiry.",
    },
    {
      name: "V. Rathore",
      relation: "Parent of Grade VII Scholar",
      program: "Middle School Continuum",
      comment:
        "We deeply value the school's balanced emphasis on academic focus alongside ethical character and athletic teamwork. The faculty mentorship across science colloquia and debate has been consistently inspiring.",
    },
    {
      name: "M. Sundaram",
      relation: "Parent of Grade II Scholar",
      program: "Early Years Foundation",
      comment:
        "The Early Years learning environment is nurturing, luminous, and stimulating. Our child looks forward to attending school every morning and thrives in both collaborative reading circles and creative atelier studios.",
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-navy-950 text-white border-b border-gold-500/20 relative">
      <ContentContainer>
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18 space-y-3">
          <div className="inline-flex items-center gap-2">
            <span className="w-6 h-px bg-gold-400" />
            <span className="text-xs font-mono uppercase tracking-widest text-gold-300 font-bold">
              CHAPTER X // VOICES OF THE COMMUNITY
            </span>
            <span className="w-6 h-px bg-gold-400" />
          </div>

          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            Reflections from Parents & Scholars
          </h2>

          <p className="text-sm sm:text-base text-white/70 font-manrope leading-relaxed">
            Illustrative testimonials reflecting the nurturing ethos, rigorous mentorship, and supportive community fostered across EduNova.
          </p>
        </div>

        {/* 3-Column Glassmorphic Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="group relative flex flex-col justify-between rounded-xl p-7 sm:p-8 bg-navy-900/85 backdrop-blur-md border border-gold-500/30 shadow-luxury hover:border-gold-500/60 hover:shadow-gold-glow transition-all duration-300 hover:-translate-y-1"
            >
              {/* Corner Gold Accent */}
              <div className="absolute top-4 right-4 w-5 h-5 border-t border-r border-gold-400/50 pointer-events-none group-hover:w-7 group-hover:h-7 group-hover:border-gold-400 transition-all duration-300" />

              <div className="space-y-4">
                {/* 5 Gold Stars & Quote Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-gold-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-500/10 text-gold-400 border border-gold-500/30">
                    <Quote className="h-4 w-4" />
                  </div>
                </div>

                {/* Testimonial Quote */}
                <p className="font-manrope text-sm text-white/85 leading-relaxed italic pt-1">
                  &ldquo;{t.comment}&rdquo;
                </p>
              </div>

              {/* Author Attribution */}
              <div className="pt-6 border-t border-gold-500/20 mt-6 flex items-center justify-between">
                <div>
                  <h4 className="font-playfair text-base font-bold text-white group-hover:text-gold-200 transition-colors">
                    {t.name}
                  </h4>
                  <p className="text-xs font-mono text-gold-400 mt-0.5">
                    {t.relation}
                  </p>
                  <p className="text-[11px] font-manrope text-white/50">
                    {t.program}
                  </p>
                </div>

                <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 border border-white/10 px-2 py-0.5 rounded">
                  Sample Review
                </span>
              </div>
            </div>
          ))}
        </div>
      </ContentContainer>
    </section>
  );
}
