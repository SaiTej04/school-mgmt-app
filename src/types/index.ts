// CSSA Hyderabad Province Digital Archive System Types

export enum UserRole {
  ADMIN = 'ADMIN',
  SCHOOL = 'SCHOOL',
}

export enum WingType {
  HERITAGE = 'wing-a',
  PERSONNEL = 'wing-b',
  APOSTOLATE = 'wing-c',
  FINANCE = 'wing-d',
}

export enum DocumentCategory {
  VITAL_STATS = 'vital-stats',
  GEOSPATIAL = 'geospatial',
  ADMINISTRATIVE = 'administrative',
  HISTORICAL = 'historical',
  FINANCE = 'finance',
  LEGAL = 'legal',
  FORMATION = 'formation',
  SPIRITUAL = 'spiritual',
}

export enum FormationStage {
  ASPIRANT = 'Aspirant',
  POSTULANT = 'Postulant',
  NOVICE = 'Novice',
  JUNIOR = 'Junior',
  PERPETUAL = 'Perpetually Professed',
}

export interface JWTPayload {
  userId: string;
  email: string;
  role: UserRole;
}

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name?: string;
  school?: School;
  createdAt: string;
  updatedAt: string;
}

// Wing A: Heritage & Spiritual Archive
export interface SisterProfile {
  id: string;
  religiousName: string;
  civilName: string;
  dateOfBirth: string;
  dateOfFirstProfession?: string;
  dateOfPerpetualProfession?: string;
  dateOfDeath?: string;
  currentAssignment: string;
  schoolId?: string;
  formationStage: FormationStage;
  wingId: string;
  isDeceased?: boolean;
  necrology?: string;
  documents: SisterDocument[];
  createdAt: string;
  updatedAt: string;
}

export interface SisterDocument {
  id: string;
  category: DocumentCategory;
  name: string;
  uploadedAt: string;
}

// Wing C: Apostolate & Mission
export interface Institution {
  id: string;
  name: string;
  type: 'School' | 'Hospital' | 'Social Centre' | 'Other';
  location?: string;
  address?: string;
  establishmentYear?: number;
  wingId: string;
  schoolId?: string;
  assets: Asset[];
  documents: InstitutionDocument[];
  createdAt: string;
  updatedAt: string;
}

export interface Asset {
  id: string;
  type: string;
  description: string;
  value: string;
  documents: string[];
}

export interface InstitutionDocument {
  id: string;
  category: DocumentCategory;
  name: string;
  uploadedAt: string;
}

export interface Convent {
  id: string;
  name: string;
  location: string;
  address: string;
  sisters: string[];
  wingId: string;
  property: Property;
}

export interface Property {
  landArea: string;
  buildingArea: string;
  documents: PropertyDocument[];
}

export interface PropertyDocument {
  id: string;
  category: DocumentCategory;
  name: string;
  uploadedAt: string;
}

// Generic Document (used across all wings)
export interface Document {
  id: string;
  name: string;
  category: DocumentCategory;
  subcategory?: string;
  wingId?: string;
  format?: string;
  s3Url: string;
  s3Key: string;
  size: number;
  mimeType?: string;
  schoolId?: string;
  school?: School;
  uploadedAt: string;
  updatedAt: string;
  downloadUrl?: string;
}

// Wing structure
export interface Wing {
  id: string;
  code: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

// Legacy types (for backward compatibility)
export interface Branch {
  id: string;
  name: string;
  location?: string;
  description?: string;
  schoolCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface School {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  location?: string;
  establishmentYear?: number;
  type?: string;
  userId: string;
  branchId: string;
  branch?: Branch;
  user?: User;
  documentCount?: number;
  sisterCount?: number;
  // Extended properties for dashboard
  sisters?: SisterProfile[];
  documents?: Document[];
  institution?: Institution;
  createdAt: string;
  updatedAt: string;
}

// Auth & API
export interface AuthResponse {
  user: User;
  token: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface CreateBranchData {
  name: string;
  location?: string;
  description?: string;
}

export interface CreateSchoolData {
  name: string;
  email: string;
  phone?: string;
  address?: string;
  branchId: string;
  password: string;
}

export interface UpdateSchoolData {
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
  branchId?: string;
}

export interface UploadUrlResponse {
  uploadUrl: string;
  fileKey: string;
  fileUrl: string;
}
