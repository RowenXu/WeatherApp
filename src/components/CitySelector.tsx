/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { CityWeatherData } from "../types";
import { Search, MapPin, Sparkles, Navigation } from "lucide-react";

interface CitySelectorProps {
  presets: CityWeatherData[];
  selectedCityId: string;
  onSelectPreset: (cityId: string) => void;
  onAddCustomCity: (cityName: string) => void;
}

export function CitySelector({ 
  presets, 
  selectedCityId, 
  onSelectPreset, 
  onAddCustomCity 
}: CitySelectorProps) {
  const [searchVal, setSearchVal] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchVal.trim()) return;
    onAddCustomCity(searchVal.trim());
    setSearchVal("");
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Preset City Tabs */}
        <div className="flex flex-wrap gap-2 items-center">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-widest mr-2">
            <MapPin size={14} className="text-indigo-400 animate-bounce" />
            <span>核心观测城市</span>
          </div>
          {presets.map(city => {
            const isSelected = city.cityId === selectedCityId;
            return (
              <button
                key={city.cityId}
                onClick={() => onSelectPreset(city.cityId)}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                  isSelected 
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-102"
                    : "bg-slate-950/60 text-slate-300 border border-slate-800 hover:bg-slate-900 hover:border-slate-700 hover:text-white"
                }`}
              >
                {city.cityName}
              </button>
            );
          })}
        </div>

        {/* Custom City Search Input */}
        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative w-full max-w-xs">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="搜索或输入任意城市 (如: 杭州)..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-800 bg-slate-950/60 rounded-xl text-xs text-slate-100 placeholder:text-slate-500 outline-hidden focus:border-indigo-500 focus:ring-2 focus:ring-indigo-950 transition-all font-sans font-medium"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/25 transition-all flex items-center gap-1.5 shrink-0"
          >
            <Sparkles size={12} className="text-yellow-300 animate-pulse" />
            <span>智能配对</span>
          </button>
        </form>
      </div>
    </div>
  );
}
