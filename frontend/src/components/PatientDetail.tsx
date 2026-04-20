import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Patient, ImagingData, DiagnosisResult } from '@/types';
import { patientApi, imagingApi, diagnosisApi } from '@/services/api';

const PatientDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [patient, setPatient] = useState<Patient | null>(null);
  const [imagingData, setImagingData] = useState<ImagingData[]>([]);
  const [diagnosisResults, setDiagnosisResults] = useState<DiagnosisResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  useEffect(() => {
    if (id) {
      loadPatientData(id);
    }
  }, [id]);

  const loadPatientData = async (patientId: string) => {
    setLoading(true);
    try {
      const [patientRes, imagingRes, diagnosisRes] = await Promise.all([
        patientApi.getById(patientId),
        imagingApi.getAll(patientId),
        diagnosisApi.getAll(patientId)
      ]);

      if (patientRes.success && patientRes.data) {
        setPatient(patientRes.data);
      }
      if (imagingRes.success && imagingRes.data) {
        setImagingData(imagingRes.data);
      }
      if (diagnosisRes.success && diagnosisRes.data) {
        setDiagnosisResults(diagnosisRes.data);
      }
    } catch (error) {
      console.error('加载患者数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile || !id) return;
    
    setUploading(true);
    try {
      const response = await imagingApi.upload(id, selectedFile);
      if (response.success) {
        setSelectedFile(null);
        loadPatientData(id);
      }
    } catch (error) {
      console.error('上传文件失败:', error);
    } finally {
      setUploading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('zh-CN');
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  const getGenderLabel = (gender: string) => {
    switch (gender) {
      case 'male': return '男';
      case 'female': return '女';
      case 'other': return '其他';
      default: return gender;
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return 'bg-green-500';
    if (confidence >= 0.6) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">加载中...</div>
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">患者不存在</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => navigate('/')}
            className="text-gray-500 hover:text-gray-700"
          >
            ← 返回
          </button>
          <h2 className="text-2xl font-bold text-gray-900">患者详情</h2>
        </div>
        <button
          onClick={() => navigate(`/patients/${id}/edit`)}
          className="btn btn-secondary"
        >
          编辑信息
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="card">
            <div className="card-header">
              <h3 className="text-lg font-semibold text-gray-900">基本信息</h3>
            </div>
            <div className="card-body">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-primary-600 font-bold text-2xl">
                    {patient.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900">{patient.name}</h4>
                  <p className="text-gray-500">ID: {patient.id}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-500">性别</span>
                  <span className="font-medium">{getGenderLabel(patient.gender)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">年龄</span>
                  <span className="font-medium">{patient.age} 岁</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">电话</span>
                  <span className="font-medium">{patient.phone || '-'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">邮箱</span>
                  <span className="font-medium">{patient.email || '-'}</span>
                </div>
                <div className="pt-3 border-t border-gray-100">
                  <span className="text-gray-500 block mb-2">病史记录</span>
                  <p className="text-sm text-gray-700">{patient.medicalHistory || '暂无记录'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <div className="card-header flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">影像数据</h3>
              <span className="badge badge-blue">{imagingData.length} 个文件</span>
            </div>
            <div className="card-body">
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <input
                    type="file"
                    accept=".nii,.nii.gz,.dcm,.jpg,.png"
                    onChange={handleFileChange}
                    className="flex-1"
                  />
                  <button
                    onClick={handleUpload}
                    disabled={!selectedFile || uploading}
                    className="btn btn-primary"
                  >
                    {uploading ? '上传中...' : '上传'}
                  </button>
                </div>
                {selectedFile && (
                  <p className="mt-2 text-sm text-gray-500">
                    已选择: {selectedFile.name} ({formatFileSize(selectedFile.size)})
                  </p>
                )}
              </div>

              {imagingData.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  暂无影像数据，请上传
                </div>
              ) : (
                <div className="space-y-3">
                  {imagingData.map((data) => (
                    <div
                      key={data.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                          <span className="text-primary-600 text-xl">📁</span>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{data.fileName}</h4>
                          <p className="text-sm text-gray-500">
                            {formatFileSize(data.fileSize)} · 上传于 {formatDate(data.uploadDate)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="badge badge-green">{data.fileType}</span>
                        <button
                          onClick={() => {
                            if (window.confirm('确定要删除此文件吗？')) {
                              imagingApi.delete(data.id).then(() => {
                                loadPatientData(id!);
                              });
                            }
                          }}
                          className="text-red-500 hover:text-red-700 text-sm"
                        >
                          删除
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="card">
            <div className="card-header flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">历史诊断记录</h3>
              <span className="badge badge-blue">{diagnosisResults.length} 条记录</span>
            </div>
            <div className="card-body">
              {diagnosisResults.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  暂无诊断记录
                </div>
              ) : (
                <div className="space-y-3">
                  {diagnosisResults.map((result) => (
                    <div
                      key={result.id}
                      className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                      onClick={() => navigate(`/results/${result.id}`)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-gray-900">{result.diagnosis}</h4>
                          <p className="text-sm text-gray-500">
                            诊断日期: {formatDate(result.createdAt)} · 诊断代码: {result.diagnosisCode}
                          </p>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <p className="text-sm text-gray-500">置信度</p>
                            <div className="flex items-center">
                              <div className="w-24 h-2 bg-gray-200 rounded-full mr-2">
                                <div
                                  className={`h-full rounded-full ${getConfidenceColor(result.confidence)}`}
                                  style={{ width: `${result.confidence * 100}%` }}
                                />
                              </div>
                              <span className="font-medium text-gray-900">
                                {(result.confidence * 100).toFixed(0)}%
                              </span>
                            </div>
                          </div>
                          <span className="text-gray-400">→</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDetail;
