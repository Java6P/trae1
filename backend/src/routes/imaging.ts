import { Router, Request, Response } from 'express';
import multer from 'multer';
import { v4 as uuidv4 } from 'uuid';
import { imagingService } from '../services/imagingService';
import { ImagingData, ApiResponse } from '../types';
import * as fs from 'fs';
import * as path from 'path';

const router = Router();

const uploadDir = path.join(__dirname, '../../uploads');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const { patientId } = req.body;
    const patientDir = path.join(uploadDir, patientId);
    
    if (!fs.existsSync(patientDir)) {
      fs.mkdirSync(patientDir, { recursive: true });
    }
    
    cb(null, patientDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const filename = `${uuidv4().slice(0, 8)}${ext}`;
    cb(null, filename);
  }
});

const upload = multer({ 
  storage,
  limits: {
    fileSize: 100 * 1024 * 1024
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['.nii', '.nii.gz', '.dcm', '.jpg', '.png'];
    const ext = path.extname(file.originalname).toLowerCase();
    
    if (allowedTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('不支持的文件格式'));
    }
  }
});

router.get('/', (req: Request, res: Response<ApiResponse<ImagingData[]>>) => {
  const { patientId } = req.query;
  
  let imagingData: ImagingData[];
  
  if (patientId && typeof patientId === 'string') {
    imagingData = imagingService.getImagingDataByPatientId(patientId);
  } else {
    imagingData = imagingService.getAllImagingData();
  }
  
  res.json({ success: true, data: imagingData });
});

router.get('/:id', (req: Request, res: Response<ApiResponse<ImagingData>>) => {
  const { id } = req.params;
  const imagingData = imagingService.getImagingDataById(id);
  
  if (!imagingData) {
    res.status(404).json({ success: false, error: '影像数据不存在' });
    return;
  }
  
  res.json({ success: true, data: imagingData });
});

router.post('/upload', upload.single('file'), (req: Request, res: Response<ApiResponse<ImagingData>>) => {
  try {
    const { patientId } = req.body;
    const file = req.file;
    
    if (!patientId) {
      res.status(400).json({ success: false, error: '缺少患者ID' });
      return;
    }
    
    if (!file) {
      res.status(400).json({ success: false, error: '请选择要上传的文件' });
      return;
    }
    
    const imagingData = imagingService.createImagingData({
      patientId,
      fileName: file.originalname,
      fileType: path.extname(file.originalname),
      fileSize: file.size,
      filePath: file.path
    });
    
    res.status(201).json({ success: true, data: imagingData });
  } catch (error) {
    res.status(500).json({ success: false, error: '文件上传失败' });
  }
});

router.delete('/:id', (req: Request, res: Response<ApiResponse<null>>) => {
  try {
    const { id } = req.params;
    const imagingData = imagingService.getImagingDataById(id);
    
    if (!imagingData) {
      res.status(404).json({ success: false, error: '影像数据不存在' });
      return;
    }
    
    if (fs.existsSync(imagingData.filePath)) {
      fs.unlinkSync(imagingData.filePath);
    }
    
    imagingService.deleteImagingData(id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: '删除影像数据失败' });
  }
});

export default router;
