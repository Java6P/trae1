import { v4 as uuidv4 } from 'uuid';
import { Patient } from '../types';
import { mockPatients } from '../data/mockData';

export const patientService = {
  getAllPatients: (): Patient[] => {
    return [...mockPatients];
  },

  getPatientById: (id: string): Patient | undefined => {
    return mockPatients.find(p => p.id === id);
  },

  createPatient: (patientData: Omit<Patient, 'id' | 'createdAt' | 'updatedAt'>): Patient => {
    const now = new Date().toISOString();
    const newPatient: Patient = {
      id: `patient-${uuidv4().slice(0, 8)}`,
      ...patientData,
      createdAt: now,
      updatedAt: now
    };
    mockPatients.push(newPatient);
    return newPatient;
  },

  updatePatient: (id: string, updateData: Partial<Patient>): Patient | undefined => {
    const index = mockPatients.findIndex(p => p.id === id);
    if (index === -1) return undefined;
    
    const now = new Date().toISOString();
    mockPatients[index] = {
      ...mockPatients[index],
      ...updateData,
      updatedAt: now
    };
    return mockPatients[index];
  },

  deletePatient: (id: string): boolean => {
    const index = mockPatients.findIndex(p => p.id === id);
    if (index === -1) return false;
    mockPatients.splice(index, 1);
    return true;
  },

  searchPatients: (query: string): Patient[] => {
    const lowerQuery = query.toLowerCase();
    return mockPatients.filter(p => 
      p.name.toLowerCase().includes(lowerQuery) ||
      p.phone.includes(query) ||
      p.email.toLowerCase().includes(lowerQuery)
    );
  }
};
