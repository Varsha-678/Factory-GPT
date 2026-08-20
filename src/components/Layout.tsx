import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Activity, 
  Cpu, 
  Eye, 
  BrainCircuit, 
  Wrench, 
  Calendar, 
  TrendingUp, 
  FileText, 
  Network, 
  Map, 
  Info, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  Zap, 
  Layers, 
  Sun, 
  Moon,
  Menu,
  ChevronLeft,
  Settings,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';
import { telemetrySimulator, Machine, AnomalyLog } from '../utils/telemetrySim';

// Navigation Structure Grouped for Industrial Resemblance
export type PageID = 
  | 'landing'
  | 'dashboard'
  | 'digital-twin'
  | 'camera-inspection'
  | 'predictive-maintenance'
  | 'iot-monitor'
  | 'ai-engineer'
  | 'maintenance-planner'
  | 'quality-inspection'
  | 'energy-optimization'
  | 'factory-analytics'
  | 'reports-center'
  | 'system-architecture'
  | 'roadmap'
  | 'about';

interface NavItem {
  id: PageID;
  label: string;
  icon: React.ComponentType<any>;
}

interface NavGroup {
  groupName: string;
  items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    groupName: 'Core Console',
    items: [
      { id: 'dashboard', label: 'Executive Dashboard', icon: LayoutDashboard },
      { id: 'digital-twin', label: 'Digital Twin Map', icon: Map },
      { id: 'iot-monitor', label: 'Industrial IoT Monitor', icon: Activity },
    ]
  },
  {
    groupName: 'AI & Inspection',
    items: [
      { id: 'camera-inspection', label: 'AI Camera Inspection', icon: Eye },
      { id: 'predictive-maintenance', label: 'Predictive Maintenance', icon: BrainCircuit },
      { id: 'quality-inspection', label: 'Quality Analytics', icon: Layers },
      { id: 'ai-engineer', label: 'AI Factory Engineer', icon: Sparkles },
    ]
  },
  {
    groupName: 'Planning & Analytics',
    items: [
      { id: 'maintenance-planner', label: 'Maintenance Planner', icon: Calendar },
      { id: 'energy-optimization', label: 'Energy Optimization', icon: Zap },
      { id: 'factory-analytics', label: 'Factory Analytics', icon: TrendingUp },
      { id: 'reports-center', label: 'Reports Center', icon: FileText },
    ]
  },
  {
    groupName: 'System Info',
    items: [
      { id: 'landing', label: 'Portal Home', icon: Info },
      { id: 'system-architecture', label: 'Edge Architecture', icon: Network },
      { id: 'roadmap', label: 'Project Roadmap', icon: Wrench },
      { id: 'about', label: 'About Project', icon: ShieldCheck },
    ]
  }
];

interface LayoutProps {
  children: React.ReactNode;
  activePage: PageID;
  setActivePage: (page: PageID) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export default function Layout({ children, activePage, setActivePage, darkMode, setDarkMode }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [machines, setMachines] = useState<Machine[]>([]);
  const [anomalyLogs, setAnomalyLogs] = useState<AnomalyLog[]>([]);
  const [showAlertPanel, setShowAlertPanel] = useState(false);
  const [currentTime, setCurrentTime] = useState<string>('');
  const [pulseState, setPulseState] = useState(true);

  // Sync with Simulator
  useEffect(() => {
    const unsubscribe = telemetrySimulator.subscribe((updatedMachines, updatedLogs) => {
      setMachines(updatedMachines);
      setAnomalyLogs(updatedLogs);
    });

    // Clock
    const timer = setInterval(() => {
      const d = new Date();
      setCurrentTime(d.toLocaleTimeString() + ' | ' + d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }));
      setPulseState(prev => !prev);
    }, 1000);

    return () => {
      unsubscribe();
      clearInterval(timer);
    };
  }, []);

  const activeAlerts = anomalyLogs.filter(log => !log.resolved);
  const criticalCount = activeAlerts.filter(l => l.severity === 'Critical').length;
  const warningCount = activeAlerts.filter(l => l.severity === 'Warning').length;

  const handleResolveAll = () => {
    telemetrySimulator.resolveAllAnomalies();
    setShowAlertPanel(false);
  };

  const handleInjectFault = (machineId: string, faultType: any) => {
    telemetrySimulator.injectFault(machineId, faultType);
    setShowAlertPanel(false);
  };

  // Find currently active page title for the header
  const getPageTitle = () => {
    for (const group of NAV_GROUPS) {
      const match = group.items.find(item => item.id === activePage);
      if (match) return match.label;
    }
    if (activePage === 'landing') return 'Portal Home';
    return 'FactoryGPT Edge';
  };

  return (
    <div className={`min-h-screen flex transition-colors duration-300 ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      
      {/* SIDEBAR */}
      <aside className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r transition-all duration-300 ${
        darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
      } ${sidebarOpen ? 'w-64' : 'w-16'}`}>
        
        {/* Sidebar Logo */}
        <div className={`p-4 flex items-center justify-between border-b ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
          <div className="flex items-center gap-2 overflow-hidden" onClick={() => setActivePage('landing')}>
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0 text-white font-bold cursor-pointer">
              F
            </div>
            {sidebarOpen && (
              <div className="cursor-pointer">
                <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 text-lg">
                  FactoryGPT
                </span>
                <span className={`block text-[9px] uppercase tracking-wider font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Edge Engine
                </span>
              </div>
            )}
          </div>
          {sidebarOpen && (
            <button 
              onClick={() => setSidebarOpen(false)}
              className={`p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}
              title="Collapse Sidebar"
            >
              <ChevronLeft size={16} />
            </button>
          )}
        </div>

        {/* Sidebar Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          {NAV_GROUPS.map((group, gIdx) => (
            <div key={gIdx} className="space-y-1">
              {sidebarOpen && (
                <h4 className={`px-3 text-[10px] uppercase font-bold tracking-widest ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  {group.groupName}
                </h4>
              )}
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activePage === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        onClick={() => setActivePage(item.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition ${
                          isActive 
                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' 
                            : darkMode
                              ? 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                        }`}
                        title={item.label}
                      >
                        <Icon size={18} className={isActive ? 'text-white' : darkMode ? 'text-slate-400' : 'text-slate-500'} />
                        {sidebarOpen && <span className="truncate">{item.label}</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Sidebar Footer */}
        <div className={`p-4 border-t ${darkMode ? 'border-slate-800 bg-slate-900/50' : 'border-slate-200 bg-slate-50'}`}>
          <div className="flex items-center justify-between">
            {sidebarOpen ? (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>OPC-UA Connected</span>
              </div>
            ) : (
              <div className="w-2 h-2 rounded-full bg-emerald-500 mx-auto animate-pulse" title="OPC-UA Connected"></div>
            )}
            {sidebarOpen && (
              <span className={`text-[10px] ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>v1.1.0</span>
            )}
          </div>
        </div>
      </aside>

      {/* MAIN CONTAINER */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ${sidebarOpen ? 'pl-64' : 'pl-16'}`}>
        
        {/* HEADER */}
        <header className={`sticky top-0 z-30 flex items-center justify-between px-6 py-3 border-b backdrop-blur-md transition-colors ${
          darkMode ? 'bg-slate-950/85 border-slate-900' : 'bg-slate-50/85 border-slate-200'
        }`}>
          
          <div className="flex items-center gap-4">
            {!sidebarOpen && (
              <button 
                onClick={() => setSidebarOpen(true)}
                className={`p-1.5 rounded border ${
                  darkMode ? 'border-slate-800 hover:bg-slate-800 text-slate-300' : 'border-slate-200 hover:bg-slate-100 text-slate-700'
                }`}
                title="Expand Sidebar"
              >
                <Menu size={16} />
              </button>
            )}
            <div>
              <h1 className={`text-lg font-bold tracking-tight ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
                {getPageTitle()}
              </h1>
              <p className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Tata Technologies Innovation PoC Console
              </p>
            </div>
          </div>

          {/* Real-time system status bars and options */}
          <div className="flex items-center gap-6">
            
            {/* Simulation Status Badges */}
            <div className="hidden lg:flex items-center gap-4 text-[11px] font-mono border-r border-slate-800 pr-6">
              <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${pulseState ? 'bg-emerald-500' : 'bg-emerald-600'} shadow-sm`}></span>
                <span className="text-slate-400">MQTT</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${pulseState ? 'bg-emerald-500' : 'bg-emerald-600'} shadow-sm`}></span>
                <span className="text-slate-400">MODBUS</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                <span className="text-slate-400">EDGE AI (Orin)</span>
              </div>
            </div>

            {/* Time Clock */}
            <div className={`hidden md:block text-xs font-mono font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              {currentTime}
            </div>

            {/* Dark/Light Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg border transition ${
                darkMode 
                  ? 'border-slate-800 hover:bg-slate-800 text-yellow-400' 
                  : 'border-slate-200 hover:bg-slate-100 text-slate-600'
              }`}
              title={darkMode ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* Alerts Center Dropdown Trigger */}
            <div className="relative">
              <button
                onClick={() => setShowAlertPanel(!showAlertPanel)}
                className={`p-2 rounded-lg border flex items-center gap-1.5 transition ${
                  activeAlerts.length > 0 
                    ? 'border-red-500/40 bg-red-950/20 text-red-400 animate-pulse'
                    : darkMode
                      ? 'border-slate-800 hover:bg-slate-800 text-slate-400'
                      : 'border-slate-200 hover:bg-slate-100 text-slate-600'
                }`}
                title="Industrial Alerts & Fault Injection"
              >
                <AlertTriangle size={16} />
                {activeAlerts.length > 0 && (
                  <span className="bg-red-500 text-white font-mono text-[9px] font-bold px-1.5 py-0.2 rounded-full">
                    {activeAlerts.length}
                  </span>
                )}
              </button>

              {/* ALERTS & DEMO PANEL DROPDOWN */}
              {showAlertPanel && (
                <div className={`absolute right-0 mt-2 w-80 rounded-xl shadow-2xl border z-50 p-4 transition-all ${
                  darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
                }`}>
                  
                  {/* Alert summary & clear */}
                  <div className="flex items-center justify-between border-b pb-2 mb-3">
                    <span className="font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                      <AlertTriangle size={14} className="text-red-500" /> Active Alarms ({activeAlerts.length})
                    </span>
                    {activeAlerts.length > 0 && (
                      <button 
                        onClick={handleResolveAll}
                        className="text-[10px] text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1"
                      >
                        <CheckCircle2 size={10} /> Reset Alarm Systems
                      </button>
                    )}
                  </div>

                  {/* List of active anomalies */}
                  <div className="max-h-48 overflow-y-auto space-y-2 mb-4 scrollbar-thin">
                    {activeAlerts.length === 0 ? (
                      <div className="text-center py-4 text-xs text-slate-500 flex flex-col items-center gap-1.5">
                        <CheckCircle2 size={24} className="text-emerald-500" />
                        <span>All Edge nodes reporting nominal</span>
                      </div>
                    ) : (
                      activeAlerts.map(alert => (
                        <div key={alert.id} className={`p-2 rounded border text-[11px] ${
                          alert.severity === 'Critical' 
                            ? 'bg-red-950/20 border-red-500/20 text-red-300' 
                            : 'bg-yellow-950/20 border-yellow-500/20 text-yellow-300'
                        }`}>
                          <div className="flex justify-between font-bold">
                            <span className="truncate">{alert.machineName}</span>
                            <span>{alert.timestamp}</span>
                          </div>
                          <div className="mt-0.5">{alert.message}</div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Fault Injection Panel */}
                  <div className={`border-t pt-3 ${darkMode ? 'border-slate-850' : 'border-slate-150'}`}>
                    <h5 className="font-bold text-[10px] uppercase tracking-wider text-blue-400 mb-2 flex items-center gap-1">
                      <Cpu size={12} /> Inject Fault (Demo Controller)
                    </h5>
                    <div className="space-y-1.5">
                      <div>
                        <span className="text-[10px] text-slate-400 block mb-1">M5 (100T Hydraulic Press)</span>
                        <div className="grid grid-cols-2 gap-1">
                          <button
                            onClick={() => handleInjectFault('M5', 'bearing_wear')}
                            className="bg-red-600/20 hover:bg-red-600/40 text-red-300 text-[9px] py-1 px-1.5 rounded transition border border-red-500/25"
                          >
                            Bearing Wear (9.2mm/s)
                          </button>
                          <button
                            onClick={() => handleInjectFault('M5', 'overheating')}
                            className="bg-amber-600/20 hover:bg-amber-600/40 text-amber-300 text-[9px] py-1 px-1.5 rounded transition border border-amber-500/25"
                          >
                            Thermal Leak (98.4°C)
                          </button>
                        </div>
                      </div>
                      <div className="pt-1">
                        <span className="text-[10px] text-slate-400 block mb-1">M1 (CNC Milling Center)</span>
                        <div className="grid grid-cols-2 gap-1">
                          <button
                            onClick={() => handleInjectFault('M1', 'electrical_surge')}
                            className="bg-yellow-600/20 hover:bg-yellow-600/40 text-yellow-300 text-[9px] py-1 px-1.5 rounded transition border border-yellow-500/25"
                          >
                            Electrical Surge (62A)
                          </button>
                          <button
                            onClick={() => handleInjectFault('M1', 'oil_leak')}
                            className="bg-orange-600/20 hover:bg-orange-600/40 text-orange-300 text-[9px] py-1 px-1.5 rounded transition border border-orange-500/25"
                          >
                            Lubricant Leak (28%)
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              )}
            </div>

            {/* Profile Avatar / Banner */}
            <div className="flex items-center gap-2 border-l border-slate-800 pl-4">
              <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-blue-400 text-xs shadow-inner">
                U
              </div>
              <div className="hidden xl:block text-left">
                <span className="block text-xs font-semibold text-slate-300">User</span>
                <span className="block text-[9px] text-slate-500">Global Admin</span>
              </div>
            </div>

          </div>
        </header>

        {/* DASHBOARD PAGE WRAPPER */}
        <main className={`flex-1 p-6 relative ${darkMode ? 'industrial-grid' : 'industrial-grid-light'}`}>
          {children}
        </main>
      </div>

    </div>
  );
}
