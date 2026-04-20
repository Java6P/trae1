import axios, { AxiosInstance } from 'axios';
import { Patient, ImagingData, DiagnosisResult, ApiResponse } from '@/types';

const api: AxiosInstance = axios.create({
  baseURL: '/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const patientApi = {
  getAll: async (query?: string): Promise<ApiResponse<Patient[]>> => {
    const params = query ? { q: query } : {};
    const response = await api.get('/patients', { params });
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<Patient>> => {
    const response = await api.get(`/patients/${id}`);
    return response.data;
  },

  create: async (patient: Omit<Patient, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Patient>> => {
    const response = await api.post('/patients', patient);
    return response.data;
  },

  update: async (id: string, patient: Partial<Patient>): Promise<ApiResponse<Patient>> => {
    const response = await api.put(`/patients/${id}`, patient);
    return response.data;
  },

  delete: async (id: string): Promise<ApiResponse<null>> => {
    const response = await api.delete(`/patients/${id}`);
    return response.data;
  },
};

export const imagingApi = {
  getAll: async (patientId?: string): Promise<ApiResponse<ImagingData[]>> => {
    const params = patientId ? { patientId } : {};
    const response = await api.get('/imaging', { params });
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<ImagingData>> => {
    const response = await api.get(`/imaging/${id}`);
    return response.data;
  },

  upload: async (patientId: string, file: File): Promise<ApiResponse<ImagingData>> => {
    const formData = new FormData();
    formData.append('patientId', patientId);
    formData.append('file', file);
    
    const response = await api.post('/imaging/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  delete: async (id: string): Promise<ApiResponse<null>> => {
    const response = await api.delete(`/imaging/${id}`);
    return response.data;
  },
};

export const diagnosisApi = {
  getAll: async (patientId?: string): Promise<ApiResponse<DiagnosisResult[]>> => {
    const params = patientId ? { patientId } : {};
    const response = await api.get('/diagnosis', { params });
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<DiagnosisResult>> => {
    const response = await api.get(`/diagnosis/${id}`);
    return response.data;
  },

  run: async (patientId: string, imagingDataId: string): Promise<ApiResponse<DiagnosisResult>> => {
    const response = await api.post('/diagnosis/run', { patientId, imagingDataId });
    return response.data;
  },
};

export default api;
