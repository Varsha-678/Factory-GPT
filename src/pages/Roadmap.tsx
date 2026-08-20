import React from 'react';
import { Calendar, CheckCircle, Clock, Play, ArrowRight, ShieldCheck } from 'lucide-react';

interface RoadmapProps {
  darkMode: boolean;
}

export default function Roadmap({ darkMode }: RoadmapProps) {
  const phases = [
    {
      phase: 'Phase 1',
      title: 'Requirement Analysis & Architecture Design',
      timeline: 'Q1 2026',
      status: 'Completed',
      desc: 'Conducting factory field audits to identify sensor telemetry parameters. Specifying MQTT brokers and YOLOv11 input dimension bounds. Establishing TensorRT model conversion logic.',
    },
    {
      phase: 'Phase 2',
      title: 'Digital Prototype & Simulation PoC',
      timeline: 'Q2 2026 (Current)',
      status: 'In Progress',
      desc: 'Building high-fidelity React+Tailwind UI dashboards. Mocking 127.0.0.1 MQTT telemetry pipelines, YOLOv11 CV bounding boxes overlays, and Llama RAG chatbots. Tata Technologies Innovator submission.',
    },
    {
      phase: 'Phase 3',
      title: 'Edge AI Deployment & Docker Containers',
      timeline: 'Q3 2026',
      status: 'Planned',
      desc: 'Compiling YOLOv11 and LSTM models for TensorRT execution providers on NVIDIA Jetson Orin Nano modules. Containerizing services using Docker for local offline startup.',
    },
    {
      phase: 'Phase 4',
      title: 'Industrial Testing & Field Calibration',
      timeline: 'Q4 2026',
      status: 'Planned',
      desc: 'Deploying pilot physical nodes on Line B hydraulic press. Calibrating vibration accelerometers, measuring thermal drift values, and verifying inference latency under load.',
    },
    {
      phase: 'Phase 5',
      title: 'Digital Twin Integration & CAD Sync',
      timeline: 'Q1 2027',
      status: 'Planned',
      desc: 'Integrating live OPC-UA state registers with WebGL / CAD floor layouts. Synchronizing mechanical joint coordinates from robot arm encoders in real-time.',
    },
    {
      phase: 'Phase 6',
      title: 'Commercial Deployment & Cloud Sync',
      timeline: 'Q2 2027',
      status: 'Planned',
      desc: 'Rolling out the platform across multiple global production clusters. Establishing AWS IoT Core bridges to aggregate metrics, billing sheets, and central failure model logs.',
    }
  ];

  return (
    <div className="space-y-6">
      
      {/* Overview Banner */}
      <div className={`p-4 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${
        darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
      }`}>
        <div>
          <h2 className="text-sm font-bold flex items-center gap-1.5">
            <Calendar size={16} className="text-blue-500" /> Implementation Roadmap Timeline
          </h2>
          <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Product launch phases optimized for manufacturing environment constraints.
          </p>
        </div>
        <div className="flex gap-4 text-[10px] font-mono">
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Completed</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse"></span> In Progress</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-slate-700"></span> Planned</span>
        </div>
      </div>

      {/* Visual Timeline Grid */}
      <div className="relative border-l border-slate-800 ml-4 pl-8 space-y-8 py-4 max-w-2xl mx-auto text-left">
        {phases.map((p, idx) => {
          const isDone = p.status === 'Completed';
          const isCurrent = p.status === 'In Progress';
          
          return (
            <div key={idx} className="relative space-y-2">
              
              {/* Indicator Circle */}
              <span className={`absolute -left-12 top-0.5 w-8 h-8 rounded-full border flex items-center justify-center ${
                isDone 
                  ? 'bg-emerald-950 border-emerald-500 text-emerald-400' 
                  : isCurrent
                    ? 'bg-blue-950 border-blue-500 text-blue-400 animate-pulse'
                    : 'bg-slate-950 border-slate-800 text-slate-500'
              }`}>
                {isDone ? <CheckCircle size={14} /> : isCurrent ? <Clock size={14} /> : <Play size={12} />}
              </span>

              {/* Title & Phase */}
              <div>
                <span className={`text-[10px] font-mono font-bold tracking-widest uppercase block ${
                  isDone ? 'text-emerald-400' : isCurrent ? 'text-blue-400' : 'text-slate-500'
                }`}>
                  {p.phase} &bull; {p.timeline} ({p.status})
                </span>
                <h3 className="text-sm font-bold text-slate-200 mt-1">
                  {p.title}
                </h3>
              </div>

              {/* Description */}
              <p className={`text-xs leading-relaxed ${
                darkMode ? 'text-slate-400' : 'text-slate-650'
              }`}>
                {p.desc}
              </p>

              {/* Minor border separation indicator */}
              {idx < phases.length - 1 && (
                <div className="absolute left-[-28px] top-8 bottom-0 border-l border-dashed border-slate-800/80 pointer-events-none"></div>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
}
