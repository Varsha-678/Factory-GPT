import { useState, useEffect } from 'react';
import Layout, { PageID } from './components/Layout';
import { telemetrySimulator, Machine, AnomalyLog } from './utils/telemetrySim';

// Import Pages
import LandingPage from './pages/LandingPage';
import ExecutiveDashboard from './pages/ExecutiveDashboard';
import DigitalTwin from './pages/DigitalTwin';
import CameraInspection from './pages/CameraInspection';
import PredictiveMaintenance from './pages/PredictiveMaintenance';
import IoTMonitor from './pages/IoTMonitor';
import AIEngineer from './pages/AIEngineer';
import MaintenancePlanner from './pages/MaintenancePlanner';
import QualityInspection from './pages/QualityInspection';
import EnergyOptimization from './pages/EnergyOptimization';
import FactoryAnalytics from './pages/FactoryAnalytics';
import ReportsCenter from './pages/ReportsCenter';
import SystemArchitecture from './pages/SystemArchitecture';
import Roadmap from './pages/Roadmap';
import AboutProject from './pages/AboutProject';

function App() {
  const [activePage, setActivePage] = useState<PageID>('landing');
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [machines, setMachines] = useState<Machine[]>([]);
  const [anomalyLogs, setAnomalyLogs] = useState<AnomalyLog[]>([]);

  // Sync Telemetry data from simulator singleton
  useEffect(() => {
    const unsubscribe = telemetrySimulator.subscribe((updatedMachines, updatedLogs) => {
      setMachines(updatedMachines);
      setAnomalyLogs(updatedLogs);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  // Sync Theme Mode with HTML element class
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Page Routing Engine
  const renderActivePage = () => {
    switch (activePage) {
      case 'landing':
        return <LandingPage setActivePage={setActivePage} darkMode={darkMode} />;
      case 'dashboard':
        return (
          <ExecutiveDashboard 
            machines={machines} 
            anomalyLogs={anomalyLogs} 
            setActivePage={setActivePage} 
            darkMode={darkMode} 
          />
        );
      case 'digital-twin':
        return <DigitalTwin machines={machines} darkMode={darkMode} />;
      case 'camera-inspection':
        return <CameraInspection darkMode={darkMode} />;
      case 'predictive-maintenance':
        return <PredictiveMaintenance machines={machines} darkMode={darkMode} />;
      case 'iot-monitor':
        return <IoTMonitor machines={machines} darkMode={darkMode} />;
      case 'ai-engineer':
        return <AIEngineer darkMode={darkMode} />;
      case 'maintenance-planner':
        return <MaintenancePlanner machines={machines} darkMode={darkMode} />;
      case 'quality-inspection':
        return <QualityInspection darkMode={darkMode} />;
      case 'energy-optimization':
        return <EnergyOptimization machines={machines} darkMode={darkMode} />;
      case 'factory-analytics':
        return <FactoryAnalytics machines={machines} darkMode={darkMode} />;
      case 'reports-center':
        return (
          <ReportsCenter 
            machines={machines} 
            anomalyLogs={anomalyLogs} 
            darkMode={darkMode} 
          />
        );
      case 'system-architecture':
        return <SystemArchitecture darkMode={darkMode} />;
      case 'roadmap':
        return <Roadmap darkMode={darkMode} />;
      case 'about':
        return <AboutProject darkMode={darkMode} />;
      default:
        return <LandingPage setActivePage={setActivePage} darkMode={darkMode} />;
    }
  };

  return (
    <Layout 
      activePage={activePage} 
      setActivePage={setActivePage} 
      darkMode={darkMode} 
      setDarkMode={setDarkMode}
    >
      {renderActivePage()}
    </Layout>
  );
}

export default App;
