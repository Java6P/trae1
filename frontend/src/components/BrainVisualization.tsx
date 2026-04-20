import React from 'react';
import { BrainRegion } from '@/types';

interface BrainVisualizationProps {
  regions: BrainRegion[];
}

const BrainVisualization: React.FC<BrainVisualizationProps> = ({ regions }) => {
  const getAbnormalityColor = (abnormality: string) => {
    switch (abnormality) {
      case 'normal': return '#10B981';
      case 'mild': return '#F59E0B';
      case 'moderate': return '#F97316';
      case 'severe': return '#EF4444';
      default: return '#9CA3AF';
    }
  };

  const getAbnormalityLabel = (abnormality: string) => {
    switch (abnormality) {
      case 'normal': return '正常';
      case 'mild': return '轻度异常';
      case 'moderate': return '中度异常';
      case 'severe': return '重度异常';
      default: return '未知';
    }
  };

  const getAbnormalityBadgeClass = (abnormality: string) => {
    switch (abnormality) {
      case 'normal': return 'badge badge-green';
      case 'mild': return 'badge badge-yellow';
      case 'moderate': return 'badge badge-orange';
      case 'severe': return 'badge badge-red';
      default: return 'badge';
    }
  };

  const normalizedX = (x: number) => {
    return 50 + (x / 60) * 40;
  };

  const normalizedY = (y: number) => {
    return 50 - (y / 80) * 40;
  };

  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="card-header">
            <h4 className="text-lg font-semibold text-gray-900">脑区可视化</h4>
          </div>
          <div className="card-body">
            <div className="relative">
              <svg viewBox="0 0 200 200" className="w-full max-w-md mx-auto">
                <defs>
                  <radialGradient id="brainGradient" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#F3F4F6" />
                    <stop offset="100%" stopColor="#E5E7EB" />
                  </radialGradient>
                </defs>

                <ellipse
                  cx="100"
                  cy="100"
                  rx="80"
                  ry="70"
                  fill="url(#brainGradient)"
                  stroke="#9CA3AF"
                  strokeWidth="2"
                />

                <path
                  d="M40 80 Q60 60 100 70 Q140 60 160 80"
                  fill="none"
                  stroke="#D1D5DB"
                  strokeWidth="1"
                  strokeDasharray="4,4"
                />
                <path
                  d="M40 100 Q60 80 100 90 Q140 80 160 100"
                  fill="none"
                  stroke="#D1D5DB"
                  strokeWidth="1"
                  strokeDasharray="4,4"
                />
                <path
                  d="M40 120 Q60 100 100 110 Q140 100 160 120"
                  fill="none"
                  stroke="#D1D5DB"
                  strokeWidth="1"
                  strokeDasharray="4,4"
                />

                {regions.map((region, index) => {
                  const x = normalizedX(region.coordinates.x);
                  const y = normalizedY(region.coordinates.y);
                  const color = getAbnormalityColor(region.abnormality);
                  const radius = region.abnormality === 'normal' ? 8 : region.abnormality === 'mild' ? 10 : region.abnormality === 'moderate' ? 12 : 14;

                  return (
                    <g key={region.id || index}>
                      <circle
                        cx={x * 2}
                        cy={y * 2}
                        r={radius + 4}
                        fill={color}
                        opacity="0.3"
                      >
                        <animate
                          attributeName="r"
                          values={`${radius + 2};${radius + 8};${radius + 2}`}
                          dur="2s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          values="0.3;0.1;0.3"
                          dur="2s"
                          repeatCount="indefinite"
                        />
                      </circle>
                      <circle
                        cx={x * 2}
                        cy={y * 2}
                        r={radius}
                        fill={color}
                        stroke="white"
                        strokeWidth="2"
                      />
                      <circle
                        cx={x * 2}
                        cy={y * 2}
                        r={radius - 3}
                        fill="white"
                        opacity="0.3"
                      />
                    </g>
                  );
                })}
              </svg>

              <div className="mt-4 flex justify-center space-x-4 text-xs">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-green-500 mr-2" />
                  <span className="text-gray-600">正常</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2" />
                  <span className="text-gray-600">轻度异常</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-orange-500 mr-2" />
                  <span className="text-gray-600">中度异常</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-red-500 mr-2" />
                  <span className="text-gray-600">重度异常</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h4 className="text-lg font-semibold text-gray-900">脑区详情</h4>
          </div>
          <div className="card-body">
            <div className="space-y-4">
              {regions.map((region, index) => (
                <div
                  key={region.id || index}
                  className="p-4 bg-gray-50 rounded-lg border-l-4"
                  style={{
                    borderLeftColor: getAbnormalityColor(region.abnormality)
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <h5 className="font-medium text-gray-900">{region.name}</h5>
                      <span className="text-xs text-gray-500">({region.nameEn})</span>
                    </div>
                    <span className={getAbnormalityBadgeClass(region.abnormality)}>
                      {getAbnormalityLabel(region.abnormality)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{region.description}</p>
                  <div className="flex items-center text-xs text-gray-500">
                    <span>坐标: </span>
                    <span className="ml-1 font-mono">
                      ({region.coordinates.x}, {region.coordinates.y}, {region.coordinates.z})
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrainVisualization;
