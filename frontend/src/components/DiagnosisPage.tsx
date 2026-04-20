import React, { useState, useEffect } from 'react';
import { Patient, ImagingData, DiagnosisResult } from '@/types';
import { patientApi, imagingApi, diagnosisApi } from '@/services/api';
import { useNavigate } from 'react-router-dom';

const DiagnosisPage: React.FC = () => {
  const navigate = useNavigate();
  
  const [patients, setPatients] = useState<Patient[]>([]);
  const [imagingData, setImagingData] = useState<ImagingData[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<string>('');
  const [selectedImaging, setSelectedImaging] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [diagnosing, setDiagnosing] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (selectedPatient) {
      loadImagingData(selectedPatient);
    } else {
      setImagingData([]);
      setSelectedImaging('');
    }
  }, [selectedPatient]);

  const loadData = async () => {
    setLoading(true);
    try {
      const response = await patientApi.getAll();
      if (response.success && response.data) {
        setPatients(response.data);
      }
    } catch (error) {
      console.error('加载数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadImagingData = async (patientId: string) => {
    try {
      const response = await imagingApi.getAll(patientId);
      if (response.success && response.data) {
        setImagingData(response.data);
        setSelectedImaging('');
      }
    } catch (error) {
      console.error('加载影像数据失败:', error);
    }
  };

  const handleDiagnosis = async () => {
    if (!selectedPatient || !selectedImaging) {
      return;
    }

    setDiagnosing(true);
    try {
      const response = await diagnosisApi.run(selectedPatient, selectedImaging);
      if (response.success && response.data) {
        const result = response.data;
        navigate(`/results/${result.id}`);
      }
    } catch (error) {
      console.error('诊断失败:', error);
    } finally {
      setDiagnosing(false);
    }
  };

  const selectedPatientData = patients.find(p => p.id === selectedPatient);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">加载中...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">智能诊断</h2>
        <p className="text-gray-500 mt-1">选择患者和影像数据进行智能诊断</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <div className="card-header">
              <h3 className="text-lg font-semibold text-gray-900">诊断配置</h3>
            </div>
            <div className="card-body space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  选择患者
                </label>
                <select
                  value={selectedPatient}
                  onChange={(e) => setSelectedPatient(e.target.value)}
                  className="select"
                >
                  <option value="">请选择患者</option>
                  {patients.map((patient) => (
                    <option key={patient.id} value={patient.id}>
                      {patient.name} ({patient.gender === 'male' ? '男' : '女'}, {patient.age}岁)
                    </option>
                  ))}
                </select>
              </div>

              {selectedPatientData && (
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">患者信息</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm text-blue-800">
                    <div>
                      <span className="text-blue-600">姓名：</span>
                      {selectedPatientData.name}
                    </div>
                    <div>
                      <span className="text-blue-600">性别：</span>
                      {selectedPatientData.gender === 'male' ? '男' : selectedPatientData.gender === 'female' ? '女' : '其他'}
                    </div>
                    <div>
                      <span className="text-blue-600">年龄：</span>
                      {selectedPatientData.age}岁
                    </div>
                    <div>
                      <span className="text-blue-600">电话：</span>
                      {selectedPatientData.phone || '未填写'}
                    </div>
                  </div>
                  {selectedPatientData.medicalHistory && (
                    <div className="mt-2 text-sm text-blue-800">
                      <span className="text-blue-600">病史：</span>
                      {selectedPatientData.medicalHistory}
                    </div>
                  )}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  选择影像数据
                </label>
                <select
                  value={selectedImaging}
                  onChange={(e) => setSelectedImaging(e.target.value)}
                  className="select"
                  disabled={!selectedPatient}
                >
                  <option value="">
                    {!selectedPatient ? '请先选择患者' : '请选择影像数据'}
                  </option>
                  {imagingData.map((data) => (
                    <option key={data.id} value={data.id}>
                      {data.fileName} ({data.fileType})
                    </option>
                  ))}
                </select>
              </div>

              {selectedPatient && imagingData.length === 0 && (
                <div className="p-4 bg-yellow-50 rounded-lg">
                  <p className="text-yellow-800 text-sm">
                    该患者暂无影像数据，请先在患者详情页面上传影像文件。
                  </p>
                </div>
              )}

              <div className="pt-4 border-t border-gray-100">
                <button
                  onClick={handleDiagnosis}
                  disabled={!selectedPatient || !selectedImaging || diagnosing}
                  className="btn btn-primary w-full py-3 text-lg"
                >
                  {diagnosing ? (
                    <span className="flex items-center justify-center">
                      <span className="animate-spin mr-2">⚙️</span>
                      诊断分析中...
                    </span>
                  ) : (
                    '开始智能诊断'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card">
            <div className="card-header">
              <h3 className="text-lg font-semibold text-gray-900">诊断流程</h3>
            </div>
            <div className="card-body">
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-primary-600 font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">选择患者</h4>
                    <p className="text-sm text-gray-500">从患者列表中选择需要诊断的患者</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-primary-600 font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">选择影像数据</h4>
                    <p className="text-sm text-gray-500">选择患者对应的 fMRI 影像文件</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-primary-600 font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">智能诊断</h4>
                    <p className="text-sm text-gray-500">系统使用 AI 模型进行诊断分析</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-primary-600 font-bold">4</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">查看结果</h4>
                    <p className="text-sm text-gray-500">查看诊断结论和脑区可视化标注</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h3 className="text-lg font-semibold text-gray-900">说明</h3>
            </div>
            <div className="card-body">
              <div className="text-sm text-gray-600 space-y-2">
                <p>• 本系统使用 AI 模型对 fMRI 影像进行辅助诊断</p>
                <p>• 诊断结果仅供参考，最终诊断需由专业医生确认</p>
                <p>• 支持的文件格式：.nii, .nii.gz, .dcm</p>
                <p>• 单文件大小限制：100MB</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiagnosisPage;
