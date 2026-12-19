export type AdmissionGrade =
  | "Nursery"
  | "LKG"
  | "UKG"
  | "Grade 1"
  | "Grade 2"
  | "Grade 3"
  | "Grade 4"
  | "Grade 5"
  | "Grade 6"
  | "Grade 7"
  | "Grade 8"
  | "Grade 9"
  | "Grade 10"
  | "Grade 11 - Science"
  | "Grade 11 - Commerce"
  | "Grade 11 - Humanities"
  | "Grade 12 - Science"
  | "Grade 12 - Commerce"
  | "Grade 12 - Humanities";

export interface StudentInfoData {
  studentName: string;
  dob: string;
  gender: string;
  grade: string;
  academicSession: string;
  nationality: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export interface AcademicInfoData {
  previousSchool: string;
  previousGrade: string;
  previousBoard: string;
  previousSession: string;
  achievements: string;
  specialNeeds: string;
}

export interface ParentInfoData {
  primaryContact: "Father" | "Mother" | "Legal Guardian";
  fatherName: string;
  fatherPhone: string;
  fatherEmail: string;
  fatherOccupation: string;
  motherName: string;
  motherPhone: string;
  motherEmail: string;
  guardianRelation: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
}

export interface DocumentUploadItem {
  id: string;
  title: string;
  description: string;
  required: boolean;
  allowedTypes: string[];
  maxSizeMB: number;
  file: File | null;
  fileName?: string;
  fileSizeFormatted?: string;
  previewUrl?: string;
  error?: string;
}

export interface AdmissionFormData {
  student: StudentInfoData;
  academic: AcademicInfoData;
  parent: ParentInfoData;
  documents: Record<string, DocumentUploadItem>;
  declarationConfirmed: boolean;
  demoConsentConfirmed: boolean;
}
