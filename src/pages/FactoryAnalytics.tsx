import React from 'react';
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
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { TrendingUp, Clock, Activity, AlertTriangle } from 'lucide-react';
import { Machine } from '../utils/telemetrySim';

interface FactoryAnalyticsProps {
  machines: Machine[];
  darkMode: boolean;
}

export default function FactoryAnalytics({ machines, darkMode }: FactoryAnalyticsProps) {
  // Aggregate data for analytical displays
  const avgOee = (machines.reduce((acc, m) => acc + m.oee, 0) / machines.length).toFixed(1);
  const avgAvailability = (machines.reduce((acc, m) => acc + m.availability, 0) / machines.length).toFixed(1);
  const avgPerformance = (machines.reduce((acc, m) => acc + m.performance, 0) / machines.length).toFixed(1);
  const avgQuality = (machines.reduce((acc, m) => acc + m.qualityRate, 0) / machines.length).toFixed(1);

  // 1. Machine Utilization rates
  const utilizationData = machines.map(m => ({
    name: m.id,
    Utilization: Math.round(m.performance * 0.95), // simulated utilization
    Availability: Math.round(m.availability)
  }));

  // 2. Downtime causes distribution
  const downtimeCauseData = [
    { name: 'Mechanical Fatigue', value: 34, color: '#ef4444' },
    { name: 'Electrical Glitches', value: 20, color: '#fbbf24' },
    { name: 'Process Bottlenecks', value: 28, color: '#3b82f6' },
    { name: 'Routine Calibration', value: 18, color: '#10b981' }
  ];

  // 3. Failure Rate and Prediction Accuracy Trend
  const predictionAccuracyData = [
    { month: 'Jan', 'Actual Failures': 8, 'AI Predicted': 7, 'Accuracy (%)': 87.5 },
    { month: 'Feb', 'Actual Failures': 6, 'AI Predicted': 6, 'Accuracy (%)': 100.0 },
    { month: 'Mar', 'Actual Failures': 9, 'AI Predicted': 8, 'Accuracy (%)': 88.8 },
    { month: 'Apr', 'Actual Failures': 5, 'AI Predicted': 5, 'Accuracy (%)': 100.0 },
    { month: 'May', 'Actual Failures': 4, 'AI Predicted': 4, 'Accuracy (%)': 100.0 },
    { month: 'Jun', 'Actual Failures': 3, 'AI Predicted': 3, 'Accuracy (%)': 100.0 }, // edge models fully tuned
  ];

  return (
    <div className="space-y-6">
      
      {/* Overview OEE Breakdown cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        <div className={`p-4 rounded-xl border text-center ${darkMode ? 'glass-panel' : 'glass-panel-light'}`}>
          <span className={`text-[10px] block font-bold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Global OEE Index
          </span>
          <span className="text-2xl font-black mt-1 font-mono text-blue-400">{avgOee}%</span>
        </div>

        <div className={`p-4 rounded-xl border text-center ${darkMode ? 'glass-panel' : 'glass-panel-light'}`}>
          <span className={`text-[10px] block font-bold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Availability Rate
          </span>
          <span className="text-2xl font-black mt-1 font-mono text-emerald-400">{avgAvailability}%</span>
        </div>

        <div className={`p-4 rounded-xl border text-center ${darkMode ? 'glass-panel' : 'glass-panel-light'}`}>
          <span className={`text-[10px] block font-bold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Performance Rate
          </span>
          <span className="text-2xl font-black mt-1 font-mono text-amber-500">{avgPerformance}%</span>
        </div>

        <div className={`p-4 rounded-xl border text-center ${darkMode ? 'glass-panel' : 'glass-panel-light'}`}>
          <span className={`text-[10px] block font-bold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Quality Rate
          </span>
          <span className="text-2xl font-black mt-1 font-mono text-cyan-400">{avgQuality}%</span>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Chart 1: Machine Utilization comparative */}
        <div className={`p-5 rounded-xl border ${darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200 shadow-sm'}`}>
          <div className="border-b pb-3 mb-4">
            <h3 className="font-bold text-sm tracking-wide">Machine Utilization vs Availability</h3>
            <p className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Comparison of net operating runtime vs availability limits</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={utilizationData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid stroke={darkMode ? 'rgba(51, 65, 85, 0.15)' : '#e2e8f0'} strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 9 }} stroke={darkMode ? '#475569' : '#94a3b8'} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 9 }} stroke={darkMode ? '#475569' : '#94a3b8'} />
                <Tooltip wrapperStyle={{ fontSize: 10 }} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Bar dataKey="Utilization" fill="#3b82f6" name="Utilization (%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Availability" fill="#818cf8" name="Availability (%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Downtime causes */}
        <div className={`p-5 rounded-xl border grid grid-cols-1 md:grid-cols-2 gap-4 ${
          darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200'
        }`}>
          <div>
            <h3 className="font-bold text-sm tracking-wide border-b pb-3 mb-4">Downtime Core Causes</h3>
            <div className="h-48 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={downtimeCauseData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={65}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {downtimeCauseData.map((entry, idx) => (
                      <Cell key={`cell-${idx}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip wrapperStyle={{ fontSize: 10 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="flex flex-col justify-center space-y-3 text-xs font-mono font-medium pl-4">
            {downtimeCauseData.map((d, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: d.color }}></span>
                <span className="text-slate-305">{d.name}:</span>
                <span className="font-bold text-slate-200">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 3: Prognostic Accuracy trend */}
        <div className={`p-5 rounded-xl border lg:col-span-2 ${
          darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <div className="border-b pb-3 mb-4">
            <h3 className="font-bold text-sm tracking-wide">Edge Prognostic Accuracy (LSTM Validation Timeline)</h3>
            <p className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Historical overlay comparing predicted breakdown events vs actual occurrences</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={predictionAccuracyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid stroke={darkMode ? 'rgba(51, 65, 85, 0.15)' : '#e2e8f0'} strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fontSize: 9 }} stroke={darkMode ? '#475569' : '#94a3b8'} />
                <YAxis yAxisId="left" tick={{ fontSize: 9 }} stroke="#3b82f6" label={{ value: 'Events', angle: -90, position: 'insideLeft', fontSize: 10 }} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 9 }} stroke="#10b981" label={{ value: 'Accuracy (%)', angle: 90, position: 'insideRight', fontSize: 10 }} />
                <Tooltip wrapperStyle={{ fontSize: 11 }} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Line yAxisId="left" type="monotone" dataKey="Actual Failures" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} />
                <Line yAxisId="left" type="monotone" dataKey="AI Predicted" stroke="#818cf8" strokeDasharray="5 5" strokeWidth={2} dot={{ r: 3 }} />
                <Line yAxisId="right" type="monotone" dataKey="Accuracy (%)" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
}
