import React, { useState } from 'react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  BarChart, 
  Bar 
} from 'recharts';
import { Zap, Leaf, ShieldAlert, Cpu, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface EnergyOptimizationProps {
  machines: any[];
  darkMode: boolean;
}

export default function EnergyOptimization({ machines, darkMode }: EnergyOptimizationProps) {
  const [savingsApplied, setSavingsApplied] = useState<Record<string, boolean>>({});
  const [extraSavingsKW, setExtraSavingsKW] = useState(0);

  const livePower = parseFloat(machines.reduce((acc, m) => acc + m.power, 0).toFixed(1));
  const activePower = Math.max(20, livePower - extraSavingsKW);
  
  const baseEnergyToday = Math.round(machines.reduce((acc, m) => acc + (m.power * 8.5), 0));
  const energyTodayKWh = Math.max(100, baseEnergyToday - Math.round(extraSavingsKW * 8.5));
  const carbonTons = parseFloat((energyTodayKWh * 0.00042).toFixed(2));
  const peakLoad = 184.2; // kW today

  // Suggestions definitions
  const [suggestions, setSuggestions] = useState([
    {
      id: 'S1',
      title: 'Enable Auto-Sleep on Assembly Grippers',
      savings: '12.5 kW/h savings',
      savingsVal: 12.5,
      impact: 'High Impact',
      applied: false,
      desc: 'Configures robot grippers to enter low-power sleep mode when queue is idle for >180 seconds. Resolves idle current leakage.'
    },
    {
      id: 'S2',
      title: 'Optimize Chiller Temperature Setpoints',
      savings: '4.2 kW/h savings',
      savingsVal: 4.2,
      impact: 'Medium Impact',
      applied: false,
      desc: 'Shift chiller coolant threshold from 16.0°C to 17.5°C during night shifts when ambient factory temperatures drop. Non-disruptive.'
    },
    {
      id: 'S3',
      title: 'Battery Peak-Shaving Activation',
      savings: '18% tariff decrease',
      savingsVal: 8.0,
      impact: 'Critical Impact',
      applied: false,
      desc: 'Discharges auxiliary battery banks during peak grid load intervals (14:00 - 17:00) to shave peak power demand and avoid penalties.'
    },
    {
      id: 'S4',
      title: 'Lower Air Compressor Pressure Setpoint',
      savings: '5.5 kW/h savings',
      savingsVal: 5.5,
      impact: 'Medium Impact',
      applied: false,
      desc: 'Reduces main pneumatic system manifold pressure from 7.0 bar to 6.5 bar. Cuts compressor reload cycling.'
    }
  ]);

  const handleApplySuggestion = (id: string, savingsVal: number) => {
    if (savingsApplied[id]) return;

    setSavingsApplied(prev => ({ ...prev, [id]: true }));
    setExtraSavingsKW(prev => prev + savingsVal);

    // Fire Confetti!
    confetti({
      particleCount: 60,
      spread: 45,
      origin: { y: 0.8 },
      colors: ['#10b981', '#06b6d4', '#eab308']
    });
  };

  // Recharts energy load data points
  const loadTrendData = [
    { time: '08:00', 'Live Load (kW)': 120, 'Baseline Limit': 160 },
    { time: '09:00', 'Live Load (kW)': 142, 'Baseline Limit': 160 },
    { time: '10:00', 'Live Load (kW)': 155, 'Baseline Limit': 160 },
    { time: '11:00', 'Live Load (kW)': 168, 'Baseline Limit': 160 }, // peak threshold breach
    { time: '12:00', 'Live Load (kW)': 145, 'Baseline Limit': 160 },
    { time: '13:00', 'Live Load (kW)': 138, 'Baseline Limit': 160 },
    { time: '14:00', 'Live Load (kW)': 152, 'Baseline Limit': 160 },
    { time: '15:00', 'Live Load (kW)': activePower, 'Baseline Limit': 160 },
  ];

  // Tariffs comparing shifts
  const shiftTariffData = [
    { shift: 'Morning (06:00-14:00)', 'Tariff Rate ($/kWh)': 0.12, 'Consumption (kWh)': 840 },
    { shift: 'Evening (14:00-22:00)', 'Tariff Rate ($/kWh)': 0.18, 'Consumption (kWh)': 920 },
    { shift: 'Night (22:00-06:00)', 'Tariff Rate ($/kWh)': 0.08, 'Consumption (kWh)': 410 },
  ];

  return (
    <div className="space-y-6">
      
      {/* Top Aggregations */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className={`p-5 rounded-xl border flex items-center justify-between ${darkMode ? 'glass-panel' : 'glass-panel-light'}`}>
          <div>
            <span className={`text-[10px] block font-bold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Current Power Demand
            </span>
            <h3 className="text-3xl font-black mt-1 font-mono tracking-tight text-yellow-400">
              {activePower.toFixed(1)} <span className="text-xs font-normal text-slate-505">kW</span>
            </h3>
            {extraSavingsKW > 0 && (
              <span className="text-xs text-emerald-450 font-bold block mt-1">
                Saved: -{extraSavingsKW.toFixed(1)} kW from AI tips
              </span>
            )}
          </div>
          <div className="p-3 rounded-lg bg-yellow-950/15 text-yellow-400">
            <Zap size={24} />
          </div>
        </div>

        <div className={`p-5 rounded-xl border flex items-center justify-between ${darkMode ? 'glass-panel' : 'glass-panel-light'}`}>
          <div>
            <span className={`text-[10px] block font-bold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Grid Carbon Offset
            </span>
            <h3 className="text-3xl font-black mt-1 font-mono tracking-tight text-emerald-400">
              {carbonTons} <span className="text-xs font-normal text-slate-505">tCO2</span>
            </h3>
            <span className="text-[10px] text-slate-500 block mt-1 font-mono">Based on EPA parameters</span>
          </div>
          <div className="p-3 rounded-lg bg-emerald-950/15 text-emerald-400">
            <Leaf size={24} />
          </div>
        </div>

        <div className={`p-5 rounded-xl border flex items-center justify-between ${darkMode ? 'glass-panel' : 'glass-panel-light'}`}>
          <div>
            <span className={`text-[10px] block font-bold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Today's Peak Load
            </span>
            <h3 className="text-3xl font-black mt-1 font-mono tracking-tight text-cyan-400">
              {peakLoad} <span className="text-xs font-normal text-slate-505">kW</span>
            </h3>
            <span className="text-[10px] text-slate-500 block mt-1 font-mono">Recorded at 11:24 AM</span>
          </div>
          <div className="p-3 rounded-lg bg-cyan-950/15 text-cyan-400">
            <ShieldAlert size={24} />
          </div>
        </div>

        <div className={`p-5 rounded-xl border flex items-center justify-between ${darkMode ? 'glass-panel' : 'glass-panel-light'}`}>
          <div>
            <span className={`text-[10px] block font-bold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Tariff Zone Status
            </span>
            <h3 className="text-xl font-extrabold mt-2 text-slate-200">
              HIGH RATE ZONE
            </h3>
            <span className="text-[10px] text-slate-500 block mt-1 font-mono">14:00 - 18:00 Peak Tariff</span>
          </div>
          <div className="p-3 rounded-lg bg-slate-950/20 text-slate-400">
            <Cpu size={24} />
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* AI SUGGESTIONS LIST */}
        <div className={`lg:col-span-2 p-5 rounded-xl border space-y-4 ${
          darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200'
        }`}>
          <div>
            <h3 className="font-bold text-sm tracking-wide flex items-center gap-1.5">
              <Sparkles className="text-yellow-500" /> AI Autonomous Energy Optimization Recommendations
            </h3>
            <p className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Selectively trigger edge recommendations. Real-time consumption levels adjust instantly.
            </p>
          </div>

          <div className="space-y-3">
            {suggestions.map((s) => {
              const isApplied = savingsApplied[s.id];
              return (
                <div 
                  key={s.id} 
                  className={`p-4 rounded-lg border transition flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${
                    isApplied 
                      ? 'border-emerald-500/40 bg-emerald-950/10 text-emerald-450' 
                      : darkMode 
                        ? 'bg-slate-950/40 border-slate-850 hover:border-slate-800' 
                        : 'bg-slate-50 border-slate-200 hover:shadow-sm'
                  }`}
                >
                  <div className="space-y-1 text-left max-w-xl">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded ${
                        s.impact.includes('Critical') ? 'bg-red-500/10 text-red-400 border border-red-500/25' : 'bg-blue-500/10 text-blue-400 border border-blue-500/25'
                      }`}>
                        {s.impact}
                      </span>
                      <span className="text-xs font-bold text-slate-200">{s.title}</span>
                      <span className="text-[10px] font-mono font-bold text-emerald-400">{s.savings}</span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-slate-400">{s.desc}</p>
                  </div>

                  <button
                    onClick={() => handleApplySuggestion(s.id, s.savingsVal)}
                    disabled={isApplied}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold flex items-center gap-1 transition ${
                      isApplied
                        ? 'bg-emerald-600/15 border border-emerald-500/30 text-emerald-400 cursor-default'
                        : 'bg-blue-600 hover:bg-blue-500 text-white shadow'
                    }`}
                  >
                    {isApplied ? <CheckCircle2 size={12} /> : <ArrowRight size={12} />}
                    {isApplied ? 'Applied' : 'Apply AI Tip'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* RECHARTS ENERGY GRAPH */}
        <div className={`p-5 rounded-xl border flex flex-col justify-between ${
          darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <div>
            <h3 className="font-bold text-xs uppercase tracking-wider text-blue-400 border-b pb-2 mb-3">
              Power Demand Timeline (Live vs Limit)
            </h3>
            
            <div className="h-44 mt-3">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={loadTrendData} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid stroke={darkMode ? 'rgba(51, 65, 85, 0.15)' : '#e2e8f0'} strokeDasharray="3 3" />
                  <XAxis dataKey="time" tick={{ fontSize: 8 }} stroke={darkMode ? '#475569' : '#94a3b8'} />
                  <YAxis tick={{ fontSize: 8 }} stroke={darkMode ? '#475569' : '#94a3b8'} />
                  <Tooltip wrapperStyle={{ fontSize: 10 }} />
                  <Legend wrapperStyle={{ fontSize: 9 }} height={24} />
                  <Area type="monotone" dataKey="Live Load (kW)" stroke="#f59e0b" fill="rgba(245, 158, 11, 0.1)" strokeWidth={1.5} />
                  <Area type="monotone" dataKey="Baseline Limit" stroke="#ef4444" fill="transparent" strokeDasharray="3 3" strokeWidth={1} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-850 mt-4 text-[10px] font-mono text-slate-500 leading-normal">
            <div>Average Load: {(activePower).toFixed(1)} kW</div>
            <div>Optimization Mode: Autonomous Edge</div>
            <div className="text-emerald-400 font-bold">Grid Sync: OK</div>
          </div>
        </div>

      </div>

    </div>
  );
}
