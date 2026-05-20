/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  AreaChart,
  Area,
} from "recharts";
import { SourceForecast, AIFusionAnalysis } from "../types";
import { BarChart3, TrendingUp, Info } from "lucide-react";

interface WeatherTrendChartProps {
  sources: SourceForecast[];
  consensusTemp: number;
  hourlyTrends: AIFusionAnalysis["hourlyTrends"];
}

export function WeatherTrendChart({ sources, consensusTemp, hourlyTrends }: WeatherTrendChartProps) {
  // 1. Data comparing the 4 main sources alongside final AI Consensus
  const comparisonData = sources.map(source => ({
    name: source.sourceName,
    "温度 (°C)": source.temperature,
    "降雨概率 (%)": source.rainProbability,
    "湿度 (%)": source.humidity,
    "风速 (km/h)": source.windSpeed,
  }));

  // Append AI consensus
  comparisonData.push({
    name: "🤖 AI融合共识",
    "温度 (°C)": consensusTemp,
    "降雨概率 (%)": Math.round(hourlyTrends.reduce((sum, h) => sum + h.rainProb, 0) / (hourlyTrends.length || 1)),
    "湿度 (%)": Math.round(sources.reduce((sum, s) => sum + s.humidity, 0) / sources.length),
    "风速 (km/h)": Math.round(sources.reduce((sum, s) => sum + s.windSpeed, 0) / sources.length),
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
      {/* Chart 1: Core Temperature Compare */}
      <div className="p-5 rounded-2xl bg-slate-900/40 backdrop-blur-xl border border-slate-800/80 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-indigo-950 border border-indigo-900/50 text-indigo-400">
              <TrendingUp size={16} />
            </div>
            <h3 className="text-sm font-bold text-slate-200">各预报机构与 AI 共识对比</h3>
          </div>
          <span className="text-[10px] text-slate-500 font-mono tracking-tight flex items-center gap-1">
            <Info size={10} />
            双向指标汇总
          </span>
        </div>
        
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={comparisonData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.95}/>
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.4}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
              <XAxis 
                dataKey="name" 
                tick={{ fill: '#94a3b8', fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis 
                tick={{ fill: '#94a3b8', fontSize: 10 }} 
                axisLine={false}
                tickLine={false}
              />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '12px', 
                  backgroundColor: '#090d16', 
                  border: '1px solid #1e293b',
                  boxShadow: '0 8px 30px rgba(0,0,0,0.6)',
                  fontSize: '12px',
                  color: '#f8fafc'
                }} 
              />
              <Legend wrapperStyle={{ fontSize: '11px', marginTop: '10px', color: '#94a3b8' }} />
              <Bar dataKey="温度 (°C)" fill="url(#colorTemp)" radius={[6, 6, 0, 0]} barSize={28} />
              <Bar dataKey="降雨概率 (%)" fill="#38bdf8" radius={[6, 6, 0, 0]} barSize={16} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: Micro Hourly Trends predicted by AI */}
      <div className="p-5 rounded-2xl bg-slate-900/40 backdrop-blur-xl border border-slate-800/80 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-indigo-950 border border-indigo-900/50 text-indigo-400">
              <BarChart3 size={16} />
            </div>
            <h3 className="text-sm font-bold text-slate-200">未来24小时 AI 融合精细化趋势</h3>
          </div>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-950 border border-blue-900/30 text-blue-400 font-mono scale-95">
            Hourly Predict
          </span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={hourlyTrends} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="areaTemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0.0}/>
                </linearGradient>
                <linearGradient id="areaRain" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
              <XAxis 
                dataKey="time" 
                tick={{ fill: '#94a3b8', fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis 
                tick={{ fill: '#94a3b8', fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{ 
                  borderRadius: '12px', 
                  backgroundColor: '#090d16', 
                  border: '1px solid #1e293b',
                  boxShadow: '0 8px 30px rgba(0,0,0,0.6)',
                  fontSize: '12px',
                  color: '#f8fafc'
                }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', marginTop: '10px', color: '#94a3b8' }} />
              <Area type="monotone" dataKey="temp" name="气温 (°C)" stroke="#ef4444" fillOpacity={1} fill="url(#areaTemp)" strokeWidth={2} />
              <Area type="monotone" dataKey="rainProb" name="降水概率 (%)" stroke="#3b82f6" fillOpacity={1} fill="url(#areaRain)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
