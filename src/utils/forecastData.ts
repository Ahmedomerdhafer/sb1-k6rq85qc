import type { WeatherForecast, RegionForecast } from '../types/weather';

const regions = [
  { name: 'المكلا', coordinates: [49.1243, 14.5425] as [number, number] },
  { name: 'سيئون', coordinates: [48.7875, 15.9551] as [number, number] },
  { name: 'تريم', coordinates: [48.9833, 16.0500] as [number, number] },
  { name: 'الشحر', coordinates: [49.6062, 14.7600] as [number, number] },
  { name: 'غيل باوزير', coordinates: [49.3667, 14.7833] as [number, number] },
  { name: 'شبام', coordinates: [48.6333, 15.9167] as [number, number] },
];

const arabicMonths = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'جوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
];

function getRandomRainfall(probability: number): number {
  if (probability < 20) return Math.random() * 2;
  if (probability < 40) return 2 + Math.random() * 5;
  if (probability < 60) return 5 + Math.random() * 10;
  if (probability < 80) return 10 + Math.random() * 15;
  return 15 + Math.random() * 25;
}

export function generateForecastData(): WeatherForecast[] {
  const forecasts: WeatherForecast[] = [];
  const today = new Date();

  for (let i = 0; i < 30; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);

    const dayOfMonth = date.getDate();
    const month = arabicMonths[date.getMonth()];
    const year = date.getFullYear();

    const baseRainProbability = 20 + Math.random() * 60;
    const baseRainfall = getRandomRainfall(baseRainProbability);
    const temperature = 28 + Math.random() * 10;
    const windSpeed = 10 + Math.random() * 20;

    const regionForecasts: RegionForecast[] = regions.map(region => {
      const variation = (Math.random() - 0.5) * 30;
      const rainProbability = Math.max(0, Math.min(100, baseRainProbability + variation));
      const rainfall = Math.max(0, baseRainfall + (Math.random() - 0.5) * 5);

      return {
        name: region.name,
        coordinates: region.coordinates,
        rainProbability: Math.round(rainProbability),
        rainfall: Math.round(rainfall * 10) / 10,
      };
    });

    const avgRainProbability = Math.round(
      regionForecasts.reduce((sum, r) => sum + r.rainProbability, 0) / regionForecasts.length
    );
    const avgRainfall = Math.round(
      (regionForecasts.reduce((sum, r) => sum + r.rainfall, 0) / regionForecasts.length) * 10
    ) / 10;

    forecasts.push({
      date: `${dayOfMonth} ${month} ${year}`,
      day: i + 1,
      rainProbability: avgRainProbability,
      rainfall: avgRainfall,
      temperature: Math.round(temperature),
      windSpeed: Math.round(windSpeed),
      regions: regionForecasts,
    });
  }

  return forecasts;
}
