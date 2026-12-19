import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, ArrowRight, MapPin } from "lucide-react";
import { ContentContainer } from "@/components/shared/content-container";
import { Button } from "@/components/ui/button";

export function EventsSection() {
  const events = [
    {
      title: "Science & Innovation Conclave",
      date: "Mar 18, 2027",
      category: "Academic Colloquium",
      venue: "Main Science Atrium & Robotics Labs",
      description:
        "Student scientific presentations, working robotics exhibits, and collaborative empirical inquiry seminars with visiting university fellows.",
      image: "/images/home/event-conclave.jpg",
    },
    {
      title: "Inter-School Symphony & Arts Gala",
      date: "Apr 12, 2027",
      category: "Cultural Gala",
      venue: "Grand Open-Air Amphitheater",
      description:
        "An evening celebrating orchestral performances, classical dance ensembles, and juried student visual arts exhibitions.",
      image: "/images/home/event-symphony.jpg",
    },
    {
      title: "Annual Sports Olympiad",
      date: "May 05, 2027",
      category: "Athletics & Honors",
      venue: "EduNova Multi-Sport Arena",
      description:
        "Track & field meets, inter-house team championships, and student sportsmanship leadership awards ceremony.",
      image: "/images/home/event-sports.jpg",
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-navy-950 text-white border-b border-gold-500/20 relative">
      <ContentContainer>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-6 h-px bg-gold-400" />
              <span className="text-xs font-mono uppercase tracking-widest text-gold-300 font-bold">
                CHAPTER VIII // CO-CURRICULAR DIALOGUE & CALENDAR
              </span>
            </div>
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
              Upcoming Symposia & Campus Events
            </h2>
            <p className="text-sm sm:text-base text-white/70 font-manrope leading-relaxed">
              Explore our collegiate calendar featuring guest lectures, academic colloquia, athletic meets, and creative festivals.
            </p>
          </div>

          <Button asChild variant="outlineGold" size="default" className="shrink-0 self-start md:self-end">
            <Link href="/events" className="flex items-center gap-2">
              <span>View Full Calendar</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* 3-Column Event Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {events.map((evt) => (
            <div
              key={evt.title}
              className="group flex flex-col justify-between rounded-xl overflow-hidden bg-navy-900 border border-gold-500/25 hover:border-gold-500/60 shadow-luxury transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                {/* Image & Date Badge */}
                <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-navy-950">
                  <Image
                    src={evt.image}
                    alt={evt.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-luxury"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />

                  {/* Corner Accent */}
                  <div className="absolute top-3 right-3 w-5 h-5 border-t border-r border-gold-400/50 pointer-events-none" />

                  {/* Date Badge */}
                  <div className="absolute top-4 left-4 bg-navy-950/90 text-white rounded-lg px-3 py-2 border border-gold-500/40 backdrop-blur-xs shadow-md flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gold-400" />
                    <span className="text-xs font-mono font-bold tracking-wider uppercase text-gold-300">
                      {evt.date}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-7 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-px bg-gold-400" />
                    <span className="text-[10px] font-mono uppercase tracking-widest text-gold-300 font-bold">
                      {evt.category}
                    </span>
                  </div>

                  <h3 className="font-playfair text-xl font-bold text-white group-hover:text-gold-200 transition-colors leading-snug">
                    {evt.title}
                  </h3>

                  <div className="flex items-center gap-2 text-xs text-white/60 font-manrope">
                    <MapPin className="h-3.5 w-3.5 text-gold-400 shrink-0" />
                    <span className="line-clamp-1">{evt.venue}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-white/70 font-manrope leading-relaxed pt-1">
                    {evt.description}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6 sm:p-7 pt-0 border-t border-gold-500/15 mt-4 flex items-center justify-between">
                <Link
                  href="/events"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-400 group-hover:text-gold-300 transition-colors uppercase tracking-wider font-mono"
                >
                  <span>Event Details</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>

                <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
                  Demo Schedule
                </span>
              </div>
            </div>
          ))}
        </div>
      </ContentContainer>
    </section>
  );
}
