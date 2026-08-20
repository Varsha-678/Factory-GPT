import React, { useState } from 'react';
import { Calendar as CalendarIcon, User, DollarSign, Clock, AlertTriangle, FileText, Download, Plus } from 'lucide-react';
import { exportToExcel, exportToPDF } from '../utils/exporters';
import { Machine } from '../utils/telemetrySim';

interface MaintenanceTask {
  id: string;
  machineId: string;
  machineName: string;
  line: string;
  priority: 'High' | 'Medium' | 'Low';
  technician: string;
  downtimeHours: number;
  cost: number;
  date: string; // e.g. '2026-07-05'
  timeSlot: string; // e.g. '08:00 - 12:00'
  description: string;
}

interface MaintenancePlannerProps {
  machines: Machine[];
  darkMode: boolean;
}

export default function MaintenancePlanner({ machines, darkMode }: MaintenancePlannerProps) {
  const [tasks, setTasks] = useState<MaintenanceTask[]>([
    {
      id: 'T_101',
      machineId: 'M5',
      machineName: '100-Ton Hydraulic Press',
      line: 'Line B',
      priority: 'High',
      technician: 'Ravi Kumar',
      downtimeHours: 4.0,
      cost: 1200,
      date: '2026-07-05',
      timeSlot: '06:00 - 10:00',
      description: 'Replace primary spindle bearings and clean clogged hydraulic suction manifolds.'
    },
    {
      id: 'T_102',
      machineId: 'M3',
      machineName: 'Heavy Duty Conveyor Belt V2',
      line: 'Line A',
      priority: 'Medium',
      technician: 'S. Patil',
      downtimeHours: 1.5,
      cost: 350,
      date: '2026-07-06',
      timeSlot: '14:00 - 15:30',
      description: 'Tension drive belt pulley systems and lubricate block housings.'
    },
    {
      id: 'T_103',
      machineId: 'M11',
      machineName: 'Pressure Leak Tester Center',
      line: 'Quality',
      priority: 'Medium',
      technician: 'M. Chen',
      downtimeHours: 2.0,
      cost: 400,
      date: '2026-07-08',
      timeSlot: '10:00 - 12:00',
      description: 'Replace deteriorating O-ring seals and test pressure transducer calibration.'
    },
    {
      id: 'T_104',
      machineId: 'M1',
      machineName: 'CNC Milling Center (5-Axis)',
      line: 'Line A',
      priority: 'Low',
      technician: 'Ravi Kumar',
      downtimeHours: 1.0,
      cost: 150,
      date: '2026-07-10',
      timeSlot: '08:00 - 09:00',
      description: 'Routine ISO VG 46 lubricant top-off and filter clean check.'
    }
  ]);

  // Form State
  const [formMachineId, setFormMachineId] = useState('M5');
  const [formPriority, setFormPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [formTechnician, setFormTechnician] = useState('Ravi Kumar');
  const [formDowntime, setFormDowntime] = useState('2');
  const [formCost, setFormCost] = useState('500');
  const [formDate, setFormDate] = useState('2026-07-07');
  const [formTime, setFormTime] = useState('09:00 - 11:00');
  const [formDesc, setFormDesc] = useState('');

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const matchedMachine = machines.find(m => m.id === formMachineId);
    if (!matchedMachine) return;

    const newTask: MaintenanceTask = {
      id: `T_${100 + tasks.length + 1}`,
      machineId: formMachineId,
      machineName: matchedMachine.name,
      line: matchedMachine.line,
      priority: formPriority,
      technician: formTechnician,
      downtimeHours: parseFloat(formDowntime) || 1,
      cost: parseInt(formCost) || 100,
      date: formDate,
      timeSlot: formTime,
      description: formDesc || 'Scheduled mechanical inspection.'
    };

    setTasks(prev => [...prev, newTask]);
    setFormDesc('');
  };

  // Exporters Trigger
  const triggerExcelExport = () => {
    // format data for clean spreadsheet presentation
    const dataToExport = tasks.map(t => ({
      TaskID: t.id,
      MachineID: t.machineId,
      MachineName: t.machineName,
      ProductionLine: t.line,
      Priority: t.priority,
      Technician: t.technician,
      DowntimeHours: t.downtimeHours,
      EstimatedCostUSD: t.cost,
      ScheduledDate: t.date,
      TimeSlot: t.timeSlot,
      OperationDetails: t.description
    }));
    exportToExcel(dataToExport, 'Preventive_Maintenance_Planner_Schedule');
  };

  const triggerPDFExport = () => {
    const dataToExport = tasks.map(t => ({
      id: t.id,
      machine: t.machineName,
      line: t.line,
      priority: t.priority,
      technician: t.technician,
      downtime: `${t.downtimeHours} hrs`,
      cost: `$${t.cost}`,
      date: t.date
    }));
    exportToPDF('PREVENTIVE MAINTENANCE PLANNER SCHEDULE', dataToExport, {
      'Department': 'Manufacturing Operations',
      'Site Address': 'Pune Smart Factory Cluster 4',
      'Planner Version': 'Edge-AI v1.1',
      'Exported By': 'Tata Innovator Admin'
    });
  };

  const getPriorityColor = (p: string) => {
    if (p === 'High') return 'border-red-500 bg-red-950/15 text-red-400';
    if (p === 'Medium') return 'border-amber-500 bg-amber-950/15 text-amber-400';
    return 'border-emerald-500 bg-emerald-950/15 text-emerald-400';
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner and Export triggers */}
      <div className={`p-4 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${
        darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
      }`}>
        <div>
          <h2 className="text-sm font-bold flex items-center gap-1.5">
            <CalendarIcon size={16} className="text-blue-500" /> Maintenance Schedule Console
          </h2>
          <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Generate and export preventive cycles optimized by machine health prognostic algorithms.
          </p>
        </div>

        {/* Exporter triggers */}
        <div className="flex gap-2 w-full sm:w-auto">
          <button
            onClick={triggerPDFExport}
            className="flex-1 sm:flex-initial px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 shadow"
          >
            <FileText size={14} /> Generate PDF Report
          </button>
          <button
            onClick={triggerExcelExport}
            className={`flex-1 sm:flex-initial px-4 py-2 border rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              darkMode ? 'bg-slate-900 border-slate-850 hover:bg-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Download size={14} /> Export Excel
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* ADD TASK SCHEDULER FORM */}
        <div className={`p-5 rounded-xl border ${darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200 shadow-sm'}`}>
          <h3 className="font-bold text-xs uppercase tracking-wider text-blue-400 border-b pb-2 mb-4 flex items-center gap-1">
            <Plus size={14} /> Schedule Repair Task
          </h3>

          <form onSubmit={handleAddTask} className="space-y-3.5 text-xs font-medium">
            
            {/* Machine Selection */}
            <div className="space-y-1">
              <label className="text-slate-400">Target Machine:</label>
              <select
                value={formMachineId}
                onChange={(e) => setFormMachineId(e.target.value)}
                className={`w-full px-2.5 py-2 rounded border focus:outline-none ${
                  darkMode ? 'bg-slate-950 border-slate-850 text-slate-100' : 'bg-slate-50 border-slate-200'
                }`}
              >
                {machines.map(m => (
                  <option key={m.id} value={m.id}>
                    [{m.id}] {m.name} ({m.health}% HP)
                  </option>
                ))}
              </select>
            </div>

            {/* Priority and Tech */}
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-slate-400">Priority:</label>
                <select
                  value={formPriority}
                  onChange={(e) => setFormPriority(e.target.value as any)}
                  className={`w-full px-2.5 py-2 rounded border focus:outline-none ${
                    darkMode ? 'bg-slate-950 border-slate-850 text-slate-100' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <option value="Low">Low Priority</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High Risk</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-slate-400">Technician:</label>
                <select
                  value={formTechnician}
                  onChange={(e) => setFormTechnician(e.target.value)}
                  className={`w-full px-2.5 py-2 rounded border focus:outline-none ${
                    darkMode ? 'bg-slate-950 border-slate-850 text-slate-100' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <option value="Ravi Kumar">Ravi Kumar</option>
                  <option value="S. Patil">S. Patil</option>
                  <option value="M. Chen">M. Chen</option>
                </select>
              </div>
            </div>

            {/* Downtime and Cost */}
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-slate-400">Downtime (Hours):</label>
                <input
                  type="number"
                  value={formDowntime}
                  onChange={(e) => setFormDowntime(e.target.value)}
                  className={`w-full px-2.5 py-2 rounded border focus:outline-none ${
                    darkMode ? 'bg-slate-950 border-slate-850 text-slate-100' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-400">Est. Cost (USD):</label>
                <input
                  type="number"
                  value={formCost}
                  onChange={(e) => setFormCost(e.target.value)}
                  className={`w-full px-2.5 py-2 rounded border focus:outline-none ${
                    darkMode ? 'bg-slate-950 border-slate-850 text-slate-100' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>
            </div>

            {/* Date and Time Slot */}
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-slate-400">Scheduled Date:</label>
                <input
                  type="date"
                  value={formDate}
                  onChange={(e) => setFormDate(e.target.value)}
                  className={`w-full px-2.5 py-2 rounded border focus:outline-none ${
                    darkMode ? 'bg-slate-950 border-slate-850 text-slate-100' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-400">Time Slot:</label>
                <input
                  type="text"
                  value={formTime}
                  onChange={(e) => setFormTime(e.target.value)}
                  className={`w-full px-2.5 py-2 rounded border focus:outline-none ${
                    darkMode ? 'bg-slate-950 border-slate-850 text-slate-100' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>
            </div>

            {/* Description */}
            <div className="space-y-1">
              <label className="text-slate-400">Description of Work:</label>
              <textarea
                value={formDesc}
                onChange={(e) => setFormDesc(e.target.value)}
                placeholder="Details of replacements and tests..."
                rows={3}
                className={`w-full px-2.5 py-2 rounded border focus:outline-none resize-none ${
                  darkMode ? 'bg-slate-950 border-slate-850 text-slate-100 placeholder-slate-650' : 'bg-slate-50 border-slate-200'
                }`}
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold transition shadow"
            >
              Schedule Preventative Task
            </button>
          </form>
        </div>

        {/* CALENDAR SCHEDULER GRID & LIST */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Weekly Calendar representation */}
          <div className={`p-5 rounded-xl border ${darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200'}`}>
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400 border-b pb-2 mb-4">
              Shift Calendar: July 5 - July 11
            </h3>
            
            <div className="grid grid-cols-7 gap-2 text-center text-xs font-mono font-bold mb-2">
              <div className="p-2 border border-slate-800 rounded bg-slate-950/20">Sun 5</div>
              <div className="p-2 border border-slate-800 rounded bg-slate-950/20">Mon 6</div>
              <div className="p-2 border border-slate-800 rounded bg-slate-950/20">Tue 7</div>
              <div className="p-2 border border-slate-800 rounded bg-slate-950/20">Wed 8</div>
              <div className="p-2 border border-slate-800 rounded bg-slate-950/20">Thu 9</div>
              <div className="p-2 border border-slate-800 rounded bg-slate-950/20">Fri 10</div>
              <div className="p-2 border border-slate-800 rounded bg-slate-950/20">Sat 11</div>
            </div>

            {/* Visual cards in calendar slots */}
            <div className="grid grid-cols-7 gap-2 min-h-[80px]">
              {/* Sun 5 */}
              <div className="p-1 rounded border border-red-500/35 bg-red-950/10 text-[9px] font-sans font-semibold">
                <span className="text-red-400 block font-bold">06:00 - M5</span> Spindle replacement
              </div>
              {/* Mon 6 */}
              <div className="p-1 rounded border border-amber-500/35 bg-amber-950/10 text-[9px] font-sans font-semibold">
                <span className="text-amber-400 block font-bold">14:00 - M3</span> Tension check
              </div>
              {/* Tue 7 */}
              <div className="p-1 rounded border border-slate-800 bg-slate-950/10 text-[9px] text-slate-500 italic flex items-center justify-center">
                Idle shift
              </div>
              {/* Wed 8 */}
              <div className="p-1 rounded border border-amber-500/35 bg-amber-950/10 text-[9px] font-sans font-semibold">
                <span className="text-amber-400 block font-bold">10:00 - M11</span> O-ring replacement
              </div>
              {/* Thu 9 */}
              <div className="p-1 rounded border border-slate-800 bg-slate-950/10 text-[9px] text-slate-500 italic flex items-center justify-center">
                Idle shift
              </div>
              {/* Fri 10 */}
              <div className="p-1 rounded border border-emerald-500/35 bg-emerald-950/10 text-[9px] font-sans font-semibold">
                <span className="text-emerald-400 block font-bold">08:00 - M1</span> Lubrication oil
              </div>
              {/* Sat 11 */}
              <div className="p-1 rounded border border-slate-800 bg-slate-950/10 text-[9px] text-slate-500 italic flex items-center justify-center">
                Idle shift
              </div>
            </div>
          </div>

          {/* List of Tasks details */}
          <div className="space-y-3">
            {tasks.map((task) => (
              <div 
                key={task.id} 
                className={`p-4 rounded-xl border flex flex-col sm:flex-row justify-between gap-4 border-l-4 ${getPriorityColor(task.priority)}`}
              >
                <div className="space-y-1 max-w-xl text-left">
                  <div className="flex items-center gap-2">
                    <span className="bg-slate-950/60 font-mono text-[9px] font-bold px-2 py-0.5 rounded text-slate-300">
                      ID: {task.id}
                    </span>
                    <span className="text-xs font-bold text-slate-200">
                      {task.machineName} ({task.line})
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-slate-350">{task.description}</p>
                </div>

                {/* Task Parameters (Technician, Downtime, Cost, Date) */}
                <div className="grid grid-cols-2 sm:flex items-center gap-4 text-xs font-mono text-slate-300 border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-800/80">
                  <div className="flex items-center gap-1">
                    <User size={13} className="text-blue-400" />
                    <div>
                      <span className="text-[8px] text-slate-500 block leading-none">TECH:</span>
                      <span className="font-semibold">{task.technician}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <Clock size={13} className="text-amber-400" />
                    <div>
                      <span className="text-[8px] text-slate-500 block leading-none">DOWNTIME:</span>
                      <span className="font-semibold">{task.downtimeHours} Hrs</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <DollarSign size={13} className="text-emerald-400" />
                    <div>
                      <span className="text-[8px] text-slate-500 block leading-none">BUDGET:</span>
                      <span className="font-semibold">${task.cost}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 col-span-2 sm:col-span-1">
                    <CalendarIcon size={13} className="text-cyan-400" />
                    <div>
                      <span className="text-[8px] text-slate-500 block leading-none">DATE:</span>
                      <span className="font-semibold">{task.date} ({task.timeSlot})</span>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>

    </div>
  );
}
