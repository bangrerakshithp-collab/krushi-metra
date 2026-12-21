export interface FarmerProfile {
  district: string;
  taluk: string;
  town?: string;
  village?: string;
  crop: string;
  landSize: number; // in acres
  category: 'Small/Marginal' | 'Medium' | 'Large' | 'Women Farmer' | 'SC/ST' | 'General';
  irrigation: 'Rainfed' | 'Borewell' | 'Canal' | 'Drip';
  organic: boolean;
  photoUrl?: string;
}

export interface Scheme {
  id: string;
  titleEn: string;
  titleKn: string;
  category: 'Central' | 'State' | 'Financial' | 'Insurance' | 'Equipment' | 'Organic';
  providerEn: string;
  providerKn: string;
  benefitEn: string;
  benefitKn: string;
  descriptionEn: string;
  descriptionKn: string;
  deadline: string; // YYYY-MM-DD
  eligibilityEn: string[];
  eligibilityKn: string[];
  documents: string[]; // document IDs
  officialLink: string;
  stepsEn: string[];
  stepsKn: string[];
  tags: string[];
  featured?: boolean;
  isNew?: boolean;
}

export interface DocumentItem {
  id: string;
  nameEn: string;
  nameKn: string;
  descriptionEn: string;
  descriptionKn: string;
  status: 'uploaded' | 'pending' | 'verified';
  fileUrl?: string;
}

export interface ApplicationRecord {
  id: string;
  schemeId: string;
  appliedDate: string;
  status: 'Draft' | 'Applied' | 'Under Verification' | 'Approved' | 'Disbursed';
  referenceNo?: string;
  notes?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

export interface MandiPrice {
  cropEn: string;
  cropKn: string;
  marketEn: string;
  marketKn: string;
  pricePerQuintal: number;
  trend: 'up' | 'down' | 'stable';
  date: string;
}

export interface NotificationItem {
  id: string;
  titleEn: string;
  titleKn: string;
  messageEn: string;
  messageKn: string;
  date: string;
  type: 'deadline' | 'status' | 'announcement';
  read: boolean;
  schemeId?: string;
}
