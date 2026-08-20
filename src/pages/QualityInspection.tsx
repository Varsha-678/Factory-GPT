import React, { useState } from 'react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell, 
  LineChart, 
  Line 
} from 'recharts';
import { Layers, ShieldCheck, AlertCircle, Grid, HelpCircle, Activity } from 'lucide-react';

interface QualityInspectionProps {
  darkMode: boolean;
}

interface DefectCell {
  x: number;
  y: number;
  type: 'Scratch' | 'Dent' | 'Crack' | 'Dimension Error' | 'Paint Defect' | 'None';
  confidence: number;
  operator: string;
}

export default function QualityInspection({ darkMode }: QualityInspectionProps) {
  const [selectedCell, setSelectedCell] = useState<DefectCell | null>({
    x: 3,
    y: 2,
    type: 'Crack',
    confidence: 0.94,
    operator: 'YOLOv11-Nano (Edge Node 4)'
  });

  // Aggregated Stats
  const totalInspected = 3840;
  const acceptedParts = 3804;
  const rejectedParts = 36;
  const rejectionRate = parseFloat(((rejectedParts / totalInspected) * 100).toFixed(2));
  const accuracy = 99.42;

  // Defect count mapping
  const defectTypeData = [
    { name: 'Scratch', count: 12, color: '#f59e0b' },
    { name: 'Dent', count: 8, color: '#f97316' },
    { name: 'Crack', count: 6, color: '#ef4444' },
    { name: 'Dimension Error', count: 4, color: '#8b5cf6' },
    { name: 'Paint Defect', count: 6, color: '#ec4899' },
  ];

  // Grid Mapping (8x5) representing Product Scanning Surface
  const gridRows = 5;
  const gridCols = 8;
  const defectCells: Record<string, DefectCell> = {
    '1-3': { x: 1, y: 3, type: 'Scratch', confidence: 0.88, operator: 'YOLOv11-Nano (Edge Node 4)' },
    '3-2': { x: 3, y: 2, type: 'Crack', confidence: 0.94, operator: 'YOLOv11-Nano (Edge Node 4)' },
    '5-4': { x: 5, y: 4, type: 'Dent', confidence: 0.91, operator: 'YOLOv11-Nano (Edge Node 4)' },
    '7-1': { x: 7, y: 1, type: 'Paint Defect', confidence: 0.86, operator: 'YOLOv11-Nano (Edge Node 4)' },
    '2-0': { x: 2, y: 0, type: 'Dimension Error', confidence: 0.95, operator: 'YOLOv11-Nano (Edge Node 4)' },
  };

  // Recharts Quality rate timeline over shift hours
  const qualityTimelineData = [
    { hour: '08:00', rate: 99.5 },
    { hour: '09:00', rate: 99.3 },
    { hour: '10:00', rate: 99.6 },
    { hour: '11:00', rate: 98.9 }, // minor breach
    { hour: '12:00', rate: 99.4 },
    { hour: '13:00', rate: 99.7 },
    { hour: '14:00', rate: 99.2 },
    { hour: '15:00', rate: 99.5 },
  ];

  const getCellBgColor = (x: number, y: number) => {
    const defect = defectCells[`${x}-${y}`];
    if (!defect) return 'bg-slate-950/40 hover:bg-slate-900 border-slate-900/60';
    if (defect.type === 'Crack') return 'bg-red-600/30 border-red-500 hover:bg-red-600/40';
    if (defect.type === 'Dent' || defect.type === 'Dimension Error') return 'bg-orange-600/30 border-orange-500 hover:bg-orange-600/40';
    return 'bg-yellow-600/30 border-yellow-500 hover:bg-yellow-600/40';
  };

  return (
    <div className="space-y-6">
      
      {/* Overview stats cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        
        <div className={`p-4 rounded-xl border ${darkMode ? 'glass-panel' : 'glass-panel-light'}`}>
          <span className={`text-[10px] block font-bold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Inspected Today
          </span>
          <span className="text-2xl font-black mt-1 font-mono text-blue-400">{totalInspected} <span className="text-[10px] font-normal text-slate-500">pcs</span></span>
        </div>

        <div className={`p-4 rounded-xl border ${darkMode ? 'glass-panel' : 'glass-panel-light'}`}>
          <span className={`text-[10px] block font-bold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Accepted Parts
          </span>
          <span className="text-2xl font-black mt-1 font-mono text-emerald-400">{acceptedParts}</span>
        </div>

        <div className={`p-4 rounded-xl border ${darkMode ? 'glass-panel' : 'glass-panel-light'}`}>
          <span className={`text-[10px] block font-bold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Rejected Parts
          </span>
          <span className={`text-2xl font-black mt-1 font-mono ${rejectedParts > 0 ? 'text-red-400' : 'text-slate-400'}`}>{rejectedParts}</span>
        </div>

        <div className={`p-4 rounded-xl border ${darkMode ? 'glass-panel' : 'glass-panel-light'}`}>
          <span className={`text-[10px] block font-bold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Rejection Rate
          </span>
          <span className="text-2xl font-black mt-1 font-mono text-indigo-400">{rejectionRate}%</span>
        </div>

        <div className={`p-4 rounded-xl border ${darkMode ? 'glass-panel' : 'glass-panel-light'}`}>
          <span className={`text-[10px] block font-bold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Scan Accuracy
          </span>
          <span className="text-2xl font-black mt-1 font-mono text-cyan-400">{accuracy}%</span>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* INTERACTIVE SPATIAL DEFECT HEATMAP GRID */}
        <div className={`lg:col-span-2 p-5 rounded-xl border flex flex-col justify-between ${
          darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200'
        }`}>
          <div>
            <h3 className="font-bold text-sm tracking-wide mb-1 flex items-center gap-1.5">
              <Grid size={16} className="text-blue-500" /> Inspected Surface Defect Heatmap
            </h3>
            <p className={`text-[10px] mb-4 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Spatial layout of defect locations on parts casing. Hover and click highlighted blocks.
            </p>
          </div>

          {/* Interactive grid */}
          <div className="flex-1 flex items-center justify-center p-4 min-h-[220px]">
            <div className="grid grid-cols-8 gap-2 w-full max-w-lg">
              {Array.from({ length: gridRows }).map((_, rIdx) => (
                <React.Fragment key={rIdx}>
                  {Array.from({ length: gridCols }).map((_, cIdx) => {
                    const cellKey = `${cIdx}-${rIdx}`;
                    const defect = defectCells[cellKey];
                    const isSelected = selectedCell && selectedCell.x === cIdx && selectedCell.y === rIdx;
                    return (
                      <button
                        key={cIdx}
                        onClick={() => {
                          if (defect) setSelectedCell(defect);
                          else setSelectedCell({ x: cIdx, y: rIdx, type: 'None', confidence: 0, operator: 'N/A' });
                        }}
                        className={`h-10 sm:h-12 border rounded transition-all flex items-center justify-center relative ${getCellBgColor(cIdx, rIdx)} ${
                          isSelected ? 'ring-2 ring-blue-500 border-transparent scale-[1.04]' : 'border-slate-850'
                        }`}
                        title={defect ? `${defect.type} (${(defect.confidence * 100).toFixed(0)}%)` : `Pos: X${cIdx} Y${rIdx}`}
                      >
                        {defect && (
                          <span className="w-2.5 h-2.5 rounded-full bg-white opacity-80 animate-pulse"></span>
                        )}
                        <span className="absolute bottom-0.5 right-1 text-[7px] text-slate-600 font-mono">
                          X{cIdx}Y{rIdx}
                        </span>
                      </button>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="text-[10px] font-mono text-slate-500 border-t border-slate-850 pt-2.5 mt-3 text-center">
            Heat intensity: Green (Pass) &bull; Yellow (Minor Scratch/Paint) &bull; Orange/Red (Casing Crack/Dent)
          </div>
        </div>

        {/* SELECT CELL DIAGNOSTIC DETAIL */}
        <div className="space-y-4">
          
          <div className={`p-5 rounded-xl border flex flex-col justify-between ${
            darkMode ? 'glass-panel' : 'glass-panel-light'
          }`}>
            <div>
              <h3 className="font-bold text-xs uppercase tracking-wider text-blue-400 border-b pb-2 mb-3">Defect coordinate detail</h3>
              
              {selectedCell ? (
                <div className="space-y-3.5 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-500">COORDINATE NODE:</span>
                    <span className="font-bold text-slate-200">X: {selectedCell.x} | Y: {selectedCell.y}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-500">DEFECT DETECTED:</span>
                    <span className={`font-bold ${selectedCell.type === 'None' ? 'text-emerald-400' : 'text-red-400 animate-pulse'}`}>
                      {selectedCell.type.toUpperCase()}
                    </span>
                  </div>

                  {selectedCell.type !== 'None' && (
                    <>
                      <div className="flex justify-between">
                        <span className="text-slate-500">CONFIDENCE RATING:</span>
                        <span className="font-bold text-slate-350">{(selectedCell.confidence * 100).toFixed(1)}%</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-slate-500">INSPECT MODEL:</span>
                        <span className="font-bold text-slate-350">{selectedCell.operator}</span>
                      </div>

                      <div className={`p-2.5 rounded border text-[11px] font-sans leading-relaxed ${
                        darkMode ? 'bg-slate-950/40 border-slate-850 text-red-300' : 'bg-red-50 text-red-700'
                      }`}>
                        <strong>RCA:</strong> Mechanical vibration or micro-friction during packaging tool shifts has caused a surface {selectedCell.type.toLowerCase()} fault. Action logged in Quality reports.
                      </div>
                    </>
                  )}

                  {selectedCell.type === 'None' && (
                    <div className="text-slate-500 italic font-sans py-4 text-center">
                      Clean scan. No surface anomalies found at this coordinate.
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8 text-xs text-slate-500 italic">
                  Select a coordinate block in the heatmap grid.
                </div>
              )}
            </div>
          </div>

        </div>

      </div>

      {/* Recharts quality breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Defect count chart */}
        <div className={`p-5 rounded-xl border ${darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200 shadow-sm'}`}>
          <div className="border-b pb-3 mb-4">
            <h3 className="font-bold text-sm tracking-wide">Quality Defect Class Frequencies</h3>
            <p className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Total defect counts categorized by YOLOv11 classification heads</p>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={defectTypeData} layout="vertical" margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid stroke={darkMode ? 'rgba(51, 65, 85, 0.15)' : '#e2e8f0'} strokeDasharray="3 3" />
                <XAxis type="number" tick={{ fontSize: 9 }} stroke={darkMode ? '#475569' : '#94a3b8'} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 9 }} stroke={darkMode ? '#475569' : '#94a3b8'} />
                <Tooltip wrapperStyle={{ fontSize: 10 }} />
                <Bar dataKey="count" fill="#fbbf24" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quality Timeline */}
        <div className={`p-5 rounded-xl border ${darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200 shadow-sm'}`}>
          <div className="border-b pb-3 mb-4">
            <h3 className="font-bold text-sm tracking-wide">Quality Rate Timeline (Shift Trend)</h3>
            <p className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Real-time percentage index of QA passes over time</p>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={qualityTimelineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid stroke={darkMode ? 'rgba(51, 65, 85, 0.15)' : '#e2e8f0'} strokeDasharray="3 3" />
                <XAxis dataKey="hour" tick={{ fontSize: 9 }} stroke={darkMode ? '#475569' : '#94a3b8'} />
                <YAxis domain={[98, 100]} tick={{ fontSize: 9 }} stroke={darkMode ? '#475569' : '#94a3b8'} />
                <Tooltip wrapperStyle={{ fontSize: 10 }} />
                <Line type="monotone" dataKey="rate" name="Quality Rate (%)" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
}
