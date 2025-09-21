export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: 'once' | 'twice' | 'three-times' | 'four-times' | 'as-needed';
  times: string[];
  startDate: string;
  endDate?: string;
  notes?: string;
  category: 'prescription' | 'over-counter' | 'supplement' | 'emergency';
  reminderEnabled: boolean;
  stockCount?: number;
  lowStockThreshold?: number;
  sideEffects?: string[];
}

export interface MedicationLog {
  id: string;
  medicationId: string;
  takenAt: string;
  scheduledTime: string;
  status: 'taken' | 'missed' | 'skipped';
  notes?: string;
}

export interface EmergencyMedication {
  id: string;
  name: string;
  purpose: string;
  dosage: string;
  instructions: string;
  location: string;
  expiryDate: string;
  emergencyType: 'allergic-reaction' | 'heart-condition' | 'diabetes' | 'asthma' | 'other';
}