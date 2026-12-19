import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Phase 03.3B-01 Luxury Component Foundation Showcase | EduNova",
  description:
    "Internal development showcase demonstrating the Phase 03.3 Luxury Design System, 4 luxury card archetypes, button variants, motion primitives, and accessibility standards.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ShowcaseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen bg-navy-950 text-white selection:bg-gold-500 selection:text-navy-950">{children}</div>;
}
