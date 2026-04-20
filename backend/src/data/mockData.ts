import { Patient, ImagingData, DiagnosisResult, BrainRegion } from '../types';

export let mockPatients: Patient[] = [
  {
    id: 'patient-001',
    name: '张三',
    gender: 'male',
    age: 35,
    phone: '13800138001',
    email: 'zhangsan@example.com',
    medicalHistory: '有家族精神病史，曾出现失眠、焦虑症状',
    createdAt: '2024-01-15T08:00:00Z',
    updatedAt: '2024-01-15T08:00:00Z'
  },
  {
    id: 'patient-002',
    name: '李四',
    gender: 'female',
    age: 28,
    phone: '13900139002',
    email: 'lisi@example.com',
    medicalHistory: '近期出现情绪低落、兴趣减退',
    createdAt: '2024-02-20T10:30:00Z',
    updatedAt: '2024-02-20T10:30:00Z'
  }
];

export let mockImagingData: ImagingData[] = [
  {
    id: 'imaging-001',
    patientId: 'patient-001',
    fileName: 'brain_scan_001.nii',
    fileType: 'NIfTI',
    fileSize: 15728640,
    uploadDate: '2024-01-16T14:00:00Z',
    filePath: '/uploads/patient-001/brain_scan_001.nii'
  },
  {
    id: 'imaging-002',
    patientId: 'patient-002',
    fileName: 'fMRI_scan_002.nii.gz',
    fileType: 'NIfTI',
    fileSize: 20971520,
    uploadDate: '2024-02-21T09:15:00Z',
    filePath: '/uploads/patient-002/fMRI_scan_002.nii.gz'
  }
];

export let mockDiagnosisResults: DiagnosisResult[] = [
  {
    id: 'diagnosis-001',
    patientId: 'patient-001',
    imagingDataId: 'imaging-001',
    diagnosis: '轻度焦虑症',
    diagnosisCode: 'F41.1',
    confidence: 0.87,
    brainRegions: [
      {
        name: '杏仁核',
        nameEn: 'Amygdala',
        abnormality: 'mild',
        description: '杏仁核体积轻度增大，活跃度升高，可能与情绪调节异常相关',
        coordinates: { x: 28, y: -6, z: -18 }
      },
      {
        name: '海马体',
        nameEn: 'Hippocampus',
        abnormality: 'mild',
        description: '海马体体积轻度萎缩，可能影响记忆功能',
        coordinates: { x: 26, y: -10, z: -16 }
      },
      {
        name: '前额叶',
        nameEn: 'Prefrontal Cortex',
        abnormality: 'normal',
        description: '前额叶结构和功能正常',
        coordinates: { x: 10, y: 45, z: 20 }
      }
    ],
    suggestions: [
      '建议进行心理评估和心理咨询',
      '保持规律作息，适当运动',
      '如有症状加重，请及时就医'
    ],
    createdAt: '2024-01-16T15:30:00Z'
  }
];
