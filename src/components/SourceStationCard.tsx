/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { SourceForecast } from "../types";
import { 
  SunnyIcon, 
  CloudyIcon, 
  RainyIcon, 
  WindyIcon, 
  SnowyIcon, 
  ThunderyIcon 
} from "./WeatherIcons";
import { Sliders, Thermometer, Droplets, Wind, ShieldAlert, Sparkles } from "lucide-react";

interface SourceStationCardProps {
  key?: string;
  source: SourceForecast;
  onModify: (modified: SourceForecast) => void;
}

export function SourceStationCard({ source, onModify }: SourceStationCardProps) {
  // Translate weather icons
  const renderIcon = (cond: SourceForecast["condition"], size = 32) => {
    switch (cond) {
      case "sunny": return <SunnyIcon size={size} className="text-amber-500 animate-[spin_20s_linear_infinite]" />;
      case "cloudy": return <CloudyIcon size={size} className="text-slate-400" />;
      case "rainy": return <RainyIcon size={size} className="text-blue-500" />;
      case "windy": return <WindyIcon size={size} className="text-teal-500 animate-pulse" />;
      case "snowy": return <SnowyIcon size={size} className="text-sky-300" />;
      case "thundery": return <ThunderyIcon size={size} className="text-purple-500" />;
      default: return <CloudyIcon size={size} className="text-slate-400" />;
    }
  };

  const conditionLabels: { value: SourceForecast["condition"]; label: string }[] = [
    { value: "sunny", label: "晴" },
    { value: "cloudy", label: "多云" },
    { value: "rainy", label: "下雨" },
    { value: "windy", label: "大风" },
    { value: "snowy", label: "雨雪" },
    { value: "thundery", label: "雷雨" },
  ];

  const handleTempChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onModify({ ...source, temperature: Number(e.target.value) });
  };

  const handleHumidityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onModify({ ...source, humidity: Number(e.target.value) });
  };

  const handleRainProbChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onModify({ ...source, rainProbability: Number(e.target.value) });
  };

  const handleCondChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextCond = e.target.value as SourceForecast["condition"];
    const labels: Record<SourceForecast["condition"], string> = {
      sunny: "晴朗",
      cloudy: "多云阴天",
      rainy: "小雨连绵",
      windy: "狂风过境",
      snowy: "微雪飞舞",
      thundery: "强雷阵雨"
    };
    onModify({ ...source, condition: nextCond, conditionText: labels[nextCond] });
  };

  return (
    <div 
      id={`station-card-${source.sourceId}`}
      className="p-5 rounded-2xl bg-slate-900/40 backdrop-blur-xl border border-slate-800/80 shadow-2xl transition-all hover:border-slate-700/80 flex flex-col justify-between"
    >
      <div>
        {/* Source Header */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-semibold text-slate-200 tracking-tight flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse"></span>
            {source.sourceName}
          </span>
          <div className="p-2 rounded-xl bg-slate-950/80 border border-slate-800/60">
            {renderIcon(source.condition)}
          </div>
        </div>

        {/* Core numbers display */}
        <div className="flex items-baseline gap-1 mb-4">
          <span className="text-4xl font-extrabold text-white tracking-tight">
            {source.temperature}
          </span>
          <span className="text-lg font-bold text-slate-400">°C</span>
          <span className="ml-3 text-xs px-2.5 py-1 rounded-full bg-slate-950/60 border border-slate-800/80 font-medium text-slate-300">
            {source.conditionText}
          </span>
        </div>

        {/* Attributes info */}
        <div className="grid grid-cols-2 gap-3 py-3 mb-4 border-t border-b border-slate-800/50 text-xs text-slate-300">
          <div className="flex items-center gap-1">
            <Droplets size={14} className="text-blue-400" />
            <span>湿度: <strong>{source.humidity}%</strong></span>
          </div>
          <div className="flex items-center gap-1">
            <Wind size={14} className="text-cyan-400" />
            <span>风速: <strong>{source.windSpeed} km/h</strong></span>
          </div>
          <div className="flex items-center gap-1">
            <ShieldAlert size={14} className="text-amber-400" />
            <span>紫外线: <strong>{source.uvIndex}</strong></span>
          </div>
          <div className="flex items-center gap-1">
            <Sparkles size={14} className="text-indigo-400" />
            <span>降水率: <strong>{source.rainProbability}%</strong></span>
          </div>
        </div>
      </div>

      {/* Adjust section */}
      <div className="mt-2 pt-3 border-t border-dashed border-slate-800">
        <div className="flex items-center gap-1 text-xs font-bold text-slate-400 mb-2">
          <Sliders size={12} className="text-indigo-400" />
          <span>微调当前预报源数据</span>
        </div>
        
        <div className="space-y-2">
          {/* Temperature slider */}
          <div>
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>气温修正 ({source.temperature}°C)</span>
            </div>
            <input 
              type="range" 
              min="-20" 
              max="45" 
              value={source.temperature}
              onChange={handleTempChange}
              className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          {/* Rain probability slider */}
          <div>
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>降雨概率 ({source.rainProbability}%)</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={source.rainProbability}
              onChange={handleRainProbChange}
              className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 mt-1">
            <div>
              <span className="text-[9px] text-slate-500 block font-mono">湿度修正</span>
              <input 
                type="number" 
                min="0" 
                max="100" 
                value={source.humidity}
                onChange={handleHumidityChange}
                className="w-full px-1.5 py-0.5 border border-slate-800 rounded text-xs text-slate-200 bg-slate-950 outline-hidden focus:border-indigo-500"
              />
            </div>
            <div>
              <span className="text-[9px] text-slate-500 block font-mono">状态重调</span>
              <select
                value={source.condition}
                onChange={handleCondChange}
                className="w-full px-1 py-0.5 border border-slate-800 rounded text-xs text-slate-200 bg-slate-950 outline-hidden focus:border-indigo-500"
              >
                {conditionLabels.map(opt => (
                  <option key={opt.value} value={opt.value} className="bg-slate-950">{opt.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
