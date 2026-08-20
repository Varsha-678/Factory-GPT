import React from 'react';
import { Play, ArrowRight, Layers, Network, ShieldCheck } from 'lucide-react';
import { PageID } from '../components/Layout';

interface LandingPageProps {
  setActivePage: (page: PageID) => void;
  darkMode: boolean;
}

export default function LandingPage({ setActivePage, darkMode }: LandingPageProps) {
  return (
    <div className="relative min-h-[calc(100vh-6.5rem)] flex flex-col justify-between overflow-hidden">
      
      {/* Background Animated Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Hero Section */}
      <div className="z-10 max-w-5xl mx-auto w-full pt-12 md:pt-20 text-center flex-1 flex flex-col justify-center items-center px-4">
        
        {/* Animated Badge */}
        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-6 border ${
          darkMode 
            ? 'bg-blue-950/40 border-blue-500/30 text-blue-400' 
            : 'bg-blue-50 border-blue-200 text-blue-700'
        }`}>
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          Next-Gen Industry 4.0 Platform
        </div>

        {/* Main Title */}
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 leading-none">
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-400 to-cyan-400">
            FactoryGPT Edge
          </span>
          <span className={`block mt-2 text-2xl sm:text-4xl font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
            Autonomous AI Factory Engineer
          </span>
        </h1>

        {/* Subtitle */}
        <p className={`text-base sm:text-xl max-w-2xl mb-10 font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          Real-Time Edge Intelligence for Smart Manufacturing. Monitor IIoT telemetry, run live computer vision quality checks, track digital twins, and chat with local engineering models.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md">
          <button
            onClick={() => setActivePage('dashboard')}
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 hover:scale-[1.02] transition"
          >
            Explore Dashboard <ArrowRight size={18} />
          </button>
          
          <button
            onClick={() => setActivePage('system-architecture')}
            className={`w-full sm:w-auto px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 border hover:scale-[1.02] transition ${
              darkMode 
                ? 'bg-slate-900/60 border-slate-800 hover:bg-slate-800/80 text-slate-300' 
                : 'bg-white border-slate-300 hover:bg-slate-100 text-slate-700'
            }`}
          >
            <Network size={18} /> View Architecture
          </button>
        </div>
      </div>

      {/* Industrial Robotic SVG Animation */}
      <div className="z-10 w-full max-w-4xl mx-auto px-4 mt-6 mb-12">
        <div className={`p-6 rounded-2xl border flex flex-col md:flex-row items-center justify-between gap-8 ${
          darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200 shadow-md'
        }`}>
          <div className="text-left max-w-sm space-y-3">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <Layers className="text-blue-500" /> Digital Twin Interface
            </h3>
            <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Interactive physical twin mapping displaying localized telemetry data packet transfers. Click below to inspect our automated CNC center, robot arms, and pneumatic packing nodes.
            </p>
            <button 
              onClick={() => setActivePage('digital-twin')}
              className="text-xs text-blue-400 hover:text-blue-300 font-bold flex items-center gap-1 group"
            >
              Open Digital Twin Map <ArrowRight size={14} className="group-hover:translate-x-1 transition" />
            </button>
          </div>

          {/* Animated robotic arm vector visualization */}
          <div className="w-full md:w-80 h-32 flex items-center justify-center relative overflow-hidden bg-slate-950/40 rounded-xl border border-slate-850/30">
            <div className="absolute inset-0 flex items-center justify-center">
              <svg className="w-64 h-24 text-blue-500" viewBox="0 0 300 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Base */}
                <rect x="20" y="80" width="40" height="10" rx="2" fill="currentColor" opacity="0.8"/>
                {/* Rotating base joint */}
                <circle cx="40" cy="80" r="10" fill="currentColor" opacity="0.6" className="animate-pulse"/>
                
                {/* Arm segment 1 */}
                <g className="origin-[40px_80px] animate-spin-slow">
                  <rect x="35" y="20" width="10" height="60" rx="3" fill="currentColor" opacity="0.4"/>
                  <circle cx="40" cy="20" r="6" fill="#4f46e5" />
                  
                  {/* Joint 2 & Segment 2 */}
                  <g className="origin-[40px_20px] animate-pulse">
                    <rect x="37" y="-25" width="6" height="45" rx="2" fill="#818cf8" opacity="0.7"/>
                    {/* End Effector */}
                    <circle cx="40" cy="-25" r="4" fill="#06b6d4"/>
                    <path d="M35 -25 L35 -35 M45 -25 L45 -35" stroke="#22d3ee" strokeWidth="2"/>
                  </g>
                </g>

                {/* Conveyor grid simulation */}
                <line x1="80" y1="85" x2="280" y2="85" stroke="#334155" strokeWidth="4" strokeDasharray="5 5" className="animate-pulse"/>
                <rect x="120" y="70" width="20" height="15" rx="2" fill="#1e293b" stroke="#475569">
                  <animate attributeName="x" from="280" to="80" dur="4s" repeatCount="indefinite"/>
                </rect>
                <rect x="200" y="70" width="20" height="15" rx="2" fill="#1e293b" stroke="#475569">
                  <animate attributeName="x" from="280" to="80" dur="4s" begin="2s" repeatCount="indefinite"/>
                </rect>
              </svg>
            </div>
            <div className="scan-line"></div>
          </div>
        </div>
      </div>

      {/* Portal Stats Footer */}
      <div className={`py-6 border-t ${darkMode ? 'border-slate-900 bg-slate-950/20' : 'border-slate-200 bg-white'}`}>
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <span className="block text-2xl font-black text-blue-500">12</span>
            <span className={`text-[10px] uppercase font-bold tracking-wider ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Physical Nodes</span>
          </div>
          <div>
            <span className="block text-2xl font-black text-indigo-500">120+</span>
            <span className={`text-[10px] uppercase font-bold tracking-wider ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Sensors Streaming</span>
          </div>
          <div>
            <span className="block text-2xl font-black text-cyan-500">22.4 TFLOPS</span>
            <span className={`text-[10px] uppercase font-bold tracking-wider ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Edge AI Power</span>
          </div>
          <div>
            <span className="block text-2xl font-black text-emerald-500">&lt; 8ms</span>
            <span className={`text-[10px] uppercase font-bold tracking-wider ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Anomaly Latency</span>
          </div>
        </div>
      </div>

    </div>
  );
}
