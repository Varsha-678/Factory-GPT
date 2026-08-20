import React, { useState } from 'react';
import { FileText, Download, Settings, FileSpreadsheet, FilePlus2, CheckCircle2 } from 'lucide-react';
import { exportToCSV, exportToExcel, exportToPDF } from '../utils/exporters';
import { Machine, telemetrySimulator, AnomalyLog } from '../utils/telemetrySim';

interface ReportsCenterProps {
  machines: Machine[];
  anomalyLogs: AnomalyLog[];
  darkMode: boolean;
}

type ReportType = 'maintenance' | 'inspection' | 'health' | 'energy' | 'production' | 'failure';

export default function ReportsCenter({ machines, anomalyLogs, darkMode }: ReportsCenterProps) {
  const [reportType, setReportType] = useState<ReportType>('health');
  const [selectedLine, setSelectedLine] = useState<string>('All');
  const [dateRange, setDateRange] = useState<string>('7days');
  const [detailLevel, setDetailLevel] = useState<string>('diagnostic');

  // Dynamic preview records based on reportType & selectedLine
  const getReportDataAndMetadata = () => {
    let rawData: any[] = [];
    let title = '';
    const metadata: Record<string, string> = {
      'Report Configuration': reportType.toUpperCase(),
      'Target Sector': selectedLine === 'All' ? 'Full Plant' : selectedLine,
      'Time Horizon': dateRange === '7days' ? 'Trailing 7 Days' : dateRange === 'today' ? 'Today (Shift-1)' : 'Trailing 30 Days',
      'Detail Level': detailLevel.toUpperCase(),
    };

    const filterLine = (m: any) => selectedLine === 'All' || m.line === selectedLine;

    switch (reportType) {
      case 'health':
        title = 'EQUIPMENT HEALTH & PROGNOSTICS LEDGER';
        rawData = machines.filter(filterLine).map(m => ({
          machineID: m.id,
          machineName: m.name,
          line: m.line,
          healthScore: `${m.health}%`,
          status: m.status,
          remainingUsefulLife: `${m.rul} Days`,
          priority: m.maintenancePriority,
        }));
        break;

      case 'maintenance':
        title = 'SCHEDULED PREVENTATIVE MAINTENANCE SHIFTS';
        rawData = [
          { id: 'T_101', machineId: 'M5', name: 'Hydraulic Press', line: 'Line B', priority: 'High', technician: 'Ravi Kumar', downtime: '4.0 hrs', cost: '$1,200', date: '2026-07-05' },
          { id: 'T_102', machineId: 'M3', name: 'Heavy Duty Conveyor', line: 'Line A', priority: 'Medium', technician: 'S. Patil', downtime: '1.5 hrs', cost: '$350', date: '2026-07-06' },
          { id: 'T_103', machineId: 'M11', name: 'Pressure Leak Tester', line: 'Quality', priority: 'Medium', technician: 'M. Chen', downtime: '2.0 hrs', cost: '$400', date: '2026-07-08' },
          { id: 'T_104', machineId: 'M1', name: 'CNC Milling Center', line: 'Line A', priority: 'Low', technician: 'Ravi Kumar', downtime: '1.0 hrs', cost: '$150', date: '2026-07-10' }
        ];
        break;

      case 'inspection':
        title = 'QUALITY INSPECTION & COMPUTER VISION LOGS';
        rawData = [
          { partID: 'P_3801', model: 'YOLOv11-Nano', result: 'PASS', defect: 'None', confidence: '99.4%', timestamp: '14:24:10' },
          { partID: 'P_3802', model: 'YOLOv11-Nano', result: 'REJECT', defect: 'Crack', confidence: '92.1%', timestamp: '14:25:32' },
          { partID: 'P_3803', model: 'YOLOv11-Nano', result: 'PASS', defect: 'None', confidence: '99.9%', timestamp: '14:26:08' },
          { partID: 'P_3804', model: 'YOLOv11-Nano', result: 'REJECT', defect: 'Oil Leak', confidence: '98.5%', timestamp: '14:28:12' },
          { partID: 'P_3805', model: 'YOLOv11-Nano', result: 'PASS', defect: 'None', confidence: '99.1%', timestamp: '14:30:15' }
        ];
        break;

      case 'energy':
        title = 'ENERGY LOAD & EMISSIONS AUDIT REPORT';
        rawData = machines.filter(filterLine).map(m => ({
          machineID: m.id,
          machineName: m.name,
          powerLoadKW: m.power,
          estEnergyKWh: Math.round(m.power * 8.5),
          offsetTCO2: parseFloat((m.power * 8.5 * 0.00042).toFixed(3)),
          tariffZone: 'Peak Tariff',
        }));
        break;

      case 'production':
        title = 'PRODUCTION PERFORMANCE & OEE INDEX';
        rawData = machines.filter(filterLine).map(m => ({
          machineID: m.id,
          machineName: m.name,
          availabilityRate: `${m.availability}%`,
          performanceRate: `${m.performance}%`,
          qualityRate: `${m.qualityRate}%`,
          oeeScore: `${m.oee}%`,
        }));
        break;

      case 'failure':
        title = 'OPC-UA TELEMETRY FAILURE DIAGNOSTIC LOGS';
        rawData = anomalyLogs.map(log => ({
          logID: log.id,
          machineID: log.machineId,
          machineName: log.machineName,
          parameter: log.parameter,
          loggedValue: log.value,
          severity: log.severity,
          status: log.resolved ? 'Resolved' : 'Active Alarm',
          timestamp: log.timestamp
        }));
        break;
    }

    return { rawData, title, metadata };
  };

  const { rawData, title, metadata } = getReportDataAndMetadata();

  const handlePDFExport = () => {
    exportToPDF(title, rawData, metadata);
  };

  const handleExcelExport = () => {
    exportToExcel(rawData, reportType + '_report');
  };

  const handleCSVExport = () => {
    exportToCSV(rawData, reportType + '_report');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-10.5rem)] min-h-[460px]">
      
      {/* SIDEBAR: SELECTION PANEL */}
      <div className={`p-4 rounded-xl border flex flex-col justify-between ${
        darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200'
      }`}>
        <div className="space-y-4">
          <h3 className="font-bold text-xs uppercase tracking-wider text-blue-400 border-b pb-2 mb-3 flex items-center gap-1.5">
            <Settings size={14} /> Report Categories
          </h3>

          <div className="space-y-1.5">
            {[
              { id: 'health', label: 'Machine Health Report' },
              { id: 'maintenance', label: 'Maintenance Report' },
              { id: 'inspection', label: 'Inspection Report' },
              { id: 'energy', label: 'Energy Audit' },
              { id: 'production', label: 'OEE & Production Report' },
              { id: 'failure', label: 'Failure Analysis Log' },
            ].map(type => (
              <button
                key={type.id}
                onClick={() => setReportType(type.id as ReportType)}
                className={`w-full text-left p-2.5 rounded-lg text-xs font-semibold transition ${
                  reportType === type.id 
                    ? 'bg-blue-600 text-white' 
                    : darkMode
                      ? 'bg-slate-950/60 border border-slate-850 hover:bg-slate-800 text-slate-300'
                      : 'bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700'
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        {/* Configuration settings */}
        <div className={`pt-4 border-t ${darkMode ? 'border-slate-850' : 'border-slate-205'} space-y-3`}>
          <h4 className="text-[10px] uppercase font-bold tracking-widest text-slate-550">Filters & Horizon</h4>
          
          <div className="space-y-1">
            <span className="text-[9px] text-slate-500 uppercase block font-mono">Filter Sector:</span>
            <select
              value={selectedLine}
              onChange={(e) => setSelectedLine(e.target.value)}
              className={`w-full px-2.5 py-1.5 rounded border text-[10.5px] focus:outline-none ${
                darkMode ? 'bg-slate-950 border-slate-850 text-slate-200' : 'bg-white border-slate-250 text-slate-800'
              }`}
            >
              <option value="All">All Factory Areas</option>
              <option value="Line A">Line A (Milling & Arm)</option>
              <option value="Line B">Line B (Press & Mold)</option>
              <option value="Assembly">Assembly Sector</option>
              <option value="Warehouse">Warehouse & logistics</option>
              <option value="Quality">Quality Control</option>
              <option value="Packaging">Packaging & Shipping</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[10px]">
            <div>
              <span className="text-[9px] text-slate-500 uppercase block font-mono">Date Horizon:</span>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className={`w-full px-2 py-1 rounded border focus:outline-none ${
                  darkMode ? 'bg-slate-950 border-slate-850 text-slate-200' : 'bg-white border-slate-250'
                }`}
              >
                <option value="today">Today</option>
                <option value="7days">7 Days</option>
                <option value="30days">30 Days</option>
              </select>
            </div>
            <div>
              <span className="text-[9px] text-slate-500 uppercase block font-mono">Audit Level:</span>
              <select
                value={detailLevel}
                onChange={(e) => setDetailLevel(e.target.value)}
                className={`w-full px-2 py-1 rounded border focus:outline-none ${
                  darkMode ? 'bg-slate-950 border-slate-850 text-slate-200' : 'bg-white border-slate-250'
                }`}
              >
                <option value="summary">Summary</option>
                <option value="diagnostic">Diagnostic</option>
                <option value="deep">Full Audit</option>
              </select>
            </div>
          </div>
        </div>

      </div>

      {/* RIGHT PANEL: RECORDS PREVIEW & EXPORT ACTIONS */}
      <div className={`lg:col-span-3 rounded-xl border flex flex-col justify-between overflow-hidden ${
        darkMode ? 'bg-slate-900/20 border-slate-850' : 'bg-white border-slate-200 shadow-sm'
      }`}>
        
        {/* Header summary of preview */}
        <div className={`px-5 py-3 border-b flex items-center justify-between ${
          darkMode ? 'bg-slate-900/60 border-slate-850' : 'bg-slate-50 border-slate-200'
        }`}>
          <div>
            <h3 className="font-bold text-xs uppercase font-mono text-slate-300">
              PREVIEW: {title}
            </h3>
            <p className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Displaying matching records generated by locally cached telemetry databases.
            </p>
          </div>
        </div>

        {/* Dynamic Records preview Table */}
        <div className="flex-1 overflow-auto p-5 scrollbar-thin">
          {rawData.length === 0 ? (
            <div className="text-center py-12 text-slate-500 italic text-xs">
              No matching records found. Try modifying filter parameters.
            </div>
          ) : (
            <table className="w-full text-left border-collapse text-[11px] font-mono">
              <thead>
                <tr className={`border-b ${darkMode ? 'border-slate-850 text-slate-500' : 'border-slate-200 text-slate-500'} font-semibold pb-2`}>
                  {Object.keys(rawData[0]).map((h, i) => (
                    <th key={i} className="py-2 px-3 uppercase">{h.replace(/([A-Z])/g, ' $1')}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850/60">
                {rawData.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-slate-800/10">
                    {Object.keys(row).map((h, cIdx) => (
                      <td key={cIdx} className="py-2.5 px-3 text-slate-350">
                        {row[h] !== undefined ? '' + row[h] : 'N/A'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Action Triggers footer */}
        <div className={`p-4 border-t flex flex-col sm:flex-row items-center justify-between gap-4 ${
          darkMode ? 'bg-slate-900/60 border-slate-850' : 'bg-slate-50 border-slate-200'
        }`}>
          <span className={`text-[10px] font-mono ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
            Ready to export: {rawData.length} records mapped
          </span>

          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={handlePDFExport}
              className="flex-1 sm:flex-initial px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 shadow"
            >
              <FilePlus2 size={14} /> Export PDF Report
            </button>
            <button
              onClick={handleExcelExport}
              className={`flex-1 sm:flex-initial px-4 py-2.5 border rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                darkMode ? 'bg-slate-950 border-slate-850 hover:bg-slate-800 text-slate-300' : 'bg-white border-slate-300 hover:bg-slate-100 text-slate-700'
              }`}
            >
              <FileSpreadsheet size={14} className="text-emerald-500" /> Export Excel
            </button>
            <button
              onClick={handleCSVExport}
              className={`flex-1 sm:flex-initial px-4 py-2.5 border rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                darkMode ? 'bg-slate-950 border-slate-850 hover:bg-slate-800 text-slate-350' : 'bg-white border-slate-300 hover:bg-slate-100 text-slate-700'
              }`}
            >
              <Download size={14} /> Export CSV
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
