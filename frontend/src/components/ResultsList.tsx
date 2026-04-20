import React, { useState, useEffect } from 'react';
import { DiagnosisResult, Patient } from '@/types';
import { diagnosisApi, patientApi } from '@/services/api';
import { useNavigate } from 'react-router-dom';

const ResultsList: React.FC = () => {
  const navigate = useNavigate();
  
  const [results, setResults] = useState<DiagnosisResult[]>([]);
  const [patients, setPatients] = useState<Map<string, Patient>>(new Map());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const response = await diagnosisApi.getAll();
      if (response.success && response.data) {
        const resultsData = response.data;
        setResults(resultsData);

        const patientIds = [...new Set(resultsData.map(r => r.patientId))];
        const patientMap = new Map<string, Patient>();

        for (const id of patientIds) {
          try {
            const patientResponse = await patientApi.getById(id);
            if (patientResponse.success && patientResponse.data) {
              patientMap.set(id, patientResponse.data);
            }
          } catch (error) {
            console.error(`加载患者 ${id} 信息失败:`, error);
          }
        }

        setPatients(patientMap);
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
    if (confidence >= 0.8) return 'bg-green-500';
    if (confidence >= 0.6) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getConfidenceTextColor = (confidence: number) => {
    if (confidence >= 0.8) return 'text-green-600';
    if (confidence >= 0.6) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">加载中...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">诊断结果</h2>
          <p className="text-gray-500 mt-1">查看历史诊断记录</p>
        </div>
        <button
          onClick={() => navigate('/diagnosis')}
          className="btn btn-primary"
        >
          + 新的诊断
        </button>
      </div>

      {results.length === 0 ? (
        <div className="card">
          <div className="card-body text-center py-16">
            <div className="text-6xl mb-4">📋</div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">暂无诊断记录</h3>
            <p className="text-gray-500 mb-6">
              开始一个新的诊断以查看结果
            </p>
            <button
              onClick={() => navigate('/diagnosis')}
              className="btn btn-primary"
            >
              开始新的诊断
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {results.map((result) => {
            const patient = patients.get(result.patientId);
            
            return (
              <div
                key={result.id}
                className="card hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => navigate(`/results/${result.id}`)}
              >
                <div className="card-body">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-primary-600 text-xl">🧠</span>
                      </div>
                      <div>
                        <div className="flex items-center space-x-3 mb-1">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {result.diagnosis}
                          </h3>
                          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                            {result.diagnosisCode}
                          </span>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          {patient && (
                            <span className="flex items-center">
                              <span className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center mr-1 text-xs">
                                👤
                              </span>
                              {patient.name} ({patient.age}岁)
                            </span>
                          )}
                          <span className="flex items-center">
                            <span className="mr-1">📅</span>
                            {formatDate(result.createdAt)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-6">
                      <div className="text-right">
                        <p className="text-xs text-gray-500 mb-1">置信度</p>
                        <div className="flex items-center justify-end">
                          <div className="w-24 h-2 bg-gray-200 rounded-full mr-2">
                            <div
                              className={`h-full rounded-full ${getConfidenceColor(result.confidence)}`}
                              style={{ width: `${result.confidence * 100}%` }}
                            />
                          </div>
                          <span className={`font-bold ${getConfidenceTextColor(result.confidence)}`}>
                            {(result.confidence * 100).toFixed(0)}%
                          </span>
                        </div>
                      </div>

                      <div className="text-gray-400">
                        →
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ResultsList;
