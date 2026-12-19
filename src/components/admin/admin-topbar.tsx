"use client";

import React from "react";
import { Bell, Search, LogOut, User } from "lucide-react";
import { StatusBadge } from "./status-badge";
import { Button } from "@/components/ui/button";

interface AdminTopbarProps {
  title?: string;
  role?: string;
  userEmail?: string;
  onLogout?: () => void;
}

export function AdminTopbar({
  title = "Dashboard",
  role = "super_admin",
  userEmail = "admin@edunova.edu.in",
  onLogout,
}: AdminTopbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-border bg-white px-4 sm:px-8 font-manrope">
      {/* Title */}
      <div className="flex items-center gap-3">
        <h1 className="font-playfair text-xl sm:text-2xl font-bold text-navy-900">
          {title}
        </h1>
        <StatusBadge status={role} className="hidden sm:inline-flex" />
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Search Placeholder */}
        <div className="relative hidden md:block w-48 lg:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
          <input
            type="text"
            placeholder="Search portal..."
            className="h-9 w-full rounded-md border border-border bg-ivory/50 pl-9 pr-3 text-xs text-charcoal placeholder:text-muted-grey focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-500"
            readOnly
          />
        </div>

        {/* Notification Icon */}
        <button
          className="relative p-2 rounded-full text-charcoal/70 hover:text-navy-900 hover:bg-ivory transition-colors cursor-pointer"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-gold-500" />
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-2 pl-2 border-l border-border">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-900 text-gold-400 font-bold text-xs">
            <User className="h-4 w-4" />
          </div>
          <div className="hidden lg:flex flex-col text-left">
            <span className="text-xs font-semibold text-navy-900 leading-none">
              Administrator
            </span>
            <span className="text-[10px] text-charcoal/60 mt-0.5 leading-none">
              {userEmail}
            </span>
          </div>
        </div>

        {/* Logout Button */}
        {onLogout && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onLogout}
            className="text-xs text-charcoal/70 hover:text-rose-600 gap-1.5"
            title="Log Out"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        )}
      </div>
    </header>
  );
}
