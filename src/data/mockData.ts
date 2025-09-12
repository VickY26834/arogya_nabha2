// Mock Data for Arogya Nabha Healthcare Platform

export interface User {
  id: string;
  name: string;
  role: "patient" | "doctor" | "pharmacy" | "admin";
  abhaId?: string;
  email?: string;
  passwordHash: string;
  phone?: string;
  specialization?: string;
  isAvailable?: boolean;
  pharmacyId?: string;
  hospitalId?: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  isAvailable: boolean;
  consultationFee: number;
  experience: number;
  rating: number;
  profileImage?: string;
  hospitalName?: string;
}

export interface Pharmacy {
  id: string;
  name: string;
  type: "retail" | "hospital";
  location: string;
  address: string;
  phone: string;
  distance?: number;
}

export interface Medicine {
  id: string;
  name: string;
  salt: string;
  manufacturer: string;
  price: number;
}

export interface PharmacyStock {
  pharmacyId: string;
  medicineId: string;
  quantity: number;
  lastUpdated: string;
}

export interface ConsultationRequest {
  id: string;
  patientId: string;
  patientName: string;
  patientAbhaId: string;
  doctorId?: string;
  symptoms: string;
  status: "pending" | "accepted" | "completed" | "rejected";
  timestamp: string;
  consultationType: "video" | "chat";
}

export interface Prescription {
  id: string;
  patientAbhaId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  medicines: Array<{
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
  }>;
  advice: string;
  diagnosis: string;
}

// Mock Users Data
export const mockUsers: User[] = [
  {
    id: "patient1",
    name: "Rajesh Kumar",
    role: "patient",
    abhaId: "NABHA-1234-5678",
    passwordHash: "patient123",
    phone: "+91-9876543210",
  },
  {
    id: "patient2",
    name: "Priya Sharma",
    role: "patient",
    abhaId: "NABHA-2345-6789",
    passwordHash: "patient123",
    phone: "+91-9876543211",
  },
  {
    id: "doctor1",
    name: "Dr. Amit Patel",
    role: "doctor",
    email: "dr.amit@arogyanbha.com",
    passwordHash: "doctor123",
    specialization: "General Physician",
    isAvailable: true,
    phone: "+91-9876543212",
  },
  {
    id: "doctor2",
    name: "Dr. Sunita Singh",
    role: "doctor",
    email: "dr.sunita@arogyanbha.com",
    passwordHash: "doctor123",
    specialization: "Cardiologist",
    isAvailable: false,
    phone: "+91-9876543213",
  },
  {
    id: "pharmacy1",
    name: "Ram Pharmacy",
    role: "pharmacy",
    email: "ram@pharmacy.com",
    passwordHash: "pharmacy123",
    pharmacyId: "ph1",
    phone: "+91-9876543214",
  },
  {
    id: "admin1",
    name: "Administrator",
    role: "admin",
    email: "admin@arogyanbha.com",
    passwordHash: "admin123",
    hospitalId: "hosp1",
    phone: "+91-9876543215",
  },
];

// Mock Doctors Data
export const mockDoctors: Doctor[] = [
  {
    id: "doctor1",
    name: "Dr. Amit Patel",
    specialization: "General Physician",
    isAvailable: true,
    consultationFee: 300,
    experience: 8,
    rating: 4.8,
    hospitalName:
      "Lt. Gen. Shivdev Singh Civil Hospital (Civil Hospital, Nabha)",
  },
  {
    id: "doctor2",
    name: "Dr. Sunita Singh",
    specialization: "Cardiologist",
    isAvailable: false,
    consultationFee: 500,
    experience: 12,
    rating: 4.9,
    hospitalName: "Sub‐Divisional Hospital (SDH) Nabha",
  },
  {
    id: "doctor3",
    name: "Dr. Rohit Mehta",
    specialization: "Pediatrician",
    isAvailable: true,
    consultationFee: 400,
    experience: 6,
    rating: 4.7,
    hospitalName:
      "Lt. Gen. Shivdev Singh Civil Hospital (Civil Hospital, Nabha)",
  },
];

// Mock Pharmacies Data
export const mockPharmacies: Pharmacy[] = [
  {
    id: "ph1",
    name: "Ram Pharmacy",
    type: "retail",
    location: "Main Market, Nabha",
    address: "Shop No. 15, Main Market, Nabha - 147201",
    phone: "+91-9876543214",
    distance: 0.5,
  },
  {
    id: "ph2",
    name: "Apollo Pharmacy",
    type: "retail",
    location: "Civil Hospital Road, Nabha",
    address: "Near Civil Hospital, Nabha - 147201",
    phone: "+91-9876543216",
    distance: 1.2,
  },
  {
    id: "hosp1",
    name: "Nabha Civil Hospital Pharmacy",
    type: "hospital",
    location: "Civil Hospital, Nabha",
    address: "Civil Hospital Complex, Nabha - 147201",
    phone: "+91-9876543217",
    distance: 2.0,
  },
];

// Mock Medicines Data
export const mockMedicines: Medicine[] = [
  {
    id: "med1",
    name: "Paracetamol 500mg",
    salt: "Paracetamol",
    manufacturer: "Cipla",
    price: 20,
  },
  {
    id: "med2",
    name: "Crocin Advance",
    salt: "Paracetamol",
    manufacturer: "GSK",
    price: 25,
  },
  {
    id: "med3",
    name: "Azithromycin 500mg",
    salt: "Azithromycin",
    manufacturer: "Sun Pharma",
    price: 120,
  },
  {
    id: "med4",
    name: "Amoxicillin 250mg",
    salt: "Amoxicillin",
    manufacturer: "Ranbaxy",
    price: 80,
  },
  {
    id: "med5",
    name: "Omeprazole 20mg",
    salt: "Omeprazole",
    manufacturer: "Dr. Reddy's",
    price: 60,
  },
];

// Mock Pharmacy Stock Data
export const mockPharmacyStock: PharmacyStock[] = [
  {
    pharmacyId: "ph1",
    medicineId: "med1",
    quantity: 100,
    lastUpdated: "2024-01-15",
  },
  {
    pharmacyId: "ph1",
    medicineId: "med2",
    quantity: 50,
    lastUpdated: "2024-01-15",
  },
  {
    pharmacyId: "ph1",
    medicineId: "med3",
    quantity: 25,
    lastUpdated: "2024-01-15",
  },
  {
    pharmacyId: "ph1",
    medicineId: "med4",
    quantity: 75,
    lastUpdated: "2024-01-15",
  },
  {
    pharmacyId: "ph1",
    medicineId: "med5",
    quantity: 30,
    lastUpdated: "2024-01-15",
  },

  {
    pharmacyId: "ph2",
    medicineId: "med1",
    quantity: 80,
    lastUpdated: "2024-01-15",
  },
  {
    pharmacyId: "ph2",
    medicineId: "med2",
    quantity: 0,
    lastUpdated: "2024-01-15",
  },
  {
    pharmacyId: "ph2",
    medicineId: "med3",
    quantity: 15,
    lastUpdated: "2024-01-15",
  },
  {
    pharmacyId: "ph2",
    medicineId: "med4",
    quantity: 40,
    lastUpdated: "2024-01-15",
  },
  {
    pharmacyId: "ph2",
    medicineId: "med5",
    quantity: 20,
    lastUpdated: "2024-01-15",
  },

  {
    pharmacyId: "hosp1",
    medicineId: "med1",
    quantity: 200,
    lastUpdated: "2024-01-15",
  },
  {
    pharmacyId: "hosp1",
    medicineId: "med2",
    quantity: 150,
    lastUpdated: "2024-01-15",
  },
  {
    pharmacyId: "hosp1",
    medicineId: "med3",
    quantity: 50,
    lastUpdated: "2024-01-15",
  },
  {
    pharmacyId: "hosp1",
    medicineId: "med4",
    quantity: 100,
    lastUpdated: "2024-01-15",
  },
  {
    pharmacyId: "hosp1",
    medicineId: "med5",
    quantity: 75,
    lastUpdated: "2024-01-15",
  },
];

// Mock Consultation Requests
export const mockConsultationRequests: ConsultationRequest[] = [
  {
    id: "cons1",
    patientId: "patient1",
    patientName: "Rajesh Kumar",
    patientAbhaId: "NABHA-1234-5678",
    doctorId: "doctor1",
    symptoms: "Fever, headache, body pain for 2 days",
    status: "pending",
    timestamp: new Date().toISOString(),
    consultationType: "video",
  },
  {
    id: "cons2",
    patientId: "patient2",
    patientName: "Priya Sharma",
    patientAbhaId: "NABHA-2345-6789",
    symptoms: "Chest pain, shortness of breath",
    status: "pending",
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    consultationType: "chat",
  },
];

// Mock Prescriptions Data
export const mockPrescriptions: Prescription[] = [
  {
    id: "presc1",
    patientAbhaId: "NABHA-1234-5678",
    patientName: "Rajesh Kumar",
    doctorId: "doctor1",
    doctorName: "Dr. Amit Patel",
    date: "2024-01-15",
    medicines: [
      {
        name: "Paracetamol 500mg",
        dosage: "1 tablet",
        frequency: "Twice daily",
        duration: "3 days",
      },
      {
        name: "Azithromycin 500mg",
        dosage: "1 tablet",
        frequency: "Once daily",
        duration: "5 days",
      },
    ],
    advice: "Take rest, drink plenty of fluids. Follow up if symptoms persist.",
    diagnosis: "Viral fever",
  },
];

// Storage Keys
export const STORAGE_KEYS = {
  CURRENT_USER: "arogya_current_user",
  HEALTH_RECORDS: "arogya_health_records",
  CONSULTATION_REQUESTS: "arogya_consultation_requests",
  PRESCRIPTIONS: "arogya_prescriptions",
  PHARMACY_STOCK: "arogya_pharmacy_stock",
};

// Utility functions for localStorage
export const saveToStorage = (key: string, data: any) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const getFromStorage = (key: string) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : null;
};

// Initialize mock data in localStorage
export const initializeMockData = () => {
  if (!getFromStorage(STORAGE_KEYS.PRESCRIPTIONS)) {
    saveToStorage(STORAGE_KEYS.PRESCRIPTIONS, mockPrescriptions);
  }
  if (!getFromStorage(STORAGE_KEYS.CONSULTATION_REQUESTS)) {
    saveToStorage(STORAGE_KEYS.CONSULTATION_REQUESTS, mockConsultationRequests);
  }
  if (!getFromStorage(STORAGE_KEYS.PHARMACY_STOCK)) {
    saveToStorage(STORAGE_KEYS.PHARMACY_STOCK, mockPharmacyStock);
  }
};
