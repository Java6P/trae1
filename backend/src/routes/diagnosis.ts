import { Router, Request, Response } from 'express';
import { diagnosisService } from '../services/diagnosisService';
import { DiagnosisResult, ApiResponse } from '../types';

const router = Router();

router.get('/', (req: Request, res: Response<ApiResponse<DiagnosisResult[]>>) => {
  const { patientId } = req.query;
  
  let results: DiagnosisResult[];
  
  if (patientId && typeof patientId === 'string') {
    results = diagnosisService.getDiagnosisResultsByPatientId(patientId);
  } else {
    results = diagnosisService.getAllDiagnosisResults();
  }
  
  res.json({ success: true, data: results });
});

router.get('/:id', (req: Request, res: Response<ApiResponse<DiagnosisResult>>) => {
  const { id } = req.params;
  const result = diagnosisService.getDiagnosisResultById(id);
  
  if (!result) {
    res.status(404).json({ success: false, error: '诊断结果不存在' });
    return;
  }
  
  res.json({ success: true, data: result });
});

router.post('/run', (req: Request, res: Response<ApiResponse<DiagnosisResult>>) => {
  try {
    const { patientId, imagingDataId } = req.body;
    
    if (!patientId || !imagingDataId) {
      res.status(400).json({ success: false, error: '缺少患者ID或影像数据ID' });
      return;
    }
    
    const result = diagnosisService.runDiagnosis(patientId, imagingDataId);
    res.status(201).json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: '诊断失败' });
  }
});

export default router;
