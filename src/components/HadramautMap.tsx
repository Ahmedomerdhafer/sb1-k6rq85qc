import { MapPin, Cloud, CloudRain, CloudDrizzle } from 'lucide-react';
import type { WeatherForecast } from '../types/weather';

interface HadramautMapProps {
  forecast: WeatherForecast;
}

function getRainIcon(probability: number) {
  if (probability < 30) return Cloud;
  if (probability < 60) return CloudDrizzle;
  return CloudRain;
}

function getRainColor(probability: number): string {
  if (probability < 20) return 'text-gray-400';
  if (probability < 40) return 'text-blue-300';
  if (probability < 60) return 'text-blue-500';
  if (probability < 80) return 'text-blue-700';
  return 'text-blue-900';
}

function getBackgroundColor(probability: number): string {
  if (probability < 20) return 'bg-gray-50';
  if (probability < 40) return 'bg-blue-50';
  if (probability < 60) return 'bg-blue-100';
  if (probability < 80) return 'bg-blue-200';
  return 'bg-blue-300';
}

export default function HadramautMap({ forecast }: HadramautMapProps) {
  return (
    <div className="relative">
      <div className="bg-gradient-to-br from-amber-50 to-yellow-100 rounded-xl p-8 border-2 border-amber-200 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 800 600">
            <path
              d="M 100 300 Q 200 250 300 280 T 500 300 Q 600 320 700 290"
              stroke="#D97706"
              strokeWidth="2"
              fill="none"
              opacity="0.3"
            />
            <path
              d="M 150 350 Q 250 330 350 360 T 550 350 Q 650 370 720 340"
              stroke="#D97706"
              strokeWidth="2"
              fill="none"
              opacity="0.3"
            />
          </svg>
        </div>

        <div className="relative">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">المدن الرئيسية في حضرموت</h3>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-900"></div>
                  <span>عالية</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span>متوسطة</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-200"></div>
                  <span>منخفضة</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {forecast.regions.map((region) => {
              const Icon = getRainIcon(region.rainProbability);
              const textColor = getRainColor(region.rainProbability);
              const bgColor = getBackgroundColor(region.rainProbability);

              return (
                <div
                  key={region.name}
                  className={`${bgColor} rounded-xl p-4 border-2 border-blue-200 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-red-600" />
                      <h4 className="font-bold text-gray-900">{region.name}</h4>
                    </div>
                    <Icon className={`w-6 h-6 ${textColor}`} />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">احتمالية المطر:</span>
                      <span className={`text-lg font-bold ${textColor}`}>
                        {region.rainProbability}%
                      </span>
                    </div>

                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-blue-400 to-blue-600 h-full rounded-full transition-all duration-500"
                        style={{ width: `${region.rainProbability}%` }}
                      ></div>
                    </div>

                    <div className="flex justify-between items-center pt-1">
                      <span className="text-sm text-gray-600">كمية المطر:</span>
                      <span className="text-md font-semibold text-cyan-700">
                        {region.rainfall} ملم
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 bg-white bg-opacity-70 rounded-xl p-4 border border-blue-200">
            <p className="text-sm text-gray-700 text-center">
              التوقعات تشمل المناطق الرئيسية في محافظة حضرموت بناءً على النماذج الجوية التنبؤية
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
