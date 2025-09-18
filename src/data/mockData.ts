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

export interface DHPReport {
  id: string;
  patientAbhaId: string;
  patientName: string;
  checkupDate: string;
  facilityName: string;
  facilityId: string;
  vitals: {
    bodyTemperature: {
      value: number;
      unit: string;
      status: "normal" | "fever" | "hypothermia";
    };
    bloodPressure: {
      systolic: number;
      diastolic: number;
      unit: string;
      status: "normal" | "high" | "low" | "hypertensive";
    };
    oxygenLevel: {
      value: number;
      unit: string;
      status: "normal" | "low" | "critical";
    };
    pulseRate: {
      value: number;
      unit: string;
      status: "normal" | "high" | "low";
    };
    respiratoryRate: {
      value: number;
      unit: string;
      status: "normal" | "high" | "low";
    };
    bloodSugar: {
      value: number;
      unit: string;
      status: "normal" | "high" | "low" | "diabetic";
    };
    weight: {
      value: number;
      unit: string;
    };
    height: {
      value: number;
      unit: string;
    };
    bmi: {
      value: number;
      status: "underweight" | "normal" | "overweight" | "obese";
    };
  };
  additionalTests?: {
    ecg?: {
      result: string;
      status: "normal" | "abnormal";
      notes?: string;
    };
    xray?: {
      result: string;
      status: "normal" | "abnormal";
      notes?: string;
    };
    bloodTest?: {
      hemoglobin: number;
      wbc: number;
      rbc: number;
      platelets: number;
      status: "normal" | "abnormal";
    };
  };
  overallHealthStatus: "excellent" | "good" | "fair" | "poor";
  recommendations: string[];
  nextCheckupDate?: string;
  doctorNotes?: string;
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
    isAvailable: true,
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
  {
    id: "doctor4",
    name: "Dr. Priya Sharma",
    specialization: "General Physician",
    isAvailable: true,
    consultationFee: 350,
    experience: 5,
    rating: 4.6,
    hospitalName: "Sub‐Divisional Hospital (SDH) Nabha",
  },
  {
    id: "doctor5",
    name: "Dr. Rajesh Kumar",
    specialization: "Cardiologist",
    isAvailable: true,
    consultationFee: 450,
    experience: 10,
    rating: 4.8,
    hospitalName:
      "Lt. Gen. Shivdev Singh Civil Hospital (Civil Hospital, Nabha)",
  },
  {
    id: "doctor6",
    name: "Dr. Anjali Verma",
    specialization: "Pediatrician",
    isAvailable: true,
    consultationFee: 380,
    experience: 7,
    rating: 4.5,
    hospitalName: "Sub‐Divisional Hospital (SDH) Nabha",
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
    doctorId: "doctor2",
    symptoms: "Chest pain, shortness of breath",
    status: "pending",
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    consultationType: "chat",
  },
  {
    id: "cons3",
    patientId: "patient3",
    patientName: "Amit Singh",
    patientAbhaId: "NABHA-3456-7890",
    doctorId: "doctor1",
    symptoms: "Cough and cold",
    status: "accepted",
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    consultationType: "video",
  },
  {
    id: "cons4",
    patientId: "patient4",
    patientName: "Sneha Gupta",
    patientAbhaId: "NABHA-4567-8901",
    doctorId: "doctor3",
    symptoms: "Child with fever",
    status: "pending",
    timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    consultationType: "video",
  },
  {
    id: "cons5",
    patientId: "patient5",
    patientName: "Vikram Joshi",
    patientAbhaId: "NABHA-5678-9012",
    doctorId: "doctor2",
    symptoms: "Heart palpitations",
    status: "accepted",
    timestamp: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
    consultationType: "chat",
  },
  {
    id: "cons6",
    patientId: "patient6",
    patientName: "Ravi Kumar",
    patientAbhaId: "NABHA-6789-0123",
    doctorId: "doctor4",
    symptoms: "General checkup",
    status: "pending",
    timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    consultationType: "video",
  },
  {
    id: "cons7",
    patientId: "patient7",
    patientName: "Meera Patel",
    patientAbhaId: "NABHA-7890-1234",
    doctorId: "doctor4",
    symptoms: "Fever and body ache",
    status: "pending",
    timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    consultationType: "chat",
  },
  {
    id: "cons8",
    patientId: "patient8",
    patientName: "Arjun Singh",
    patientAbhaId: "NABHA-8901-2345",
    doctorId: "doctor5",
    symptoms: "Chest discomfort",
    status: "accepted",
    timestamp: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    consultationType: "video",
  },
  {
    id: "cons9",
    patientId: "patient9",
    patientName: "Kavya Reddy",
    patientAbhaId: "NABHA-9012-3456",
    doctorId: "doctor6",
    symptoms: "Child vaccination",
    status: "pending",
    timestamp: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
    consultationType: "video",
  },
  {
    id: "cons10",
    patientId: "patient10",
    patientName: "Suresh Gupta",
    patientAbhaId: "NABHA-0123-4567",
    doctorId: "doctor6",
    symptoms: "Child with cough",
    status: "accepted",
    timestamp: new Date(Date.now() - 40 * 60 * 1000).toISOString(),
    consultationType: "chat",
  },
  {
    id: "cons11",
    patientId: "patient11",
    patientName: "Deepak Verma",
    patientAbhaId: "NABHA-1234-5679",
    doctorId: "doctor1",
    symptoms: "Headache and nausea",
    status: "pending",
    timestamp: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
    consultationType: "video",
  },
  {
    id: "cons12",
    patientId: "patient12",
    patientName: "Pooja Sharma",
    patientAbhaId: "NABHA-2345-6780",
    doctorId: "doctor2",
    symptoms: "Irregular heartbeat",
    status: "pending",
    timestamp: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
    consultationType: "chat",
  },
  {
    id: "cons13",
    patientId: "patient13",
    patientName: "Rohit Agarwal",
    patientAbhaId: "NABHA-3456-7891",
    doctorId: "doctor3",
    symptoms: "Child with rash",
    status: "accepted",
    timestamp: new Date(Date.now() - 18 * 60 * 1000).toISOString(),
    consultationType: "video",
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

// Mock DHP Reports Data
export const mockDHPReports: DHPReport[] = [
  {
    id: "dhp1",
    patientAbhaId: "NABHA-1234-5678",
    patientName: "Rajesh Kumar",
    checkupDate: "2024-01-15",
    facilityName: "Lt. Gen. Shivdev Singh Civil Hospital",
    facilityId: "hosp1",
    vitals: {
      bodyTemperature: {
        value: 98.6,
        unit: "°F",
        status: "normal",
      },
      bloodPressure: {
        systolic: 120,
        diastolic: 80,
        unit: "mmHg",
        status: "normal",
      },
      oxygenLevel: {
        value: 98,
        unit: "%",
        status: "normal",
      },
      pulseRate: {
        value: 72,
        unit: "bpm",
        status: "normal",
      },
      respiratoryRate: {
        value: 16,
        unit: "breaths/min",
        status: "normal",
      },
      bloodSugar: {
        value: 95,
        unit: "mg/dL",
        status: "normal",
      },
      weight: {
        value: 70,
        unit: "kg",
      },
      height: {
        value: 170,
        unit: "cm",
      },
      bmi: {
        value: 24.2,
        status: "normal",
      },
    },
    additionalTests: {
      ecg: {
        result: "Normal sinus rhythm",
        status: "normal",
        notes: "No abnormalities detected",
      },
      bloodTest: {
        hemoglobin: 14.5,
        wbc: 7000,
        rbc: 4.5,
        platelets: 250000,
        status: "normal",
      },
    },
    overallHealthStatus: "good",
    recommendations: [
      "Maintain regular exercise routine",
      "Continue balanced diet",
      "Regular health checkups every 6 months",
    ],
    nextCheckupDate: "2024-07-10",
    doctorNotes:
      "Patient is in good health. All vitals are within normal range. Continue current lifestyle habits.",
  },
];

// Storage Keys
export const STORAGE_KEYS = {
  CURRENT_USER: "arogya_current_user",
  HEALTH_RECORDS: "arogya_health_records",
  CONSULTATION_REQUESTS: "arogya_consultation_requests",
  PRESCRIPTIONS: "arogya_prescriptions",
  PHARMACY_STOCK: "arogya_pharmacy_stock",
  DHP_REPORTS: "arogya_dhp_reports",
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
  if (!getFromStorage(STORAGE_KEYS.DHP_REPORTS)) {
    saveToStorage(STORAGE_KEYS.DHP_REPORTS, mockDHPReports);
  }
};
