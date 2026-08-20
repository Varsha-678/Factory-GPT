import React, { useState } from 'react';
import { Machine, telemetrySimulator } from '../utils/telemetrySim';
import { 
  Gauge, 
  Thermometer, 
  RotateCw, 
  Activity, 
  Zap, 
  Clock, 
  Wrench, 
  Compass, 
  HelpCircle,
  AlertTriangle,
  Play,
  RotateCcw
} from 'lucide-react';

interface DigitalTwinProps {
  machines: Machine[];
  darkMode: boolean;
}

export default function DigitalTwin({ machines, darkMode }: DigitalTwinProps) {
  const [selectedMachineId, setSelectedMachineId] = useState<string>('M5');

  const selectedMachine = machines.find(m => m.id === selectedMachineId) || machines[0];

  // Helper to color nodes on map
  const getNodeColor = (m: Machine) => {
    if (m.status === 'Critical') return '#ef4444'; // Red
    if (m.status === 'Warning') return '#f59e0b'; // Amber
    return '#10b981'; // Green
  };

  const handleInjectFault = (type: 'overheating' | 'bearing_wear' | 'electrical_surge' | 'oil_leak') => {
    telemetrySimulator.injectFault(selectedMachine.id, type);
  };

  const handleResetMachine = () => {
    telemetrySimulator.resolveAllAnomalies();
  };

  // Quick XAI Diagnostic Advice depending on status
  const getTwinAIDiagnostic = (m: Machine) => {
    if (m.status === 'Critical') {
      return `Critical failure imminent. LSTM remaining useful life models calculate breakdown risk within ${m.rul} days. YOLOv11 inspection reports leaks or fatigue. Emergency lock-out recommended.`;
    }
    if (m.status === 'Warning') {
      return `Operating in warning zone. Anomaly detection flags elevated vibration signature (${m.vibration} mm/s) or high temperature profile. Schedule mechanical alignment check.`;
    }
    return `Physical status is nominal. Edge model predicts stable execution. Next routine maintenance scheduled in ${Math.round(m.rul * 0.4)} cycles.`;
  };

  return (
    <div className="space-y-6">
      
      {/* Description Panel */}
      <div className={`p-4 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${
        darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
      }`}>
        <div>
          <h2 className="text-sm font-bold flex items-center gap-1.5">
            <Compass size={16} className="text-blue-500" /> Digital Twin Control Interface
          </h2>
          <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Live physical-to-digital mapping. Hover and click machines in the factory floor plan below to inspect spatial telemetry.
          </p>
        </div>
        <div className="flex items-center gap-4 text-[10px] font-mono">
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Nominal</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Warning</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></span> Alarm</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* INTERACTIVE SVG FLOOR PLAN MAP */}
        <div className={`lg:col-span-2 p-5 rounded-xl border flex flex-col justify-between ${
          darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200'
        }`}>
          <div>
            <h3 className="font-bold text-sm tracking-wide mb-4">Factory Floor Grid Plan (3D Spatial Nodes)</h3>
          </div>

          {/* Interactive SVG Floor Map */}
          <div className="w-full relative h-[380px] rounded-lg border border-dashed border-slate-700/50 bg-slate-950/60 overflow-hidden flex items-center justify-center p-4">
            
            {/* Background scanning radar line */}
            <div className="absolute inset-0 bg-[radial-gradient(rgba(59,130,246,0.1)_1px,transparent_0)] bg-[size:16px_16px]"></div>
            
            {/* Interactive Areas represented as boxes */}
            <svg className="w-full h-full max-w-lg max-h-[360px]" viewBox="0 0 500 350" fill="none" xmlns="http://www.w3.org/2000/svg">
              
              {/* Grid Lines */}
              <path d="M 0 50 L 500 50 M 0 100 L 500 100 M 0 150 L 500 150 M 0 200 L 500 200 M 0 250 L 500 250 M 0 300 L 500 300" stroke="rgba(51, 65, 85, 0.15)" strokeWidth="1" />
              <path d="M 100 0 L 100 350 M 200 0 L 200 350 M 300 0 L 300 350 M 400 0 L 400 350" stroke="rgba(51, 65, 85, 0.15)" strokeWidth="1" />

              {/* ZONE A: Line A */}
              <rect x="15" y="15" width="220" height="90" rx="6" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="3 3" fill="rgba(59, 130, 246, 0.03)" />
              <text x="25" y="32" fill="#3b82f6" fontSize="10" className="font-mono font-bold">PRODUCTION LINE A (Milling & Arm)</text>
              {/* Nodes inside Line A */}
              {/* CNC Milling */}
              <g className="cursor-pointer" onClick={() => setSelectedMachineId('M1')}>
                <circle cx="50" cy="70" r="14" fill={selectedMachineId === 'M1' ? 'rgba(59,130,246,0.3)' : 'transparent'} stroke={selectedMachineId === 'M1' ? '#3b82f6' : 'transparent'} strokeWidth="1" />
                <circle cx="50" cy="70" r="8" fill={getNodeColor(machines[0])} className={machines[0].status !== 'Good' ? 'animate-pulse' : ''} />
                <text x="50" y="93" fill={darkMode ? '#94a3b8' : '#334155'} fontSize="8" textAnchor="middle" className="font-mono font-bold">M1 (CNC)</text>
              </g>
              {/* Robot Arm */}
              <g className="cursor-pointer" onClick={() => setSelectedMachineId('M2')}>
                <circle cx="120" cy="70" r="14" fill={selectedMachineId === 'M2' ? 'rgba(59,130,246,0.3)' : 'transparent'} stroke={selectedMachineId === 'M2' ? '#3b82f6' : 'transparent'} strokeWidth="1" />
                <circle cx="120" cy="70" r="8" fill={getNodeColor(machines[1])} />
                <text x="120" y="93" fill={darkMode ? '#94a3b8' : '#334155'} fontSize="8" textAnchor="middle" className="font-mono font-bold">M2 (ARM)</text>
              </g>
              {/* Conveyor */}
              <g className="cursor-pointer" onClick={() => setSelectedMachineId('M3')}>
                <circle cx="190" cy="70" r="14" fill={selectedMachineId === 'M3' ? 'rgba(59,130,246,0.3)' : 'transparent'} stroke={selectedMachineId === 'M3' ? '#3b82f6' : 'transparent'} strokeWidth="1" />
                <circle cx="190" cy="70" r="8" fill={getNodeColor(machines[2])} className={machines[2].status === 'Warning' ? 'animate-pulse' : ''} />
                <text x="190" y="93" fill={darkMode ? '#94a3b8' : '#334155'} fontSize="8" textAnchor="middle" className="font-mono font-bold">M3 (CONV)</text>
              </g>

              {/* ZONE B: Line B */}
              <rect x="15" y="145" width="220" height="90" rx="6" stroke="#6366f1" strokeWidth="1.5" strokeDasharray="3 3" fill="rgba(99, 102, 241, 0.03)" />
              <text x="25" y="162" fill="#6366f1" fontSize="10" className="font-mono font-bold">PRODUCTION LINE B (Molding & Press)</text>
              {/* Molding Machine */}
              <g className="cursor-pointer" onClick={() => setSelectedMachineId('M4')}>
                <circle cx="60" cy="200" r="14" fill={selectedMachineId === 'M4' ? 'rgba(99,102,241,0.3)' : 'transparent'} stroke={selectedMachineId === 'M4' ? '#6366f1' : 'transparent'} strokeWidth="1" />
                <circle cx="60" cy="200" r="8" fill={getNodeColor(machines[3])} />
                <text x="60" y="223" fill={darkMode ? '#94a3b8' : '#334155'} fontSize="8" textAnchor="middle" className="font-mono font-bold">M4 (MOLD)</text>
              </g>
              {/* Hydraulic Press */}
              <g className="cursor-pointer" onClick={() => setSelectedMachineId('M5')}>
                <circle cx="160" cy="200" r="14" fill={selectedMachineId === 'M5' ? 'rgba(99,102,241,0.3)' : 'transparent'} stroke={selectedMachineId === 'M5' ? '#6366f1' : 'transparent'} strokeWidth="1" />
                <circle cx="160" cy="200" r="8" fill={getNodeColor(machines[4])} className={machines[4].status === 'Critical' ? 'animate-ping' : ''} />
                <text x="160" y="223" fill={darkMode ? '#94a3b8' : '#334155'} fontSize="8" textAnchor="middle" className="font-mono font-bold">M5 (PRESS)</text>
              </g>

              {/* ZONE C: Warehouse */}
              <rect x="260" y="15" width="225" height="90" rx="6" stroke="#ec4899" strokeWidth="1.5" strokeDasharray="3 3" fill="rgba(236, 72, 153, 0.03)" />
              <text x="270" y="32" fill="#ec4899" fontSize="10" className="font-mono font-bold">WAREHOUSE & LOGISTICS (ASRS)</text>
              {/* Crane */}
              <g className="cursor-pointer" onClick={() => setSelectedMachineId('M6')}>
                <circle cx="310" cy="70" r="14" fill={selectedMachineId === 'M6' ? 'rgba(236,72,153,0.3)' : 'transparent'} stroke={selectedMachineId === 'M6' ? '#ec4899' : 'transparent'} strokeWidth="1" />
                <circle cx="310" cy="70" r="8" fill={getNodeColor(machines[5])} />
                <text x="310" y="93" fill={darkMode ? '#94a3b8' : '#334155'} fontSize="8" textAnchor="middle" className="font-mono font-bold">M6 (CRANE)</text>
              </g>
              {/* Chiller */}
              <g className="cursor-pointer" onClick={() => setSelectedMachineId('M7')}>
                <circle cx="415" cy="70" r="14" fill={selectedMachineId === 'M7' ? 'rgba(236,72,153,0.3)' : 'transparent'} stroke={selectedMachineId === 'M7' ? '#ec4899' : 'transparent'} strokeWidth="1" />
                <circle cx="415" cy="70" r="8" fill={getNodeColor(machines[6])} />
                <text x="415" y="93" fill={darkMode ? '#94a3b8' : '#334155'} fontSize="8" textAnchor="middle" className="font-mono font-bold">M7 (CHILL)</text>
              </g>

              {/* ZONE D: Assembly */}
              <rect x="260" y="125" width="225" height="70" rx="6" stroke="#eab308" strokeWidth="1.5" strokeDasharray="3 3" fill="rgba(234, 179, 8, 0.03)" />
              <text x="270" y="140" fill="#eab308" fontSize="10" className="font-mono font-bold">ASSEMBLY SECTOR</text>
              {/* Screwing */}
              <g className="cursor-pointer" onClick={() => setSelectedMachineId('M8')}>
                <circle cx="310" cy="165" r="14" fill={selectedMachineId === 'M8' ? 'rgba(234,179,8,0.3)' : 'transparent'} stroke={selectedMachineId === 'M8' ? '#eab308' : 'transparent'} strokeWidth="1" />
                <circle cx="310" cy="165" r="8" fill={getNodeColor(machines[7])} />
                <text x="310" y="187" fill={darkMode ? '#94a3b8' : '#334155'} fontSize="8" textAnchor="middle" className="font-mono font-bold">M8 (SCREW)</text>
              </g>
              {/* Gripper */}
              <g className="cursor-pointer" onClick={() => setSelectedMachineId('M9')}>
                <circle cx="415" cy="165" r="14" fill={selectedMachineId === 'M9' ? 'rgba(234,179,8,0.3)' : 'transparent'} stroke={selectedMachineId === 'M9' ? '#eab308' : 'transparent'} strokeWidth="1" />
                <circle cx="415" cy="165" r="8" fill={getNodeColor(machines[8])} />
                <text x="415" y="187" fill={darkMode ? '#94a3b8' : '#334155'} fontSize="8" textAnchor="middle" className="font-mono font-bold">M9 (GRIP)</text>
              </g>

              {/* ZONE E: Quality Inspection */}
              <rect x="15" y="260" width="220" height="75" rx="6" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" fill="rgba(16, 185, 129, 0.03)" />
              <text x="25" y="275" fill="#10b981" fontSize="10" className="font-mono font-bold">QUALITY INSPECTION (CV)</text>
              {/* Optical Scanner */}
              <g className="cursor-pointer" onClick={() => setSelectedMachineId('M10')}>
                <circle cx="70" cy="300" r="14" fill={selectedMachineId === 'M10' ? 'rgba(16,185,129,0.3)' : 'transparent'} stroke={selectedMachineId === 'M10' ? '#10b981' : 'transparent'} strokeWidth="1" />
                <circle cx="70" cy="300" r="8" fill={getNodeColor(machines[9])} />
                <text x="70" y="322" fill={darkMode ? '#94a3b8' : '#334155'} fontSize="8" textAnchor="middle" className="font-mono font-bold">M10 (SCAN)</text>
              </g>
              {/* Leak Tester */}
              <g className="cursor-pointer" onClick={() => setSelectedMachineId('M11')}>
                <circle cx="170" cy="300" r="14" fill={selectedMachineId === 'M11' ? 'rgba(16,185,129,0.3)' : 'transparent'} stroke={selectedMachineId === 'M11' ? '#10b981' : 'transparent'} strokeWidth="1" />
                <circle cx="170" cy="300" r="8" fill={getNodeColor(machines[10])} />
                <text x="170" y="322" fill={darkMode ? '#94a3b8' : '#334155'} fontSize="8" textAnchor="middle" className="font-mono font-bold">M11 (LEAK)</text>
              </g>

              {/* ZONE F: Packaging */}
              <rect x="260" y="215" width="225" height="120" rx="6" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="3 3" fill="rgba(6, 182, 210, 0.03)" />
              <text x="270" y="230" fill="#06b6d4" fontSize="10" className="font-mono font-bold">PACKAGING & SHIPPING</text>
              {/* Shrink Wrapper */}
              <g className="cursor-pointer" onClick={() => setSelectedMachineId('M12')}>
                <circle cx="360" cy="275" r="14" fill={selectedMachineId === 'M12' ? 'rgba(6,182,210,0.3)' : 'transparent'} stroke={selectedMachineId === 'M12' ? '#06b6d4' : 'transparent'} strokeWidth="1" />
                <circle cx="360" cy="275" r="8" fill={getNodeColor(machines[11])} />
                <text x="360" y="298" fill={darkMode ? '#94a3b8' : '#334155'} fontSize="8" textAnchor="middle" className="font-mono font-bold">M12 (WRAP)</text>
              </g>

            </svg>

            <div className="absolute bottom-2 left-2 text-[10px] text-slate-500 font-mono">
              Tata Robotics CAD System (T-700)
            </div>
          </div>
        </div>

        {/* MACHINE DETAIL INSPECTOR CARD */}
        <div className="space-y-4">
          
          <div className={`p-5 rounded-xl border relative overflow-hidden flex flex-col justify-between h-full ${
            darkMode ? 'glass-panel' : 'glass-panel-light'
          }`}>
            
            {/* Scan overlay effect */}
            <div className="scan-line"></div>

            <div className="border-b pb-3 mb-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="bg-blue-600/10 text-blue-400 font-mono text-[9px] font-bold px-2 py-0.5 rounded">
                    NODE: {selectedMachine.id}
                  </span>
                  <h3 className="font-bold text-base mt-1.5">{selectedMachine.name}</h3>
                  <p className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Location: {selectedMachine.line}
                  </p>
                </div>
                
                {/* Health Indicator Badge */}
                <div className="text-right">
                  <span className={`inline-block px-2.5 py-1 rounded-md text-[10px] font-bold ${
                    selectedMachine.status === 'Critical' 
                      ? 'bg-red-500/10 text-red-400 border border-red-500/20' 
                      : selectedMachine.status === 'Warning'
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  }`}>
                    {selectedMachine.status}
                  </span>
                  <span className="block text-xl font-bold font-mono mt-1 text-slate-300">{selectedMachine.health}%</span>
                </div>
              </div>
            </div>

            {/* Sensor Telemetry Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs font-mono mb-4">
              
              <div className={`p-2.5 rounded border flex items-center justify-between ${darkMode ? 'bg-slate-950/40 border-slate-850' : 'bg-slate-50 border-slate-200'}`}>
                <div>
                  <span className="text-[9px] block text-slate-500 uppercase">Temperature</span>
                  <span className="font-bold text-slate-200">{selectedMachine.temperature}°C</span>
                </div>
                <Thermometer size={16} className="text-blue-400" />
              </div>

              <div className={`p-2.5 rounded border flex items-center justify-between ${darkMode ? 'bg-slate-950/40 border-slate-850' : 'bg-slate-50 border-slate-200'}`}>
                <div>
                  <span className="text-[9px] block text-slate-500 uppercase">Vibration</span>
                  <span className="font-bold text-slate-200">{selectedMachine.vibration} mm/s</span>
                </div>
                <Activity size={16} className="text-yellow-400" />
              </div>

              <div className={`p-2.5 rounded border flex items-center justify-between ${darkMode ? 'bg-slate-950/40 border-slate-850' : 'bg-slate-50 border-slate-200'}`}>
                <div>
                  <span className="text-[9px] block text-slate-500 uppercase">Velocity (RPM)</span>
                  <span className="font-bold text-slate-200">{selectedMachine.rpm}</span>
                </div>
                <RotateCw size={16} className="text-purple-400" />
              </div>

              <div className={`p-2.5 rounded border flex items-center justify-between ${darkMode ? 'bg-slate-950/40 border-slate-850' : 'bg-slate-50 border-slate-200'}`}>
                <div>
                  <span className="text-[9px] block text-slate-500 uppercase">Total Current</span>
                  <span className="font-bold text-slate-200">{selectedMachine.current}A</span>
                </div>
                <Activity size={16} className="text-cyan-400" />
              </div>

              <div className={`p-2.5 rounded border flex items-center justify-between ${darkMode ? 'bg-slate-950/40 border-slate-850' : 'bg-slate-50 border-slate-200'}`}>
                <div>
                  <span className="text-[9px] block text-slate-500 uppercase">Power Load</span>
                  <span className="font-bold text-slate-200">{selectedMachine.power} kW</span>
                </div>
                <Zap size={16} className="text-amber-400" />
              </div>

              <div className={`p-2.5 rounded border flex items-center justify-between ${darkMode ? 'bg-slate-950/40 border-slate-850' : 'bg-slate-50 border-slate-200'}`}>
                <div>
                  <span className="text-[9px] block text-slate-500 uppercase">Remaining RUL</span>
                  <span className={`font-bold ${selectedMachine.rul < 20 ? 'text-red-400 animate-pulse font-extrabold' : 'text-emerald-400'}`}>
                    {selectedMachine.rul} Days
                  </span>
                </div>
                <Clock size={16} className="text-emerald-400" />
              </div>

            </div>

            {/* Explainable AI (XAI) Recommendation */}
            <div className={`p-3 rounded-lg border text-xs leading-relaxed space-y-1 mb-4 ${
              selectedMachine.status === 'Critical' 
                ? 'bg-red-950/20 border-red-500/20 text-red-300' 
                : selectedMachine.status === 'Warning'
                  ? 'bg-amber-950/20 border-amber-500/20 text-amber-300'
                  : 'bg-emerald-950/10 border-emerald-500/20 text-emerald-400'
            }`}>
              <div className="font-bold flex items-center gap-1 uppercase tracking-wider text-[9px]">
                <Gauge size={11} /> Edge AI Diagnostics & XAI Recommendation
              </div>
              <p>{getTwinAIDiagnostic(selectedMachine)}</p>
            </div>

            {/* Manual Controls for Live Demoplaying */}
            <div className={`border-t pt-3 ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-slate-500 uppercase font-mono">Demo Control Node</span>
                {selectedMachine.status !== 'Good' && (
                  <button 
                    onClick={handleResetMachine}
                    className="text-[9px] text-emerald-400 hover:underline flex items-center gap-1"
                  >
                    <RotateCcw size={10} /> Reset Machine Telemetry
                  </button>
                )}
              </div>

              {/* Inject Fault Trigger Buttons */}
              <div className="grid grid-cols-2 gap-1.5 text-[9px] font-mono">
                <button
                  onClick={() => handleInjectFault('bearing_wear')}
                  className="bg-red-950/40 hover:bg-red-950/70 border border-red-500/30 text-red-300 px-2 py-1.5 rounded transition flex items-center justify-center gap-1"
                >
                  <Play size={10} /> Inject Bearing Wear
                </button>
                <button
                  onClick={() => handleInjectFault('overheating')}
                  className="bg-amber-950/40 hover:bg-amber-950/70 border border-amber-500/30 text-amber-300 px-2 py-1.5 rounded transition flex items-center justify-center gap-1"
                >
                  <Play size={10} /> Inject Thermal Leak
                </button>
                <button
                  onClick={() => handleInjectFault('electrical_surge')}
                  className="bg-yellow-950/40 hover:bg-yellow-950/70 border border-yellow-500/30 text-yellow-300 px-2 py-1.5 rounded transition flex items-center justify-center gap-1"
                >
                  <Play size={10} /> Inject Elec Surge
                </button>
                <button
                  onClick={() => handleInjectFault('oil_leak')}
                  className="bg-orange-950/40 hover:bg-orange-950/70 border border-orange-500/30 text-orange-300 px-2 py-1.5 rounded transition flex items-center justify-center gap-1"
                >
                  <Play size={10} /> Inject Oil Leak
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
