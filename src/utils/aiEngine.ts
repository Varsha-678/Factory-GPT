export interface CVDetection {
  label: 'Surface Crack' | 'Oil Leak' | 'Rust' | 'Missing Bolt' | 'Loose Belt' | 'Corrosion' | 'Bent Component' | 'Assembly Error' | 'Wrong Part';
  confidence: number;
  bbox: [number, number, number, number]; // [xPercent, yPercent, widthPercent, heightPercent]
  xaiExplanation: string; // Explainable AI description
}

export interface CVInspectionResult {
  title: string;
  hasDefect: boolean;
  detections: CVDetection[];
  overallExplanation: string;
  recommendedAction: string;
  confidenceScore: number;
  modelUsed: string;
}

export interface ChatMessage {
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  structuredDetails?: {
    summary: string;
    rootCause?: string;
    recommendations: string[];
    downtimeEst?: string;
    costEst?: string;
  };
}

// Preset CV Inspections for Simulation
export const PRESET_INSPECTIONS: Record<string, CVInspectionResult> = {
  'motor_shaft.jpg': {
    title: 'Electric Motor Shaft Core',
    hasDefect: true,
    modelUsed: 'YOLOv11-Nano (Edge Optimized)',
    confidenceScore: 0.94,
    detections: [
      {
        label: 'Surface Crack',
        confidence: 0.92,
        bbox: [25, 40, 30, 15],
        xaiExplanation: 'The crack is running along the keyway fillet radius. The neural network activated highly on the sharp high-contrast discontinuities. Stress concentration from cycling loads is the primary physical cause.'
      },
      {
        label: 'Corrosion',
        confidence: 0.89,
        bbox: [60, 20, 20, 25],
        xaiExplanation: 'Oxidized iron compounds (Fe2O3) identified near the shaft shoulder. Activation maps show peak intensity on the reddish-brown chromatic clusters. Caused by high humidity environment and compromised seal.'
      }
    ],
    overallExplanation: 'Critical surface degradation found on Motor Shaft M5. Crack length measures approximately 14mm. Immediate fatigue failure is possible if shaft undergoes high torque loading.',
    recommendedAction: 'Tag out machine M5 immediately. Schedule magnetic particle inspection to confirm crack depth and replace shaft.'
  },
  'hydraulic_pump.jpg': {
    title: 'Hydraulic Press Pump Assembly',
    hasDefect: true,
    modelUsed: 'ViT-B/16 Edge-Transformer',
    confidenceScore: 0.97,
    detections: [
      {
        label: 'Oil Leak',
        confidence: 0.98,
        bbox: [45, 65, 35, 20],
        xaiExplanation: 'Specular reflection on fluid pooling matched liquid petroleum viscosity profiles. Explored attention layers indicate heavy focus on the glistening dark fluid boundaries near the secondary seals.'
      },
      {
        label: 'Loose Belt',
        confidence: 0.88,
        bbox: [10, 15, 25, 50],
        xaiExplanation: 'Vibration pattern and geometric profile show 15% deflection variance compared to nominal CAD mesh. Neural net detected belt curvature profile deviation indicating tension loss.'
      }
    ],
    overallExplanation: 'Hydraulic pressure is leaking at the flange connection, leading to a noticeable oil slick beneath the pump housing. Associated drive belt shows excessive deflection.',
    recommendedAction: 'Shut down hydraulic line B. Retighten pressure coupling, replace secondary gaskets, and recalibrate drive belt tensioner.'
  },
  'assembly_gear.jpg': {
    title: 'Rotary Gear Assembly Case',
    hasDefect: true,
    modelUsed: 'YOLOv11-Medium-Custom',
    confidenceScore: 0.91,
    detections: [
      {
        label: 'Missing Bolt',
        confidence: 0.95,
        bbox: [75, 30, 10, 10],
        xaiExplanation: 'The circular empty threads reflect light differently than a bolt head. Pixel region shows standard dark thread pattern where a hex bolt should sit.'
      },
      {
        label: 'Bent Component',
        confidence: 0.86,
        bbox: [30, 50, 20, 15],
        xaiExplanation: 'Deflection of the support bracket exceeds the 3-degree allowance. Vision model flagged the non-orthogonal angle of the side structural brace.'
      }
    ],
    overallExplanation: 'Flange bolt missing at position #4 (out of 8), causing minor structural load shifts. Support bracket is bent inward, likely due to recent impact.',
    recommendedAction: 'Insert and torque M12 hex bolt to 85 Nm. Straighten or replace bracket M-301 to restore full stiffness.'
  },
  'normal_pump.jpg': {
    title: 'Normal Centrifugal Pump Case',
    hasDefect: false,
    modelUsed: 'YOLOv11-Nano (Edge)',
    confidenceScore: 0.99,
    detections: [],
    overallExplanation: 'All structural components check out clean. Bolts are in place, no oil traces, paint is intact, and structural braces are aligned perfectly with nominal design rules.',
    recommendedAction: 'No action required. Logged as PASS in Quality assurance database.'
  }
};

// Generates an AI engineering response to user questions
export function getAgentResponse(query: string): ChatMessage {
  const q = query.toLowerCase();
  const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // Custom detailed industrial answers
  if (q.includes('machine 5') || q.includes('unhealthy')) {
    return {
      sender: 'assistant',
      timestamp,
      text: 'According to current telemetry streams, **Machine 5 (100-Ton Hydraulic Press)** is classified as **Critical (Health: 58%)** due to compounded sensor breaches:\n\n1. **Vibration Spikes (8.4 mm/s)**: Well above the threshold of 5.5 mm/s, indicating severe bearing cage wear.\n2. **High Thermal Load (92.4°C)**: Operating in a critical zone, likely due to friction from compromised lubrication.\n3. **Low Oil Level (42%)**: An active oil leak has drained the reservoir, which explains the heat build-up.\n\nHere is a detailed diagnostic breakdown and recommended action plan.',
      structuredDetails: {
        summary: 'Machine 5 shows severe bearing wear and overheating caused by a hydraulic oil leak.',
        rootCause: 'Compromised primary shaft seal leading to lubricant leakage, causing friction-induced heat and accelerated spindle bearing fatigue.',
        recommendations: [
          'Perform lock-out/tag-out (LOTO) on Press #5 immediately.',
          'Drain remaining hydraulic fluid and inspect main shaft oil seal.',
          'Replace the primary roller bearings (Part #SKF-22220-E).',
          'Replenish hydraulic fluid to 90% capacity using ISO VG 46 grade lubricant.'
        ],
        downtimeEst: '4 hours',
        costEst: '$1,200 (parts + technician labor)'
      }
    };
  }

  if (q.includes('first') || q.includes('service') || q.includes('priority')) {
    return {
      sender: 'assistant',
      timestamp,
      text: 'Based on multi-criteria risk sorting (Health Score + RUL + Anomaly Severity), **Machine 5 (Hydraulic Press)** must be serviced **first**, followed by **Machine 3 (Conveyor Belt)**.\n\nHere is the priority list generated by the Edge AI scheduler:',
      structuredDetails: {
        summary: 'Service queue prioritized by failure risk and impact on line output.',
        recommendations: [
          'Priority 1: Machine 5 (Hydraulic Press) - Health 58%, RUL 12 Days. Extreme threat of immediate breakdown.',
          'Priority 2: Machine 3 (Conveyor Belt V2) - Health 74%, RUL 38 Days. Moderate risk, scheduled lubrication due.',
          'Priority 3: Machine 11 (Pressure Leak Tester) - Health 81%, RUL 75 Days. Pre-emptive seal check.'
        ],
        downtimeEst: 'Cumulative 6.5 hours',
        costEst: '$1,950 total budget'
      }
    };
  }

  if (q.includes('predict') || q.includes('tomorrow') || q.includes('failure')) {
    return {
      sender: 'assistant',
      timestamp,
      text: 'Predictive analysis using LSTM Time-Series models indicates that **Machine 5 (Hydraulic Press)** has a **94% probability of catastrophic failure within 36 hours** if operating continuous cycles. Additionally, **Machine 3 (Conveyor Belt)** exhibits minor vibration trends that could lead to belt slippage in 5-7 days.',
      structuredDetails: {
        summary: 'Catastrophic bearing seizure predicted for Machine 5 within 2 days.',
        rootCause: 'Friction coefficient on shaft has doubled due to low lubricant fluid.',
        recommendations: [
          'Initiate shutdown of Line B Press #5 within today\'s shift transition.',
          'Monitor Machine 3 vibration trend. Limit conveyor load capacity to 80% to stretch belt life.'
        ],
        downtimeEst: '4 hours if planned; 32 hours if unplanned failure occurs.',
        costEst: '$1,200 (planned) vs. $18,000 (production loss + collateral damage)'
      }
    };
  }

  if (q.includes('schedule') || q.includes('preventive')) {
    return {
      sender: 'assistant',
      timestamp,
      text: 'Here is the generated autonomous preventive maintenance schedule for the upcoming week, optimized to minimize production bottlenecks:',
      structuredDetails: {
        summary: 'Maintenance Schedule (July 5 - July 10)',
        recommendations: [
          'July 5 (06:00 - 10:00): Machine 5 (Hydraulic Press) - Bearing & Seal replacement. (Technician: R. Kumar)',
          'July 6 (14:00 - 15:30): Machine 3 (Conveyor Belt) - Tension calibration & drive belt swap. (Technician: S. Patil)',
          'July 8 (10:00 - 11:30): Machine 11 (Pressure Leak Tester) - O-ring seals replenishment. (Technician: M. Chen)'
        ],
        downtimeEst: 'Total 7 hours planned downtime',
        costEst: '$2,300 allocated capital'
      }
    };
  }

  if (q.includes('energy') || q.includes('power') || q.includes('reduced')) {
    return {
      sender: 'assistant',
      timestamp,
      text: 'AI Energy Analytics has detected significant idle power wastage (estimated 120 kWh daily) on Line B. Here is the energy savings proposal formulated by the Edge AI optimizer:',
      structuredDetails: {
        summary: 'Potential 12.5% carbon and electricity reduction through smart idling policies.',
        recommendations: [
          'Enable Auto-Sleep mode on Assembly Robot Grippers (M9) when queue is empty for >3 minutes.',
          'Optimize Chiller (M7) coolant temperature setpoint: raise from 16.0°C to 17.5°C during non-peak ambient shifts (saves 4.2 kW/hour).',
          'Reschedule Hydraulic Press testing phases to off-peak grid hours (22:00 to 06:00) to reduce peak-load tariff charges.'
        ],
        downtimeEst: '0 hours (non-disruptive changes)',
        costEst: 'ROI: Instant savings of ~$350/week'
      }
    };
  }

  if (q.includes('efficiency') || q.includes('improve') || q.includes('oee')) {
    return {
      sender: 'assistant',
      timestamp,
      text: 'Overall Equipment Effectiveness (OEE) is currently averaging **86.4%** across all lines. The primary bottleneck is **Availability loss on Line B (Hydraulic Press maintenance)**. We can push factory OEE to **92.2%** by applying three improvements:',
      structuredDetails: {
        summary: 'Targeting availability and performance bottlenecks on Line B.',
        recommendations: [
          'Deploy Predictive Maintenance rather than Reactive Maintenance to reduce unplanned press downtime by 85%.',
          'Implement automated part counting on Assembly lines to detect minor cycle interruptions (stoppages).',
          'Use Edge CV Inspection to flag defects in real-time, boosting Quality Rate from 98.8% to 99.7%.'
        ],
        downtimeEst: 'Requires 2 hours staff training',
        costEst: 'Capital outlay: $500 for sensors'
      }
    };
  }

  // Fallback for custom queries
  return {
    sender: 'assistant',
    timestamp,
    text: `Understood. Analyzing parameters for "${query}" on our local Edge RAG (Retrieval-Augmented Generation) node.\n\nOur industrial knowledge base recommends checking OPC-UA sensor telemetry for matching anomalies, verifying current load cycles, and consulting the original equipment manufacturer (OEM) manual. Let me know if you would like me to compile a specific sensor history report.`,
    structuredDetails: {
      summary: `Generic diagnostic completed for query: "${query}"`,
      recommendations: [
        'Perform check of the MQTT broker connection.',
        'Review recent calibration logs of related sensors.',
        'Consult the mechanical ledger to check when the last service occurred.'
      ]
    }
  };
}
