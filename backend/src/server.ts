import express from 'express';
import cors from 'cors';
import patientsRouter from './routes/patients';
import imagingRouter from './routes/imaging';
import diagnosisRouter from './routes/diagnosis';

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/patients', patientsRouter);
app.use('/api/imaging', imagingRouter);
app.use('/api/diagnosis', diagnosisRouter);

app.listen(PORT, () => {
  console.log(`精神疾病辅助诊断系统后端服务已启动`);
  console.log(`服务地址: http://localhost:${PORT}`);
  console.log(`API 文档: GET /api/health`);
});
