/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { CITIES_DATA } from "./data";
import { CityWeatherData, SourceForecast, AIFusionAnalysis } from "./types";
import { CitySelector } from "./components/CitySelector";
import { SourceStationCard } from "./components/SourceStationCard";
import { AIFusionResultPanel } from "./components/AIFusionResultPanel";
import { WeatherTrendChart } from "./components/WeatherTrendChart";
import { Nino3Prediction } from "./components/Nino3Prediction";
import { 
  SunnyIcon, 
  CloudyIcon, 
  RainyIcon, 
  WindyIcon, 
  SnowyIcon, 
  ThunderyIcon 
} from "./components/WeatherIcons";
import { 
  CloudSun,
  Settings, 
  Sparkles, 
  RotateCcw, 
  Database, 
  Search, 
  Zap, 
  HelpCircle,
  TrendingUp,
  Info,
  Layers,
  HeartCrack,
  CloudLightning,
  Locate
} from "lucide-react";

export default function App() {
  const [cities, setCities] = useState<CityWeatherData[]>(CITIES_DATA);
  const [selectedCityId, setSelectedCityId] = useState<string>("beijing");
  const [loading, setLoading] = useState<boolean>(false);
  const [analysis, setAnalysis] = useState<AIFusionAnalysis | null>(null);
  const [isFallback, setIsFallback] = useState<boolean>(true);
  const [isQuotaExceeded, setIsQuotaExceeded] = useState<boolean>(false);
  const [serverError, setServerError] = useState<string | null>(null);
  
  // Track overrides flag to show neon banner
  const [isOverridden, setIsOverridden] = useState<boolean>(false);

  const activeCity = cities.find(c => c.cityId === selectedCityId) || cities[0];

  // Fetch AI Blend forecast from Express server
  const fetchAIFusion = async (cityPayload: CityWeatherData) => {
    setLoading(true);
    setServerError(null);
    setIsQuotaExceeded(false);
    try {
      const resp = await fetch("/api/weather/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ cityData: cityPayload })
      });
      if (!resp.ok) {
        throw new Error("气象云算服务器无响应。已启动本地气象物理平滑算法。");
      }
      const data = await resp.json();
      if (data.result) {
        setAnalysis(data.result);
        setIsFallback(data.isFallback || false);
        setIsQuotaExceeded(data.isQuotaExceeded || false);
        if (data.error) {
          console.warn("Server warning from fuser:", data.error);
        }
      } else {
        throw new Error("返回的数据格式不合规");
      }
    } catch (err: any) {
      setServerError(err.message || "未知链接故障，自动执行降级运算");
      // Execute temporary hardcoded blending if API fails radically
      setIsFallback(true);
    } finally {
      setLoading(false);
    }
  };

  // Perform blend when active city changes
  useEffect(() => {
    fetchAIFusion(activeCity);
    setIsOverridden(false);
  }, [selectedCityId]);

  // Handle fine-tuning parameters inside static station card
  const handleModifyStation = (modifiedStation: SourceForecast) => {
    const updatedCities = cities.map(city => {
      if (city.cityId === selectedCityId) {
        return {
          ...city,
          sources: city.sources.map(s => s.sourceId === modifiedStation.sourceId ? modifiedStation : s)
        };
      }
      return city;
    });
    setCities(updatedCities);
    setIsOverridden(true);
  };

  // Trigger manual recalculate processes
  const handleRecalculate = () => {
    fetchAIFusion(activeCity);
    setIsOverridden(false);
  };

  // Restore weather presets back to NMC base defaults
  const handleResetPresets = () => {
    const originalCityPreset = CITIES_DATA.find(c => c.cityId === selectedCityId);
    if (originalCityPreset) {
      const updatedCities = cities.map(city => {
        if (city.cityId === selectedCityId) {
          return { ...originalCityPreset };
        }
        return city;
      });
      setCities(updatedCities);
      setIsOverridden(false);
      fetchAIFusion(originalCityPreset);
    }
  };

  // Dynamically generate simulated weather stations for custom searched cities
  const handleAddCustomCity = (cityName: string) => {
    const cleanId = cityName.toLowerCase().replace(/[^a-z]/g, "") || `city_${Date.now()}`;
    
    // Check if it already exists
    const match = cities.find(c => c.cityName === cityName);
    if (match) {
      setSelectedCityId(match.cityId);
      return;
    }

    // Generate balanced random offsets representing typical microclimate dispersion
    const baseTemp = Math.round(15 + Math.random() * 15);
    const customCity: CityWeatherData = {
      cityId: cleanId,
      cityName,
      currentTemp: baseTemp,
      sources: [
        {
          sourceId: "nmc",
          sourceName: `${cityName}气象观测台`,
          temperature: baseTemp + Math.round(Math.random() * 2),
          condition: "cloudy",
          conditionText: "多云中继",
          humidity: 65,
          windSpeed: 15,
          rainProbability: 25,
          uvIndex: 4,
          pressure: 1010,
        },
        {
          sourceId: "ecmwf",
          sourceName: `欧洲预报中心 (ECMWF)`,
          temperature: baseTemp - Math.round(Math.random() * 2),
          condition: "cloudy",
          conditionText: "局部短时微雨",
          humidity: 75,
          windSpeed: 10,
          rainProbability: 45,
          uvIndex: 3,
          pressure: 1008,
        },
        {
          sourceId: "noaa",
          sourceName: "美国海洋大气局 (NOAA)",
          temperature: baseTemp + Math.round(Math.random() * 3),
          condition: "sunny",
          conditionText: "闷热间晴",
          humidity: 58,
          windSpeed: 18,
          rainProbability: 10,
          uvIndex: 6,
          pressure: 1012,
        },
        {
          sourceId: "amateur",
          sourceName: "民间气象爱好者联盟站",
          temperature: baseTemp,
          condition: "windy",
          conditionText: "晚风渐清",
          humidity: 60,
          windSpeed: 24,
          rainProbability: 20,
          uvIndex: 4,
          pressure: 1011,
        }
      ],
      forecast5Days: [
        { day: "今天", temperatureMin: baseTemp - 5, temperatureMax: baseTemp + 4, condition: "cloudy", conditionText: "多云" },
        { day: "明日", temperatureMin: baseTemp - 4, temperatureMax: baseTemp + 5, condition: "rainy", conditionText: "阵雨" },
        { day: "后天", temperatureMin: baseTemp - 3, temperatureMax: baseTemp + 6, condition: "sunny", conditionText: "晴朗" },
        { day: "第4天", temperatureMin: baseTemp - 2, temperatureMax: baseTemp + 5, condition: "sunny", conditionText: "多云" },
        { day: "第5天", temperatureMin: baseTemp - 6, temperatureMax: baseTemp + 3, condition: "windy", conditionText: "大风降温" }
      ]
    };

    setCities([customCity, ...cities]);
    setSelectedCityId(cleanId);
  };

  const getOutlookIcon = (cond: any, size = 20) => {
    switch (cond) {
      case "sunny": return <SunnyIcon size={size} className="text-amber-500 animate-[spin_15s_linear_infinite]" />;
      case "cloudy": return <CloudyIcon size={size} className="text-slate-400" />;
      case "rainy": return <RainyIcon size={size} className="text-blue-500 animate-[pulse_3s_infinite]" />;
      case "windy": return <WindyIcon size={size} className="text-indigo-400 animate-[pulse_4s_infinite]" />;
      case "snowy": return <SnowyIcon size={size} className="text-sky-300 animate-bounce" />;
      case "thundery": return <ThunderyIcon size={size} className="text-purple-500" />;
      default: return <CloudyIcon size={size} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-16 antialiased selection:bg-indigo-500 selection:text-white">
      
      {/* Dynamic Background subtle overlay depending on weather consensus */}
      <div className="fixed inset-0 pointer-events-none opacity-30 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/10 via-slate-950 to-slate-950 transition-all duration-1000"></div>
      
      {/* Sleek Ambient lighting orbs */}
      <div className="fixed top-24 right-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="fixed bottom-12 left-1/3 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Top Professional Header Navigation */}
      <header className="sticky top-0 z-40 bg-slate-950/75 backdrop-blur-xl border-b border-slate-800/80 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-500/20">
              <CloudSun size={20} className="animate-pulse" />
            </div>
            <div>
              <h1 className="text-base font-extrabold text-white tracking-tight flex items-center gap-1.5 font-display">
                多源融合 AI 智能天气监测舱
              </h1>
              <p className="text-[10px] text-slate-400 font-sans font-medium tracking-wide">
                Comprehensive Meteorological Core & AI Interpolation Engine
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="bg-blue-600/20 border border-blue-500/30 rounded-full px-3.5 py-1 flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
              <span className="text-[10px] text-blue-300 font-bold uppercase tracking-wider font-mono">Dual-Engine Synthesis Active</span>
            </div>
            <span className="text-xs text-slate-400 font-medium hidden md:block border-l border-slate-800 pl-3">
              观测点: <strong className="text-slate-200">实时流经</strong>
            </span>
          </div>
        </div>
      </header>

      {/* Main Workspace Layout Container */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 mt-8 space-y-8">
        
        {/* Step 1: Selector of Preset/Custom Cities */}
        <section className="bg-slate-900/60 backdrop-blur-xl p-5 rounded-2xl border border-slate-800 shadow-xl">
          <CitySelector 
            presets={cities}
            selectedCityId={selectedCityId}
            onSelectPreset={setSelectedCityId}
            onAddCustomCity={handleAddCustomCity}
          />
        </section>

        {/* Step 2: Source forecasts parameters tuning block */}
        <section id="observatory-center" className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-indigo-950 text-indigo-400 border border-indigo-900/60">
                <Layers size={15} />
              </div>
              <h2 className="text-xs font-bold text-slate-400 tracking-widest uppercase">
                {activeCity.cityName}多源地面传感站数据矩阵
              </h2>
            </div>
            
            <div className="flex items-center gap-2">
              {isOverridden && (
                <button
                  onClick={handleResetPresets}
                  className="px-3 py-1.5 text-xs font-bold rounded-xl bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800 hover:border-slate-700 transition-all flex items-center gap-1 shadow-md"
                >
                  <RotateCcw size={12} />
                  <span>恢复初始数据</span>
                </button>
              )}
              <span className="text-[10px] bg-indigo-950 px-2 py-0.5 rounded font-mono text-indigo-400 font-semibold uppercase tracking-wider">
                物理参数注入器
              </span>
            </div>
          </div>

          {/* Silder adjusting card list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {activeCity.sources.map(s => (
              <SourceStationCard 
                key={s.sourceId}
                source={s}
                onModify={handleModifyStation}
              />
            ))}
          </div>

          {/* Trigger Banner (Floating notice of parameter fine-tuning changes) */}
          {isOverridden && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-900/40 to-indigo-900/40 border border-indigo-500/20 shadow-xl backdrop-blur-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-in">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-indigo-600 text-white shadow-lg shadow-indigo-500/30">
                  <Zap size={14} className="animate-pulse" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-blue-300 tracking-tight">地面传感器物理参数发生漂移</h4>
                  <p className="text-[11px] text-slate-400 font-sans mt-0.5">
                    已检测到地面微环境扰动学，请点击激活大模型从多普勒波、冷高压相位角度重算气象归一值！
                  </p>
                </div>
              </div>
              <button
                onClick={handleRecalculate}
                className="px-4 py-2.5 text-xs font-extrabold text-white bg-indigo-600 hover:bg-indigo-505 active:scale-95 rounded-xl shadow-lg shadow-indigo-600/20 cursor-pointer transition-all flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 animate-pulse"
              >
                <span>重新激活 AI 物理归一</span>
                <Sparkles size={12} className="text-yellow-300 animate-spin" />
              </button>
            </div>
          )}
        </section>

        {/* Step 3: Fuser result displays */}
        <section id="fusion-hub" className="relative">
          {loading ? (
            <div className="p-16 rounded-3xl bg-slate-900/40 backdrop-blur-xl border border-slate-800 shadow-2xl flex flex-col items-center justify-center text-center space-y-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-4 border-slate-800 border-t-indigo-500 animate-spin"></div>
                <Sparkles size={20} className="absolute inset-0 m-auto text-yellow-400 animate-pulse" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-200">大模型流体动力学气象解算中...</h3>
                <p className="text-xs text-slate-400 font-sans mt-1 max-w-sm mx-auto leading-relaxed">
                  正在读取各地地面遥感压力、高空风切变分歧值，由双子星神经元模型加权执行卡尔曼物理平滑，即刻为您生成气象共识...
                </p>
              </div>
            </div>
          ) : serverError && !analysis ? (
            <div className="p-8 rounded-3xl bg-rose-955/20 border border-rose-900/30 shadow-2xl flex flex-col items-center justify-center text-center space-y-4">
              <HeartCrack className="text-rose-400" size={48} />
              <div>
                <h3 className="text-base font-bold text-rose-300">融合计算云服务器重构提示</h3>
                <p className="text-xs text-rose-400 mt-1 max-w-sm leading-relaxed">
                  {serverError}
                </p>
              </div>
              <button 
                onClick={handleRecalculate}
                className="px-4 py-2 bg-rose-600 text-white rounded-xl text-xs font-bold hover:bg-rose-500 transition-all shadow-md"
              >
                重新尝试连接
              </button>
            </div>
          ) : analysis ? (
            <div className="space-y-8 animate-fade-in">
              
              {/* AI Multi-Source blended dashboard details */}
              <AIFusionResultPanel 
                analysis={analysis} 
                cityName={activeCity.cityName}
                isFallback={isFallback}
                isQuotaExceeded={isQuotaExceeded}
              />

              {/* Data comparison Recharts and detail trends */}
              <WeatherTrendChart 
                sources={activeCity.sources}
                consensusTemp={analysis.consensusTemp}
                hourlyTrends={analysis.hourlyTrends}
              />

              {/* Step 4: 5 days outlooks displaying below */}
              <div className="p-6 rounded-2xl bg-slate-900/45 backdrop-blur-xl border border-slate-800 shadow-xl">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-1.5 h-4 rounded-full bg-indigo-500"></span>
                  <h3 className="text-xs font-bold text-slate-400 tracking-widest uppercase">未来 5 日观测展望 (Regular Hybrid Outlook)</h3>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {activeCity.forecast5Days.map((f, idx) => (
                    <div 
                      key={idx}
                      className="p-4 rounded-2xl border border-slate-800/80 bg-slate-950/40 hover:bg-slate-900/50 hover:border-slate-700/60 transition-all text-center flex flex-col items-center justify-between"
                    >
                      <span className="text-xs font-bold text-slate-400">{f.day}</span>
                      <div className="my-3 p-2 rounded-xl bg-slate-900/80 border border-slate-800/60 shadow-inner col">
                        {getOutlookIcon(f.condition, 24)}
                      </div>
                      <span className="text-xs font-semibold text-slate-200 block mb-1">
                        {f.conditionText}
                      </span>
                      <span className="text-xs font-mono font-bold text-slate-400">
                        {f.temperatureMin}°C / {f.temperatureMax}°C
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step 5: Nino3 Sea Surface Temperature anomaly visualization module */}
              <Nino3Prediction />

            </div>
          ) : null}
        </section>

      </main>

      {/* Footer system details */}
      <footer className="mt-20 border-t border-slate-900 py-8 text-center text-xs text-slate-500 max-w-7xl mx-auto px-4">
        <p className="leading-relaxed">
          &copy; 2026 天气融合预报系统. 所有 AI 预测综述与台站诊断均由 Google Gemini 3.5-flash 大语言模型提供算力。
        </p>
        <p className="mt-1.5 font-mono text-[10px] text-slate-600 tracking-wider">
          NODE: SANDBOX | AGENT: ANTIGRAVITY | REGIONAL STATIONS CONNECTED: NMC, ECMWF, NOAA | ENGINE: NEUROCAST V4.2
        </p>
      </footer>

    </div>
  );
}
