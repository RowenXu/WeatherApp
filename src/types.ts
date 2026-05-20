/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SourceForecast {
  sourceId: string;
  sourceName: string;
  temperature: number;
  condition: "sunny" | "cloudy" | "rainy" | "windy" | "snowy" | "thundery";
  conditionText: string;
  humidity: number; // in %
  windSpeed: number; // in km/h
  rainProbability: number; // in %
  uvIndex: number;
  pressure: number; // in hPa
}

export interface DayForecast {
  day: string; // e.g., "周一", "周二"
  temperatureMin: number;
  temperatureMax: number;
  condition: "sunny" | "cloudy" | "rainy" | "windy" | "snowy" | "thundery";
  conditionText: string;
}

export interface CityWeatherData {
  cityId: string;
  cityName: string;
  currentTemp: number;
  sources: SourceForecast[];
  forecast5Days: DayForecast[];
}

export interface AIFusionAnalysis {
  confidence: number; // 0-100 indicating AI confidence
  consensusTemp: number; // Suggested final consensus temp
  consensusCondition: "sunny" | "cloudy" | "rainy" | "windy" | "snowy" | "thundery";
  consensusText: string; // Dynamic description e.g., "雷阵雨伴狂风"
  smartSummary: string; // Detailed weather analysis
  discrepancyReport: string; // Why the meteorological stations differ (e.g., ECMWF accounts for low-pressure trough, domestic NMC anticipates late system)
  lifestyleIndex: {
    dressing: string; // 穿衣
    umbrella: "essential" | "optional" | "unnecessary"; // 雨伞建议
    umbrellaText: string;
    outdoorActivity: string; // 户外活动指数
    healthAlert: string; // 健康预警 (UV, Pollen, PM2.5 etc.)
    uvWarning: string; // 紫外线防晒提醒
  };
  hourlyTrends: {
    time: string; // "09:00", "12:00", etc.
    temp: number;
    rainProb: number;
  }[];
}
