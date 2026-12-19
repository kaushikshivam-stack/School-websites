"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  User,
  BookOpen,
  Users,
  FileUp,
  ClipboardCheck,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  X,
  FileText,
  ShieldAlert,
  Info,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { AdmissionStepper } from "./admission-stepper";
import type {
  AdmissionFormData,
  DocumentUploadItem,
} from "@/types/admission";

const initialDocuments: Record<string, DocumentUploadItem> = {
  photo: {
    id: "photo",
    title: "Student Recent Photograph",
    description: "Passport-style color portrait with a plain background.",
    required: true,
    allowedTypes: [".jpg", ".jpeg", ".png", ".webp"],
    maxSizeMB: 2,
    file: null,
  },
  birthCert: {
    id: "birthCert",
    title: "Municipal Birth Certificate",
    description: "Official municipal or government-issued birth record.",
    required: true,
    allowedTypes: [".pdf", ".jpg", ".jpeg", ".png"],
    maxSizeMB: 5,
    file: null,
  },
  reportCard: {
    id: "reportCard",
    title: "Previous Academic Report Card",
    description: "Latest academic transcript (required for Grade 1 and above).",
    required: false, // dynamically required for Grade 1+
    allowedTypes: [".pdf", ".jpg", ".jpeg", ".png"],
    maxSizeMB: 5,
    file: null,
  },
  addressProof: {
    id: "addressProof",
    title: "Residential Address Proof",
    description: "Utility bill, passport, or lease agreement.",
    required: true,
    allowedTypes: [".pdf", ".jpg", ".jpeg", ".png"],
    maxSizeMB: 5,
    file: null,
  },
  transferCert: {
    id: "transferCert",
    title: "Transfer Certificate (TC)",
    description: "Counter-signed TC from previous institution (provisional).",
    required: false,
    allowedTypes: [".pdf", ".jpg", ".jpeg", ".png"],
    maxSizeMB: 5,
    file: null,
  },
};

const initialFormData: AdmissionFormData = {
  student: {
    studentName: "",
    dob: "",
    gender: "",
    grade: "",
    academicSession: "2027–2028 (Admissions Open)",
    nationality: "Indian",
    address: "",
    city: "",
    state: "",
    pincode: "",
  },
  academic: {
    previousSchool: "",
    previousGrade: "",
    previousBoard: "",
    previousSession: "2026–2027",
    achievements: "",
    specialNeeds: "",
  },
  parent: {
    primaryContact: "Father",
    fatherName: "",
    fatherPhone: "",
    fatherEmail: "",
    fatherOccupation: "",
    motherName: "",
    motherPhone: "",
    motherEmail: "",
    guardianRelation: "",
    emergencyContactName: "",
    emergencyContactPhone: "",
  },
  documents: initialDocuments,
  declarationConfirmed: false,
  demoConsentConfirmed: false,
};

const gradeOptions = [
  { value: "Nursery", label: "Nursery (Ages 3+)" },
  { value: "LKG", label: "LKG - Lower Kindergarten (Ages 4+)" },
  { value: "UKG", label: "UKG - Upper Kindergarten (Ages 5+)" },
  { value: "Grade 1", label: "Grade 1 (Ages 6+)" },
  { value: "Grade 2", label: "Grade 2" },
  { value: "Grade 3", label: "Grade 3" },
  { value: "Grade 4", label: "Grade 4" },
  { value: "Grade 5", label: "Grade 5" },
  { value: "Grade 6", label: "Grade 6" },
  { value: "Grade 7", label: "Grade 7" },
  { value: "Grade 8", label: "Grade 8" },
  { value: "Grade 9", label: "Grade 9" },
  { value: "Grade 10", label: "Grade 10" },
  { value: "Grade 11 - Science", label: "Grade 11 — Science Stream" },
  { value: "Grade 11 - Commerce", label: "Grade 11 — Commerce Stream" },
  { value: "Grade 11 - Humanities", label: "Grade 11 — Humanities Stream" },
  { value: "Grade 12 - Science", label: "Grade 12 — Science Stream" },
  { value: "Grade 12 - Commerce", label: "Grade 12 — Commerce Stream" },
  { value: "Grade 12 - Humanities", label: "Grade 12 — Humanities Stream" },
];

const genderOptions = [
  { value: "Male", label: "Male" },
  { value: "Female", label: "Female" },
  { value: "Non-Binary", label: "Non-Binary" },
  { value: "Prefer not to say", label: "Prefer not to say" },
];

const sessionOptions = [
  { value: "2027–2028 (Admissions Open)", label: "2027–2028 (Admissions Open)" },
  { value: "2028–2029 (Advance Registration)", label: "2028–2029 (Advance Registration)" },
];

const boardOptions = [
  { value: "CBSE", label: "CBSE (Central Board of Secondary Education)" },
  { value: "ICSE", label: "ICSE / CISCE" },
  { value: "Cambridge", label: "Cambridge Assessment International / IGCSE" },
  { value: "IB", label: "International Baccalaureate (IB)" },
  { value: "State Board", label: "State Government Board" },
  { value: "Other", label: "Other Recognized Curriculum" },
];

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
}

export function AdmissionForm() {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<AdmissionFormData>(initialFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [demoSubmitted, setDemoSubmitted] = useState<boolean>(false);

  const isEarlyYears =
    formData.student.grade === "Nursery" ||
    formData.student.grade === "LKG" ||
    formData.student.grade === "UKG";

  // Field change handlers
  const handleStudentChange = (field: keyof AdmissionFormData["student"], value: string) => {
    setFormData((prev) => ({
      ...prev,
      student: { ...prev.student, [field]: value },
    }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleAcademicChange = (field: keyof AdmissionFormData["academic"], value: string) => {
    setFormData((prev) => ({
      ...prev,
      academic: { ...prev.academic, [field]: value },
    }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleParentChange = (field: keyof AdmissionFormData["parent"], value: string) => {
    setFormData((prev) => ({
      ...prev,
      parent: { ...prev.parent, [field]: value },
    }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  // Track documents in ref to safely clean up any allocated Object URLs on unmount
  const documentsRef = useRef(formData.documents);
  documentsRef.current = formData.documents;

  useEffect(() => {
    return () => {
      Object.values(documentsRef.current).forEach((doc) => {
        if (doc.previewUrl) {
          URL.revokeObjectURL(doc.previewUrl);
        }
      });
    };
  }, []);

  // Local document file selection
  const handleFileSelect = (docId: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const docConfig = formData.documents[docId];
    if (!docConfig) return;

    // Revoke previous preview URL if it already exists for this slot
    if (docConfig.previewUrl) {
      URL.revokeObjectURL(docConfig.previewUrl);
    }

    // Validate extension
    const extension = "." + file.name.split(".").pop()?.toLowerCase();
    const isExtensionValid = docConfig.allowedTypes.includes(extension);

    // Validate size
    const maxBytes = docConfig.maxSizeMB * 1024 * 1024;
    const isSizeValid = file.size <= maxBytes;

    if (!isExtensionValid) {
      setFormData((prev) => ({
        ...prev,
        documents: {
          ...prev.documents,
          [docId]: {
            ...prev.documents[docId],
            error: `Invalid file format. Allowed: ${docConfig.allowedTypes.join(", ")}`,
          },
        },
      }));
      return;
    }

    if (!isSizeValid) {
      setFormData((prev) => ({
        ...prev,
        documents: {
          ...prev.documents,
          [docId]: {
            ...prev.documents[docId],
            error: `File size exceeds ${docConfig.maxSizeMB}MB limit (selected: ${formatBytes(file.size)}).`,
          },
        },
      }));
      return;
    }

    // Generate local preview URL for images
    let previewUrl: string | undefined = undefined;
    if (file.type.startsWith("image/")) {
      previewUrl = URL.createObjectURL(file);
    }

    setFormData((prev) => ({
      ...prev,
      documents: {
        ...prev.documents,
        [docId]: {
          ...prev.documents[docId],
          file,
          fileName: file.name,
          fileSizeFormatted: formatBytes(file.size),
          previewUrl,
          error: undefined,
        },
      },
    }));

    if (errors[docId]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[docId];
        return next;
      });
    }
  };

  const handleFileRemove = (docId: string) => {
    const currentDoc = formData.documents[docId];
    if (currentDoc?.previewUrl) {
      URL.revokeObjectURL(currentDoc.previewUrl);
    }

    setFormData((prev) => ({
      ...prev,
      documents: {
        ...prev.documents,
        [docId]: {
          ...prev.documents[docId],
          file: null,
          fileName: undefined,
          fileSizeFormatted: undefined,
          previewUrl: undefined,
          error: undefined,
        },
      },
    }));
  };

  // Validation functions
  const validateStep = (step: number): boolean => {
    const stepErrors: Record<string, string> = {};

    if (step === 1) {
      const { studentName, dob, gender, grade, academicSession, nationality, address, city, state, pincode } =
        formData.student;

      if (!studentName.trim() || studentName.trim().length < 2) {
        stepErrors.studentName = "Student full name is required (min 2 characters).";
      }
      if (!dob) {
        stepErrors.dob = "Date of birth is required.";
      } else {
        const dobDate = new Date(dob);
        if (isNaN(dobDate.getTime()) || dobDate > new Date()) {
          stepErrors.dob = "Please enter a valid past birth date.";
        }
      }
      if (!gender) {
        stepErrors.gender = "Please select a gender option.";
      }
      if (!grade) {
        stepErrors.grade = "Please select the applying grade.";
      }
      if (!academicSession) {
        stepErrors.academicSession = "Academic session is required.";
      }
      if (!nationality.trim()) {
        stepErrors.nationality = "Nationality is required.";
      }
      if (!address.trim()) {
        stepErrors.address = "Residential address is required.";
      }
      if (!city.trim()) {
        stepErrors.city = "City is required.";
      }
      if (!state.trim()) {
        stepErrors.state = "State is required.";
      }
      if (!pincode.trim() || !/^[0-9]{4,8}$/.test(pincode.trim())) {
        stepErrors.pincode = "Please provide a valid postal code (4–8 digits).";
      }
    } else if (step === 2) {
      // Academic info validation: required for Grade 1 and above
      if (!isEarlyYears && formData.student.grade) {
        if (!formData.academic.previousSchool.trim()) {
          stepErrors.previousSchool = "Previous school name is required for Grade 1 and above.";
        }
        if (!formData.academic.previousGrade.trim()) {
          stepErrors.previousGrade = "Current or last grade attended is required.";
        }
      }
    } else if (step === 3) {
      const { fatherName, fatherPhone, fatherEmail, motherName, emergencyContactName, emergencyContactPhone } =
        formData.parent;

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneRegex = /^\+?[0-9\s\-()]{10,15}$/;

      if (!fatherName.trim() || fatherName.trim().length < 2) {
        stepErrors.fatherName = "Father / Primary Guardian name is required.";
      }
      if (!fatherPhone.trim() || !phoneRegex.test(fatherPhone.trim())) {
        stepErrors.fatherPhone = "Valid primary phone number is required (10–15 digits).";
      }
      if (!fatherEmail.trim() || !emailRegex.test(fatherEmail.trim())) {
        stepErrors.fatherEmail = "A valid primary email address is required.";
      }
      if (!motherName.trim() || motherName.trim().length < 2) {
        stepErrors.motherName = "Mother / Secondary Guardian name is required.";
      }
      if (formData.parent.motherEmail.trim() && !emailRegex.test(formData.parent.motherEmail.trim())) {
        stepErrors.motherEmail = "Invalid secondary email format.";
      }
      if (formData.parent.motherPhone.trim() && !phoneRegex.test(formData.parent.motherPhone.trim())) {
        stepErrors.motherPhone = "Invalid secondary phone format.";
      }
      if (!emergencyContactName.trim()) {
        stepErrors.emergencyContactName = "Emergency contact name is required.";
      }
      if (!emergencyContactPhone.trim() || !phoneRegex.test(emergencyContactPhone.trim())) {
        stepErrors.emergencyContactPhone = "Valid emergency phone number is required.";
      }
    } else if (step === 4) {
      // Document selection validation
      if (!formData.documents.photo.file) {
        stepErrors.photo = "Student photograph is required.";
      }
      if (!formData.documents.birthCert.file) {
        stepErrors.birthCert = "Municipal birth certificate is required.";
      }
      if (!formData.documents.addressProof.file) {
        stepErrors.addressProof = "Residential address proof is required.";
      }
      if (!isEarlyYears && formData.student.grade && !formData.documents.reportCard.file) {
        stepErrors.reportCard = "Previous report card is required for Grade 1 and above.";
      }
    } else if (step === 5) {
      if (!formData.declarationConfirmed) {
        stepErrors.declarationConfirmed = "Please confirm the declaration of accuracy.";
      }
      if (!formData.demoConsentConfirmed) {
        stepErrors.demoConsentConfirmed = "Please acknowledge the interactive demonstration disclaimer.";
      }
    }

    setErrors(stepErrors);
    return Object.keys(stepErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCompletedSteps((prev) => (prev.includes(currentStep) ? prev : [...prev, currentStep]));
      if (currentStep < 5) {
        setCurrentStep((prev) => prev + 1);
        window.scrollTo({ top: 380, behavior: "smooth" });
      }
    }
  };

  const handlePrevious = () => {
    setErrors({});
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 380, behavior: "smooth" });
    }
  };

  const handleStepJump = (step: number) => {
    setErrors({});
    setCurrentStep(step);
    window.scrollTo({ top: 380, behavior: "smooth" });
  };

  const handleFillDemoData = () => {
    // Revoke any existing object URLs before prefilling
    Object.values(formData.documents).forEach((doc) => {
      if (doc.previewUrl) {
        URL.revokeObjectURL(doc.previewUrl);
      }
    });

    setFormData({
      student: {
        studentName: "Aarav Sharma",
        dob: "2018-05-14",
        gender: "Male",
        grade: "Grade 4",
        academicSession: "2027–2028 (Admissions Open)",
        nationality: "Indian",
        address: "A-402, Lotus Boulevard, Sector 100",
        city: "Noida",
        state: "Uttar Pradesh",
        pincode: "201304",
      },
      academic: {
        previousSchool: "St. Xavier's World Academy",
        previousGrade: "Grade 3",
        previousBoard: "CBSE",
        previousSession: "2026–2027",
        achievements:
          "Gold Medalist in Inter-School Junior Science Olympiad 2026; Active member of Junior Swimming Squad.",
        specialNeeds:
          "Mild seasonal pollen allergy; no special academic dietary accommodations required.",
      },
      parent: {
        primaryContact: "Father",
        fatherName: "Dr. Vikram Sharma",
        fatherPhone: "+91 98765 43210",
        fatherEmail: "vikram.sharma@example.com",
        fatherOccupation: "Senior Consultant Neurosurgeon",
        motherName: "Mrs. Sunita Sharma",
        motherPhone: "+91 98765 12345",
        motherEmail: "sunita.sharma@example.com",
        guardianRelation: "",
        emergencyContactName: "Mr. Ramesh Sharma (Paternal Uncle)",
        emergencyContactPhone: "+91 98111 22233",
      },
      documents: {
        photo: {
          ...formData.documents.photo,
          file: new File(["dummy-photo"], "aarav_portrait_photo.png", { type: "image/png" }),
          fileName: "aarav_portrait_photo.png",
          fileSizeFormatted: "245.2 KB",
        },
        birthCert: {
          ...formData.documents.birthCert,
          file: new File(["dummy-birth"], "aarav_municipal_birth_certificate.pdf", { type: "application/pdf" }),
          fileName: "aarav_municipal_birth_certificate.pdf",
          fileSizeFormatted: "1.2 MB",
        },
        reportCard: {
          ...formData.documents.reportCard,
          file: new File(["dummy-report"], "grade3_annual_report_card_2026.pdf", { type: "application/pdf" }),
          fileName: "grade3_annual_report_card_2026.pdf",
          fileSizeFormatted: "860.4 KB",
        },
        addressProof: {
          ...formData.documents.addressProof,
          file: new File(["dummy-address"], "residential_address_proof_utility.pdf", { type: "application/pdf" }),
          fileName: "residential_address_proof_utility.pdf",
          fileSizeFormatted: "512.0 KB",
        },
        transferCert: {
          ...formData.documents.transferCert,
          file: null,
        },
      },
      declarationConfirmed: true,
      demoConsentConfirmed: true,
    });
    setCompletedSteps([1, 2, 3, 4, 5]);
    setErrors({});
  };

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isStep1Valid = validateStep(1);
    const isStep2Valid = validateStep(2);
    const isStep3Valid = validateStep(3);
    const isStep4Valid = validateStep(4);
    const isStep5Valid = validateStep(5);

    if (isStep1Valid && isStep2Valid && isStep3Valid && isStep4Valid && isStep5Valid) {
      setDemoSubmitted(true);
      window.scrollTo({ top: 300, behavior: "smooth" });
    } else {
      // Find lowest step with errors
      if (!isStep1Valid) setCurrentStep(1);
      else if (!isStep2Valid) setCurrentStep(2);
      else if (!isStep3Valid) setCurrentStep(3);
      else if (!isStep4Valid) setCurrentStep(4);
      else setCurrentStep(5);
    }
  };

  const handleResetDemo = () => {
    setFormData(initialFormData);
    setErrors({});
    setCompletedSteps([]);
    setCurrentStep(1);
    setDemoSubmitted(false);
    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  // Demo Completion Screen
  if (demoSubmitted) {
    return (
      <div className="max-w-3xl mx-auto py-10 px-4 sm:px-6">
        <div className="bg-white rounded-3xl border border-gold-500/40 p-8 sm:p-12 shadow-xl text-center space-y-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-500/20 text-gold-700 mx-auto border border-gold-500/30">
            <CheckCircle2 className="h-9 w-9 stroke-[2.2]" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600 font-manrope block">
              Frontend Validation Verified
            </span>
            <h2 className="font-playfair text-2xl sm:text-4xl font-bold text-navy-900 leading-tight">
              Interactive Application Demo Completed
            </h2>
          </div>

          {/* Truthful Demo Mode Notice */}
          <div className="bg-amber-50/90 border border-amber-200/90 rounded-2xl p-6 text-left text-amber-900 space-y-3">
            <div className="flex items-center gap-2.5 font-bold text-amber-900 text-sm">
              <ShieldAlert className="h-5 w-5 text-amber-700 shrink-0" />
              <span>Demonstration Non-Persistence Notice</span>
            </div>
            <p className="text-xs sm:text-sm font-manrope text-amber-900/90 leading-relaxed font-semibold">
              &ldquo;Demo validation completed. No application or documents have been submitted or saved. Live admission submission will be enabled after backend integration.&rdquo;
            </p>
            <ul className="text-xs font-manrope text-amber-900/80 space-y-1 pt-1 list-disc list-inside">
              <li>No student or guardian details were stored in databases or local browser storage.</li>
              <li>Selected files were processed strictly in memory and were never transmitted across the network.</li>
              <li>No automated emails, confirmations, or admission commitments have been issued.</li>
            </ul>
          </div>

          {/* Illustrative Demo Reference Preview */}
          <div className="p-5 rounded-2xl bg-ivory border border-border/80 text-center space-y-1 max-w-md mx-auto">
            <span className="text-[11px] font-bold uppercase tracking-wider text-charcoal/60 font-manrope block">
              Illustrative Demo Reference Format (Not Persisted)
            </span>
            <span className="font-mono text-xl sm:text-2xl font-bold text-navy-900 block tracking-wider">
              EDN-2027-DEMO
            </span>
            <span className="text-[10px] text-charcoal/50 font-manrope block">
              * Official sequential references will be generated by the Supabase database engine in Phase 04.
            </span>
          </div>

          {/* Demo Summary Review Card */}
          <div className="text-left bg-white rounded-2xl p-6 border border-border/80 space-y-3 font-manrope text-xs sm:text-sm">
            <h3 className="font-playfair text-base font-bold text-navy-900 border-b border-border/60 pb-2">
              Validated Demo Submission Summary
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-charcoal/80">
              <div>
                <span className="font-semibold text-navy-900">Student Name:</span>{" "}
                {formData.student.studentName}
              </div>
              <div>
                <span className="font-semibold text-navy-900">Applying Grade:</span>{" "}
                {formData.student.grade}
              </div>
              <div>
                <span className="font-semibold text-navy-900">Academic Session:</span>{" "}
                {formData.student.academicSession}
              </div>
              <div>
                <span className="font-semibold text-navy-900">Primary Contact:</span>{" "}
                {formData.parent.fatherName} ({formData.parent.fatherPhone})
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              onClick={handleResetDemo}
              variant="gold"
              size="lg"
              className="w-full sm:w-auto font-bold text-xs uppercase tracking-wider shadow-sm flex items-center gap-2"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Start New Demo Application</span>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full sm:w-auto text-xs font-semibold"
            >
              <Link href="/admissions">
                <span>Return to Admissions Overview</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 sm:py-12 px-4 sm:px-6">
      {/* Visual Stepper */}
      <div className="mb-8 sm:mb-12">
        <AdmissionStepper
          currentStep={currentStep}
          onStepClick={handleStepJump}
          completedSteps={completedSteps}
        />
      </div>

      {/* Main Interactive Form Card */}
      <div className="bg-white rounded-3xl border border-border/80 shadow-md p-6 sm:p-10 lg:p-12">
        {/* Step 1: Student Information */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-5">
              <div>
                <div className="flex items-center gap-2 text-gold-600 text-xs font-bold uppercase tracking-wider font-manrope">
                  <User className="h-4 w-4" />
                  <span>Step 1 of 5</span>
                </div>
                <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
                  Student Information
                </h2>
                <p className="text-xs sm:text-sm text-charcoal/70 font-manrope mt-1">
                  Please enter the candidate&apos;s full legal identity as documented on their municipal birth certificate.
                </p>
              </div>

              <button
                type="button"
                onClick={handleFillDemoData}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 text-xs font-bold font-manrope transition-colors shrink-0 self-start sm:self-auto cursor-pointer"
                title="Prefill realistic demonstration data for review"
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-700" />
                <span>Prefill Sample Data</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 font-manrope">
              {/* Student Name */}
              <div className="sm:col-span-2 space-y-1.5">
                <label className="text-xs font-bold text-navy-900 block">
                  Student Full Name <span className="text-red-500">*</span>
                </label>
                <Input
                  type="text"
                  placeholder="e.g. Aarav Sharma"
                  value={formData.student.studentName}
                  onChange={(e) => handleStudentChange("studentName", e.target.value)}
                  className={errors.studentName ? "border-red-500 focus-visible:ring-red-500" : ""}
                  aria-invalid={!!errors.studentName}
                />
                {errors.studentName && (
                  <p className="text-xs text-red-500 flex items-center gap-1 mt-1" role="alert">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errors.studentName}</span>
                  </p>
                )}
              </div>

              {/* Date of Birth */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-navy-900 block">
                  Date of Birth <span className="text-red-500">*</span>
                </label>
                <Input
                  type="date"
                  value={formData.student.dob}
                  onChange={(e) => handleStudentChange("dob", e.target.value)}
                  className={errors.dob ? "border-red-500 focus-visible:ring-red-500" : ""}
                  aria-invalid={!!errors.dob}
                />
                {errors.dob && (
                  <p className="text-xs text-red-500 flex items-center gap-1 mt-1" role="alert">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errors.dob}</span>
                  </p>
                )}
              </div>

              {/* Gender */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-navy-900 block">
                  Gender <span className="text-red-500">*</span>
                </label>
                <Select
                  value={formData.student.gender}
                  onChange={(e) => handleStudentChange("gender", e.target.value)}
                  className={errors.gender ? "border-red-500 focus-visible:ring-red-500" : ""}
                  aria-invalid={!!errors.gender}
                >
                  <option value="">Select Gender</option>
                  {genderOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </Select>
                {errors.gender && (
                  <p className="text-xs text-red-500 flex items-center gap-1 mt-1" role="alert">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errors.gender}</span>
                  </p>
                )}
              </div>

              {/* Grade Applying For */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-navy-900 block">
                  Grade Applying For <span className="text-red-500">*</span>
                </label>
                <Select
                  value={formData.student.grade}
                  onChange={(e) => handleStudentChange("grade", e.target.value)}
                  className={errors.grade ? "border-red-500 focus-visible:ring-red-500" : ""}
                  aria-invalid={!!errors.grade}
                >
                  <option value="">Select Grade</option>
                  {gradeOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </Select>
                {errors.grade && (
                  <p className="text-xs text-red-500 flex items-center gap-1 mt-1" role="alert">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errors.grade}</span>
                  </p>
                )}
              </div>

              {/* Academic Session */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-navy-900 block">
                  Academic Session <span className="text-red-500">*</span>
                </label>
                <Select
                  value={formData.student.academicSession}
                  onChange={(e) => handleStudentChange("academicSession", e.target.value)}
                  className={errors.academicSession ? "border-red-500 focus-visible:ring-red-500" : ""}
                  aria-invalid={!!errors.academicSession}
                >
                  {sessionOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </Select>
                {errors.academicSession && (
                  <p className="text-xs text-red-500 flex items-center gap-1 mt-1" role="alert">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errors.academicSession}</span>
                  </p>
                )}
              </div>

              {/* Nationality */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-navy-900 block">
                  Nationality <span className="text-red-500">*</span>
                </label>
                <Input
                  type="text"
                  placeholder="Indian / International"
                  value={formData.student.nationality}
                  onChange={(e) => handleStudentChange("nationality", e.target.value)}
                  className={errors.nationality ? "border-red-500 focus-visible:ring-red-500" : ""}
                  aria-invalid={!!errors.nationality}
                />
                {errors.nationality && (
                  <p className="text-xs text-red-500 flex items-center gap-1 mt-1" role="alert">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errors.nationality}</span>
                  </p>
                )}
              </div>

              {/* Residential Address */}
              <div className="sm:col-span-2 space-y-1.5">
                <label className="text-xs font-bold text-navy-900 block">
                  Current Residential Address <span className="text-red-500">*</span>
                </label>
                <Input
                  type="text"
                  placeholder="Flat / House Number, Street, Sector / Area"
                  value={formData.student.address}
                  onChange={(e) => handleStudentChange("address", e.target.value)}
                  className={errors.address ? "border-red-500 focus-visible:ring-red-500" : ""}
                  aria-invalid={!!errors.address}
                />
                {errors.address && (
                  <p className="text-xs text-red-500 flex items-center gap-1 mt-1" role="alert">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errors.address}</span>
                  </p>
                )}
              </div>

              {/* City */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-navy-900 block">
                  City <span className="text-red-500">*</span>
                </label>
                <Input
                  type="text"
                  placeholder="e.g. Bangalore"
                  value={formData.student.city}
                  onChange={(e) => handleStudentChange("city", e.target.value)}
                  className={errors.city ? "border-red-500 focus-visible:ring-red-500" : ""}
                  aria-invalid={!!errors.city}
                />
                {errors.city && (
                  <p className="text-xs text-red-500 flex items-center gap-1 mt-1" role="alert">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errors.city}</span>
                  </p>
                )}
              </div>

              {/* State */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-navy-900 block">
                  State / Province <span className="text-red-500">*</span>
                </label>
                <Input
                  type="text"
                  placeholder="e.g. Karnataka"
                  value={formData.student.state}
                  onChange={(e) => handleStudentChange("state", e.target.value)}
                  className={errors.state ? "border-red-500 focus-visible:ring-red-500" : ""}
                  aria-invalid={!!errors.state}
                />
                {errors.state && (
                  <p className="text-xs text-red-500 flex items-center gap-1 mt-1" role="alert">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errors.state}</span>
                  </p>
                )}
              </div>

              {/* Pincode */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-navy-900 block">
                  Postal / PIN Code <span className="text-red-500">*</span>
                </label>
                <Input
                  type="text"
                  placeholder="e.g. 560001"
                  value={formData.student.pincode}
                  onChange={(e) => handleStudentChange("pincode", e.target.value)}
                  className={errors.pincode ? "border-red-500 focus-visible:ring-red-500" : ""}
                  aria-invalid={!!errors.pincode}
                />
                {errors.pincode && (
                  <p className="text-xs text-red-500 flex items-center gap-1 mt-1" role="alert">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errors.pincode}</span>
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Academic Background */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="border-b border-border/60 pb-5">
              <div className="flex items-center gap-2 text-gold-600 text-xs font-bold uppercase tracking-wider font-manrope">
                <BookOpen className="h-4 w-4" />
                <span>Step 2 of 5</span>
              </div>
              <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
                Academic Background
              </h2>
              <p className="text-xs sm:text-sm text-charcoal/70 font-manrope mt-1">
                Provide prior educational history to assist our academic deans in curriculum placement.
                {isEarlyYears && (
                  <span className="text-gold-700 block font-medium mt-0.5">
                    * Early Years applicants (Nursery/KG) do not require prior schooling records.
                  </span>
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 font-manrope">
              {/* Previous School */}
              <div className="sm:col-span-2 space-y-1.5">
                <label className="text-xs font-bold text-navy-900 block">
                  Previous School Name {!isEarlyYears && <span className="text-red-500">*</span>}
                </label>
                <Input
                  type="text"
                  placeholder={isEarlyYears ? "Optional for Early Years" : "e.g. Delhi Public School"}
                  value={formData.academic.previousSchool}
                  onChange={(e) => handleAcademicChange("previousSchool", e.target.value)}
                  className={errors.previousSchool ? "border-red-500 focus-visible:ring-red-500" : ""}
                  aria-invalid={!!errors.previousSchool}
                />
                {errors.previousSchool && (
                  <p className="text-xs text-red-500 flex items-center gap-1 mt-1" role="alert">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errors.previousSchool}</span>
                  </p>
                )}
              </div>

              {/* Current / Last Grade */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-navy-900 block">
                  Current / Last Grade Completed {!isEarlyYears && <span className="text-red-500">*</span>}
                </label>
                <Input
                  type="text"
                  placeholder="e.g. Grade 4"
                  value={formData.academic.previousGrade}
                  onChange={(e) => handleAcademicChange("previousGrade", e.target.value)}
                  className={errors.previousGrade ? "border-red-500 focus-visible:ring-red-500" : ""}
                  aria-invalid={!!errors.previousGrade}
                />
                {errors.previousGrade && (
                  <p className="text-xs text-red-500 flex items-center gap-1 mt-1" role="alert">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errors.previousGrade}</span>
                  </p>
                )}
              </div>

              {/* Previous Board / Curriculum */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-navy-900 block">
                  Previous Curriculum / Board
                </label>
                <Select
                  value={formData.academic.previousBoard}
                  onChange={(e) => handleAcademicChange("previousBoard", e.target.value)}
                >
                  <option value="">Select Board / Curriculum</option>
                  {boardOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </Select>
              </div>

              {/* Previous Session */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-navy-900 block">
                  Last Academic Session Attended
                </label>
                <Input
                  type="text"
                  placeholder="e.g. 2026–2027"
                  value={formData.academic.previousSession}
                  onChange={(e) => handleAcademicChange("previousSession", e.target.value)}
                />
              </div>

              {/* Special Achievements */}
              <div className="sm:col-span-2 space-y-1.5">
                <label className="text-xs font-bold text-navy-900 block">
                  Special Achievements, Extracurricular Talents, or Sports Interests (Optional)
                </label>
                <Textarea
                  placeholder="Share any awards, musical proficiencies, athletic pursuits, debate honors, or science exhibitions..."
                  rows={3}
                  value={formData.academic.achievements}
                  onChange={(e) => handleAcademicChange("achievements", e.target.value)}
                />
              </div>

              {/* Special Educational Needs */}
              <div className="sm:col-span-2 space-y-1.5">
                <label className="text-xs font-bold text-navy-900 block">
                  Special Learning Support, Accommodations, or Health Advisories (Optional)
                </label>
                <Textarea
                  placeholder="Mention any learning considerations, dietary allergies, or support protocols to help us prepare appropriately..."
                  rows={2}
                  value={formData.academic.specialNeeds}
                  onChange={(e) => handleAcademicChange("specialNeeds", e.target.value)}
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Parent / Guardian Details */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div className="border-b border-border/60 pb-5">
              <div className="flex items-center gap-2 text-gold-600 text-xs font-bold uppercase tracking-wider font-manrope">
                <Users className="h-4 w-4" />
                <span>Step 3 of 5</span>
              </div>
              <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
                Parent & Guardian Information
              </h2>
              <p className="text-xs sm:text-sm text-charcoal/70 font-manrope mt-1">
                Parental partnership is foundational to our community. Please furnish authentic contact coordinates.
              </p>
            </div>

            {/* Father / Primary Guardian */}
            <div className="bg-ivory/60 rounded-2xl p-5 sm:p-6 border border-border/70 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-navy-900 font-manrope block">
                Primary Guardian / Father Details
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-manrope">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-navy-900 block">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <Input
                    type="text"
                    placeholder="e.g. Vikram Sharma"
                    value={formData.parent.fatherName}
                    onChange={(e) => handleParentChange("fatherName", e.target.value)}
                    className={errors.fatherName ? "border-red-500 focus-visible:ring-red-500" : ""}
                    aria-invalid={!!errors.fatherName}
                  />
                  {errors.fatherName && (
                    <p className="text-xs text-red-500 flex items-center gap-1 mt-1" role="alert">
                      <AlertCircle className="h-3 w-3" />
                      <span>{errors.fatherName}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-navy-900 block">
                    Mobile Phone <span className="text-red-500">*</span>
                  </label>
                  <Input
                    type="tel"
                    placeholder="e.g. +91 98765 43210"
                    value={formData.parent.fatherPhone}
                    onChange={(e) => handleParentChange("fatherPhone", e.target.value)}
                    className={errors.fatherPhone ? "border-red-500 focus-visible:ring-red-500" : ""}
                    aria-invalid={!!errors.fatherPhone}
                  />
                  {errors.fatherPhone && (
                    <p className="text-xs text-red-500 flex items-center gap-1 mt-1" role="alert">
                      <AlertCircle className="h-3 w-3" />
                      <span>{errors.fatherPhone}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-navy-900 block">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <Input
                    type="email"
                    placeholder="e.g. vikram.sharma@example.com"
                    value={formData.parent.fatherEmail}
                    onChange={(e) => handleParentChange("fatherEmail", e.target.value)}
                    className={errors.fatherEmail ? "border-red-500 focus-visible:ring-red-500" : ""}
                    aria-invalid={!!errors.fatherEmail}
                  />
                  {errors.fatherEmail && (
                    <p className="text-xs text-red-500 flex items-center gap-1 mt-1" role="alert">
                      <AlertCircle className="h-3 w-3" />
                      <span>{errors.fatherEmail}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-navy-900 block">
                    Occupation / Enterprise (Optional)
                  </label>
                  <Input
                    type="text"
                    placeholder="e.g. Software Architect"
                    value={formData.parent.fatherOccupation}
                    onChange={(e) => handleParentChange("fatherOccupation", e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Mother / Secondary Guardian */}
            <div className="bg-ivory/60 rounded-2xl p-5 sm:p-6 border border-border/70 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-navy-900 font-manrope block">
                Secondary Guardian / Mother Details
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-manrope">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-navy-900 block">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <Input
                    type="text"
                    placeholder="e.g. Sunita Sharma"
                    value={formData.parent.motherName}
                    onChange={(e) => handleParentChange("motherName", e.target.value)}
                    className={errors.motherName ? "border-red-500 focus-visible:ring-red-500" : ""}
                    aria-invalid={!!errors.motherName}
                  />
                  {errors.motherName && (
                    <p className="text-xs text-red-500 flex items-center gap-1 mt-1" role="alert">
                      <AlertCircle className="h-3 w-3" />
                      <span>{errors.motherName}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-navy-900 block">
                    Mobile Phone (Optional)
                  </label>
                  <Input
                    type="tel"
                    placeholder="e.g. +91 98765 12345"
                    value={formData.parent.motherPhone}
                    onChange={(e) => handleParentChange("motherPhone", e.target.value)}
                    className={errors.motherPhone ? "border-red-500 focus-visible:ring-red-500" : ""}
                  />
                  {errors.motherPhone && (
                    <p className="text-xs text-red-500 flex items-center gap-1 mt-1" role="alert">
                      <AlertCircle className="h-3 w-3" />
                      <span>{errors.motherPhone}</span>
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-xs font-bold text-navy-900 block">
                    Email Address (Optional)
                  </label>
                  <Input
                    type="email"
                    placeholder="e.g. sunita.sharma@example.com"
                    value={formData.parent.motherEmail}
                    onChange={(e) => handleParentChange("motherEmail", e.target.value)}
                    className={errors.motherEmail ? "border-red-500 focus-visible:ring-red-500" : ""}
                  />
                  {errors.motherEmail && (
                    <p className="text-xs text-red-500 flex items-center gap-1 mt-1" role="alert">
                      <AlertCircle className="h-3 w-3" />
                      <span>{errors.motherEmail}</span>
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="bg-ivory/60 rounded-2xl p-5 sm:p-6 border border-border/70 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-navy-900 font-manrope block">
                Emergency Contact Details
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-manrope">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-navy-900 block">
                    Emergency Contact Name & Relation <span className="text-red-500">*</span>
                  </label>
                  <Input
                    type="text"
                    placeholder="e.g. Ramesh Sharma (Uncle)"
                    value={formData.parent.emergencyContactName}
                    onChange={(e) => handleParentChange("emergencyContactName", e.target.value)}
                    className={errors.emergencyContactName ? "border-red-500 focus-visible:ring-red-500" : ""}
                    aria-invalid={!!errors.emergencyContactName}
                  />
                  {errors.emergencyContactName && (
                    <p className="text-xs text-red-500 flex items-center gap-1 mt-1" role="alert">
                      <AlertCircle className="h-3 w-3" />
                      <span>{errors.emergencyContactName}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-navy-900 block">
                    Emergency Contact Number <span className="text-red-500">*</span>
                  </label>
                  <Input
                    type="tel"
                    placeholder="e.g. +91 98111 22233"
                    value={formData.parent.emergencyContactPhone}
                    onChange={(e) => handleParentChange("emergencyContactPhone", e.target.value)}
                    className={errors.emergencyContactPhone ? "border-red-500 focus-visible:ring-red-500" : ""}
                    aria-invalid={!!errors.emergencyContactPhone}
                  />
                  {errors.emergencyContactPhone && (
                    <p className="text-xs text-red-500 flex items-center gap-1 mt-1" role="alert">
                      <AlertCircle className="h-3 w-3" />
                      <span>{errors.emergencyContactPhone}</span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Documents Selection */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <div className="border-b border-border/60 pb-5">
              <div className="flex items-center gap-2 text-gold-600 text-xs font-bold uppercase tracking-wider font-manrope">
                <FileUp className="h-4 w-4" />
                <span>Step 4 of 5</span>
              </div>
              <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
                Document Selection
              </h2>
              <p className="text-xs sm:text-sm text-charcoal/70 font-manrope mt-1">
                Select digital files from your device to attach to this application.
              </p>
            </div>

            {/* Privacy Guidance Notice */}
            <div className="bg-amber-50/90 border border-amber-200/90 rounded-2xl p-5 text-amber-900 flex items-start gap-3.5 shadow-xs">
              <Info className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
              <div className="text-xs font-manrope space-y-1">
                <span className="font-bold block uppercase tracking-wider text-amber-900">
                  Client-Side Privacy Assurance
                </span>
                <p className="text-amber-900/90 leading-relaxed">
                  In accordance with demo requirements, all selected files remain strictly inside your browser&apos;s local memory.
                  Files are <strong>never uploaded, persisted, or transmitted</strong> to any external cloud or server infrastructure.
                </p>
              </div>
            </div>

            {/* Documents List */}
            <div className="space-y-4">
              {Object.values(formData.documents).map((doc) => {
                const isDocRequired = doc.id === "reportCard" ? !isEarlyYears : doc.required;

                return (
                  <div
                    key={doc.id}
                    className="p-5 rounded-2xl bg-white border border-border/80 hover:border-gold-500/40 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs"
                  >
                    <div className="space-y-1 max-w-lg">
                      <div className="flex items-center gap-2">
                        <span className="font-playfair font-bold text-sm sm:text-base text-navy-900">
                          {doc.title}
                        </span>
                        {isDocRequired ? (
                          <span className="text-[10px] font-bold uppercase text-red-600 bg-red-50 border border-red-200 px-2 py-0.5 rounded font-manrope">
                            Required
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold uppercase text-charcoal/50 bg-ivory border border-border/60 px-2 py-0.5 rounded font-manrope">
                            Optional
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-charcoal/70 font-manrope">
                        {doc.description}
                      </p>
                      <span className="text-[11px] text-charcoal/50 font-manrope block">
                        Formats: {doc.allowedTypes.join(", ")} • Max size: {doc.maxSizeMB}MB
                      </span>

                      {/* Error display */}
                      {(doc.error || errors[doc.id]) && (
                        <p className="text-xs text-red-500 flex items-center gap-1 mt-1 font-manrope font-semibold" role="alert">
                          <AlertCircle className="h-3 w-3 shrink-0" />
                          <span>{doc.error || errors[doc.id]}</span>
                        </p>
                      )}
                    </div>

                    {/* File Action Box */}
                    <div className="shrink-0 w-full sm:w-auto">
                      {doc.file ? (
                        <div className="flex items-center gap-3 bg-ivory border border-gold-500/40 p-2.5 rounded-xl">
                          {doc.previewUrl ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={doc.previewUrl}
                              alt="Preview"
                              className="h-10 w-10 object-cover rounded-lg border border-border"
                            />
                          ) : (
                            <div className="h-10 w-10 flex items-center justify-center bg-navy-900 text-gold-400 rounded-lg">
                              <FileText className="h-5 w-5" />
                            </div>
                          )}

                          <div className="text-left font-manrope max-w-[140px] truncate">
                            <span className="text-xs font-bold text-navy-900 block truncate">
                              {doc.fileName}
                            </span>
                            <span className="text-[10px] text-charcoal/60 block">
                              {doc.fileSizeFormatted}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleFileRemove(doc.id)}
                            className="p-1 text-charcoal/50 hover:text-red-500 transition-colors ml-1"
                            title="Remove file"
                            aria-label={`Remove ${doc.title}`}
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <label className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-ivory text-navy-900 border border-border/80 hover:bg-gold-500/10 hover:border-gold-500/40 text-xs font-bold font-manrope cursor-pointer transition-colors w-full sm:w-auto">
                          <FileUp className="h-4 w-4 text-gold-600" />
                          <span>Select File</span>
                          <input
                            type="file"
                            accept={doc.allowedTypes.join(",")}
                            onChange={(e) => handleFileSelect(doc.id, e)}
                            className="hidden"
                          />
                        </label>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 5: Review & Submit */}
        {currentStep === 5 && (
          <div className="space-y-8">
            <div className="border-b border-border/60 pb-5">
              <div className="flex items-center gap-2 text-gold-600 text-xs font-bold uppercase tracking-wider font-manrope">
                <ClipboardCheck className="h-4 w-4" />
                <span>Step 5 of 5</span>
              </div>
              <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
                Review Application & Demo Validation
              </h2>
              <p className="text-xs sm:text-sm text-charcoal/70 font-manrope mt-1">
                Please review all entered candidate, academic, parental, and document details before testing submission.
              </p>
            </div>

            {/* Summary Cards */}
            <div className="space-y-4">
              {/* Student Summary */}
              <div className="p-5 sm:p-6 rounded-2xl bg-ivory/60 border border-border/80">
                <div className="flex items-center justify-between pb-3 border-b border-border/60">
                  <div className="flex items-center gap-2 font-playfair font-bold text-base text-navy-900">
                    <User className="h-4 w-4 text-gold-600" />
                    <span>Student Profile</span>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => handleStepJump(1)}
                    className="text-xs font-bold text-gold-700 hover:text-gold-800 font-manrope"
                  >
                    Edit
                  </Button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-3 text-xs font-manrope">
                  <div>
                    <span className="text-charcoal/60 block">Full Name:</span>
                    <span className="font-bold text-navy-900">{formData.student.studentName || "—"}</span>
                  </div>
                  <div>
                    <span className="text-charcoal/60 block">Date of Birth:</span>
                    <span className="font-bold text-navy-900">{formData.student.dob || "—"}</span>
                  </div>
                  <div>
                    <span className="text-charcoal/60 block">Gender:</span>
                    <span className="font-bold text-navy-900">{formData.student.gender || "—"}</span>
                  </div>
                  <div>
                    <span className="text-charcoal/60 block">Grade Applying For:</span>
                    <span className="font-bold text-gold-700">{formData.student.grade || "—"}</span>
                  </div>
                  <div>
                    <span className="text-charcoal/60 block">Academic Session:</span>
                    <span className="font-bold text-navy-900">{formData.student.academicSession || "—"}</span>
                  </div>
                  <div>
                    <span className="text-charcoal/60 block">City, State:</span>
                    <span className="font-bold text-navy-900">
                      {formData.student.city ? `${formData.student.city}, ${formData.student.state} (${formData.student.pincode})` : "—"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Academic Summary */}
              <div className="p-5 sm:p-6 rounded-2xl bg-ivory/60 border border-border/80">
                <div className="flex items-center justify-between pb-3 border-b border-border/60">
                  <div className="flex items-center gap-2 font-playfair font-bold text-base text-navy-900">
                    <BookOpen className="h-4 w-4 text-gold-600" />
                    <span>Academic History</span>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => handleStepJump(2)}
                    className="text-xs font-bold text-gold-700 hover:text-gold-800 font-manrope"
                  >
                    Edit
                  </Button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-3 text-xs font-manrope">
                  <div>
                    <span className="text-charcoal/60 block">Previous School:</span>
                    <span className="font-bold text-navy-900">{formData.academic.previousSchool || "Not Applicable / None"}</span>
                  </div>
                  <div>
                    <span className="text-charcoal/60 block">Last Grade Attended:</span>
                    <span className="font-bold text-navy-900">{formData.academic.previousGrade || "Not Applicable"}</span>
                  </div>
                  <div>
                    <span className="text-charcoal/60 block">Curriculum / Board:</span>
                    <span className="font-bold text-navy-900">{formData.academic.previousBoard || "Not Specified"}</span>
                  </div>
                </div>
              </div>

              {/* Parent Summary */}
              <div className="p-5 sm:p-6 rounded-2xl bg-ivory/60 border border-border/80">
                <div className="flex items-center justify-between pb-3 border-b border-border/60">
                  <div className="flex items-center gap-2 font-playfair font-bold text-base text-navy-900">
                    <Users className="h-4 w-4 text-gold-600" />
                    <span>Parent & Emergency Contacts</span>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => handleStepJump(3)}
                    className="text-xs font-bold text-gold-700 hover:text-gold-800 font-manrope"
                  >
                    Edit
                  </Button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-3 text-xs font-manrope">
                  <div>
                    <span className="text-charcoal/60 block">Primary Guardian / Father:</span>
                    <span className="font-bold text-navy-900">{formData.parent.fatherName || "—"}</span>
                  </div>
                  <div>
                    <span className="text-charcoal/60 block">Primary Contact Phone:</span>
                    <span className="font-bold text-navy-900">{formData.parent.fatherPhone || "—"}</span>
                  </div>
                  <div>
                    <span className="text-charcoal/60 block">Primary Email:</span>
                    <span className="font-bold text-navy-900">{formData.parent.fatherEmail || "—"}</span>
                  </div>
                  <div>
                    <span className="text-charcoal/60 block">Secondary Guardian / Mother:</span>
                    <span className="font-bold text-navy-900">{formData.parent.motherName || "—"}</span>
                  </div>
                  <div>
                    <span className="text-charcoal/60 block">Emergency Contact:</span>
                    <span className="font-bold text-navy-900">{formData.parent.emergencyContactName || "—"}</span>
                  </div>
                  <div>
                    <span className="text-charcoal/60 block">Emergency Phone:</span>
                    <span className="font-bold text-navy-900">{formData.parent.emergencyContactPhone || "—"}</span>
                  </div>
                </div>
              </div>

              {/* Documents Checklist Summary */}
              <div className="p-5 sm:p-6 rounded-2xl bg-ivory/60 border border-border/80">
                <div className="flex items-center justify-between pb-3 border-b border-border/60">
                  <div className="flex items-center gap-2 font-playfair font-bold text-base text-navy-900">
                    <FileUp className="h-4 w-4 text-gold-600" />
                    <span>Attached Document Files</span>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => handleStepJump(4)}
                    className="text-xs font-bold text-gold-700 hover:text-gold-800 font-manrope"
                  >
                    Edit
                  </Button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 text-xs font-manrope">
                  {Object.values(formData.documents).map((doc) => (
                    <div key={doc.id} className="flex items-center gap-2">
                      {doc.file ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      ) : (
                        <span className="h-2 w-2 rounded-full bg-charcoal/30 shrink-0 mx-1" />
                      )}
                      <span className="text-charcoal/70">{doc.title}:</span>
                      <span className="font-semibold text-navy-900 truncate">
                        {doc.fileName || "(Not selected)"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Declaration & Consent Checkboxes */}
            <div className="p-6 rounded-2xl bg-white border border-gold-500/40 shadow-xs space-y-4 font-manrope">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-700 block">
                Required Applicant Declarations
              </span>

              {/* Checkbox 1 */}
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.declarationConfirmed}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, declarationConfirmed: e.target.checked }));
                    if (errors.declarationConfirmed) {
                      setErrors((prev) => {
                        const next = { ...prev };
                        delete next.declarationConfirmed;
                        return next;
                      });
                    }
                  }}
                  className="h-4 w-4 mt-0.5 rounded border-charcoal/30 text-gold-600 focus:ring-gold-500"
                />
                <span className="text-xs text-charcoal/80 leading-relaxed">
                  I hereby declare that all information furnished in this admission application is true, authentic, and accurate to the best of my knowledge. <span className="text-red-500">*</span>
                </span>
              </label>
              {errors.declarationConfirmed && (
                <p className="text-xs text-red-500 flex items-center gap-1 pl-7" role="alert">
                  <AlertCircle className="h-3 w-3" />
                  <span>{errors.declarationConfirmed}</span>
                </p>
              )}

              {/* Checkbox 2 */}
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.demoConsentConfirmed}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, demoConsentConfirmed: e.target.checked }));
                    if (errors.demoConsentConfirmed) {
                      setErrors((prev) => {
                        const next = { ...prev };
                        delete next.demoConsentConfirmed;
                        return next;
                      });
                    }
                  }}
                  className="h-4 w-4 mt-0.5 rounded border-charcoal/30 text-gold-600 focus:ring-gold-500"
                />
                <span className="text-xs text-charcoal/80 leading-relaxed">
                  I understand that this is an <strong>interactive website demonstration</strong>. No live application or documents will be saved, transmitted, or stored on servers, and submission does not constitute guaranteed admission. <span className="text-red-500">*</span>
                </span>
              </label>
              {errors.demoConsentConfirmed && (
                <p className="text-xs text-red-500 flex items-center gap-1 pl-7" role="alert">
                  <AlertCircle className="h-3 w-3" />
                  <span>{errors.demoConsentConfirmed}</span>
                </p>
              )}
            </div>

            {/* Global Errors Banner (if any) */}
            {Object.keys(errors).length > 0 && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-manrope space-y-1">
                <span className="font-bold flex items-center gap-1.5 text-red-800">
                  <AlertCircle className="h-4 w-4" />
                  <span>Please resolve the following before completing demo validation:</span>
                </span>
                <ul className="list-disc list-inside space-y-0.5 pl-2">
                  {Object.values(errors).map((err, idx) => (
                    <li key={idx}>{err}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Step Navigation Controls */}
        <div className="pt-8 mt-8 border-t border-border/60 flex items-center justify-between gap-4 font-manrope">
          <div>
            {currentStep > 1 && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handlePrevious}
                className="text-xs font-semibold flex items-center gap-1.5"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Previous Step</span>
              </Button>
            )}
          </div>

          <div className="flex items-center gap-3">
            {currentStep < 5 ? (
              <Button
                type="button"
                variant="gold"
                size="sm"
                onClick={handleNext}
                className="font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-sm"
              >
                <span>Continue to Step 0{currentStep + 1}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            ) : (
              <Button
                type="button"
                variant="gold"
                size="lg"
                onClick={handleDemoSubmit}
                className="font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-md"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Complete Demo Validation</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
