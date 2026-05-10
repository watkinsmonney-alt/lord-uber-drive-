export interface Driver {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  city: 'Accra' | 'Kumasi' | 'Takoradi' | 'Tamale';
  referralCode?: string;
  status: 'pending_otp' | 'submitted' | 'under_review' | 'approved' | 'rejected' | 'active';
  createdAt: string;
  vehicle: Vehicle;
  documents: DriverDocuments;
  avatarUrl?: string;
  notifications: {
    whatsapp: boolean;
    sms: boolean;
  };
}

export interface Vehicle {
  make: string;
  model: string;
  year: number;
  color: string;
  plate: string;
  type: 'Economy' | 'Comfort' | 'XL' | 'None';
}

export interface DocumentStatus {
  url: string;
  status: 'pending' | 'approved' | 'rejected' | 'not_uploaded';
  reason?: string;
  extractedName?: string;
  extractedNumber?: string;
  expiryDate?: string;
}

export interface DriverDocuments {
  ghanaCard: DocumentStatus;
  drivingLicense: DocumentStatus;
  insurance: DocumentStatus;
  roadworthy: DocumentStatus;
  carPhoto: DocumentStatus;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  summary: string;
  published: boolean;
  createdAt: string;
  readTime: string;
  author: string;
  category: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'getting-started' | 'earnings' | 'vehicles' | 'documents' | 'account';
  order: number;
}

export interface OTPLog {
  phone: string;
  otp: string;
  timestamp: string;
  verified: boolean;
}

export interface SMSLog {
  id: string;
  phone: string;
  content: string;
  timestamp: string;
  type: 'OTP' | 'StatusUpdate';
}
