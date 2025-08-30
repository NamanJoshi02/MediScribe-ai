export interface PrescriptionItem {
  medication: string;
  dosage: string;
  instructions: string;
}

export interface Visit {
  date: string;
  summary: string;
  prescription: PrescriptionItem[];
}

export interface Patient {
  id: string;
  name: string;
  caseNumber: string;
  dob: string;
  gender: 'Male' | 'Female' | 'Other' | 'Prefer not to say';
  height: string;
  weight: string;
  bloodType: string;
  mobile: string;
  email: string;
  visits: Visit[];
}

export interface GeneratedNotes {
  summary: string;
  prescription: PrescriptionItem[];
}
