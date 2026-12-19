"use client";

import React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface Step {
  id: number;
  title: string;
  shortTitle: string;
}

const steps: Step[] = [
  { id: 1, title: "Student Information", shortTitle: "Student" },
  { id: 2, title: "Academic Background", shortTitle: "Academic" },
  { id: 3, title: "Parent / Guardian", shortTitle: "Parent" },
  { id: 4, title: "Documents", shortTitle: "Docs" },
  { id: 5, title: "Review & Submit", shortTitle: "Review" },
];

interface AdmissionStepperProps {
  currentStep: number;
  onStepClick?: (step: number) => void;
  completedSteps?: number[];
}

export function AdmissionStepper({
  currentStep,
  onStepClick,
  completedSteps = [],
}: AdmissionStepperProps) {
  return (
    <div className="w-full">
      {/* Mobile Stepper Header (< md) */}
      <div className="md:hidden bg-navy-950 text-white rounded-2xl p-4 border border-navy-800 shadow-sm">
        <div className="flex items-center justify-between text-xs font-manrope">
          <span className="font-bold text-gold-400 uppercase tracking-wider">
            Step {currentStep} of {steps.length}
          </span>
          <span className="text-white/60">
            {Math.round((currentStep / steps.length) * 100)}% Complete
          </span>
        </div>
        <div className="mt-2 text-sm font-playfair font-bold text-white">
          {steps[currentStep - 1]?.title}
        </div>
        {/* Progress bar */}
        <div className="mt-3 h-1.5 w-full bg-navy-900 rounded-full overflow-hidden">
          <div
            className="h-full bg-gold-500 rounded-full transition-all duration-300"
            style={{ width: `${(currentStep / steps.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Desktop & Tablet Stepper (>= md) */}
      <div className="hidden md:block">
        <ol className="grid grid-cols-5 gap-2 lg:gap-4">
          {steps.map((step) => {
            const isCompleted = completedSteps.includes(step.id) || step.id < currentStep;
            const isCurrent = step.id === currentStep;
            const isClickable = onStepClick && (isCompleted || step.id <= currentStep);

            return (
              <li key={step.id} className="relative">
                <button
                  type="button"
                  disabled={!isClickable}
                  onClick={() => isClickable && onStepClick(step.id)}
                  className={cn(
                    "w-full text-left p-3.5 rounded-2xl border transition-all duration-200 flex flex-col justify-between h-full group",
                    isCurrent
                      ? "bg-navy-950 text-white border-gold-500 shadow-md ring-2 ring-gold-500/20"
                      : isCompleted
                      ? "bg-white text-navy-900 border-gold-400/60 hover:border-gold-500 cursor-pointer shadow-xs"
                      : "bg-white/60 text-charcoal/40 border-border/70 cursor-not-allowed"
                  )}
                >
                  <div className="flex items-center justify-between w-full mb-2">
                    <span
                      className={cn(
                        "flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold font-manrope transition-colors",
                        isCurrent
                          ? "bg-gold-500 text-navy-950"
                          : isCompleted
                          ? "bg-gold-500/20 text-gold-700 border border-gold-500/40"
                          : "bg-charcoal/10 text-charcoal/40"
                      )}
                    >
                      {isCompleted ? <Check className="h-3.5 w-3.5 stroke-[2.5]" /> : step.id}
                    </span>
                    <span
                      className={cn(
                        "text-[10px] font-bold uppercase tracking-wider font-manrope",
                        isCurrent
                          ? "text-gold-400"
                          : isCompleted
                          ? "text-gold-700"
                          : "text-charcoal/40"
                      )}
                    >
                      Step 0{step.id}
                    </span>
                  </div>

                  <div>
                    <span
                      className={cn(
                        "block font-playfair text-xs lg:text-sm font-bold line-clamp-1",
                        isCurrent
                          ? "text-white"
                          : isCompleted
                          ? "text-navy-900 group-hover:text-gold-600"
                          : "text-charcoal/60"
                      )}
                    >
                      {step.title}
                    </span>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
