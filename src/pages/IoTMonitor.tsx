import React, { useState } from 'react';
import { 
  Activity, 
  Thermometer, 
  Droplets, 
  Gauge, 
  Zap, 
  Volume2, 
  Battery, 
  Cpu, 
  Network,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import { Machine } from '../utils/telemetrySim';

interface IoTMonitorProps {
  machines: Machine[];
  darkMode: boolean;
}

export default function IoTMonitor({ machines, darkMode }: IoTMonitorProps) {
  const [selectedMachineId, setSelectedMachineId] = useState<string>('M5');

  const selectedMachine = machines.find(m => m.id === selectedMachineId) || machines[0];

  // Helper limits check
  const checkAnomaly = (parameter: string, value: number) => {
    if (selectedMachine.id === 'M4' || selectedMachine.id === 'M12') {
      if (parameter === 'Temperature') return false; // Skip molding/wrapper heat limits
    }
    
    if (parameter === 'Temperature' && value > 90) return true;
    if (parameter === 'Vibration' && value > 7.5) return true;
    if (parameter === 'Current' && value > 45) return true;
    if (parameter === 'Oil Level' && value < 45) return true;
    return false;
  };

  // Sensor definitions
  const sensors = [
    {
      name: 'Temperature',
      label: 'Thermal Junction Casing',
      value: `${selectedMachine.temperature} °C`,
      icon: Thermometer,
      iconColor: 'text-red-400',
      isAnomalous: checkAnomaly('Temperature', selectedMachine.temperature),
      threshold: '< 90 °C'
    },
    {
      name: 'Vibration',
      label: 'Radial Bearing Sensor',
      value: `${selectedMachine.vibration} mm/s`,
      icon: Activity,
      iconColor: 'text-yellow-400',
      isAnomalous: checkAnomaly('Vibration', selectedMachine.vibration),
      threshold: '< 7.5 mm/s'
    },
    {
      name: 'Pressure',
      label: 'Hydraulic Chamber Press',
      value: `${selectedMachine.pressure} bar`,
      icon: Gauge,
      iconColor: 'text-cyan-400',
      isAnomalous: false,
      threshold: 'N/A'
    },
    {
      name: 'Motor Current',
      label: 'Phase L3 Draw Feed',
      value: `${selectedMachine.current} A`,
      icon: Activity,
      iconColor: 'text-indigo-400',
      isAnomalous: checkAnomaly('Current', selectedMachine.current),
      threshold: '< 45 A'
    },
    {
      name: 'Voltage',
      label: 'Grid Bus Supply Bar',
      value: `${selectedMachine.voltage} V`,
      icon: Zap,
      iconColor: 'text-amber-400',
      isAnomalous: false,
      threshold: '380V - 425V'
    },
    {
      name: 'Power Load',
      label: 'Active System Demand',
      value: `${selectedMachine.power} kW`,
      icon: Zap,
      iconColor: 'text-blue-400',
      isAnomalous: false,
      threshold: 'Dynamic'
    },
    {
      name: 'Velocity (RPM)',
      label: 'Tachometer Spindle',
      value: selectedMachine.rpm,
      icon: Cpu,
      iconColor: 'text-purple-400',
      isAnomalous: false,
      threshold: 'Variable'
    },
    {
      name: 'Acoustic Level',
      label: 'Sonar Mic DB-04',
      value: `${selectedMachine.acoustic} dB`,
      icon: Volume2,
      iconColor: 'text-pink-400',
      isAnomalous: selectedMachine.acoustic > 88,
      threshold: '< 88 dB'
    },
    {
      name: 'Oil Level',
      label: 'Hydraulic Tank Float',
      value: `${(selectedMachine.oilLevel).toFixed(1)} %`,
      icon: Droplets,
      iconColor: 'text-blue-500',
      isAnomalous: checkAnomaly('Oil Level', selectedMachine.oilLevel),
      threshold: '> 45 %'
    },
    {
      name: 'Relative Humidity',
      label: 'Ambient Air Sensor',
      value: `${selectedMachine.humidity} %`,
      icon: Droplets,
      iconColor: 'text-emerald-400',
      isAnomalous: false,
      threshold: '30% - 65%'
    }
  ];

  return (
    <div className="space-y-6">
      
      {/* Top Selector bar */}
      <div className={`p-4 rounded-xl border flex flex-col md:flex-row items-center justify-between gap-4 ${
        darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
      }`}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600/10 text-indigo-400 flex items-center justify-center font-bold text-xs">
            OPC
          </div>
          <div>
            <h2 className="text-sm font-bold flex items-center gap-2">
              OPC-UA Real-Time Node Monitor: <span className="text-blue-400 font-mono">[{selectedMachine.id}] {selectedMachine.name}</span>
            </h2>
            <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              MQTT Modbus serial bus channel. Values stream at 1Hz frequency.
            </p>
          </div>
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
              [{m.id}] {m.name} ({m.line})
            </option>
          ))}
        </select>
      </div>

      {/* Live streaming status notifications */}
      <div className="flex items-center gap-2 text-xs font-mono text-slate-400 px-2">
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span>MQTT Broker status: Connected to 127.0.0.1:1883 | Streaming IIoT Payloads...</span>
      </div>

      {/* Sensor Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {sensors.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div 
              key={idx}
              className={`p-4 rounded-xl border flex flex-col justify-between transition-all ${
                s.isAnomalous 
                  ? 'border-red-500 bg-red-950/20 text-red-300 animate-pulse-fast shadow-lg shadow-red-500/10'
                  : darkMode 
                    ? 'bg-slate-900/40 border-slate-850 hover:border-slate-750' 
                    : 'bg-white border-slate-200 hover:shadow-md'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="space-y-0.5">
                  <span className={`text-[10px] block font-bold uppercase tracking-wider ${s.isAnomalous ? 'text-red-400' : 'text-slate-400'}`}>
                    {s.name}
                  </span>
                  <span className={`text-[9px] block ${s.isAnomalous ? 'text-red-400/70' : 'text-slate-500'}`}>
                    {s.label}
                  </span>
                </div>
                <Icon size={18} className={s.isAnomalous ? 'text-red-500' : s.iconColor} />
              </div>

              <div className="my-4">
                <span className={`text-2xl font-black font-mono tracking-tight ${s.isAnomalous ? 'text-red-500' : 'text-slate-200'}`}>
                  {s.value}
                </span>
              </div>

              <div className={`border-t pt-2 mt-1 text-[9px] font-mono flex items-center justify-between ${
                s.isAnomalous ? 'border-red-500/30 text-red-400' : 'border-slate-800 text-slate-550'
              }`}>
                <span>Nominal Threshold:</span>
                <span className="font-bold">{s.threshold}</span>
              </div>

              {s.isAnomalous && (
                <div className="mt-2 text-[9px] font-bold text-red-500 flex items-center gap-1">
                  <AlertTriangle size={10} /> OVERLIMIT BREACH WARNING!
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Diagnostics details */}
      <div className={`p-5 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${
        selectedMachine.status === 'Critical' 
          ? 'bg-red-950/20 border-red-500/20 text-red-300' 
          : selectedMachine.status === 'Warning'
            ? 'bg-amber-950/20 border-amber-500/20 text-amber-300'
            : 'bg-slate-900/20 border-slate-850 text-emerald-400'
      }`}>
        <div className="flex items-center gap-2">
          {selectedMachine.status === 'Good' ? <CheckCircle size={18} /> : <AlertTriangle size={18} />}
          <div className="text-xs">
            <span className="font-bold uppercase tracking-wider font-mono">Telemetry Alert Engine Diagnostic:</span>
            <p className="mt-0.5">
              {selectedMachine.status === 'Critical' 
                ? `Critical alarm active for ${selectedMachine.name} due to bearing wear (${selectedMachine.vibration} mm/s) or high core heat (${selectedMachine.temperature}°C). Recommendations sent to AI chatbot.`
                : selectedMachine.status === 'Warning'
                  ? `Warning alerts active. Machine operations are currently stable but require mechanical lubrication maintenance in the next 12-24 hours.`
                  : `All 10 physical sensors on ${selectedMachine.name} are reporting values within standard nominal tolerances.`
              }
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
