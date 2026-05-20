/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AIFusionAnalysis } from "../types";
import { 
  SunnyIcon, 
  CloudyIcon, 
  RainyIcon, 
  WindyIcon, 
  SnowyIcon, 
  ThunderyIcon 
} from "./WeatherIcons";
import { 
  Cpu, 
  AlertCircle, 
  HelpCircle,
  Shirt, 
  Umbrella, 
  CheckCircle, 
  XCircle,
  Activity, 
  ShieldAlert, 
  Sparkles,
  Award,
  BookOpen
} from "lucide-react";

interface AIFusionResultPanelProps {
  analysis: AIFusionAnalysis;
  cityName: string;
  isFallback: boolean;
  isQuotaExceeded?: boolean;
}

export function AIFusionResultPanel({ analysis, cityName, isFallback, isQuotaExceeded }: AIFusionResultPanelProps) {
  
  const getConsensusIcon = (cond: AIFusionAnalysis["consensusCondition"], size = 56) => {
    switch (cond) {
      case "sunny": return <SunnyIcon size={size} />;
      case "cloudy": return <CloudyIcon size={size} />;
      case "rainy": return <RainyIcon size={size} />;
      case "windy": return <WindyIcon size={size} />;
      case "snowy": return <SnowyIcon size={size} />;
      case "thundery": return <ThunderyIcon size={size} />;
      default: return <CloudyIcon size={size} />;
    }
  };

  // Compute color scheme based on AI Confidence
  const getConfidenceColor = (score: number) => {
    if (score >= 90) return { text: "text-emerald-400 font-bold", bg: "bg-emerald-950/40", border: "border-emerald-500/30", progress: "bg-gradient-to-r from-emerald-500 to-teal-400" };
    if (score >= 75) return { text: "text-indigo-400 font-bold", bg: "bg-indigo-950/40", border: "border-indigo-500/30", progress: "bg-gradient-to-r from-indigo-500 to-blue-400" };
    return { text: "text-amber-400 font-bold", bg: "bg-amber-950/40", border: "border-amber-500/30", progress: "bg-gradient-to-r from-amber-500 to-yellow-400" };
  };

  const confidenceTheme = getConfidenceColor(analysis.confidence);

  return (
    <div id="ai-fusion-panel" className="w-full space-y-6">
      
      {/* 429 Quota Alert Banner */}
      {isQuotaExceeded && (
        <div className="p-4 rounded-2xl bg-amber-955/30 border border-amber-500/20 text-amber-300 flex items-start gap-3 shadow-lg animate-fade-in">
          <AlertCircle size={18} className="text-amber-400 shrink-0 mt-0.5 animate-pulse" />
          <div className="space-y-1">
            <h4 className="text-xs font-extrabold text-amber-200">Gemini 3.5-flash 额度超出限额 (429 Quota Exceeded)</h4>
            <p className="text-[11px] leading-relaxed text-slate-400">
              当前公共测试节点的 Gemini AI 免费接口配额耗尽（单日20次限制）。系统已自动恢复**边缘物理卡尔曼插值算法**。
              您的各项天气台站修改、传感参数微调依旧实时有效，结果具有高度的气象学物理参考价值！请稍等几十秒后继续重试或在 **Settings &gt; Secrets** 面板配置您自己的 API 密钥。
            </p>
          </div>
        </div>
      )}

      {/* AI Consensus Top Header */}
      <div className="relative overflow-hidden rounded-3xl bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-950 via-slate-950 to-slate-950 p-6 md:p-8 text-white border border-slate-800 shadow-[0_12px_45px_0_rgba(0,0,0,0.45)]">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-teal-500/10 rounded-full blur-2xl pointer-events-none"></div>
        
        {/* Title Badges */}
        <div className="relative z-10 flex flex-wrap gap-2.5 items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-indigo-500/20 backdrop-blur-xs border border-indigo-500/30">
              <Cpu size={18} className="text-indigo-400 animate-pulse" />
            </div>
            <h2 className="text-sm font-extrabold tracking-widest text-indigo-300">
              GEMINI AI 智能整合天气共识
            </h2>
          </div>
          
          <div className="flex items-center gap-1.5">
            {isFallback ? (
              <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 flex items-center gap-1 font-medium font-sans">
                <AlertCircle size={12} />
                气象物理引擎（已启用边缘过渡算法）
              </span>
            ) : (
              <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 flex items-center gap-1 font-medium font-sans">
                <Sparkles size={12} className="animate-spin text-yellow-300" />
                双子星大模型实时神经网络算力融合
              </span>
            )}
          </div>
        </div>

        {/* Big numbers Grid */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5 flex items-center gap-5">
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 shadow-inner flex items-center justify-center shrink-0">
              {getConsensusIcon(analysis.consensusCondition, 64)}
            </div>
            <div>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl md:text-6xl font-extrabold tracking-tight text-white font-sans">
                  {analysis.consensusTemp}
                </span>
                <span className="text-xl md:text-2xl font-bold text-slate-400">°C</span>
              </div>
              <p className="text-lg font-bold text-indigo-300 mt-1">
                {analysis.consensusText}
              </p>
            </div>
          </div>

          <div className="md:col-span-1 h-[1px] md:h-12 bg-slate-800/80 hidden md:block w-[1px] mx-auto"></div>

          {/* AI Confidence indicators */}
          <div className="md:col-span-12 lg:col-span-6 space-y-3 bg-slate-900/40 border border-slate-800/85 p-4 rounded-2xl backdrop-blur-xs">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-300 font-medium flex items-center gap-1">
                <Award size={14} className="text-indigo-400" />
                多源数据融汇置信度 (Confidence Indicator)
              </span>
              <span className={`font-bold font-mono ${confidenceTheme.text} bg-slate-950 border border-slate-800 px-2 py-0.5 rounded-md`}>
                {analysis.confidence}% 可信
              </span>
            </div>
            
            <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden p-[2px] border border-slate-850">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ${confidenceTheme.progress}`}
                style={{ width: `${analysis.confidence}%` }}
              ></div>
            </div>

            <p className="text-[10px] text-slate-400 font-sans leading-relaxed">
              *气象置信度反映传感器和台站数据分歧度。当数值越接近100%，代表所有权威监测点对当日干、湿、锋、压、水流走势的计算高度重合。
            </p>
          </div>
        </div>
      </div>

      {/* Summary Box & Discrepancy report in 2 cols */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Smart summary */}
        <div className="p-6 rounded-2xl bg-slate-900/40 backdrop-blur-xl border border-slate-800/85 shadow-2xl flex flex-col justify-between hover:border-slate-700/60 transition-all duration-200">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 rounded-lg bg-indigo-950 text-indigo-400 border border-indigo-900/50">
                <Cpu size={16} />
              </div>
              <h3 className="text-sm font-bold text-slate-200">AI 智能平滑总括说明</h3>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed font-sans text-justify">
              {analysis.smartSummary}
            </p>
          </div>
          <div className="mt-4 text-[11px] text-slate-500 italic flex items-center gap-1.5 border-t border-slate-800/50 pt-3">
            <HelpCircle size={12} className="text-slate-400" />
            根据综合加权最优物理方程进行的气象重构。
          </div>
        </div>

        {/* Scientific Discrepancy Report */}
        <div className="p-6 rounded-2xl bg-slate-900/40 backdrop-blur-xl border border-slate-800/85 shadow-2xl flex flex-col justify-between hover:border-slate-700/60 transition-all duration-200">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 rounded-lg bg-teal-950 text-teal-400 border border-teal-900/50">
                <BookOpen size={16} />
              </div>
              <h3 className="text-sm font-bold text-slate-200">台站差异多维度科学诊断报告</h3>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed font-sans text-justify">
              {analysis.discrepancyReport}
            </p>
          </div>
          <div className="mt-4 text-[11px] text-slate-500 italic flex items-center gap-1.5 border-t border-slate-800/50 pt-3">
            <AlertCircle size={12} className="text-teal-400" />
            台站微小差异主要受边界层网格扰动力学与多普勒算法滞后时段所控制。
          </div>
        </div>

      </div>

      {/* Lifestyle indices - grid of 4 beautiful boxes */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-slate-400 tracking-widest flex items-center gap-2 uppercase pl-1 font-mono">
          <Activity size={16} className="text-indigo-400" />
          大模型智能生活指南与风险控制指数
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Box 1: Clothing */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 shadow-inner flex items-start gap-3 hover:border-slate-700/60 transition-all">
            <div className="p-2.5 rounded-lg bg-teal-950 border border-teal-900/50 text-teal-400 mt-0.5 shrink-0">
              <Shirt size={18} />
            </div>
            <div>
              <span className="text-xs text-slate-400 font-bold block mb-1">穿衣通勤指数</span>
              <p className="text-xs font-semibold text-slate-200 leading-normal">{analysis.lifestyleIndex.dressing}</p>
            </div>
          </div>

          {/* Box 2: Umbrella */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 shadow-inner flex items-start gap-3 hover:border-slate-700/60 transition-all">
            <div className="p-2.5 rounded-lg bg-blue-955 border border-blue-900/50 text-blue-400 mt-0.5 shrink-0">
              <Umbrella size={18} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                <span className="text-xs text-slate-400 font-bold">雨伞携带推荐</span>
                {analysis.lifestyleIndex.umbrella === "essential" && (
                  <span className="text-[10px] px-1.5 py-0.2 bg-rose-950/50 border border-rose-500/30 text-rose-400 font-bold rounded flex items-center gap-0.5 shrink-0">
                    <XCircle size={10} /> 务必带伞
                  </span>
                )}
                {analysis.lifestyleIndex.umbrella === "optional" && (
                  <span className="text-[10px] px-1.5 py-0.2 bg-amber-950/50 border border-amber-500/30 text-amber-400 font-bold rounded flex items-center gap-0.5 shrink-0">
                    携伞过渡
                  </span>
                )}
                {analysis.lifestyleIndex.umbrella === "unnecessary" && (
                  <span className="text-[10px] px-1.5 py-0.2 bg-emerald-950/50 border border-emerald-500/30 text-emerald-400 font-bold rounded flex items-center gap-0.5 shrink-0">
                    <CheckCircle size={10} /> 无须防雨
                  </span>
                )}
              </div>
              <p className="text-xs font-semibold text-slate-200 leading-normal">{analysis.lifestyleIndex.umbrellaText}</p>
            </div>
          </div>

          {/* Box 3: Outdoor Activities */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 shadow-inner flex items-start gap-3 hover:border-slate-700/60 transition-all">
            <div className="p-2.5 rounded-lg bg-amber-955 border border-amber-900/50 text-amber-400 mt-0.5 shrink-0">
              <Activity size={18} />
            </div>
            <div>
              <span className="text-xs text-slate-400 font-bold block mb-1">户外运动建议</span>
              <p className="text-xs font-semibold text-slate-200 leading-normal">{analysis.lifestyleIndex.outdoorActivity}</p>
            </div>
          </div>

          {/* Box 4: Health UV protection */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 shadow-inner flex items-start gap-3 hover:border-slate-700/60 transition-all">
            <div className="p-2.5 rounded-lg bg-rose-955 border border-rose-900/50 text-rose-400 mt-0.5 shrink-0">
              <ShieldAlert size={18} />
            </div>
            <div>
              <span className="text-xs text-slate-400 font-bold block mb-1">环境健康与防晒</span>
              <p className="text-xs font-semibold text-slate-200 leading-normal mb-1">{analysis.lifestyleIndex.healthAlert}</p>
              <p className="text-[11px] text-slate-400 font-medium font-sans border-t border-slate-800/50 pt-1 mt-1">
                {analysis.lifestyleIndex.uvWarning}
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
