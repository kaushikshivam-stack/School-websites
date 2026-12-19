"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  GraduationCap,
  LayoutDashboard,
  Building2,
  FileText,
  Image as ImageIcon,
  Users,
  Calendar,
  Newspaper,
  Award,
  MessageSquareQuote,
  Inbox,
  UserCheck,
  Shield,
  Settings,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavGroup {
  title: string;
  items: {
    label: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string;
  }[];
}

const adminNavGroups: NavGroup[] = [
  {
    title: "Overview",
    items: [
      { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
      { label: "School Profile", href: "/admin/school-profile", icon: Building2 },
    ],
  },
  {
    title: "Content Management",
    items: [
      { label: "Pages & Sections", href: "/admin/pages", icon: FileText },
      { label: "Hero Banner", href: "/admin/hero", icon: ImageIcon },
      { label: "Faculty", href: "/admin/faculty", icon: Users },
      { label: "Facilities", href: "/admin/facilities", icon: Building2 },
      { label: "Photo Gallery", href: "/admin/gallery", icon: ImageIcon },
      { label: "Events", href: "/admin/events", icon: Calendar },
      { label: "News & Notices", href: "/admin/news", icon: Newspaper },
      { label: "Achievements", href: "/admin/achievements", icon: Award },
      { label: "Testimonials", href: "/admin/testimonials", icon: MessageSquareQuote },
    ],
  },
  {
    title: "Admissions & Enquiries",
    items: [
      { label: "Contact Enquiries", href: "/admin/enquiries", icon: Inbox },
      { label: "Admission Applications", href: "/admin/admissions", icon: UserCheck },
    ],
  },
  {
    title: "Administration",
    items: [
      { label: "Admin Users", href: "/admin/users", icon: Shield },
      { label: "Settings", href: "/admin/settings", icon: Settings },
    ],
  },
];

interface AdminSidebarProps {
  className?: string;
}

export function AdminSidebar({ className }: AdminSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "relative flex flex-col justify-between bg-navy-950 text-white border-r border-navy-800 transition-all duration-300 min-h-screen shrink-0 font-manrope",
        isCollapsed ? "w-20" : "w-64",
        className
      )}
    >
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between p-4 border-b border-navy-800/80">
          <Link
            href="/admin/dashboard"
            className={cn("flex items-center gap-3 overflow-hidden", isCollapsed && "justify-center w-full")}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400 border border-gold-500/40">
              <GraduationCap className="h-6 w-6" />
            </div>
            {!isCollapsed && (
              <div className="flex flex-col truncate">
                <span className="font-playfair text-lg font-bold text-white leading-tight">
                  EduNova
                </span>
                <span className="text-[10px] font-semibold tracking-wider text-gold-400 uppercase">
                  Admin Portal
                </span>
              </div>
            )}
          </Link>

          {!isCollapsed && (
            <button
              onClick={() => setIsCollapsed(true)}
              className="p-1.5 rounded-md text-white/50 hover:text-white hover:bg-navy-900 transition-colors"
              aria-label="Collapse sidebar"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Navigation Groups */}
        <div className="py-4 space-y-6 overflow-y-auto max-h-[calc(100vh-140px)]">
          {adminNavGroups.map((group) => (
            <div key={group.title} className="px-3">
              {!isCollapsed && (
                <span className="block px-3 text-[10px] font-bold uppercase tracking-wider text-white/40 mb-2">
                  {group.title}
                </span>
              )}
              <div className="space-y-1">
                {group.items.map((item) => {
                  const isActive = pathname === item.href;
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors",
                        isActive
                          ? "bg-navy-900 text-gold-400 border border-gold-500/30 font-semibold"
                          : "text-white/70 hover:text-white hover:bg-navy-900/60",
                        isCollapsed && "justify-center px-2"
                      )}
                      title={isCollapsed ? item.label : undefined}
                    >
                      <Icon className={cn("h-4 w-4 shrink-0", isActive ? "text-gold-400" : "text-white/60")} />
                      {!isCollapsed && <span className="truncate">{item.label}</span>}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Footer / Collapse Toggle & Live Site Link */}
      <div className="p-3 border-t border-navy-800/80 space-y-2">
        <Link
          href="/"
          target="_blank"
          className={cn(
            "flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-white/70 hover:text-white hover:bg-navy-900/60 transition-colors",
            isCollapsed && "justify-center px-2"
          )}
          title="Visit Public Website"
        >
          <ExternalLink className="h-4 w-4 shrink-0 text-gold-400" />
          {!isCollapsed && <span>Public Website</span>}
        </Link>

        {isCollapsed && (
          <button
            onClick={() => setIsCollapsed(false)}
            className="flex w-full items-center justify-center p-2 rounded-lg text-white/50 hover:text-white hover:bg-navy-900 transition-colors"
            aria-label="Expand sidebar"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </aside>
  );
}
