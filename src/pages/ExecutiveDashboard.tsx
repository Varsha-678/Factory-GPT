import React, { useState } from 'react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  AreaChart, 
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  Activity, 
  Zap, 
  AlertOctagon, 
  CheckCircle, 
  Wrench, 
  Cpu, 
  DollarSign, 
  Gauge, 
  Leaf,
  Layers,
  ArrowRight
} from 'lucide-react';
import { Machine, AnomalyLog } from '../utils/telemetrySim';
import { PageID } from '../components/Layout';

interface ExecutiveDashboardProps {
  machines: Machine[];
  anomalyLogs: AnomalyLog[];
  setActivePage: (page: PageID) => void;
  darkMode: boolean;
}

export default function ExecutiveDashboard({ machines, anomalyLogs, setActivePage, darkMode }: ExecutiveDashboardProps) {
  const [selectedMachineId, setSelectedMachineId] = useState<string>('M5');

  // Aggregated KPIs
  const totalMachines = machines.length;
  const healthyMachines = machines.filter(m => m.health >= 80).length;
  const warningMachines = machines.filter(m => m.health >= 60 && m.health < 80).length;
  const criticalMachines = machines.filter(m => m.health < 60).length;

  const avgHealth = Math.round(machines.reduce((acc, m) => acc + m.health, 0) / totalMachines);
  const avgOee = parseFloat((machines.reduce((acc, m) => acc + m.oee, 0) / totalMachines).toFixed(1));
  const livePower = parseFloat(machines.reduce((acc, m) => acc + m.power, 0).toFixed(1));
  
  // Calculate simulated cumulative metrics
  const productionToday = Math.round(machines.reduce((acc, m) => acc + (m.oee * 42), 0));
  const energyTodayKWh = Math.round(machines.reduce((acc, m) => acc + (m.power * 8.5), 0));
  const carbonTons = parseFloat((energyTodayKWh * 0.00042).toFixed(2)); // standard grid carbon coefficient

  const activeAlerts = anomalyLogs.filter(log => !log.resolved);

  // Selected Machine for live parameter charting
  const selectedMachine = machines.find(m => m.id === selectedMachineId) || machines[0];

  // Data mapping for charts
  // 1. OEE per Line Bar Chart
  const lines = ['Line A', 'Line B', 'Assembly', 'Warehouse', 'Quality', 'Packaging'];
  const oeeByLineData = lines.map(lineName => {
    const lineMachines = machines.filter(m => m.line === lineName);
    const avgLineOee = lineMachines.reduce((acc, m) => acc + m.oee, 0) / (lineMachines.length || 1);
    const avgLineHealth = lineMachines.reduce((acc, m) => acc + m.health, 0) / (lineMachines.length || 1);
    return {
      name: lineName,
      OEE: parseFloat(avgLineOee.toFixed(1)),
      Health: parseFloat(avgLineHealth.toFixed(1)),
    };
  });

  // 2. Health Distribution for Pie Chart
  const healthDistributionData = [
    { name: 'Healthy (>=80%)', value: healthyMachines, color: '#10b981' },
    { name: 'Warning (60-79%)', value: warningMachines, color: '#f59e0b' },
    { name: 'Critical (<60%)', value: criticalMachines, color: '#ef4444' },
  ];

  // 3. Failure Probability Chart (Machines sorted by priority/risk)
  const riskAnalysisData = [...machines]
    .sort((a, b) => a.health - b.health)
    .map(m => ({
      name: m.id,
      fullName: m.name,
      'Failure Probability (%)': Math.round(100 - m.health),
      'RUL (Days)': m.rul,
    }));

  return (
    <div className="space-y-6">
      
      {/* Overview Banner */}
      <div className={`p-4 rounded-xl border flex flex-col md:flex-row items-center justify-between gap-4 ${
        darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
      }`}>
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-lg ${
            criticalMachines > 0 
              ? 'bg-red-500/10 text-red-400' 
              : warningMachines > 0 
                ? 'bg-amber-500/10 text-amber-400'
                : 'bg-emerald-500/10 text-emerald-400'
          }`}>
            <Activity className="animate-pulse" size={24} />
          </div>
          <div>
            <h2 className="text-md font-bold flex items-center gap-2">
              Factory Status: {criticalMachines > 0 ? (
                <span className="text-red-500 animate-pulse font-extrabold">DEGRADED OPERATION</span>
              ) : warningMachines > 0 ? (
                <span className="text-amber-500 font-bold">MAINTENANCE WARNINGS ACTIVE</span>
              ) : (
                <span className="text-emerald-500 font-bold">FULLY RUNNING & OPTIMIZED</span>
              )}
            </h2>
            <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              OPC-UA network streaming. {activeAlerts.length} active notifications require engineering evaluation.
            </p>
          </div>
        </div>

        {/* Quick Navigate Link */}
        {criticalMachines > 0 && (
          <button 
            onClick={() => setActivePage('predictive-maintenance')}
            className="flex items-center gap-1.5 px-4 py-2 bg-red-600/15 hover:bg-red-600/25 border border-red-500/30 text-red-300 rounded-lg text-xs font-bold transition"
          >
            Review Failure Diagnostics <ArrowRight size={14} />
          </button>
        )}
      </div>

      {/* Primary Aggregations - Animated Gauges */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Machine Health Score Gauge */}
        <div className={`p-5 rounded-xl border relative flex items-center justify-between ${
          darkMode ? 'glass-panel' : 'glass-panel-light'
        }`}>
          <div>
            <span className={`text-[10px] uppercase font-bold tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Avg Factory Health
            </span>
            <h3 className="text-3xl font-black mt-1 font-mono tracking-tight">{avgHealth}%</h3>
            <span className={`text-xs flex items-center gap-1 mt-1 ${
              avgHealth >= 85 ? 'text-emerald-400' : 'text-amber-400'
            }`}>
              <Gauge size={12} /> {avgHealth >= 85 ? 'Optimal' : 'Needs Lubrication'}
            </span>
          </div>
          <div className="w-16 h-16 flex items-center justify-center relative">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="32" cy="32" r="26" stroke={darkMode ? '#1e293b' : '#e2e8f0'} strokeWidth="5" fill="transparent" />
              <circle cx="32" cy="32" r="26" stroke={avgHealth >= 80 ? '#10b981' : avgHealth >= 60 ? '#f59e0b' : '#ef4444'} 
                strokeWidth="5" fill="transparent"
                strokeDasharray={2 * Math.PI * 26}
                strokeDashoffset={2 * Math.PI * 26 * (1 - avgHealth / 100)}
                className="transition-all duration-1000"
              />
            </svg>
            <span className="absolute text-xs font-mono font-bold">{avgHealth}</span>
          </div>
        </div>

        {/* OEE Gauge */}
        <div className={`p-5 rounded-xl border relative flex items-center justify-between ${
          darkMode ? 'glass-panel' : 'glass-panel-light'
        }`}>
          <div>
            <span className={`text-[10px] uppercase font-bold tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Overall OEE Score
            </span>
            <h3 className="text-3xl font-black mt-1 font-mono tracking-tight">{avgOee}%</h3>
            <span className="text-xs text-blue-400 flex items-center gap-1 mt-1">
              <Layers size={12} /> World-Class target: 85%
            </span>
          </div>
          <div className="w-16 h-16 flex items-center justify-center relative">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="32" cy="32" r="26" stroke={darkMode ? '#1e293b' : '#e2e8f0'} strokeWidth="5" fill="transparent" />
              <circle cx="32" cy="32" r="26" stroke="#3b82f6" 
                strokeWidth="5" fill="transparent"
                strokeDasharray={2 * Math.PI * 26}
                strokeDashoffset={2 * Math.PI * 26 * (1 - avgOee / 100)}
                className="transition-all duration-1000"
              />
            </svg>
            <span className="absolute text-xs font-mono font-bold">{Math.round(avgOee)}</span>
          </div>
        </div>

        {/* Live Power Usage */}
        <div className={`p-5 rounded-xl border relative flex items-center justify-between ${
          darkMode ? 'glass-panel' : 'glass-panel-light'
        }`}>
          <div>
            <span className={`text-[10px] uppercase font-bold tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Live Power Load
            </span>
            <h3 className="text-3xl font-black mt-1 font-mono tracking-tight">{livePower} <span className="text-sm font-normal">kW</span></h3>
            <span className="text-xs text-yellow-400 flex items-center gap-1 mt-1">
              <Zap size={12} className="animate-bounce" /> 12 Edge Nodes Active
            </span>
          </div>
          <div className={`p-3 rounded-lg ${darkMode ? 'bg-yellow-950/20 text-yellow-400' : 'bg-yellow-50 text-yellow-600'}`}>
            <Zap size={24} />
          </div>
        </div>

        {/* Carbon Footprint */}
        <div className={`p-5 rounded-xl border relative flex items-center justify-between ${
          darkMode ? 'glass-panel' : 'glass-panel-light'
        }`}>
          <div>
            <span className={`text-[10px] uppercase font-bold tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Carbon Est. Today
            </span>
            <h3 className="text-3xl font-black mt-1 font-mono tracking-tight">{carbonTons} <span className="text-sm font-normal">tCO2</span></h3>
            <span className="text-xs text-emerald-400 flex items-center gap-1 mt-1">
              <Leaf size={12} /> -2.4% vs Grid Baseline
            </span>
          </div>
          <div className={`p-3 rounded-lg ${darkMode ? 'bg-emerald-950/20 text-emerald-400' : 'bg-emerald-50 text-emerald-600'}`}>
            <Leaf size={24} />
          </div>
        </div>

      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        
        <div className={`p-3.5 rounded-lg border text-center ${darkMode ? 'bg-slate-900/30 border-slate-850' : 'bg-white border-slate-200'}`}>
          <span className={`text-[10px] block font-bold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Total Machines</span>
          <span className="text-xl font-bold font-mono text-blue-400">{totalMachines}</span>
        </div>
        
        <div className={`p-3.5 rounded-lg border text-center ${darkMode ? 'bg-slate-900/30 border-slate-850' : 'bg-white border-slate-200'}`}>
          <span className={`text-[10px] block font-bold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Healthy Nodes</span>
          <span className="text-xl font-bold font-mono text-emerald-400">{healthyMachines}</span>
        </div>

        <div className={`p-3.5 rounded-lg border text-center ${darkMode ? 'bg-slate-900/30 border-slate-850' : 'bg-white border-slate-200'}`}>
          <span className={`text-[10px] block font-bold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Nodes at Risk</span>
          <span className="text-xl font-bold font-mono text-amber-500">{warningMachines}</span>
        </div>

        <div className={`p-3.5 rounded-lg border text-center ${darkMode ? 'bg-slate-900/30 border-slate-850' : 'bg-white border-slate-200'}`}>
          <span className={`text-[10px] block font-bold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Critical Alarms</span>
          <span className={`text-xl font-bold font-mono ${criticalMachines > 0 ? 'text-red-500 animate-pulse font-extrabold' : 'text-slate-400'}`}>{criticalMachines}</span>
        </div>

        <div className={`p-3.5 rounded-lg border text-center ${darkMode ? 'bg-slate-900/30 border-slate-850' : 'bg-white border-slate-200'}`}>
          <span className={`text-[10px] block font-bold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Energy Today</span>
          <span className="text-xl font-bold font-mono text-yellow-400">{energyTodayKWh} <span className="text-[10px] font-normal">kWh</span></span>
        </div>

        <div className={`p-3.5 rounded-lg border text-center ${darkMode ? 'bg-slate-900/30 border-slate-850' : 'bg-white border-slate-200'}`}>
          <span className={`text-[10px] block font-bold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Parts Output</span>
          <span className="text-xl font-bold font-mono text-indigo-400">{productionToday} <span className="text-[10px] font-normal">units</span></span>
        </div>

      </div>

      {/* Charts Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Panel 1: Live Parameter Telemetry (Real-Time Recharts) */}
        <div className={`p-5 rounded-xl border ${darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200 shadow-sm'}`}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b pb-3 mb-4">
            <div>
              <h3 className="font-bold text-sm tracking-wide">Live Parameter Plot (MQTT Telemetry)</h3>
              <p className={`text-[11px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Real-time 1Hz streaming of Temperature & Vibration</p>
            </div>
            <select
              value={selectedMachineId}
              onChange={(e) => setSelectedMachineId(e.target.value)}
              className={`text-xs px-2.5 py-1.5 rounded border font-medium ${
                darkMode ? 'bg-slate-950 border-slate-850 text-slate-350' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            >
              {machines.map(m => (
                <option key={m.id} value={m.id}>
                  [{m.id}] {m.name}
                </option>
              ))}
            </select>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={selectedMachine.history} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid stroke={darkMode ? 'rgba(51, 65, 85, 0.15)' : '#e2e8f0'} strokeDasharray="3 3" />
                <XAxis dataKey="time" tick={{ fontSize: 9 }} stroke={darkMode ? '#475569' : '#94a3b8'} />
                <YAxis yAxisId="left" tick={{ fontSize: 9 }} stroke="#3b82f6" label={{ value: 'Temp (°C)', angle: -90, position: 'insideLeft', fontSize: 10, fill: '#3b82f6' }} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 9 }} stroke="#fbbf24" label={{ value: 'Vib (mm/s)', angle: 90, position: 'insideRight', fontSize: 10, fill: '#fbbf24' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: darkMode ? '#0f172a' : '#ffffff', borderColor: darkMode ? '#1e293b' : '#e2e8f0', color: darkMode ? '#cbd5e1' : '#1e293b', fontSize: 11 }}
                />
                <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: 11 }} />
                <Line yAxisId="left" type="monotone" dataKey="temperature" name="Temperature (°C)" stroke="#3b82f6" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
                <Line yAxisId="right" type="monotone" dataKey="vibration" name="Vibration (mm/s)" stroke="#fbbf24" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Panel 2: OEE and Health Across Factory Lines */}
        <div className={`p-5 rounded-xl border ${darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200 shadow-sm'}`}>
          <div className="border-b pb-3 mb-4">
            <h3 className="font-bold text-sm tracking-wide">OEE & Health by Production Line</h3>
            <p className={`text-[11px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Comparatives across CNC, Assembly, and Packaging sectors</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={oeeByLineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid stroke={darkMode ? 'rgba(51, 65, 85, 0.15)' : '#e2e8f0'} strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 9 }} stroke={darkMode ? '#475569' : '#94a3b8'} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 9 }} stroke={darkMode ? '#475569' : '#94a3b8'} />
                <Tooltip
                  contentStyle={{ backgroundColor: darkMode ? '#0f172a' : '#ffffff', borderColor: darkMode ? '#1e293b' : '#e2e8f0', color: darkMode ? '#cbd5e1' : '#1e293b', fontSize: 11 }}
                />
                <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="OEE" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Health" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Panel 3: Machine Failure Probabilities & RUL */}
        <div className={`p-5 rounded-xl border ${darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200 shadow-sm'}`}>
          <div className="border-b pb-3 mb-4">
            <h3 className="font-bold text-sm tracking-wide">Predictive Failure Risk Analysis (RUL vs Probability)</h3>
            <p className={`text-[11px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Calculated by Edge LSTM Prognostics model, ordered by urgent risk first</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={riskAnalysisData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid stroke={darkMode ? 'rgba(51, 65, 85, 0.15)' : '#e2e8f0'} strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 9 }} stroke={darkMode ? '#475569' : '#94a3b8'} />
                <YAxis tick={{ fontSize: 9 }} stroke={darkMode ? '#475569' : '#94a3b8'} />
                <Tooltip
                  contentStyle={{ backgroundColor: darkMode ? '#0f172a' : '#ffffff', borderColor: darkMode ? '#1e293b' : '#e2e8f0', color: darkMode ? '#cbd5e1' : '#1e293b', fontSize: 11 }}
                  formatter={(value, name) => [value, name]}
                />
                <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: 11 }} />
                <Area type="monotone" dataKey="Failure Probability (%)" stroke="#ef4444" fill="rgba(239, 68, 68, 0.15)" strokeWidth={2} />
                <Area type="monotone" dataKey="RUL (Days)" stroke="#06b6d4" fill="rgba(6, 182, 212, 0.05)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Panel 4: Health Categorization Pie & Live Alert Stream */}
        <div className={`p-5 rounded-xl border grid grid-cols-1 md:grid-cols-2 gap-4 ${
          darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <div>
            <h3 className="font-bold text-xs uppercase tracking-wider text-blue-400 border-b pb-2 mb-3">Asset Health Allocation</h3>
            <div className="h-44 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={healthDistributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={60}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {healthDistributionData.map((entry, idx) => (
                      <Cell key={`cell-${idx}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip wrapperStyle={{ fontSize: 10 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-1 justify-center text-[10px] font-medium mt-1">
              {healthDistributionData.map((d, i) => (
                <span key={i} className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: d.color }}></span>
                  {d.name}: {d.value}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col h-full justify-between">
            <div>
              <h3 className="font-bold text-xs uppercase tracking-wider text-red-400 border-b pb-2 mb-3 flex items-center gap-1.5">
                <AlertOctagon size={13} /> Active Alarm Log (OPC-UA Feed)
              </h3>
              <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1 text-[10px]">
                {activeAlerts.length === 0 ? (
                  <div className="text-slate-500 py-6 text-center flex flex-col items-center gap-1">
                    <CheckCircle size={20} className="text-emerald-500" />
                    <span>0 Unresolved Alarms</span>
                  </div>
                ) : (
                  activeAlerts.slice(0, 3).map(alert => (
                    <div key={alert.id} className={`p-1.5 rounded border ${
                      alert.severity === 'Critical' ? 'bg-red-950/20 border-red-500/20 text-red-300' : 'bg-yellow-950/10 border-yellow-500/20 text-yellow-300'
                    }`}>
                      <div className="font-bold flex justify-between">
                        <span>{alert.machineId} - {alert.parameter} Breach</span>
                        <span>{alert.timestamp}</span>
                      </div>
                      <p className="truncate mt-0.5">{alert.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
            {activeAlerts.length > 3 && (
              <button 
                onClick={() => setActivePage('iot-monitor')}
                className="text-[10px] text-blue-400 hover:text-blue-300 text-right font-bold mt-2"
              >
                View all alerts ({activeAlerts.length}) &rarr;
              </button>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
