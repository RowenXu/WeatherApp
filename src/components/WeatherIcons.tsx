/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sun, Cloud, CloudRain, Wind, Snowflake, CloudLightning, Activity } from "lucide-react";

interface IconProps {
  size?: number;
  className?: string;
}

export function SunnyIcon({ size = 24, className = "" }: IconProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <Sun size={size} strokeWidth={2} className="animate-[spin_40s_linear_infinite]" />
      <span className="absolute inset-0 bg-amber-400/20 rounded-full blur-xl scale-125 animate-pulse"></span>
    </div>
  );
}

export function CloudyIcon({ size = 24, className = "" }: IconProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <Cloud size={size} strokeWidth={2} className="relative z-10" />
      <span className="absolute top-0 right-1 bg-slate-300/40 rounded-full blur-md w-full h-full scale-75 animate-pulse"></span>
    </div>
  );
}

export function RainyIcon({ size = 24, className = "" }: IconProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div className="relative">
        <Cloud size={size} strokeWidth={2} className="text-slate-500" />
        <div className="absolute top-full left-1/4 flex gap-1 justify-center w-1/2">
          <span className="w-0.5 h-1.5 bg-blue-400 rounded-full animate-[bounce_1s_infinite_100ms]"></span>
          <span className="w-0.5 h-1.5 bg-blue-400 rounded-full animate-[bounce_1s_infinite_300ms]"></span>
          <span className="w-0.5 h-1.5 bg-blue-400 rounded-full animate-[bounce_1s_infinite_500ms]"></span>
        </div>
      </div>
    </div>
  );
}

export function WindyIcon({ size = 24, className = "" }: IconProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <Wind size={size} strokeWidth={2} className="animate-[bounce_2s_infinite]" />
    </div>
  );
}

export function SnowyIcon({ size = 24, className = "" }: IconProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <Snowflake size={size} strokeWidth={1.5} className="animate-[spin_12s_linear_infinite] text-sky-200" />
    </div>
  );
}

export function ThunderyIcon({ size = 24, className = "" }: IconProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div className="relative">
        <CloudLightIcon size={size} className="text-slate-600" />
      </div>
    </div>
  );
}

function CloudLightIcon({ size, className }: { size: number; className: string }) {
  return (
    <div className="relative">
      <Cloud size={size} strokeWidth={2} className={className} />
      <CloudLightning 
        size={size * 0.7} 
        strokeWidth={2} 
        className="absolute -bottom-2 left-1.5 text-yellow-400 animate-[pulse_1s_infinite]" 
      />
    </div>
  );
}

export function AIActivityIcon({ size = 24, className = "" }: IconProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <Activity size={size} className="animate-[pulse_1.5s_infinite]" />
    </div>
  );
}
