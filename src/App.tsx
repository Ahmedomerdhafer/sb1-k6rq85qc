import { useState, useEffect } from 'react';
import { Cloud, CloudRain, Droplets, Calendar, MapPin, Wind } from 'lucide-react';
import HadramautMap from './components/HadramautMap';
import ForecastList from './components/ForecastList';
import { generateForecastData } from './utils/forecastData';
import type { WeatherForecast } from './types/weather';

function App() {
  const [forecasts, setForecasts] = useState<WeatherForecast[]>([]);
  const [selectedDay, setSelectedDay] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const data = generateForecastData();
    setForecasts(data);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <Cloud className="w-16 h-16 text-blue-600 animate-pulse mx-auto mb-4" />
          <p className="text-xl text-gray-700">جاري تحميل البيانات...</p>
        </div>
      </div>
    );
  }

  const currentForecast = forecasts[selectedDay];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-cyan-50" dir="rtl">
      <header className="bg-white shadow-lg border-b-4 border-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-blue-600 to-cyan-600 p-3 rounded-2xl shadow-lg">
                <CloudRain className="w-10 h-10 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">توقعات الأمطار في حضرموت</h1>
                <p className="text-gray-600 flex items-center gap-2 mt-1">
                  <MapPin className="w-4 h-4" />
                  محافظة حضرموت - اليمن
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">توقعات الثلاثين يوم القادمة</p>
              <p className="text-lg font-semibold text-blue-600 flex items-center gap-2 justify-end">
                <Calendar className="w-5 h-5" />
                30 يوم
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                  <MapPin className="w-7 h-7" />
                  خريطة توقعات الأمطار
                </h2>
                <p className="text-blue-100 mt-2">
                  {currentForecast.date} - اليوم {selectedDay + 1}
                </p>
              </div>
              <div className="p-6">
                <HadramautMap forecast={currentForecast} />
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Droplets className="w-6 h-6 text-blue-600" />
                تفاصيل اليوم المحدد
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-blue-50 rounded-xl p-4 border-2 border-blue-100">
                  <p className="text-sm text-gray-600 mb-1">نسبة احتمالية المطر</p>
                  <p className="text-2xl font-bold text-blue-600">{currentForecast.rainProbability}%</p>
                </div>
                <div className="bg-cyan-50 rounded-xl p-4 border-2 border-cyan-100">
                  <p className="text-sm text-gray-600 mb-1">كمية المطر المتوقعة</p>
                  <p className="text-2xl font-bold text-cyan-600">{currentForecast.rainfall} ملم</p>
                </div>
                <div className="bg-green-50 rounded-xl p-4 border-2 border-green-100">
                  <p className="text-sm text-gray-600 mb-1">درجة الحرارة</p>
                  <p className="text-2xl font-bold text-green-600">{currentForecast.temperature}°</p>
                </div>
                <div className="bg-orange-50 rounded-xl p-4 border-2 border-orange-100">
                  <p className="text-sm text-gray-600 mb-1 flex items-center gap-1">
                    <Wind className="w-4 h-4" />
                    سرعة الرياح
                  </p>
                  <p className="text-2xl font-bold text-orange-600">{currentForecast.windSpeed} كم/س</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <ForecastList
              forecasts={forecasts}
              selectedDay={selectedDay}
              onSelectDay={setSelectedDay}
            />
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-gray-600">
          <p>بيانات توقعات الأمطار التقديرية لمحافظة حضرموت</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
