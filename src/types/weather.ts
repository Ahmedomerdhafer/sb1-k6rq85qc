export interface WeatherForecast {
  date: string;
  day: number;
  rainProbability: number;
  rainfall: number;
  temperature: number;
  windSpeed: number;
  regions: RegionForecast[];
}

export interface RegionForecast {
  name: string;
  coordinates: [number, number];
  rainProbability: number;
  rainfall: number;
}
