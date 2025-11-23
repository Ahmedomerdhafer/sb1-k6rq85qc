import { Cloud, CloudRain, CloudDrizzle, Sun } from 'lucide-react';
import type { WeatherForecast } from '../types/weather';

interface ForecastListProps {
  forecasts: WeatherForecast[];
  selectedDay: number;
  onSelectDay: (day: number) => void;
}

function getWeatherIcon(probability: number) {
  if (probability < 20) return Sun;
  if (probability < 40) return Cloud;
  if (probability < 70) return CloudDrizzle;
  return CloudRain;
}

function getWeatherColor(probability: number): string {
  if (probability < 20) return 'text-yellow-500';
  if (probability < 40) return 'text-gray-400';
  if (probability < 70) return 'text-blue-400';
  return 'text-blue-600';
}

export default function ForecastList({ forecasts, selectedDay, onSelectDay }: ForecastListProps) {
  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="bg-gradient-to-r from-cyan-600 to-blue-600 p-6">
        <h2 className="text-xl font-bold text-white">توقعات الثلاثين يوماً</h2>
        <p className="text-cyan-100 text-sm mt-1">اضغط على أي يوم لعرض التفاصيل</p>
      </div>

      <div className="overflow-y-auto max-h-[700px] divide-y divide-gray-100">
        {forecasts.map((forecast, index) => {
          const Icon = getWeatherIcon(forecast.rainProbability);
          const iconColor = getWeatherColor(forecast.rainProbability);
          const isSelected = selectedDay === index;

          return (
            <button
              key={index}
              onClick={() => onSelectDay(index)}
              className={`w-full px-6 py-4 hover:bg-blue-50 transition-colors duration-200 text-right ${
                isSelected ? 'bg-blue-100 border-r-4 border-blue-600' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`font-bold ${isSelected ? 'text-blue-700' : 'text-gray-900'}`}>
                      اليوم {forecast.day}
                    </span>
                    {isSelected && (
                      <span className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full">
                        المحدد
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{forecast.date}</p>
                  <div className="mt-2 flex items-center gap-3 text-sm">
                    <span className="text-blue-700 font-semibold">
                      {forecast.rainProbability}%
                    </span>
                    <span className="text-gray-500">•</span>
                    <span className="text-cyan-700 font-semibold">
                      {forecast.rainfall} ملم
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <Icon className={`w-8 h-8 ${iconColor}`} />
                  <span className="text-lg font-bold text-gray-700">
                    {forecast.temperature}°
                  </span>
                </div>
              </div>

              <div className="mt-3 w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isSelected
                      ? 'bg-gradient-to-r from-blue-500 to-blue-700'
                      : 'bg-gradient-to-r from-blue-300 to-blue-500'
                  }`}
                  style={{ width: `${forecast.rainProbability}%` }}
                ></div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
