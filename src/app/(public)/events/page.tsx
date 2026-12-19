"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  ChevronRight,
  Filter,
  X,
  Info,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ContentContainer } from "@/components/shared/content-container";
import { AdmissionCTA } from "@/components/public/admission-cta";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface EventItem {
  id: string;
  title: string;
  category: "Academic & Conclaves" | "STEM & Innovation" | "Performing Arts & Music" | "Sports & Athletics" | "Community & Celebrations";
  status: "upcoming" | "past";
  date: {
    day: string;
    month: string;
    year: string;
    fullString: string;
  };
  time: string;
  venue: string;
  targetAudience: string;
  image: string;
  summary: string;
  description: string;
  agenda: { time: string; activity: string }[];
  coordinators: string;
}

const allEvents: EventItem[] = [
  {
    id: "ev-1",
    title: "EduNova International Model United Nations (EN-MUN) 2027",
    category: "Academic & Conclaves",
    status: "upcoming",
    date: {
      day: "18",
      month: "OCT",
      year: "2027",
      fullString: "October 18–20, 2027",
    },
    time: "08:30 AM – 04:30 PM",
    venue: "Main Campus Auditorium & Delegate Chambers",
    targetAudience: "Middle & Senior Secondary Scholars (Grades 8–12)",
    image: "/images/home/event-conclave.jpg",
    summary:
      "A flagship three-day diplomatic simulation bringing together student delegates from regional partner schools to debate pressing geopolitical and sustainability challenges.",
    description:
      "The EduNova Model United Nations Conclave simulates multilateral governance across five distinct committees, including the UN General Assembly, Security Council, and UNEP. Delegates will hone diplomatic discourse, collaborative resolution drafting, and parliamentary caucus procedures under the guidance of seasoned adjudicators.",
    agenda: [
      { time: "08:30 AM", activity: "Delegate Registration & Credential Verification" },
      { time: "09:30 AM", activity: "Opening Plenary Address by Guest Diplomatic Speaker" },
      { time: "11:00 AM", activity: "Committee Session I: Agenda Discussion & Working Papers" },
      { time: "02:00 PM", activity: "Moderated Caucus & Draft Resolution Deliberations" },
      { time: "04:00 PM", activity: "Press Briefing & Day One Committee Adjournment" },
    ],
    coordinators: "Department of Humanities & Social Sciences",
  },
  {
    id: "ev-2",
    title: "Global STEM & Autonomous Robotics Innovation Expo",
    category: "STEM & Innovation",
    status: "upcoming",
    date: {
      day: "06",
      month: "NOV",
      year: "2027",
      fullString: "November 6, 2027",
    },
    time: "09:00 AM – 03:30 PM",
    venue: "Discovery Hub & Prototyping Laboratory Complex",
    targetAudience: "All Grade Levels, Parents & Visiting Educational Partners",
    image: "/images/home/robotics-lab.jpg",
    summary:
      "An interactive showcase displaying student-engineered autonomous robotics, microelectronics, renewable energy models, and computational algorithms.",
    description:
      "Scholars from Primary through Senior Secondary present self-built engineering solutions tackling urban climate monitoring, automated agriculture, and assistive accessibility mechanisms. The event features live robotics arena demonstrations and competitive obstacle-course trials.",
    agenda: [
      { time: "09:00 AM", activity: "Exhibition Floor Inauguration & Project Showcase" },
      { time: "10:30 AM", activity: "Autonomous Bot Obstacle Course & Maze Trials" },
      { time: "01:00 PM", activity: "Student Lightning Talks on Bio-Inspired Computing" },
      { time: "02:45 PM", activity: "Juried Technical Evaluations & Innovation Honors" },
    ],
    coordinators: "Directorate of STEM & Applied Technologies",
  },
  {
    id: "ev-3",
    title: "Annual Winter Symphonic Gala & Choral Evening",
    category: "Performing Arts & Music",
    status: "upcoming",
    date: {
      day: "11",
      month: "DEC",
      year: "2027",
      fullString: "December 11, 2027",
    },
    time: "06:00 PM – 08:30 PM",
    venue: "EduNova Performing Arts Theatre & Amphitheatre",
    targetAudience: "EduNova Community, Families & Invited Patrons",
    image: "/images/home/event-symphony.jpg",
    summary:
      "A grand celebratory evening of orchestral masterpieces, multi-part choral harmonies, and chamber ensembles performed by student musicians.",
    description:
      "Over 120 student vocalists and instrumentalists perform a repertoire spanning baroque classical movements to contemporary cinematic arrangements. Acoustic arrangements are directed by resident faculty maestri with guest percussion accompaniments.",
    agenda: [
      { time: "05:30 PM", activity: "Foyer Welcome & String Quartet Preludes" },
      { time: "06:00 PM", activity: "Symphonic Youth Orchestra: Overture & Baroque Suite" },
      { time: "07:00 PM", activity: "Concert Choir Intermezzo & Vocal Madrigals" },
      { time: "08:00 PM", activity: "Combined Ensemble Grand Finale & Director's Remarks" },
    ],
    coordinators: "Faculty of Music & Performing Arts",
  },
  {
    id: "ev-4",
    title: "Founder's Day Inter-House Athletic Championship",
    category: "Sports & Athletics",
    status: "upcoming",
    date: {
      day: "22",
      month: "JAN",
      year: "2028",
      fullString: "January 22–23, 2028",
    },
    time: "08:00 AM – 04:00 PM",
    venue: "Olympic-Standard Track, Turf Field & Aquatics Pavilion",
    targetAudience: "School-Wide Students, Faculty, House Champions & Families",
    image: "/images/home/event-sports.jpg",
    summary:
      "The premier inter-house sporting festival featuring track and field finals, synchronized relay sprints, swimming championships, and spirit awards.",
    description:
      "Student athletes from the four EduNova houses contest for the coveted Founder's Trophy across track dashes, long jump, high jump, shot put, and aquatic freestyle relays. Sportsmanship, collective spirit, and house marching displays headline the opening ceremony.",
    agenda: [
      { time: "08:00 AM", activity: "Opening March Past & Athletes' Solemn Pledge" },
      { time: "09:00 AM", activity: "Track Sprints & Middle-Distance Final Heats" },
      { time: "11:30 AM", activity: "Aquatics Pavilion Freestyle & Medley Relays" },
      { time: "02:30 PM", activity: "House 4x100m Championship Relays" },
      { time: "03:30 PM", activity: "Presentation of Founder's Trophy & Victory Lap" },
    ],
    coordinators: "Department of Physical Education & Athletics",
  },
  {
    id: "ev-5",
    title: "Inter-School Science Olympiad & Practical Fair",
    category: "Academic & Conclaves",
    status: "past",
    date: {
      day: "14",
      month: "JUL",
      year: "2027",
      fullString: "July 14, 2027",
    },
    time: "09:00 AM – 03:00 PM",
    venue: "Chemistry & Physics Modern Laboratory Suites",
    targetAudience: "Secondary & Senior Secondary Science Scholars",
    image: "/images/home/science-lab.jpg",
    summary:
      "An intensive theoretical and hands-on laboratory competition testing empirical problem-solving across physics, chemistry, and biological systems.",
    description:
      "Participants competed in dual segments: a rigorous quantitative scientific assessment followed by timed laboratory analytical titrations and circuit diagnostics. EduNova teams placed in the top decile across regional divisions.",
    agenda: [
      { time: "09:00 AM", activity: "Round 1: Theoretical Analysis Paper" },
      { time: "11:30 AM", activity: "Round 2: Practical Lab Diagnostics & Unknowns" },
      { time: "02:00 PM", activity: "Academic Panel Review & Citation Ceremony" },
    ],
    coordinators: "Natural Sciences Faculty",
  },
  {
    id: "ev-6",
    title: "World Literature & Creative Writers' Symposium",
    category: "Community & Celebrations",
    status: "past",
    date: {
      day: "28",
      month: "MAY",
      year: "2027",
      fullString: "May 28, 2027",
    },
    time: "10:00 AM – 02:00 PM",
    venue: "Central Knowledge Commons & Library Reading Quadrangle",
    targetAudience: "Grades 6–12 & Literature Enthusiasts",
    image: "/images/home/library.jpg",
    summary:
      "A celebration of diverse literary traditions featuring student poetry readings, original fiction anthologies, and guest author panel discussions.",
    description:
      "The symposium brought together young authors to discuss narrative structure, world-building, and poetic imagery. The session concluded with the debut of the student-edited annual literary anthology, 'The Meridian Journal'.",
    agenda: [
      { time: "10:00 AM", activity: "Keynote: Finding Your Authentic Creative Voice" },
      { time: "11:15 AM", activity: "Student Poetry Readings & Slam Performance" },
      { time: "12:30 PM", activity: "Unveiling of 'The Meridian Journal' Volume IV" },
    ],
    coordinators: "English Language Arts & Library Directorate",
  },
];

const categoryFilters = [
  "All Categories",
  "Academic & Conclaves",
  "STEM & Innovation",
  "Performing Arts & Music",
  "Sports & Athletics",
  "Community & Celebrations",
];

export default function EventsPage() {
  const [activeTab, setActiveTab] = useState<"all" | "upcoming" | "past">("all");
  const [activeCategory, setActiveCategory] = useState("All Categories");
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  // Focus management and accessibility refs
  const triggerRef = useRef<HTMLElement | null>(null);
  const modalCloseBtnRef = useRef<HTMLButtonElement | null>(null);

  const handleOpenEvent = (ev: EventItem, e: React.MouseEvent) => {
    triggerRef.current = e.currentTarget as HTMLElement;
    setSelectedEvent(ev);
  };

  const handleCloseEvent = () => {
    setSelectedEvent(null);
    if (triggerRef.current) {
      triggerRef.current.focus();
    }
  };

  useEffect(() => {
    if (selectedEvent) {
      modalCloseBtnRef.current?.focus();
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          handleCloseEvent();
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [selectedEvent]);

  const filteredEvents = allEvents.filter((ev) => {
    const matchesTab =
      activeTab === "all" ? true : ev.status === activeTab;
    const matchesCategory =
      activeCategory === "All Categories" ? true : ev.category === activeCategory;
    return matchesTab && matchesCategory;
  });

  return (
    <div className="bg-white">
      {/* 1. Page Hero */}
      <PageHero
        badge="Campus Calendar & Gatherings"
        title="Events, Conclaves & Celebrations"
        description="From international diplomatic conclaves and cutting-edge STEM expos to festive symphonies and athletic meets, our vibrant calendar reflects a thriving learning community."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Campus Life", href: "/events" },
          { label: "Events & Activities" },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button asChild variant="gold" size="sm" className="font-bold text-xs uppercase tracking-wider">
            <Link href="/admissions">Admissions 2027–28</Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="bg-navy-900/60 border-white/20 text-white hover:bg-navy-800 text-xs">
            <Link href="/gallery">Campus Gallery</Link>
          </Button>
        </div>
      </PageHero>

      {/* 2. Filter & Navigation Section */}
      <section className="py-10 sm:py-14 bg-ivory border-b border-border/60">
        <ContentContainer>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-border/60">
            {/* View Tabs: All, Upcoming, Past */}
            <div className="flex items-center gap-2 p-1.5 bg-white rounded-xl border border-border/80 w-fit">
              <button
                type="button"
                onClick={() => setActiveTab("all")}
                className={cn(
                  "px-4 py-2 rounded-lg text-xs font-bold font-manrope transition-all cursor-pointer",
                  activeTab === "all"
                    ? "bg-navy-950 text-white shadow-xs"
                    : "text-charcoal/80 hover:text-navy-900 hover:bg-ivory"
                )}
              >
                All Events ({allEvents.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("upcoming")}
                className={cn(
                  "px-4 py-2 rounded-lg text-xs font-bold font-manrope transition-all cursor-pointer",
                  activeTab === "upcoming"
                    ? "bg-navy-950 text-white shadow-xs"
                    : "text-charcoal/80 hover:text-navy-900 hover:bg-ivory"
                )}
              >
                Upcoming Calendar ({allEvents.filter((e) => e.status === "upcoming").length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("past")}
                className={cn(
                  "px-4 py-2 rounded-lg text-xs font-bold font-manrope transition-all cursor-pointer",
                  activeTab === "past"
                    ? "bg-navy-950 text-white shadow-xs"
                    : "text-charcoal/80 hover:text-navy-900 hover:bg-ivory"
                )}
              >
                Past Highlights ({allEvents.filter((e) => e.status === "past").length})
              </button>
            </div>

            <div className="text-xs font-manrope text-charcoal/70">
              Showing <span className="font-bold text-navy-900">{filteredEvents.length}</span> matching programs
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-900 pr-2 font-manrope">
              <Filter className="h-3.5 w-3.5 text-gold-600" />
              <span>Category:</span>
            </div>
            {categoryFilters.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "px-3.5 py-1.5 rounded-full text-xs font-bold font-manrope transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500",
                    isActive
                      ? "bg-gold-500 text-navy-950 shadow-xs font-extrabold"
                      : "bg-white text-charcoal/80 border border-border/80 hover:bg-gold-500/10 hover:border-gold-500/30"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </ContentContainer>
      </section>

      {/* 3. Event Cards Grid */}
      <section className="py-14 sm:py-20 bg-white border-b border-border/60">
        <ContentContainer>
          {filteredEvents.length === 0 ? (
            <EmptyState
              title="No Events Found"
              description={`There are currently no events matching the category "${activeCategory}" under the selected tab.`}
              action={
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setActiveCategory("All Categories");
                    setActiveTab("all");
                  }}
                  className="font-bold text-xs"
                >
                  Reset All Filters
                </Button>
              }
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((ev) => (
                <article
                  key={ev.id}
                  className="flex flex-col rounded-2xl border border-border/80 bg-white overflow-hidden shadow-xs hover:shadow-xl hover:border-gold-500/40 transition-all duration-300 group"
                >
                  {/* Event Thumbnail & Date Badge */}
                  <div className="relative aspect-[16/10] bg-navy-950 overflow-hidden">
                    <Image
                      src={ev.image}
                      alt={ev.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />

                    {/* Date Block */}
                    <div className="absolute top-3.5 left-3.5 bg-navy-950/90 text-white rounded-xl p-2 text-center border border-white/20 min-w-[58px] shadow-md backdrop-blur-xs">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-gold-400 font-manrope">
                        {ev.date.month}
                      </span>
                      <span className="block text-xl font-bold font-playfair leading-none mt-0.5">
                        {ev.date.day}
                      </span>
                      <span className="block text-[9px] text-white/70 font-manrope mt-0.5">
                        {ev.date.year}
                      </span>
                    </div>

                    {/* Status Badge */}
                    <div className="absolute top-3.5 right-3.5">
                      {ev.status === "upcoming" ? (
                        <span className="text-[10px] font-bold uppercase tracking-widest bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 px-2.5 py-1 rounded-full font-manrope">
                          Upcoming
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold uppercase tracking-widest bg-slate-900/80 text-slate-300 border border-slate-700 px-2.5 py-1 rounded-full font-manrope">
                          Past Event
                        </span>
                      )}
                    </div>

                    {/* Category Label at bottom of image */}
                    <div className="absolute bottom-3 left-3 right-3">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-gold-300 font-manrope">
                        {ev.category}
                      </span>
                    </div>
                  </div>

                  {/* Event Content Details */}
                  <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
                    <div>
                      <h3 className="font-playfair text-xl font-bold text-navy-900 group-hover:text-gold-600 transition-colors leading-snug">
                        {ev.title}
                      </h3>
                      <p className="text-xs text-charcoal/70 font-manrope mt-2 line-clamp-3 leading-relaxed">
                        {ev.summary}
                      </p>

                      <div className="mt-4 pt-4 border-t border-border/60 space-y-2 text-xs text-charcoal/80 font-manrope">
                        <div className="flex items-center gap-2">
                          <Clock className="h-3.5 w-3.5 text-gold-600 shrink-0" />
                          <span>{ev.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-3.5 w-3.5 text-gold-600 shrink-0" />
                          <span className="truncate">{ev.venue}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between">
                      <span className="text-[11px] font-medium text-charcoal/60 font-manrope">
                        {ev.date.fullString}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={(e) => handleOpenEvent(ev, e)}
                        className="border-gold-500/60 text-navy-900 hover:bg-gold-500/10 text-xs font-bold cursor-pointer"
                      >
                        <span>Details</span>
                        <ChevronRight className="h-3.5 w-3.5 ml-1" />
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Demonstrative Content Disclaimer */}
          <div className="mt-16 bg-amber-50/90 border border-amber-200/90 rounded-2xl p-5 sm:p-6 text-amber-900 flex items-start gap-3.5 shadow-xs max-w-4xl mx-auto">
            <Info className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-xs font-manrope space-y-1">
              <span className="font-bold block uppercase tracking-wider text-amber-900">
                Demonstration Schedule Notice
              </span>
              <p className="text-amber-900/90 leading-relaxed">
                All event titles, schedules, agendas, and locations presented on this page represent conceptual illustrative programming for EduNova International School. In compliance with project guidelines, live public event registrations, ticketing, or bookings are disabled in this prototype. Official session schedules will be released by school administration upon term inauguration.
              </p>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 4. Event Detail Modal Dialog */}
      {selectedEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy-950/80 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={handleCloseEvent}
        >
          <div
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-border/80 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="relative p-6 sm:p-8 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 text-white">
              <button
                ref={modalCloseBtnRef}
                type="button"
                onClick={handleCloseEvent}
                aria-label="Close event details"
                className="absolute top-5 right-5 h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 mb-2">
                <Badge variant="gold" className="text-[10px] uppercase font-bold tracking-wider">
                  {selectedEvent.category}
                </Badge>
                <span className="text-xs text-white/70 font-manrope">
                  {selectedEvent.status === "upcoming" ? "Scheduled Upcoming" : "Concluded Archive"}
                </span>
              </div>

              <h3 id="event-modal-title" className="font-playfair text-xl sm:text-2xl font-bold leading-tight pr-6 text-white">
                {selectedEvent.title}
              </h3>
            </div>

            {/* Modal Body Scrollable */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm font-manrope">
              {/* Event Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 bg-ivory p-4 rounded-2xl border border-border/60 text-xs text-navy-900">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gold-600 shrink-0" />
                  <div>
                    <span className="text-[10px] text-charcoal/60 uppercase block font-bold">Date</span>
                    <span className="font-semibold">{selectedEvent.date.fullString}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-gold-600 shrink-0" />
                  <div>
                    <span className="text-[10px] text-charcoal/60 uppercase block font-bold">Time</span>
                    <span className="font-semibold">{selectedEvent.time}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gold-600 shrink-0" />
                  <div>
                    <span className="text-[10px] text-charcoal/60 uppercase block font-bold">Campus Venue</span>
                    <span className="font-semibold">{selectedEvent.venue}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-gold-600 shrink-0" />
                  <div>
                    <span className="text-[10px] text-charcoal/60 uppercase block font-bold">Target Cohort</span>
                    <span className="font-semibold">{selectedEvent.targetAudience}</span>
                  </div>
                </div>
              </div>

              {/* Event Full Narrative */}
              <div>
                <h4 className="font-bold text-navy-900 text-sm uppercase tracking-wider mb-2">
                  Program Overview
                </h4>
                <p className="text-charcoal/80 leading-relaxed text-xs sm:text-sm">
                  {selectedEvent.description}
                </p>
              </div>

              {/* Proposed Program Agenda */}
              <div>
                <h4 className="font-bold text-navy-900 text-sm uppercase tracking-wider mb-3">
                  Program Agenda
                </h4>
                <div className="space-y-2 border-l-2 border-gold-500/40 pl-4">
                  {selectedEvent.agenda.map((slot, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 text-xs">
                      <span className="font-bold text-navy-900 font-mono shrink-0 sm:w-20">
                        {slot.time}
                      </span>
                      <span className="text-charcoal/80">{slot.activity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coordinators */}
              <div className="text-xs text-charcoal/70 pt-2 border-t border-border/60">
                <span className="font-semibold text-navy-900">Coordinating Department: </span>
                {selectedEvent.coordinators}
              </div>

              {/* Demonstration Policy Warning */}
              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 text-xs flex items-center gap-2">
                <Info className="h-4 w-4 text-amber-700 shrink-0" />
                <span>
                  Public ticket sales and digital RSVPs are not active in this demonstrator interface.
                </span>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-6 bg-ivory border-t border-border/60 flex items-center justify-between">
              <Button
                variant="outline"
                size="sm"
                onClick={handleCloseEvent}
                className="text-xs font-bold"
              >
                Close
              </Button>
              <Button asChild variant="gold" size="sm" className="text-xs font-bold">
                <Link href="/admissions">Admissions Enquiry</Link>
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* 5. Admission CTA */}
      <div className="py-8 bg-white">
        <ContentContainer>
          <AdmissionCTA
            title="Become Part of the EduNova Tradition"
            subtitle="Attend school open days, interact with our master faculty, and explore how your child can thrive in our vibrant campus community."
          />
        </ContentContainer>
      </div>
    </div>
  );
}