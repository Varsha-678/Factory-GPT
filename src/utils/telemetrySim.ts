export interface TelemetryDataPoint {
  time: string;
  temperature: number;
  vibration: number;
  rpm: number;
  current: number;
  power: number;
  pressure: number;
  acoustic: number;
  oilLevel: number;
  voltage: number;
}

export interface Machine {
  id: string;
  name: string;
  line: 'Line A' | 'Line B' | 'Assembly' | 'Warehouse' | 'Quality' | 'Packaging';
  health: number; // 0 - 100
  rul: number; // Remaining Useful Life in days
  status: 'Good' | 'Warning' | 'Critical';
  maintenancePriority: 'Low' | 'Medium' | 'High';
  // Live values
  temperature: number; // °C
  vibration: number; // mm/s
  rpm: number;
  current: number; // A
  power: number; // kW
  humidity: number; // %
  pressure: number; // bar
  voltage: number; // V
  acoustic: number; // dB
  oilLevel: number; // %
  // Performance
  availability: number; // %
  performance: number; // %
  qualityRate: number; // %
  oee: number; // %
  // Logs & History
  history: TelemetryDataPoint[];
}

export interface AnomalyLog {
  id: string;
  timestamp: string;
  machineId: string;
  machineName: string;
  line: string;
  parameter: 'Temperature' | 'Vibration' | 'Current' | 'Pressure' | 'Acoustic' | 'General';
  value: number;
  severity: 'Warning' | 'Critical';
  message: string;
  recommendation: string;
  resolved: boolean;
}

// Initial Mock Setup for the Factory
const INITIAL_MACHINES: Omit<Machine, 'history'>[] = [
  {
    id: 'M1',
    name: 'CNC Milling Center (5-Axis)',
    line: 'Line A',
    health: 92,
    rul: 184,
    status: 'Good',
    maintenancePriority: 'Low',
    temperature: 68.5,
    vibration: 3.2,
    rpm: 12000,
    current: 28.4,
    power: 11.2,
    humidity: 45.2,
    pressure: 6.0,
    voltage: 415,
    acoustic: 76.5,
    oilLevel: 88.0,
    availability: 96.5,
    performance: 94.2,
    qualityRate: 99.4,
    oee: 90.4,
  },
  {
    id: 'M2',
    name: '6-Axis Assembly Robot Arm',
    line: 'Line A',
    health: 89,
    rul: 112,
    status: 'Good',
    maintenancePriority: 'Low',
    temperature: 52.4,
    vibration: 1.8,
    rpm: 0, // static joint rotations
    current: 12.6,
    power: 5.2,
    humidity: 44.8,
    pressure: 5.8,
    voltage: 400,
    acoustic: 62.1,
    oilLevel: 94.0,
    availability: 98.1,
    performance: 92.5,
    qualityRate: 99.9,
    oee: 90.7,
  },
  {
    id: 'M3',
    name: 'Heavy Duty Conveyor Belt V2',
    line: 'Line A',
    health: 74,
    rul: 38,
    status: 'Warning',
    maintenancePriority: 'Medium',
    temperature: 78.9,
    vibration: 5.8,
    rpm: 120,
    current: 22.1,
    power: 8.8,
    humidity: 45.0,
    pressure: 0.0, // N/A
    voltage: 380,
    acoustic: 81.3,
    oilLevel: 62.0,
    availability: 90.2,
    performance: 88.0,
    qualityRate: 98.8,
    oee: 78.4,
  },
  {
    id: 'M4',
    name: 'Plastic Injection Molding Machine',
    line: 'Line B',
    health: 95,
    rul: 245,
    status: 'Good',
    maintenancePriority: 'Low',
    temperature: 210.0, // High temperature standard for melting plastics
    vibration: 2.1,
    rpm: 950,
    current: 35.8,
    power: 14.8,
    humidity: 42.1,
    pressure: 120.5, // High pressure molding
    voltage: 415,
    acoustic: 78.4,
    oilLevel: 82.5,
    availability: 97.4,
    performance: 96.1,
    qualityRate: 99.2,
    oee: 92.8,
  },
  {
    id: 'M5',
    name: '100-Ton Hydraulic Press',
    line: 'Line B',
    health: 58,
    rul: 12,
    status: 'Critical',
    maintenancePriority: 'High',
    temperature: 92.4, // Overheating
    vibration: 8.4,  // Severe bearing wear
    rpm: 450,
    current: 48.2, // Overloading current
    power: 20.0,
    humidity: 41.5,
    pressure: 180.2,
    voltage: 410,
    acoustic: 91.5, // Excessive acoustic noise
    oilLevel: 42.0, // Low oil level
    availability: 78.5,
    performance: 82.0,
    qualityRate: 96.5,
    oee: 62.1,
  },
  {
    id: 'M6',
    name: 'ASRS Automated Crane System',
    line: 'Warehouse',
    health: 98,
    rul: 310,
    status: 'Good',
    maintenancePriority: 'Low',
    temperature: 34.2,
    vibration: 0.9,
    rpm: 1800,
    current: 8.4,
    power: 3.4,
    humidity: 48.0,
    pressure: 0.0,
    voltage: 230,
    acoustic: 54.2,
    oilLevel: 98.0,
    availability: 99.5,
    performance: 98.9,
    qualityRate: 100.0,
    oee: 98.4,
  },
  {
    id: 'M7',
    name: 'Climate Controller & Chiller',
    line: 'Warehouse',
    health: 90,
    rul: 140,
    status: 'Good',
    maintenancePriority: 'Low',
    temperature: 16.5,
    vibration: 1.4,
    rpm: 1500,
    current: 18.2,
    power: 7.2,
    humidity: 50.0,
    pressure: 4.2,
    voltage: 400,
    acoustic: 66.8,
    oilLevel: 89.0,
    availability: 98.0,
    performance: 95.0,
    qualityRate: 100.0,
    oee: 93.1,
  },
  {
    id: 'M8',
    name: 'High-Speed Screwing Station',
    line: 'Assembly',
    health: 86,
    rul: 95,
    status: 'Good',
    maintenancePriority: 'Low',
    temperature: 42.1,
    vibration: 2.8,
    rpm: 4500,
    current: 6.5,
    power: 2.7,
    humidity: 44.5,
    pressure: 5.5,
    voltage: 230,
    acoustic: 70.2,
    oilLevel: 75.0,
    availability: 95.4,
    performance: 94.0,
    qualityRate: 98.5,
    oee: 88.3,
  },
  {
    id: 'M9',
    name: 'Robotic Gripper & Positioning',
    line: 'Assembly',
    health: 91,
    rul: 165,
    status: 'Good',
    maintenancePriority: 'Low',
    temperature: 48.6,
    vibration: 1.2,
    rpm: 0,
    current: 9.8,
    power: 4.0,
    humidity: 44.2,
    pressure: 6.2,
    voltage: 400,
    acoustic: 58.4,
    oilLevel: 92.0,
    availability: 97.8,
    performance: 96.0,
    qualityRate: 99.8,
    oee: 93.7,
  },
  {
    id: 'M10',
    name: 'Optical Scanner & Inspector',
    line: 'Quality',
    health: 97,
    rul: 280,
    status: 'Good',
    maintenancePriority: 'Low',
    temperature: 28.4,
    vibration: 0.4,
    rpm: 0,
    current: 2.4,
    power: 0.9,
    humidity: 43.1,
    pressure: 0.0,
    voltage: 230,
    acoustic: 45.2,
    oilLevel: 100.0,
    availability: 99.8,
    performance: 99.2,
    qualityRate: 99.9,
    oee: 98.9,
  },
  {
    id: 'M11',
    name: 'Pressure Leak Tester Center',
    line: 'Quality',
    health: 81,
    rul: 75,
    status: 'Good',
    maintenancePriority: 'Medium',
    temperature: 45.8,
    vibration: 3.5,
    rpm: 0,
    current: 11.2,
    power: 4.6,
    humidity: 43.5,
    pressure: 8.5,
    voltage: 230,
    acoustic: 74.8,
    oilLevel: 78.0,
    availability: 94.2,
    performance: 91.5,
    qualityRate: 99.1,
    oee: 85.4,
  },
  {
    id: 'M12',
    name: 'High-Speed Shrink Wrapper',
    line: 'Packaging',
    health: 84,
    rul: 88,
    status: 'Good',
    maintenancePriority: 'Low',
    temperature: 155.0, // High temperature heating element
    vibration: 2.9,
    rpm: 180,
    current: 14.5,
    power: 6.0,
    humidity: 46.2,
    pressure: 3.5,
    voltage: 230,
    acoustic: 68.2,
    oilLevel: 80.0,
    availability: 96.0,
    performance: 93.8,
    qualityRate: 99.5,
    oee: 89.6,
  },
];

class TelemetrySimulator {
  private machines: Machine[] = [];
  private anomalyLogs: AnomalyLog[] = [];
  private listeners: Set<(machines: Machine[], logs: AnomalyLog[]) => void> = new Set();
  private timer: any = null;

  constructor() {
    this.initializeData();
    this.startSimulation();
  }

  private initializeData() {
    // Generate initial history of 20 data points for each machine
    const now = new Date();
    this.machines = INITIAL_MACHINES.map((m) => {
      const history: TelemetryDataPoint[] = [];
      for (let i = 19; i >= 0; i--) {
        const timePoint = new Date(now.getTime() - i * 60000); // 1 min increments for mock history
        const variance = Math.sin(i * 0.5) * 0.1; // realistic wave
        
        // Custom base values based on machine type
        let baseTemp = m.temperature;
        let baseVib = m.vibration;
        let basePower = m.power;
        let baseCurrent = m.current;
        let baseRPM = m.rpm;

        history.push({
          time: timePoint.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          temperature: parseFloat((baseTemp * (1 + variance * 0.05)).toFixed(1)),
          vibration: parseFloat((baseVib * (1 + variance * 0.1)).toFixed(2)),
          rpm: Math.round(baseRPM * (1 + variance * 0.02)),
          current: parseFloat((baseCurrent * (1 + variance * 0.05)).toFixed(1)),
          power: parseFloat((basePower * (1 + variance * 0.05)).toFixed(2)),
          pressure: parseFloat((m.pressure * (1 + variance * 0.03)).toFixed(1)),
          acoustic: parseFloat((m.acoustic * (1 + variance * 0.02)).toFixed(1)),
          oilLevel: parseFloat((m.oilLevel - (19 - i) * 0.1).toFixed(1)),
          voltage: parseFloat((m.voltage + Math.sin(i) * 2).toFixed(1)),
        });
      }
      return {
        ...m,
        history,
      };
    });

    // Seed initial historical anomaly logs
    this.anomalyLogs = [
      {
        id: 'A_INIT_1',
        timestamp: new Date(now.getTime() - 7200000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), // 2 hrs ago
        machineId: 'M5',
        machineName: '100-Ton Hydraulic Press',
        line: 'Line B',
        parameter: 'Vibration',
        value: 8.2,
        severity: 'Critical',
        message: 'Extreme vibration displacement (8.2 mm/s) detected on main axis bearings.',
        recommendation: 'Immediate technician deployment required to prevent spindle seizure.',
        resolved: false,
      },
      {
        id: 'A_INIT_2',
        timestamp: new Date(now.getTime() - 3600000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), // 1 hr ago
        machineId: 'M5',
        machineName: '100-Ton Hydraulic Press',
        line: 'Line B',
        parameter: 'Temperature',
        value: 91.5,
        severity: 'Warning',
        message: 'Hydraulic oil fluid temperature exceeded nominal limit (91.5°C).',
        recommendation: 'Verify fluid levels and check auxiliary heat exchanger functionality.',
        resolved: false,
      },
      {
        id: 'A_INIT_3',
        timestamp: new Date(now.getTime() - 10800000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), // 3 hrs ago
        machineId: 'M3',
        machineName: 'Heavy Duty Conveyor Belt V2',
        line: 'Line A',
        parameter: 'Vibration',
        value: 5.8,
        severity: 'Warning',
        message: 'Slight vibration spike detected in conveyor drive pulley bearing.',
        recommendation: 'Check mechanical alignment and lubricate housing block.',
        resolved: false,
      }
    ];
  }

  private startSimulation() {
    this.timer = setInterval(() => {
      this.updateSimulation();
    }, 1000); // Live streams every second
  }

  public stopSimulation() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  private updateSimulation() {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    this.machines = this.machines.map((m) => {
      // Fluctuations
      const noise = (Math.random() - 0.5) * 2; // -1 to 1
      const isM5 = m.id === 'M5'; // Machine 5 is simulated as deteriorating/critical

      let tempDrift = noise * 0.2;
      let vibDrift = noise * 0.05;
      let rpmDrift = noise * 10;
      let currentDrift = noise * 0.1;

      // Machine 5 deteriorating trend
      if (isM5) {
        tempDrift += 0.05; // slowly heats up
        vibDrift += 0.02;  // slowly vibrates more
        currentDrift += 0.03; // slowly draws more current as efficiency drops
      }

      // Live metrics calculation
      let temperature = m.temperature + tempDrift;
      let vibration = Math.max(0.1, m.vibration + vibDrift);
      let rpm = m.rpm > 0 ? Math.max(10, Math.round(m.rpm + rpmDrift)) : 0;
      let current = Math.max(0.5, m.current + currentDrift);
      
      // Enforce physical bounds & special cases
      if (m.id === 'M4') { // Molding heat
        temperature = Math.max(190, Math.min(230, temperature));
      } else if (m.id === 'M12') { // Wrapper heat
        temperature = Math.max(140, Math.min(170, temperature));
      } else if (m.id === 'M7') { // Chiller cold temp
        temperature = Math.max(14, Math.min(18, temperature));
      } else {
        temperature = Math.max(20, Math.min(105, temperature));
      }

      const power = parseFloat(((current * m.voltage * Math.sqrt(3) * 0.85) / 1000).toFixed(2)); // P = I*V*1.732*PF (kW)
      const oilLevel = Math.max(0, parseFloat((m.oilLevel - (Math.random() * 0.005)).toFixed(3))); // gradual oil leak

      // Threshold check & Anomaly log firing
      this.evaluateAnomalies(m.id, m.name, m.line, temperature, vibration, current, oilLevel, timeStr);

      // Recalculate health based on sensors
      let health = m.health;
      if (isM5) {
        // Degrade health based on high values
        const penalty = (vibration > 7.5 ? 2 : 0) + (temperature > 90 ? 1 : 0) + (oilLevel < 45 ? 1 : 0);
        health = Math.max(30, parseFloat((m.health - penalty * 0.05).toFixed(2)));
      } else {
        // Normal machines slight fluctuations
        const baseOffset = m.id === 'M3' ? 74 : (m.id === 'M11' ? 81 : 90);
        health = Math.max(baseOffset - 5, Math.min(100, m.health + (Math.random() - 0.5) * 0.2));
      }

      const status = health < 60 ? 'Critical' : health < 80 ? 'Warning' : 'Good';
      const maintenancePriority = health < 60 ? 'High' : health < 80 ? 'Medium' : 'Low';
      const rul = Math.max(1, Math.round(m.rul - (isM5 ? 0.05 : 0.005)));

      // Performance OEE calculations
      const availability = isM5 ? 78.0 + (Math.random() - 0.5) * 0.5 : m.availability + (Math.random() - 0.5) * 0.1;
      const performance = isM5 ? 81.5 + (Math.random() - 0.5) * 0.5 : m.performance + (Math.random() - 0.5) * 0.1;
      const qualityRate = m.qualityRate + (Math.random() - 0.5) * 0.05;
      const oee = parseFloat(((availability / 100) * (performance / 100) * (qualityRate / 100) * 100).toFixed(1));

      // Update history buffer (cap at 20 points)
      const updatedHistory = [...m.history.slice(1), {
        time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        temperature: parseFloat(temperature.toFixed(1)),
        vibration: parseFloat(vibration.toFixed(2)),
        rpm,
        current: parseFloat(current.toFixed(1)),
        power,
        pressure: parseFloat(m.pressure.toFixed(1)),
        acoustic: parseFloat((m.acoustic + (Math.random() - 0.5) * 2).toFixed(1)),
        oilLevel,
        voltage: parseFloat((m.voltage + (Math.random() - 0.5) * 3).toFixed(1)),
      }];

      return {
        ...m,
        health: Math.round(health),
        status,
        maintenancePriority,
        rul,
        temperature: parseFloat(temperature.toFixed(1)),
        vibration: parseFloat(vibration.toFixed(2)),
        rpm,
        current: parseFloat(current.toFixed(1)),
        power,
        oilLevel,
        availability: parseFloat(availability.toFixed(1)),
        performance: parseFloat(performance.toFixed(1)),
        qualityRate: parseFloat(qualityRate.toFixed(2)),
        oee,
        history: updatedHistory,
      };
    });

    this.notifyListeners();
  }

  private evaluateAnomalies(
    machineId: string,
    machineName: string,
    line: string,
    temp: number,
    vibration: number,
    current: number,
    oilLevel: number,
    timestamp: string
  ) {
    // Avoid double logging multiple warnings for the same parameter in a short period
    const hasRecent = (param: string) => 
      this.anomalyLogs.some(log => log.machineId === machineId && log.parameter === param && !log.resolved);

    // Vibration Check (Excluding chiller M7/optical scanner M10 where vibration is low anyway)
    if (vibration > 7.8 && !hasRecent('Vibration')) {
      this.anomalyLogs.unshift({
        id: `A_VIB_${Date.now()}`,
        timestamp,
        machineId,
        machineName,
        line,
        parameter: 'Vibration',
        value: parseFloat(vibration.toFixed(2)),
        severity: 'Critical',
        message: `Severe mechanical structural vibration (${vibration.toFixed(2)} mm/s) detected. High risk of bearing fatigue and structural failure.`,
        recommendation: `Initiate emergency vibration dampening inspection. Schedule immediate spindle housing replacement.`,
        resolved: false,
      });
    } else if (vibration > 5.5 && vibration <= 7.8 && !hasRecent('Vibration')) {
      this.anomalyLogs.unshift({
        id: `A_VIB_${Date.now()}`,
        timestamp,
        machineId,
        machineName,
        line,
        parameter: 'Vibration',
        value: parseFloat(vibration.toFixed(2)),
        severity: 'Warning',
        message: `Elevated vibration level (${vibration.toFixed(2)} mm/s) registered. Potential shaft misalignment or belt slack.`,
        recommendation: `Inspect pulley tension levels and check rotor alignment during the next maintenance window.`,
        resolved: false,
      });
    }

    // Temperature Check (CNC, Press, Robots. Note: Inject molding M4 operates hot, skip 90C rule for M4, wrapper is 155C)
    const isSpecialHeat = machineId === 'M4' || machineId === 'M12';
    if (!isSpecialHeat) {
      if (temp > 90.0 && !hasRecent('Temperature')) {
        this.anomalyLogs.unshift({
          id: `A_TEMP_${Date.now()}`,
          timestamp,
          machineId,
          machineName,
          line,
          parameter: 'Temperature',
          value: parseFloat(temp.toFixed(1)),
          severity: 'Critical',
          message: `Thermal limit breach (${temp.toFixed(1)}°C) on mechanical casing. Actuator seals at risk of degradation.`,
          recommendation: `Stop continuous operation. Check internal cooling jacket fluid flow. Lubricate sleeve bearings.`,
          resolved: false,
        });
      } else if (temp > 80.0 && temp <= 90.0 && !hasRecent('Temperature')) {
        this.anomalyLogs.unshift({
          id: `A_TEMP_${Date.now()}`,
          timestamp,
          machineId,
          machineName,
          line,
          parameter: 'Temperature',
          value: parseFloat(temp.toFixed(1)),
          severity: 'Warning',
          message: `Internal housing temperature is rising (${temp.toFixed(1)}°C). Approaching critical operating boundary.`,
          recommendation: `Clean ventilation ducts, test thermal sensors calibration, and ensure ventilation fan is functional.`,
          resolved: false,
        });
      }
    }

    // Oil Level check
    if (oilLevel < 45.0 && !hasRecent('Current')) { // using current category or general
      this.anomalyLogs.unshift({
        id: `A_OIL_${Date.now()}`,
        timestamp,
        machineId,
        machineName,
        line,
        parameter: 'General',
        value: parseFloat(oilLevel.toFixed(1)),
        severity: 'Warning',
        message: `Lubricant oil volume has dropped below nominal threshold (${oilLevel.toFixed(1)}%).`,
        recommendation: `Replenish ISO VG 46 gear oil. Visually inspect lower seals for active leakage paths.`,
        resolved: false,
      });
    }
  }

  // Inject a manual fault into a specific machine (for user demonstrations)
  public injectFault(machineId: string, type: 'overheating' | 'bearing_wear' | 'electrical_surge' | 'oil_leak') {
    this.machines = this.machines.map((m) => {
      if (m.id !== machineId) return m;

      let temperature = m.temperature;
      let vibration = m.vibration;
      let current = m.current;
      let oilLevel = m.oilLevel;
      let health = m.health;

      if (type === 'overheating') {
        temperature = machineId === 'M4' ? 245 : (machineId === 'M12' ? 195 : 98.4);
        health = Math.max(30, health - 25);
      } else if (type === 'bearing_wear') {
        vibration = 9.2;
        health = Math.max(30, health - 35);
      } else if (type === 'electrical_surge') {
        current = m.current * 2.2;
        health = Math.max(30, health - 20);
      } else if (type === 'oil_leak') {
        oilLevel = 28.5;
        health = Math.max(30, health - 15);
      }

      const status = health < 60 ? 'Critical' : health < 80 ? 'Warning' : 'Good';
      const maintenancePriority = health < 60 ? 'High' : health < 80 ? 'Medium' : 'Low';

      return {
        ...m,
        health: Math.round(health),
        status,
        maintenancePriority,
        temperature,
        vibration,
        current,
        oilLevel,
      };
    });

    this.updateSimulation(); // instantly trigger updates
  }

  public resolveAllAnomalies() {
    this.anomalyLogs = this.anomalyLogs.map(log => ({ ...log, resolved: true }));
    // recover machine 5 health slightly
    this.machines = this.machines.map((m) => {
      if (m.id === 'M5') {
        return {
          ...m,
          health: 85,
          status: 'Good',
          maintenancePriority: 'Low',
          temperature: 65.2,
          vibration: 2.8,
          current: 32.4,
          oilLevel: 90.0,
          rul: 120,
        };
      }
      return m;
    });
    this.notifyListeners();
  }

  public getMachines(): Machine[] {
    return this.machines;
  }

  public getAnomalyLogs(): AnomalyLog[] {
    return this.anomalyLogs;
  }

  public subscribe(callback: (machines: Machine[], logs: AnomalyLog[]) => void) {
    this.listeners.add(callback);
    callback(this.machines, this.anomalyLogs); // initial push
    return () => {
      this.listeners.delete(callback);
    };
  }

  private notifyListeners() {
    this.listeners.forEach((callback) => callback(this.machines, this.anomalyLogs));
  }
}

export const telemetrySimulator = new TelemetrySimulator();
