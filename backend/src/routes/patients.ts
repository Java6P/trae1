import { Router, Request, Response } from 'express';
import { patientService } from '../services/patientService';
import { Patient, ApiResponse } from '../types';

const router = Router();

router.get('/', (req: Request, res: Response<ApiResponse<Patient[]>>) => {
  const { q } = req.query;
  
  let patients: Patient[];
  
  if (q && typeof q === 'string') {
    patients = patientService.searchPatients(q);
  } else {
    patients = patientService.getAllPatients();
  }
  
  res.json({ success: true, data: patients });
});

router.get('/:id', (req: Request, res: Response<ApiResponse<Patient>>) => {
  const { id } = req.params;
  const patient = patientService.getPatientById(id);
  
  if (!patient) {
    res.status(404).json({ success: false, error: '患者不存在' });
    return;
  }
  
  res.json({ success: true, data: patient });
});

router.post('/', (req: Request, res: Response<ApiResponse<Patient>>) => {
  try {
    const patientData = req.body as Omit<Patient, 'id' | 'createdAt' | 'updatedAt'>;
    
    if (!patientData.name || !patientData.gender || !patientData.age) {
      res.status(400).json({ success: false, error: '缺少必填字段' });
      return;
    }
    
    const newPatient = patientService.createPatient(patientData);
    res.status(201).json({ success: true, data: newPatient });
  } catch (error) {
    res.status(500).json({ success: false, error: '创建患者失败' });
  }
});

router.put('/:id', (req: Request, res: Response<ApiResponse<Patient>>) => {
  try {
    const { id } = req.params;
    const updateData = req.body as Partial<Patient>;
    
    const updatedPatient = patientService.updatePatient(id, updateData);
    
    if (!updatedPatient) {
      res.status(404).json({ success: false, error: '患者不存在' });
      return;
    }
    
    res.json({ success: true, data: updatedPatient });
  } catch (error) {
    res.status(500).json({ success: false, error: '更新患者信息失败' });
  }
});

router.delete('/:id', (req: Request, res: Response<ApiResponse<null>>) => {
  try {
    const { id } = req.params;
    const success = patientService.deletePatient(id);
    
    if (!success) {
      res.status(404).json({ success: false, error: '患者不存在' });
      return;
    }
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: '删除患者失败' });
  }
});

export default router;
