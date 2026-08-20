import React from 'react';
import { ShieldCheck, Cpu, Target, Award, ArrowRight } from 'lucide-react';

interface AboutProjectProps {
  darkMode: boolean;
}

export default function AboutProject({ darkMode }: AboutProjectProps) {
  const industries = [
    { title: 'Manufacturing', desc: 'CNC milling centers, automated conveyor grids, assembly lines, and high-speed wrappers.' },
    { title: 'Automotive', desc: 'Welding robot positioning, press shops, paint line inspection, and engine assembly calibration.' },
    { title: 'Heavy Machinery', desc: 'Hydraulic systems diagnostics, torque alignment tracking, and stress load modeling.' },
    { title: 'Construction Equipment', desc: 'Welding fatigue inspection, hydraulic cylinder wear logging, and structural tests.' },
    { title: 'Mining', desc: 'ASRS crane belt diagnostics, ventilation cooling chillers, and heavy excavator shaft monitoring.' },
    { title: 'Aerospace', desc: 'Precision coordinate machining checks, structural cracks scanning, and high-tolerance test rigs.' }
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto text-left">
      
      {/* Competitions Header Card */}
      <div className="bg-gradient-to-r from-blue-900/40 via-indigo-900/40 to-slate-900/40 border border-blue-500/25 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1 bg-blue-600 text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
            <Award size={10} /> Tata Technologies Innovation Entry
          </div>
          <h2 className="text-xl font-extrabold text-white">FactoryGPT Edge Platform</h2>
          <p className="text-xs text-slate-300 leading-relaxed max-w-xl">
            Demonstrating how local offline Edge AI compute, predictive sensor models, and computer vision can bridge the OT-IT gap and transform smart factories.
          </p>
        </div>
        <div className="w-16 h-16 rounded-xl bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400 font-black text-2xl flex-shrink-0 shadow-inner">
          IE4
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Problem Statement */}
        <div className={`p-5 rounded-xl border space-y-3 ${darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200 shadow-sm'}`}>
          <h3 className="font-bold text-xs uppercase tracking-wider text-red-400 flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-red-500" /> The Problem
          </h3>
          <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-650'}`}>
            Modern factories struggle with **OT-IT silos** where sensor telemetry stays isolated in local PLC nodes. **Unplanned downtime** costs manufacturers billions, while **quality defect leakage** damages supply chains. Standard cloud IoT platforms suffer from high latency and security issues, making on-premise execution highly desirable.
          </p>
        </div>

        {/* Card 2: The Innovation */}
        <div className={`p-5 rounded-xl border space-y-3 ${darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200 shadow-sm'}`}>
          <h3 className="font-bold text-xs uppercase tracking-wider text-blue-400 flex items-center gap-1.5">
            <Cpu size={14} className="text-blue-500" /> The Innovation
          </h3>
          <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-650'}`}>
            FactoryGPT Edge brings **Offline Edge AI** directly to the factory floor. By deploying **YOLOv11** optical classifiers for defect detection, **LSTM time-series** models for predictive diagnostics, and **Local LLM RAG** agents for interactive troubleshooting, it delivers real-time recommendations with zero external dependencies.
          </p>
        </div>

        {/* Card 3: Objectives */}
        <div className={`p-5 rounded-xl border space-y-3 ${darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200 shadow-sm'}`}>
          <h3 className="font-bold text-xs uppercase tracking-wider text-emerald-450 flex items-center gap-1.5">
            <Target size={14} className="text-emerald-500" /> Core Objectives
          </h3>
          <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-650'}`}>
            1. **Zero Unplanned Downtime**: Predict mechanical wear 36 hours before failure occurs.
            <br />2. **Automated Quality Logs**: Inspect components optically with &gt;99% YOLO accuracy.
            <br />3. **Decentralized AI Chat**: Provide technicians with instant, offline troubleshooting guides.
            <br />4. **OEE Optimization**: Boost plant effectiveness by 10-15%.
          </p>
        </div>

      </div>

      {/* Target Industry Applications */}
      <div className={`p-5 rounded-xl border ${darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200 shadow-sm'}`}>
        <h3 className="font-bold text-xs uppercase tracking-wider text-slate-300 border-b pb-2 mb-4">
          Target Industry Applications
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {industries.map((ind, idx) => (
            <div key={idx} className="space-y-1">
              <h4 className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                <ArrowRight size={12} className="text-blue-500" /> {ind.title}
              </h4>
              <p className={`text-[11px] leading-relaxed pl-4.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                {ind.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
