export interface Patient {
  id: string;
  name: string;
  gender: 'male' | 'female' | 'other';
  age: number;
  phone: string;
  email: string;
  medicalHistory: string;
  createdAt: string;
  updatedAt: string;
}

export interface ImagingData {
  id: string;
  patientId: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  uploadDate: string;
  filePath: string;
}

export interface DiagnosisResult {
  id: string;
  patientId: string;
  imagingDataId: string;
  diagnosis: string;
  diagnosisCode: string;
  confidence: number;
  brainRegions: BrainRegion[];
  suggestions: string[];
  createdAt: string;
}

export interface BrainRegion {
  name: string;
  nameEn: string;
  abnormality: 'normal' | 'mild' | 'moderate' | 'severe';
  description: string;
  coordinates: {
    x: number;
    y: number;
    z: number;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
