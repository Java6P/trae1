import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DiagnosisResult, Patient } from '@/types';
import { diagnosisApi, patientApi } from '@/services/api';
import BrainVisualization from './BrainVisualization';

const DiagnosisResultPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [patient, setPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadResult(id);
    }
  }, [id]);

  const loadResult = async (resultId: string) => {
    setLoading(true);
    try {
      const response = await diagnosisApi.getById(resultId);
      if (response.success && response.data) {
        setResult(response.data);
        
        const patientResponse = await patientApi.getById(response.data.patientId);
        if (patientResponse.success && patientResponse.data) {
          setPatient(patientResponse.data);
        }
      }
    } catch (error) {
      console.error('加载诊断结果失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('zh-CN');
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return 'text-green-600 bg-green-100';
    if (confidence >= 0.6) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getConfidenceBarColor = (confidence: number) => {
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

  if (!result) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">诊断结果不存在</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => navigate('/results')}
            className="text-gray-500 hover:text-gray-700"
          >
            ← 返回
          </button>
          <h2 className="text-2xl font-bold text-gray-900">诊断结果详情</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold text-gray-900">诊断结论</h3>
          </div>
          <div className="card-body">
            <div className="text-center mb-6">
              <div className="inline-flex items-center px-4 py-2 rounded-full text-xl font-bold mb-4" style={{ backgroundColor: '#EFF6FF', color: '#1D4ED8' }}>
                🧠 {result.diagnosis}
              </div>
              <p className="text-sm text-gray-500">诊断代码: {result.diagnosisCode}</p>
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">置信度</span>
                <span className={`text-sm font-bold ${getConfidenceColor(result.confidence)} px-2 py-1 rounded`}>
                  {(result.confidence * 100).toFixed(0)}%
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${getConfidenceBarColor(result.confidence)}`}
                  style={{ width: `${result.confidence * 100}%` }}
                />
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-500">
                诊断时间: {formatDate(result.createdAt)}
              </p>
              <p className="text-xs text-gray-500">
                诊断ID: {result.id}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold text-gray-900">患者信息</h3>
          </div>
          <div className="card-body">
            {patient ? (
              <div className="flex items-start">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="text-primary-600 font-bold text-lg">
                    {patient.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">{patient.name}</h4>
                  <div className="mt-2 space-y-1 text-sm text-gray-600">
                    <p>
                      <span className="text-gray-400">性别: </span>
                      {patient.gender === 'male' ? '男' : patient.gender === 'female' ? '女' : '其他'}
                    </p>
                    <p>
                      <span className="text-gray-400">年龄: </span>
                      {patient.age}岁
                    </p>
                    <p>
                      <span className="text-gray-400">电话: </span>
                      {patient.phone || '未填写'}
                    </p>
                    <p>
                      <span className="text-gray-400">邮箱: </span>
                      {patient.email || '未填写'}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-gray-500">患者信息加载中...</p>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold text-gray-900">诊断建议</h3>
          </div>
          <div className="card-body">
            <ul className="space-y-3">
              {result.suggestions.map((suggestion, index) => (
                <li key={index} className="flex items-start">
                  <span className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0 text-xs font-bold text-primary-600">
                    {index + 1}
                  </span>
                  <span className="text-gray-700">{suggestion}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="card mb-6">
        <div className="card-header">
          <h3 className="text-lg font-semibold text-gray-900">脑区可视化分析</h3>
        </div>
        <div className="card-body">
          <BrainVisualization regions={result.brainRegions} />
        </div>
      </div>

      <div className="flex justify-end space-x-3">
        <button
          onClick={() => navigate('/diagnosis')}
          className="btn btn-secondary"
        >
          新的诊断
        </button>
        <button
          onClick={() => navigate('/results')}
          className="btn btn-primary"
        >
          查看历史记录
        </button>
      </div>
    </div>
  );
};

export default DiagnosisResultPage;
