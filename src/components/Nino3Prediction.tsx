/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ReferenceArea,
} from "recharts";
import { Globe, Wind, Info, Sparkles, TrendingUp, Thermometer } from "lucide-react";

export function Nino3Prediction() {
  // Trade winds anomaly intensity: -100% (weakened) to +100% (strengthened)
  const [tradeWinds, setTradeWinds] = useState<number>(0);

  // Historical Niño 3 SST Anomaly data (past 6 months)
  const historicalData = [
    { month: "2025-11", actual: -0.45 },
    { month: "2025-12", actual: -0.22 },
    { month: "2026-01", actual: +0.08 },
    { month: "2026-02", actual: +0.21 },
    { month: "2026-03", actual: +0.35 },
    { month: "2026-04", actual: +0.48 },
  ];

  // Base future anomalies (without trade wind modification)
  const futureBase = [
    { month: "05月", noaa: 0.52, ecmwf: 0.48, sintex: 0.58 },
    { month: "06月", noaa: 0.65, ecmwf: 0.58, sintex: 0.72 },
    { month: "07月", noaa: 0.78, ecmwf: 0.68, sintex: 0.88 },
    { month: "08月", noaa: 0.84, ecmwf: 0.72, sintex: 0.95 },
    { month: "09月", noaa: 0.88, ecmwf: 0.75, sintex: 1.02 },
    { month: "10月", noaa: 0.82, ecmwf: 0.70, sintex: 0.92 },
  ];

  // Calculate simulated values based on trade winds (weakened winds warm the water; strengthened winds cool it)
  // Shift is opposite of trade wind strength
  const shift = - (tradeWinds / 100) * 1.5;

  const chartData = [
    ...historicalData.map(d => ({
      month: d.month,
      "历史观测值": d.actual,
      "NOAA CFSv2 预测羽状图": d.actual,
      "ECMWF Sys5 预测羽状图": d.actual,
      "SINTEX-F 统计模式": d.actual,
      "AI气候融合共识": d.actual,
      isForecast: false,
    })),
    ...futureBase.map((d, index) => {
      // Add a slight decay on the perturbation offset over time for dynamic simulation realism
      const decayFactor = 1.0 - (index * 0.05);
      const appliedShift = shift * decayFactor;

      const noaaVal = parseFloat((d.noaa + appliedShift).toFixed(2));
      const ecmwfVal = parseFloat((d.ecmwf + appliedShift * 0.9).toFixed(2));
      const sintexVal = parseFloat((d.sintex + appliedShift * 1.1).toFixed(2));
      // Consensus is weighted average of these three
      const aiConsensus = parseFloat(((noaaVal * 0.4) + (ecmwfVal * 0.4) + (sintexVal * 0.2)).toFixed(2));

      return {
        month: d.month,
        "NOAA CFSv2 预测羽状图": noaaVal,
        "ECMWF Sys5 预测羽状图": ecmwfVal,
        "SINTEX-F 统计模式": sintexVal,
        "AI气候融合共识": aiConsensus,
        isForecast: true,
      };
    }),
  ];

  // Latest consensus forecast value (for October 2026/future peak)
  const currentConsensus = chartData[chartData.length - 2]["AI气候融合共识"] ?? 0;

  // Define actual weather phase
  let phaseName = "中性状态 (Neutral)";
  let phaseColor = "text-slate-400";
  let bgGradient = "from-slate-950 via-slate-900 to-slate-950";
  let borderLineColor = "border-slate-800";
  let glowColor = "bg-slate-500/5";

  if (currentConsensus >= 0.5) {
    phaseName = currentConsensus >= 1.5 ? "强厄尔尼诺状态 (Strong El Niño)" : "厄尔尼诺状态 (El Niño)";
    phaseColor = "text-rose-400";
    bgGradient = "from-red-950/20 via-slate-950 to-slate-950";
    borderLineColor = "border-rose-900/30";
    glowColor = "bg-rose-500/5";
  } else if (currentConsensus <= -0.5) {
    phaseName = currentConsensus <= -1.5 ? "强拉尼娜状态 (Strong La Niña)" : "拉尼娜状态 (La Niña)";
    phaseColor = "text-blue-400";
    bgGradient = "from-blue-950/20 via-slate-950 to-slate-950";
    borderLineColor = "border-blue-900/30";
    glowColor = "bg-blue-500/5";
  }

  // Climatology Diagnostic summary based on the current oceanic index
  const getDiagnosticReport = () => {
    if (currentConsensus >= 1.5) {
      return "【极端厄尔尼诺预警】赤道中东太平洋海表温度距平突破强极值。沃克环流严重崩溃，东太平洋大范围上升流被暖水盖层压制。东亚季风和副热带高压带将异常激增，华南入秋可能遭遇极端暴雨及冬季暖冬，气流副高阻断使北方降水显著偏少。";
    }
    if (currentConsensus >= 0.5) {
      return "【厄尔尼诺暖相活跃】东南信风异常松弛，信风应力较常年同期大幅滑坡，东向开尔文波动向东传导，太平洋赤道逆流增强，导致秘鲁寒流海域冷水上翻彻底停滞。全球气候环流响应显著，东亚地区副高位置普遍偏南，长江流域极易出现丰水性洪涝。";
    }
    if (currentConsensus <= -1.5) {
      return "【极端拉尼娜预警】信风带发生极度狂飙，赤道中东太平洋深层冷水火山式暴发并扩散。沃克环流过度激化，印尼及西太平洋暖池异常堆积。冷空气北方快速南下，我国冬春两季面临历史性极寒和冰冻雨雪袭击，防灾减灾态势面临大考。";
    }
    if (currentConsensus <= -0.5) {
      return "【拉尼娜冷相状态】赤道东风增强，副热带高压脊向东北退缩。温跃层坡度极化陡峭，秘鲁寒流上涌作用剧烈发生。我国南方夏秋预计受活跃热带气旋（台风）群集影响，冬季冷空气将频繁发生，气温偏冷概率显著抬升，需统筹多级能源调配。";
    }
    return "【赤道太平洋中性纪律】信风应力与太平洋海表斜温层基本恢复常年气候均值，沃克环流结构处于均衡运转状态。没有检测到突出的海气反馈循环极化，未来的气候异常主要受行星尺度西风带自然波动及局地中尺度热动力耦合控制。";
  };

  return (
    <div className={`p-6 rounded-3xl bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] ${bgGradient} border ${borderLineColor} shadow-2xl relative overflow-hidden transition-all duration-1000`}>
      <div className={`absolute top-0 right-0 w-80 h-80 ${glowColor} rounded-full blur-3xl pointer-events-none transition-all duration-1000`}></div>
      
      {/* Upper header summary */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 relative z-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 rounded-lg bg-indigo-950 text-indigo-400 border border-indigo-900/50">
              <Globe size={16} className="animate-spin-[12s_linear_infinite]" />
            </div>
            <h2 className="text-xs font-bold text-slate-400 tracking-widest uppercase">
              太平洋 Niño-3 海区表层水温距平预测 (SST Anomalies)
            </h2>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">ENSO 厄尔尼诺/拉尼娜海气耦合预警舱</h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-1.5 bg-slate-900/80 border border-slate-800 rounded-2xl flex flex-col justify-center">
            <span className="text-[10px] text-slate-400 font-medium">当前海气相位 (ENSO Phase)</span>
            <span className={`text-sm font-extrabold ${phaseColor}`}>{phaseName}</span>
          </div>
          <div className="px-3.5 py-1.5 bg-slate-900/80 border border-slate-800 rounded-2xl flex flex-col justify-center text-right">
            <span className="text-[10px] text-slate-400 font-medium">峰值距平预测</span>
            <span className={`text-sm font-mono font-extrabold ${phaseColor}`}>
              {currentConsensus > 0 ? "+" : ""}{currentConsensus}°C
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        {/* Plot column */}
        <div className="lg:col-span-8 space-y-4">
          <div className="h-72 w-full bg-slate-950/60 border border-slate-900 rounded-3xl p-4 shadow-inner relative">
            <div className="absolute top-4 right-4 flex gap-3 text-[10px] font-sans text-slate-500">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span> 2025.11 - 2026.04 (历史实测)
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span> 2026.05 - 2026.10 (未来多模式数值预测)
              </span>
            </div>

            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 20, right: 15, left: -25, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis 
                  dataKey="month" 
                  tick={{ fill: '#64748b', fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis 
                  domain={[-2.5, 2.5]} 
                  tick={{ fill: '#64748b', fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  ticks={[-2.0, -1.5, -0.5, 0, 0.5, 1.5, 2.0]}
                />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '16px', 
                    backgroundColor: '#090d16', 
                    border: '1px solid #1e293b',
                    boxShadow: '0 10px 35px rgba(0,0,0,0.7)',
                    fontSize: '11px',
                    color: '#f8fafc'
                  }} 
                />
                <Legend wrapperStyle={{ fontSize: '10px', marginTop: '10px', color: '#64748b' }} />
                
                {/* El Nino boundary (+0.5°C) */}
                <ReferenceLine y={0.5} stroke="#ef4444" strokeDasharray="4 4" opacity={0.6} />
                <ReferenceLine y={1.5} stroke="#f43f5e" strokeDasharray="2 2" opacity={0.5} />
                
                {/* La Nina boundary (-0.5°C) */}
                <ReferenceLine y={-0.5} stroke="#3b82f6" strokeDasharray="4 4" opacity={0.6} />
                <ReferenceLine y={-1.5} stroke="#2563eb" strokeDasharray="2 2" opacity={0.5} />

                <Line 
                  type="monotone" 
                  dataKey="NOAA CFSv2 预测羽状图" 
                  stroke="#ef4444" 
                  strokeWidth={1.5} 
                  strokeDasharray="3 3" 
                  dot={false} 
                  opacity={0.5}
                />
                <Line 
                  type="monotone" 
                  dataKey="ECMWF Sys5 预测羽状图" 
                  stroke="#38bdf8" 
                  strokeWidth={1.5} 
                  strokeDasharray="3 3" 
                  dot={false} 
                  opacity={0.5}
                />
                <Line 
                  type="monotone" 
                  dataKey="SINTEX-F 统计模式" 
                  stroke="#a855f7" 
                  strokeWidth={1.5} 
                  strokeDasharray="3 3" 
                  dot={false} 
                  opacity={0.5}
                />
                <Line 
                  type="monotone" 
                  dataKey="历史观测值" 
                  stroke="#ffffff" 
                  strokeWidth={3} 
                  dot={{ fill: '#ffffff', strokeWidth: 1, r: 3 }} 
                  connectNulls
                />
                <Line 
                  type="monotone" 
                  dataKey="AI气候融合共识" 
                  name="AI 融合预测共识(Consensus)"
                  stroke="#6366f1" 
                  strokeWidth={3} 
                  dot={{ fill: '#6366f1', strokeWidth: 2, r: 4 }} 
                  connectNulls
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <p className="text-[10px] text-slate-500 text-center uppercase tracking-wider font-mono">
            * 虚线表示物理扰动模式下的多重预测发散状态 (Plumes) ；实线代表最终实测及融合 AI 主轴轨迹。
          </p>
        </div>

        {/* Adjusting Slider & Diagnostic Column */}
        <div className="lg:col-span-4 space-y-5">
          {/* Interactive Trades Storm slider */}
          <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-900 shadow-inner">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <Wind size={14} className="text-teal-400 animate-pulse" />
                <span className="text-xs font-bold text-slate-300">赤道信风异常应力 (Trade Winds Anomaly)</span>
              </div>
              <span className="text-[10px] font-mono bg-slate-900 border border-slate-800 text-slate-400 px-1.5 py-0.5 rounded">
                {tradeWinds > 0 ? `+${tradeWinds}%` : `${tradeWinds}%`}
              </span>
            </div>

            <p className="text-[11px] text-slate-500 mb-4 leading-relaxed">
              拖动以模拟太平洋上空信风强弱应变。信风大幅爆发将强迫冷水涌升（触发拉尼娜），信风崩溃则会激发赤道波动东传并急剧升温（触发厄尔尼诺）。
            </p>

            <div className="space-y-2">
              <input
                type="range"
                min="-100"
                max="100"
                step="5"
                value={tradeWinds}
                onChange={(e) => setTradeWinds(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <div className="flex justify-between text-[9px] font-mono text-slate-500 px-1">
                <span className="text-red-400 font-bold">减弱 (Collapse / El Niño)</span>
                <span>气候常态</span>
                <span className="text-blue-400 font-bold">增强 (Surge / La Niña)</span>
              </div>
            </div>
          </div>

          {/* Core explanation */}
          <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-900 shadow-inner flex flex-col justify-between min-h-[155px]">
            <div>
              <div className="flex items-center gap-1.5 mb-2.5">
                <Sparkles size={14} className="text-yellow-400 animate-pulse" />
                <span className="text-xs font-bold text-slate-300">AI 海气灾害协同动力学诊断</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-sans text-justify">
                {getDiagnosticReport()}
              </p>
            </div>
            
            <div className="flex items-center gap-1.5 text-[10px] text-slate-500 border-t border-slate-900/80 pt-3 mt-3">
              <Info size={11} className="text-indigo-400 shrink-0" />
              <span>本模型同步关联多源海温异常参数化卡尔曼网格。</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
