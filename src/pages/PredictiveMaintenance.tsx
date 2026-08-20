import React, { useState } from 'react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  AreaChart,
  Area
} from 'recharts';
import { 
  Wrench, 
  Activity, 
  Clock, 
  Percent, 
  TrendingUp, 
  HelpCircle,
  AlertTriangle,
  FileText
} from 'lucide-react';
import { Machine } from '../utils/telemetrySim';

interface PredictiveMaintenanceProps {
  machines: Machine[];
  darkMode: boolean;
}

export default function PredictiveMaintenance({ machines, darkMode }: PredictiveMaintenanceProps) {
  const [selectedMachineId, setSelectedMachineId] = useState<string>('M5');

  const selectedMachine = machines.find(m => m.id === selectedMachineId) || machines[0];

  // AI Failure Probability calculations based on active telemetry
  const computeFailureVectors = (m: Machine) => {
    // base rates
    let bearingRisk = 5;
    let gearWearRisk = 8;
    let lubricationRisk = 10;
    let overheatingRisk = 12;
    let motorRisk = 6;

    // Compounded factors
    if (m.vibration > 6) {
      bearingRisk = Math.round(m.vibration * 10);
      gearWearRisk = Math.round(m.vibration * 7);
    }
    if (m.temperature > 80) {
      overheatingRisk = Math.round((m.temperature - 60) * 2.8);
      lubricationRisk += 15;
    }
    if (m.oilLevel < 60) {
      lubricationRisk = Math.round(100 - m.oilLevel);
      bearingRisk += 12;
    }
    if (m.current > m.history[0]?.current * 1.3) {
      motorRisk = Math.round((m.current / 20) * 35);
    }

    // Caps
    const clamp = (val: number) => Math.min(99, Math.max(2, val));

    return [
      { name: 'Bearing Fatigue (Spindle)', risk: clamp(bearingRisk), color: '#ef4444' },
      { name: 'Gear Wear / Backlash', risk: clamp(gearWearRisk), color: '#f59e0b' },
      { name: 'Lubrication Fluid Loss', risk: clamp(lubricationRisk), color: '#3b82f6' },
      { name: 'Thermal Casing Overheating', risk: clamp(overheatingRisk), color: '#f97316' },
      { name: 'Motor Coil Degradation', risk: clamp(motorRisk), color: '#8b5cf6' },
    ];
  };

  const failureVectors = computeFailureVectors(selectedMachine);

  // Sorting machines so critical is listed first in table
  const sortedMachines = [...machines].sort((a, b) => a.health - b.health);

  // Helper colors
  const getPriorityBadgeColor = (p: string) => {
    if (p === 'High') return 'bg-red-500/10 text-red-400 border border-red-500/25';
    if (p === 'Medium') return 'bg-amber-500/10 text-amber-400 border border-amber-500/25';
    return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25';
  };

  return (
    <div className="space-y-6">
      
      {/* Table grid listing all machines */}
      <div className={`p-5 rounded-xl border ${darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200 shadow-sm'}`}>
        <h3 className="font-bold text-sm tracking-wide mb-3 flex items-center gap-1.5">
          <Wrench size={16} className="text-blue-500" /> Prognostic Fleet Ledger
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className={`border-b ${darkMode ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'} font-semibold font-mono`}>
                <th className="py-2.5 px-3">ID</th>
                <th className="py-2.5 px-3">Machine Name</th>
                <th className="py-2.5 px-3">Production Line</th>
                <th className="py-2.5 px-3">Health Score</th>
                <th className="py-2.5 px-3">Failure Prob.</th>
                <th className="py-2.5 px-3">Est. RUL</th>
                <th className="py-2.5 px-3">Priority</th>
                <th className="py-2.5 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-850">
              {sortedMachines.map((m) => {
                const isSelected = m.id === selectedMachineId;
                const failureProb = 100 - m.health;
                return (
                  <tr 
                    key={m.id}
                    onClick={() => setSelectedMachineId(m.id)}
                    className={`hover:bg-slate-800/30 cursor-pointer transition ${
                      isSelected 
                        ? darkMode ? 'bg-blue-600/10 text-slate-100 font-medium' : 'bg-blue-50' 
                        : ''
                    }`}
                  >
                    <td className="py-2.5 px-3 font-mono font-bold text-blue-400">{m.id}</td>
                    <td className="py-2.5 px-3 font-medium">{m.name}</td>
                    <td className="py-2.5 px-3 font-mono text-[10px] text-slate-400">{m.line}</td>
                    <td className="py-2.5 px-3 font-mono">
                      <div className="flex items-center gap-2">
                        <div className="w-12 bg-slate-800 rounded-full h-1.5 overflow-hidden">
                          <div 
                            className={`h-full ${m.health >= 80 ? 'bg-emerald-500' : m.health >= 60 ? 'bg-amber-500' : 'bg-red-500'}`} 
                            style={{ width: `${m.health}%` }}
                          ></div>
                        </div>
                        <span>{m.health}%</span>
                      </div>
                    </td>
                    <td className="py-2.5 px-3 font-mono text-slate-350">{failureProb}%</td>
                    <td className="py-2.5 px-3 font-mono flex items-center gap-1">
                      <Clock size={12} className={m.rul < 20 ? 'text-red-400' : 'text-slate-500'} />
                      <span className={m.rul < 20 ? 'text-red-400 font-extrabold animate-pulse' : 'text-slate-350'}>{m.rul} Days</span>
                    </td>
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${getPriorityBadgeColor(m.maintenancePriority)}`}>
                        {m.maintenancePriority}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedMachineId(m.id);
                        }}
                        className="text-[10px] font-bold text-blue-400 hover:text-blue-300"
                      >
                        Load Diagnostics
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Selected Machine Telemetry and Risk Predictions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Trend Graphs: Recharts plots of sensor histories */}
        <div className={`lg:col-span-2 p-5 rounded-xl border space-y-6 ${
          darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <div>
            <h3 className="font-bold text-sm tracking-wide">Sensor Telemetry Trends for {selectedMachine.name}</h3>
            <p className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Historical time-series correlation charts</p>
          </div>

          {/* Graph 1: Vibration & Acoustic Trend */}
          <div className="h-44">
            <span className="text-[10px] font-mono text-slate-500 uppercase block mb-1.5">VIBRATION VS ACOUSTIC EMISSION</span>
            <ResponsiveContainer width="100%" height="90%">
              <LineChart data={selectedMachine.history} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid stroke={darkMode ? 'rgba(51, 65, 85, 0.15)' : '#e2e8f0'} strokeDasharray="3 3" />
                <XAxis dataKey="time" tick={{ fontSize: 8 }} stroke={darkMode ? '#475569' : '#94a3b8'} />
                <YAxis yAxisId="left" tick={{ fontSize: 8 }} stroke="#f59e0b" label={{ value: 'Vib (mm/s)', angle: -90, position: 'insideLeft', fontSize: 9 }} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 8 }} stroke="#818cf8" label={{ value: 'Acoustic (dB)', angle: 90, position: 'insideRight', fontSize: 9 }} />
                <Tooltip wrapperStyle={{ fontSize: 10 }} />
                <Line yAxisId="left" type="monotone" dataKey="vibration" name="Vibration" stroke="#f59e0b" strokeWidth={1.5} dot={false} />
                <Line yAxisId="right" type="monotone" dataKey="acoustic" name="Acoustic" stroke="#818cf8" strokeWidth={1.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Graph 2: Temp & Current */}
          <div className="h-44">
            <span className="text-[10px] font-mono text-slate-500 uppercase block mb-1.5">THERMAL-ELECTRICAL COUPLING (TEMP VS CURRENT)</span>
            <ResponsiveContainer width="100%" height="90%">
              <LineChart data={selectedMachine.history} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid stroke={darkMode ? 'rgba(51, 65, 85, 0.15)' : '#e2e8f0'} strokeDasharray="3 3" />
                <XAxis dataKey="time" tick={{ fontSize: 8 }} stroke={darkMode ? '#475569' : '#94a3b8'} />
                <YAxis yAxisId="left" tick={{ fontSize: 8 }} stroke="#ef4444" label={{ value: 'Temp (°C)', angle: -90, position: 'insideLeft', fontSize: 9 }} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 8 }} stroke="#06b6d4" label={{ value: 'Current (A)', angle: 90, position: 'insideRight', fontSize: 9 }} />
                <Tooltip wrapperStyle={{ fontSize: 10 }} />
                <Line yAxisId="left" type="monotone" dataKey="temperature" name="Temp" stroke="#ef4444" strokeWidth={1.5} dot={false} />
                <Line yAxisId="right" type="monotone" dataKey="current" name="Current" stroke="#06b6d4" strokeWidth={1.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Prognostics & Failure Modes */}
        <div className={`p-5 rounded-xl border flex flex-col justify-between ${
          darkMode ? 'glass-panel' : 'glass-panel-light'
        }`}>
          <div>
            <h3 className="font-bold text-xs uppercase tracking-wider text-blue-400 border-b pb-2 mb-4">
              AI PROGNOSTIC FAILURE MODES
            </h3>

            {/* Failure probability vectors */}
            <div className="space-y-4">
              {failureVectors.map((v, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-xs font-mono font-medium">
                    <span className="text-slate-300">{v.name}</span>
                    <span style={{ color: v.color }}>{v.risk}% Risk</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-500" 
                      style={{ width: `${v.risk}%`, backgroundColor: v.risk > 50 ? '#ef4444' : v.risk > 25 ? '#f59e0b' : '#3b82f6' }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Prognostics Advice */}
          <div className="pt-4 border-t border-slate-850 mt-4 text-[11px] leading-relaxed">
            <span className="font-bold block text-[10px] text-slate-500 uppercase mb-1">PROGNOSTIC REMEDIATION DIRECTIVE</span>
            <div className={`p-2.5 rounded border ${
              selectedMachine.status === 'Critical' 
                ? 'bg-red-950/20 border-red-500/20 text-red-300' 
                : selectedMachine.status === 'Warning'
                  ? 'bg-amber-950/20 border-amber-500/20 text-amber-300'
                  : 'bg-slate-950/40 border-slate-850 text-slate-400'
            }`}>
              {selectedMachine.status === 'Critical' ? (
                <span>⚠️ **IMMEDIATE SHUTDOWN REQUIRED**: LSTM models predict bearing lockup on spindle within 48 cycles. Replace roller assembly.</span>
              ) : selectedMachine.status === 'Warning' ? (
                <span>⚠️ **SCHEDULE MAINTENANCE**: Elevated vibration indicates misalignment. Plan a belt swap and alignment within 7 days.</span>
              ) : (
                <span>✅ **ALL SYSTEMS NOMINAL**: No anomalous degradation trends. Proceed with scheduled operations.</span>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
