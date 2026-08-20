import React, { useState, useRef } from 'react';
import { Camera, Upload, AlertCircle, CheckCircle, ShieldCheck, Eye, Terminal, Sparkles } from 'lucide-react';
import { PRESET_INSPECTIONS, CVDetection, CVInspectionResult } from '../utils/aiEngine';

interface CameraInspectionProps {
  darkMode: boolean;
}

export default function CameraInspection({ darkMode }: CameraInspectionProps) {
  const [selectedCase, setSelectedCase] = useState<string>('motor_shaft.jpg');
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [isInspecting, setIsInspecting] = useState(false);
  const [inspectionLog, setInspectionLog] = useState<string[]>([
    'Initializing YOLOv11 Engine...',
    'Loading TensorRT Execution Provider...',
    'Jetson Orin GPU warming complete. Standby for live camera streams.'
  ]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeResult: CVInspectionResult = PRESET_INSPECTIONS[selectedCase] || PRESET_INSPECTIONS['motor_shaft.jpg'];

  const triggerUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCustomImage(reader.result as string);
        setIsInspecting(true);
        setInspectionLog(prev => [
          ...prev,
          `[${new Date().toLocaleTimeString()}] Custom image received.`,
          `[${new Date().toLocaleTimeString()}] Rescaling to 640x640 input shape.`,
          `[${new Date().toLocaleTimeString()}] Running YOLOv11 defect inference pipeline...`
        ]);

        // Mock inspection completion
        setTimeout(() => {
          setIsInspecting(false);
          setInspectionLog(prev => [
            ...prev,
            `[${new Date().toLocaleTimeString()}] Inference finished in 14.8ms.`,
            `[${new Date().toLocaleTimeString()}] Defect detected: Surface Crack (Confidence: 87.5%)`
          ]);
        }, 1200);
      };
      reader.readAsDataURL(file);
    }
  };

  // Switch preset cases and log events
  const handleCaseChange = (caseKey: string) => {
    setSelectedCase(caseKey);
    setCustomImage(null);
    const caseTitle = PRESET_INSPECTIONS[caseKey].title;
    const model = PRESET_INSPECTIONS[caseKey].modelUsed;
    setInspectionLog(prev => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] Switched camera feed to: ${caseTitle}`,
      `[${new Date().toLocaleTimeString()}] Compiling ${model} for OpenVINO / TensorRT provider...`,
      `[${new Date().toLocaleTimeString()}] Inference complete. Detected ${PRESET_INSPECTIONS[caseKey].detections.length} bounding anomalies.`
    ]);
  };

  // Mock preset image rendering
  const getPresetPlaceholderSVG = (caseKey: string) => {
    // Return custom mock stylized vectors inside a box instead of real images
    if (caseKey === 'motor_shaft.jpg') {
      return (
        <svg className="w-full h-full text-slate-400" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Steel Shaft */}
          <rect x="50" y="110" width="300" height="80" rx="4" fill="#64748b" />
          {/* Shaft shoulder */}
          <rect x="250" y="90" width="40" height="120" rx="2" fill="#475569" />
          {/* Keyway slot */}
          <rect x="90" y="130" width="100" height="15" fill="#334155" />
          {/* Surface Crack detail */}
          <path d="M 120 145 L 128 140 L 132 147 L 140 142 L 145 152" stroke="#f87171" strokeWidth="2.5" />
          {/* Rust dots */}
          <circle cx="280" cy="120" r="4" fill="#ea580c" opacity="0.8" />
          <circle cx="270" cy="135" r="5" fill="#ea580c" opacity="0.8" />
          <circle cx="285" cy="150" r="3" fill="#ea580c" opacity="0.8" />
        </svg>
      );
    }
    if (caseKey === 'hydraulic_pump.jpg') {
      return (
        <svg className="w-full h-full text-slate-400" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Pump Cylinder */}
          <circle cx="200" cy="150" r="70" fill="#475569" stroke="#94a3b8" strokeWidth="2" />
          <circle cx="200" cy="150" r="40" fill="#1e293b" />
          {/* Pulley belt assembly */}
          <line x1="200" y1="150" x2="60" y2="70" stroke="#3b82f6" strokeWidth="8" />
          {/* Belt sagging curve */}
          <path d="M 60 70 Q 130 130 200 150" stroke="#f59e0b" strokeWidth="4" strokeDasharray="3 3" />
          {/* Oil puddle */}
          <path d="M 160 210 Q 200 240 250 220 Q 220 200 160 210" fill="#b45309" opacity="0.8" />
          <ellipse cx="200" cy="225" rx="30" ry="10" fill="#78350f" opacity="0.9" />
        </svg>
      );
    }
    if (caseKey === 'assembly_gear.jpg') {
      return (
        <svg className="w-full h-full text-slate-400" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Gear case */}
          <rect x="80" y="50" width="240" height="200" rx="10" fill="#334155" stroke="#475569" strokeWidth="3" />
          {/* Flange Bolts circle */}
          <circle cx="200" cy="150" r="60" stroke="#64748b" strokeWidth="1" strokeDasharray="5 5" />
          {/* Bolts (Hexagons) */}
          <polygon points="200,85 205,90 205,97 200,102 195,97 195,90" fill="#94a3b8" />
          <polygon points="260,150 265,155 265,162 260,167 255,162 255,155" fill="#94a3b8" />
          <polygon points="140,150 145,155 145,162 140,167 135,162 135,155" fill="#94a3b8" />
          {/* Missing Bolt thread */}
          <circle cx="200" cy="210" r="5" fill="#1e293b" stroke="#ef4444" strokeWidth="1.5" />
          {/* Bent metal bracket */}
          <path d="M 100 220 L 150 240 L 170 230" stroke="#f87171" strokeWidth="4" />
        </svg>
      );
    }
    // Normal Case
    return (
      <svg className="w-full h-full text-slate-400" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Nominal clean pump */}
        <circle cx="200" cy="150" r="60" fill="#475569" stroke="#10b981" strokeWidth="3" />
        <rect x="185" y="60" width="30" height="30" fill="#64748b" />
        <rect x="100" y="135" width="85" height="30" fill="#64748b" />
        <rect x="215" y="135" width="85" height="30" fill="#64748b" />
        <circle cx="200" cy="150" r="20" fill="#1e293b" />
      </svg>
    );
  };

  return (
    <div className="space-y-6">
      
      {/* Configuration Header */}
      <div className={`p-4 rounded-xl border flex flex-col md:flex-row items-center justify-between gap-4 ${
        darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${darkMode ? 'bg-blue-950/40 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
            <Camera size={20} />
          </div>
          <div>
            <h2 className="text-sm font-bold">Edge AI Computer Vision Core</h2>
            <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Autonomous visual defect cataloger. Analyzes motor casings, fluid dynamics, and assembly alignment.
            </p>
          </div>
        </div>

        {/* Dropdown presets selection */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-450 font-mono hidden sm:inline">SELECT FEED:</span>
          <select
            value={selectedCase}
            onChange={(e) => handleCaseChange(e.target.value)}
            className={`text-xs px-2.5 py-1.5 rounded border font-medium ${
              darkMode ? 'bg-slate-950 border-slate-850 text-slate-350' : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          >
            <option value="motor_shaft.jpg">Case A: Electric Motor Core (Cracks & Corrosion)</option>
            <option value="hydraulic_pump.jpg">Case B: Hydraulic Pump (Oil Leak & Slack)</option>
            <option value="assembly_gear.jpg">Case C: Assembly Gears (Missing Bolt & Bent Plate)</option>
            <option value="normal_pump.jpg">Case D: Normal Pump Assembly (PASS)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LIVE INFERENCE VIDEO DISPLAY */}
        <div className={`lg:col-span-2 p-5 rounded-xl border flex flex-col justify-between ${
          darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-sm tracking-wide flex items-center gap-1.5">
              <Eye size={16} className="text-blue-500" /> Live Vision Inference Stream
            </h3>
            <span className="bg-red-600/10 text-red-400 border border-red-500/25 text-[9px] font-mono font-bold px-2 py-0.5 rounded flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span> LIVE SIMULATED STREAM
            </span>
          </div>

          {/* Canvas area drawing Bounding Boxes overlay */}
          <div className="w-full relative h-[300px] sm:h-[350px] bg-slate-950 rounded-lg overflow-hidden flex items-center justify-center border border-slate-850/60 shadow-inner">
            
            {/* Background vector drawing depending on case */}
            {customImage ? (
              <img src={customImage} alt="Uploaded source" className="max-w-full max-h-full object-contain" />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-6">
                {getPresetPlaceholderSVG(selectedCase)}
              </div>
            )}

            {/* Bounding box rendering overlay */}
            {!isInspecting && !customImage && activeResult.detections.map((d, index) => (
              <div
                key={index}
                className="absolute border-2 border-red-500 bg-red-500/5 group transition"
                style={{
                  left: `${d.bbox[0]}%`,
                  top: `${d.bbox[1]}%`,
                  width: `${d.bbox[2]}%`,
                  height: `${d.bbox[3]}%`
                }}
              >
                <span className="absolute left-0 -top-4.5 bg-red-600 text-white font-mono text-[9px] font-bold px-1.5 py-0.2 rounded truncate">
                  {d.label} ({(d.confidence * 100).toFixed(0)}%)
                </span>
              </div>
            ))}

            {/* Inspecting Spinner Overlay */}
            {isInspecting && (
              <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center gap-3">
                <div className="w-10 h-10 border-4 border-t-blue-500 border-r-transparent border-slate-800 rounded-full animate-spin"></div>
                <span className="font-mono text-xs text-blue-400 uppercase tracking-widest animate-pulse">Running Neural Inference...</span>
              </div>
            )}

            <div className="scan-line"></div>
          </div>

          {/* Upload Button */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 pt-3 border-t border-slate-850">
            <span className={`text-[10px] font-mono ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
              Resolution: 640x640px | AI Engine: {activeResult.modelUsed}
            </span>
            
            <div className="flex gap-2">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept="image/*"
                className="hidden"
              />
              <button 
                onClick={triggerUploadClick}
                className={`px-4 py-2 border rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                  darkMode ? 'bg-slate-900 border-slate-850 hover:bg-slate-800 text-slate-350' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Upload size={14} /> Upload Custom Inspection Image
              </button>
            </div>
          </div>
        </div>

        {/* DIAGNOSTIC RESULTS / EXPLAINABLE AI */}
        <div className="space-y-4">
          
          {/* Defect Status Details */}
          <div className={`p-5 rounded-xl border flex flex-col justify-between ${
            darkMode ? 'glass-panel' : 'glass-panel-light'
          }`}>
            <div>
              <h3 className="font-bold text-xs uppercase tracking-wider text-blue-400 border-b pb-2 mb-3">Defect Diagnoses Report</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold">Evaluation Status:</span>
                  {activeResult.hasDefect ? (
                    <span className="bg-red-500/15 border border-red-500/30 text-red-400 font-bold px-2 py-0.5 rounded text-[10px] flex items-center gap-1">
                      <AlertCircle size={10} /> REJECT / DEFECT FOUND
                    </span>
                  ) : (
                    <span className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-bold px-2 py-0.5 rounded text-[10px] flex items-center gap-1">
                      <CheckCircle size={10} /> NOMINAL / PASS
                    </span>
                  )}
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span>Model Confidence Score:</span>
                  <span className="font-mono font-bold text-slate-300">{(activeResult.confidenceScore * 100).toFixed(1)}%</span>
                </div>

                <div>
                  <span className="text-[10px] font-bold block text-slate-500 uppercase mb-1">Inference Summary</span>
                  <p className="text-xs leading-relaxed text-slate-300">{activeResult.overallExplanation}</p>
                </div>

                <div>
                  <span className="text-[10px] font-bold block text-slate-500 uppercase mb-1">Recommended Remediation</span>
                  <p className="text-xs leading-relaxed text-blue-400">{activeResult.recommendedAction}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Explainable AI (XAI) Explainer Panel */}
          <div className={`p-5 rounded-xl border ${
            darkMode ? 'glass-panel' : 'glass-panel-light'
          }`}>
            <h3 className="font-bold text-xs uppercase tracking-wider text-cyan-400 border-b pb-2 mb-3 flex items-center gap-1">
              <Sparkles size={13} /> Explainable AI (XAI) Heatmaps
            </h3>
            
            <div className="space-y-3">
              {activeResult.detections.length === 0 ? (
                <p className="text-xs text-slate-500 italic">No defects detected. Saliency maps confirm background is within nominal CAD envelopes.</p>
              ) : (
                activeResult.detections.map((d, i) => (
                  <div key={i} className={`p-2 rounded border text-[11px] leading-relaxed ${
                    darkMode ? 'bg-slate-950/40 border-slate-850 text-slate-300' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div className="font-bold text-red-400 flex items-center justify-between mb-1">
                      <span>{d.label} Explainer</span>
                      <span>{(d.confidence * 100).toFixed(0)}% Match</span>
                    </div>
                    <p>{d.xaiExplanation}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Embedded Terminal Log Console */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 text-[10px] font-mono text-emerald-400 h-44 flex flex-col justify-between overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-900 pb-1.5 mb-1.5 text-[9px] text-slate-500 uppercase tracking-widest">
              <span className="flex items-center gap-1"><Terminal size={11} /> Edge CV Terminal Output</span>
              <span>jetson@orin-nano-01</span>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-1 scrollbar-thin select-none">
              {inspectionLog.map((log, idx) => (
                <div key={idx} className="leading-tight break-all">
                  {log}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
