import { v4 as uuidv4 } from 'uuid';
import { ImagingData } from '../types';
import { mockImagingData } from '../data/mockData';

export const imagingService = {
  getAllImagingData: (): ImagingData[] => {
    return [...mockImagingData];
  },

  getImagingDataById: (id: string): ImagingData | undefined => {
    return mockImagingData.find(i => i.id === id);
  },

  getImagingDataByPatientId: (patientId: string): ImagingData[] => {
    return mockImagingData.filter(i => i.patientId === patientId);
  },

  createImagingData: (imagingData: Omit<ImagingData, 'id' | 'uploadDate'>): ImagingData => {
    const now = new Date().toISOString();
    const newImagingData: ImagingData = {
      id: `imaging-${uuidv4().slice(0, 8)}`,
      ...imagingData,
      uploadDate: now
    };
    mockImagingData.push(newImagingData);
    return newImagingData;
  },

  deleteImagingData: (id: string): boolean => {
    const index = mockImagingData.findIndex(i => i.id === id);
    if (index === -1) return false;
    mockImagingData.splice(index, 1);
    return true;
  }
};
