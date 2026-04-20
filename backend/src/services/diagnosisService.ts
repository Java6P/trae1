import { v4 as uuidv4 } from 'uuid';
import { DiagnosisResult, BrainRegion } from '../types';
import { mockDiagnosisResults } from '../data/mockData';

type AbnormalityLevel = 'normal' | 'mild' | 'moderate' | 'severe';

const brainRegionTemplates: Array<{
  name: string;
  nameEn: string;
  coordinates: { x: number; y: number; z: number };
  descriptions: Record<AbnormalityLevel, string>;
}> = [
  {
    name: '杏仁核',
    nameEn: 'Amygdala',
    coordinates: { x: 28, y: -6, z: -18 },
    descriptions: {
      normal: '杏仁核结构和功能正常',
      mild: '杏仁核体积轻度增大，活跃度升高，可能与情绪调节异常相关',
      moderate: '杏仁核体积明显增大，活跃度显著升高，提示情绪调节功能异常',
      severe: '杏仁核体积显著增大，活跃度异常升高，严重影响情绪调节功能'
    }
  },
  {
    name: '海马体',
    nameEn: 'Hippocampus',
    coordinates: { x: 26, y: -10, z: -16 },
    descriptions: {
      normal: '海马体结构和功能正常',
      mild: '海马体体积轻度萎缩，可能影响记忆功能',
      moderate: '海马体体积明显萎缩，记忆功能可能受损',
      severe: '海马体体积显著萎缩，记忆功能严重受损'
    }
  },
  {
    name: '前额叶',
    nameEn: 'Prefrontal Cortex',
    coordinates: { x: 10, y: 45, z: 20 },
    descriptions: {
      normal: '前额叶结构和功能正常',
      mild: '前额叶活跃度轻度降低，可能影响决策和执行功能',
      moderate: '前额叶活跃度明显降低，决策和执行功能受损',
      severe: '前额叶活跃度显著降低，决策和执行功能严重受损'
    }
  },
  {
    name: '扣带回',
    nameEn: 'Cingulate Cortex',
    coordinates: { x: 0, y: 0, z: 20 },
    descriptions: {
      normal: '扣带回结构和功能正常',
      mild: '扣带回活跃度轻度异常，可能与情绪调节相关',
      moderate: '扣带回活跃度明显异常，情绪调节功能受影响',
      severe: '扣带回活跃度显著异常，严重影响情绪调节'
    }
  },
  {
    name: '丘脑',
    nameEn: 'Thalamus',
    coordinates: { x: 8, y: -18, z: 8 },
    descriptions: {
      normal: '丘脑结构和功能正常',
      mild: '丘脑活跃度轻度异常，可能影响信息传递',
      moderate: '丘脑活跃度明显异常，信息传递功能受损',
      severe: '丘脑活跃度显著异常，信息传递功能严重受损'
    }
  }
];

const diagnosisTemplates = [
  {
    diagnosis: '轻度焦虑症',
    diagnosisCode: 'F41.1',
    confidenceRange: [0.75, 0.92],
    suggestions: [
      '建议进行心理评估和心理咨询',
      '保持规律作息，适当运动',
      '如有症状加重，请及时就医'
    ]
  },
  {
    diagnosis: '中度抑郁症',
    diagnosisCode: 'F32.1',
    confidenceRange: [0.68, 0.88],
    suggestions: [
      '建议精神科专科评估',
      '考虑心理治疗结合药物治疗',
      '密切关注情绪变化，定期复诊'
    ]
  },
  {
    diagnosis: '双相情感障碍（抑郁相）',
    diagnosisCode: 'F31.3',
    confidenceRange: [0.62, 0.85],
    suggestions: [
      '建议精神科详细评估',
      '需监测情绪波动情况',
      '考虑心境稳定剂治疗'
    ]
  },
  {
    diagnosis: '精神分裂症早期表现',
    diagnosisCode: 'F20.0',
    confidenceRange: [0.58, 0.78],
    suggestions: [
      '建议精神科紧急评估',
      '需要详细的精神检查',
      '考虑抗精神病药物治疗'
    ]
  },
  {
    diagnosis: '无明显精神疾病征象',
    diagnosisCode: 'Z03.2',
    confidenceRange: [0.80, 0.95],
    suggestions: [
      '脑区影像未见明显异常',
      '建议定期体检，保持健康生活方式',
      '如有不适，请及时就医'
    ]
  }
];

const generateRandomAbnormality = (): AbnormalityLevel => {
  const levels: AbnormalityLevel[] = ['normal', 'mild', 'moderate', 'severe'];
  const weights = [0.4, 0.3, 0.2, 0.1];
  const random = Math.random();
  let cumulative = 0;
  
  for (let i = 0; i < levels.length; i++) {
    cumulative += weights[i];
    if (random <= cumulative) {
      return levels[i];
    }
  }
  return 'normal';
};

export const diagnosisService = {
  getAllDiagnosisResults: (): DiagnosisResult[] => {
    return [...mockDiagnosisResults];
  },

  getDiagnosisResultById: (id: string): DiagnosisResult | undefined => {
    return mockDiagnosisResults.find(d => d.id === id);
  },

  getDiagnosisResultsByPatientId: (patientId: string): DiagnosisResult[] => {
    return mockDiagnosisResults.filter(d => d.patientId === patientId);
  },

  runDiagnosis: (patientId: string, imagingDataId: string): DiagnosisResult => {
    const now = new Date().toISOString();
    
    const diagnosisTemplate = diagnosisTemplates[Math.floor(Math.random() * diagnosisTemplates.length)];
    const confidence = +(
      diagnosisTemplate.confidenceRange[0] + 
      Math.random() * (diagnosisTemplate.confidenceRange[1] - diagnosisTemplate.confidenceRange[0])
    ).toFixed(2);

    const brainRegions: BrainRegion[] = brainRegionTemplates.map(template => {
      const abnormality = generateRandomAbnormality();
      return {
        name: template.name,
        nameEn: template.nameEn,
        abnormality,
        description: template.descriptions[abnormality],
        coordinates: template.coordinates
      };
    });

    const newDiagnosis: DiagnosisResult = {
      id: `diagnosis-${uuidv4().slice(0, 8)}`,
      patientId,
      imagingDataId,
      diagnosis: diagnosisTemplate.diagnosis,
      diagnosisCode: diagnosisTemplate.diagnosisCode,
      confidence,
      brainRegions,
      suggestions: diagnosisTemplate.suggestions,
      createdAt: now
    };

    mockDiagnosisResults.push(newDiagnosis);
    return newDiagnosis;
  }
};
