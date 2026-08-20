import React from 'react';
import { Camera, Activity, Zap, Cpu, Eye, BrainCircuit, Sparkles, Map, LayoutDashboard, Wrench, ArrowDown, Database, Cpu as ChipIcon } from 'lucide-react';

interface SystemArchitectureProps {
  darkMode: boolean;
}

export default function SystemArchitecture({ darkMode }: SystemArchitectureProps) {
  const layers = [
    {
      layerName: 'Data Acquisition (OT Layer)',
      color: 'border-blue-500/40 text-blue-400 bg-blue-950/10',
      nodes: [
        { title: 'Industrial Cameras', desc: '1080p Optical streams at 30 FPS capturing robot envelopes & casing surfaces.', icon: Camera },
        { title: 'Industrial IoT Sensors', desc: 'Thermocouples, accelerometers, oil level floats, & tachometers on OPC-UA / Modbus.', icon: Activity }
      ]
    },
    {
      layerName: 'Ingestion & Middleware (Transmission Layer)',
      color: 'border-purple-500/40 text-purple-400 bg-purple-950/10',
      nodes: [
        { title: 'MQTT Message Broker', desc: 'Mosquitto server handling telemetry payloads over sub/pub topics at 1Hz frequency.', icon: Database }
      ]
    },
    {
      layerName: 'Edge Processing (AI Compute Layer)',
      color: 'border-cyan-500/40 text-cyan-400 bg-cyan-950/10',
      nodes: [
        { title: 'NVIDIA Jetson Edge Nodes', desc: 'Orin Nano modules executing TensorRT optimized model binaries locally (22.4 TFLOPS).', icon: ChipIcon },
        { title: 'Computer Vision YOLOv11', desc: 'Segmenting cracks, oil leaks, & missing assembly components (latency < 10ms).', icon: Eye },
        { title: 'Predictive LSTM & Transformer', desc: 'Time-series forecasting networks assessing remaining useful life (RUL) limits.', icon: BrainCircuit }
      ]
    },
    {
      layerName: 'Digital twin & Agentic AI (Decision Layer)',
      color: 'border-yellow-500/40 text-yellow-400 bg-yellow-950/10',
      nodes: [
        { title: 'Autonomous RAG Agent', desc: 'Local Llama-3-8B model assessing sensor anomalies & retrieving OEM guides.', icon: Sparkles },
        { title: 'Digital Twin Model', desc: '3D physical-to-digital mapping running state coordinates in virtual spaces.', icon: Map }
      ]
    },
    {
      layerName: 'User Presentation (IT Dashboard Layer)',
      color: 'border-emerald-500/40 text-emerald-400 bg-emerald-950/10',
      nodes: [
        { title: 'Executive Control UI', desc: 'Responsive console presenting gauges, Recharts trends, & planner exports.', icon: LayoutDashboard },
        { title: 'Maintenance Action Plan', desc: 'Preventive schedules assigned to technicians with estimated downtime cost limits.', icon: Wrench }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      
      {/* Overview */}
      <div className={`p-4 rounded-xl border flex flex-col md:flex-row items-center justify-between gap-4 ${
        darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
      }`}>
        <div>
          <h2 className="text-sm font-bold">Technology Stack & Pipeline Flow</h2>
          <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            High-fidelity schematic representation of the FactoryGPT Edge pipeline from physical nodes to IT control dashboards.
          </p>
        </div>
        <div className="text-[10px] font-mono bg-blue-600/10 text-blue-400 border border-blue-500/25 px-3 py-1 rounded-md">
          Edge Computing Architecture (Tata PoC-7)
        </div>
      </div>

      {/* PIPELINE CONNECTOR FLOW CHART */}
      <div className="space-y-4 max-w-3xl mx-auto py-4">
        {layers.map((layer, idx) => {
          return (
            <React.Fragment key={idx}>
              {/* Layer Title Grouping */}
              <div className={`p-4 rounded-xl border ${layer.color}`}>
                <h4 className="text-xs uppercase font-mono font-bold tracking-widest text-center mb-4">
                  {layer.layerName}
                </h4>

                {/* Nodes inside Layer */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {layer.nodes.map((node, nIdx) => {
                    const Icon = node.icon;
                    return (
                      <div 
                        key={nIdx} 
                        className={`p-3.5 rounded-lg border text-left flex gap-3 ${
                          darkMode ? 'bg-slate-950/60 border-slate-900' : 'bg-white border-slate-150 shadow-sm'
                        }`}
                      >
                        <div className={`p-2 rounded bg-slate-900/50 flex-shrink-0 text-blue-400 flex items-center justify-center`}>
                          <Icon size={16} />
                        </div>
                        <div className="space-y-1">
                          <h5 className="text-xs font-bold text-slate-200">{node.title}</h5>
                          <p className={`text-[10px] leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                            {node.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Connecting arrow */}
              {idx < layers.length - 1 && (
                <div className="flex justify-center py-1">
                  <div className="p-1 rounded-full bg-slate-900 border border-slate-800 text-slate-400 animate-pulse">
                    <ArrowDown size={14} />
                  </div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

    </div>
  );
}
