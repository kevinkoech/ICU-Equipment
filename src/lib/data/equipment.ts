import { ICUEquipment } from "../types";

export const icuEquipment: ICUEquipment[] = [
  // MONITORING EQUIPMENT
  {
    id: "monitor-01",
    name: "Multi-Parameter Patient Monitor",
    category: "monitoring",
    description:
      "Central monitoring system displaying ECG, SpO2, NIBP, temperature, and respiratory rate. Essential for continuous patient surveillance in ICU.",
    operatingInstructions: [
      "Connect ECG leads to patient (RA, LA, RL, LL, V1-V6 as needed)",
      "Place SpO2 probe on finger, earlobe, or forehead",
      "Apply NIBP cuff to upper arm, aligned with brachial artery",
      "Connect temperature probe (rectal, esophageal, or skin)",
      "Set appropriate alarm limits for each parameter",
      "Verify waveform quality before leaving patient",
    ],
    safetyPrecautions: [
      "Check electrode placement every 4 hours",
      "Rotate SpO2 probe site every 2-4 hours",
      "Do not take NIBP on arm with IV, fistula, or injury",
      "Ensure proper grounding to prevent electrical interference",
      "Document all alarm settings at shift start",
    ],
    commonAlarms: [
      { parameter: "Heart Rate", lowThreshold: 60, highThreshold: 100, priority: "high", sound: "Triple beep" },
      { parameter: "SpO2", lowThreshold: 90, highThreshold: 100, priority: "critical", sound: "Rapid beeping" },
      { parameter: "Blood Pressure", lowThreshold: 90, highThreshold: 140, priority: "high", sound: "Double beep" },
    ],
    troubleshootingTips: [
      "If ECG shows artifact: check lead connections, skin prep, patient movement",
      "If SpO2 reading unreliable: check probe position, peripheral perfusion, nail polish",
      "If NIBP fails: check cuff size, position, patient movement, kinked tubing",
    ],
  },
  {
    id: "monitor-02",
    name: "Arterial Line Monitor",
    category: "monitoring",
    description:
      "Invasive blood pressure monitoring system providing continuous, real-time blood pressure readings. Also used for arterial blood gas sampling.",
    operatingInstructions: [
      "Zero the transducer at the phlebostatic axis (4th intercostal space, mid-axillary line)",
      "Level transducer with patient's heart position",
      "Ensure flush bag is pressurized to 300 mmHg",
      "Verify square wave test before recording values",
      "Document systolic, diastolic, and mean arterial pressure (MAP)",
    ],
    safetyPrecautions: [
      "Never inject medications through arterial line",
      "Check catheter site for signs of infection, hematoma, or ischemia",
      "Maintain continuous flush at 3 mL/hour",
      "Monitor for signs of arterial spasm or thrombosis",
      "Keep affected limb immobilized",
    ],
    commonAlarms: [
      { parameter: "Systolic BP", lowThreshold: 90, highThreshold: 180, priority: "critical", sound: "Continuous alarm" },
      { parameter: "MAP", lowThreshold: 65, highThreshold: 110, priority: "high", sound: "Pulsed alarm" },
      { parameter: "Damping", lowThreshold: 0, highThreshold: 0, priority: "medium", sound: "Single beep" },
    ],
    troubleshootingTips: [
      "Overdamped waveform: check for air bubbles, clots, kinked catheter",
      "Underdamped waveform: check for loose connections, catheter whip",
      "No waveform: check catheter patency, transducer connection, zero status",
    ],
  },
  {
    id: "monitor-03",
    name: "Central Venous Pressure (CVP) Monitor",
    category: "monitoring",
    description:
      "Measures pressure in the right atrium, indicating right heart preload and fluid status. Essential for fluid management in critically ill patients.",
    operatingInstructions: [
      "Position patient supine with transducer at phlebostatic axis",
      "Zero the transducer to atmospheric pressure",
      "Record CVP at end-expiration",
      "Normal range: 2-8 mmHg or 3-10 cm H2O",
      "Trend values rather than relying on single readings",
    ],
    safetyPrecautions: [
      "Ensure catheter tip is in correct position (SVC/RA junction)",
      "Monitor for signs of infection at insertion site",
      "Check for air embolism during line access",
      "Maintain sterile technique when accessing line",
    ],
    commonAlarms: [
      { parameter: "CVP", lowThreshold: 2, highThreshold: 12, priority: "medium", sound: "Soft beep" },
    ],
    troubleshootingTips: [
      "Erratic readings: check for catheter migration, patient position, respiratory variation",
      "No reading: check for clots, kinks, transducer connection",
    ],
  },
  {
    id: "monitor-04",
    name: "Intracranial Pressure (ICP) Monitor",
    category: "monitoring",
    description:
      "Continuous monitoring of pressure within the skull. Critical for managing traumatic brain injury, stroke, and other neurological conditions.",
    operatingInstructions: [
      "Zero the transducer at the level of the foramen of Monro (external auditory meatus)",
      "Record ICP and calculate cerebral perfusion pressure (CPP = MAP - ICP)",
      "Target CPP: 60-70 mmHg",
      "Normal ICP: <20 mmHg",
      "Monitor waveform morphology for A, B, and C waves",
    ],
    safetyPrecautions: [
      "Maintain head of bed at 30 degrees",
      "Avoid activities that increase ICP (suctioning, positioning)",
      "Monitor for signs of infection at insertion site",
      "Ensure secure catheter fixation",
    ],
    commonAlarms: [
      { parameter: "ICP", lowThreshold: 0, highThreshold: 20, priority: "critical", sound: "Urgent alarm" },
      { parameter: "CPP", lowThreshold: 60, highThreshold: 100, priority: "critical", sound: "Continuous alarm" },
    ],
    troubleshootingTips: [
      "Elevated ICP: check head position, airway, sedation level",
      "No waveform: check catheter connection, catheter position",
      "Drift: recalibrate or replace transducer",
    ],
  },
  {
    id: "monitor-05",
    name: "Pulmonary Artery Catheter (Swan-Ganz)",
    category: "monitoring",
    description:
      "Advanced hemodynamic monitoring providing cardiac output, pulmonary artery pressure, and pulmonary capillary wedge pressure. Used for complex fluid and cardiac management.",
    operatingInstructions: [
      "Insert catheter via central vein to PA",
      "Zero transducer at phlebostatic axis",
      "Measure cardiac output using thermodilution (inject 10mL cold saline)",
      "Record PAP, PAOP/PCWP, CVP, and cardiac output",
      "Calculate derived parameters (SVR, PVR, cardiac index)",
    ],
    safetyPrecautions: [
      "Monitor for arrhythmias during insertion and wedging",
      "Limit wedging time to 10-15 seconds",
      "Check catheter position on chest X-ray",
      "Monitor for signs of PA rupture (hemoptysis)",
    ],
    commonAlarms: [
      { parameter: "PAP Systolic", lowThreshold: 15, highThreshold: 30, priority: "high", sound: "Double beep" },
      { parameter: "Cardiac Output", lowThreshold: 4, highThreshold: 8, priority: "high", sound: "Triple beep" },
    ],
    troubleshootingTips: [
      "Unable to wedge: check catheter position, balloon integrity",
      "Erratic cardiac output: check injectate temperature, injection technique",
      "No waveform: check catheter position, connections",
    ],
  },

  // VENTILATORS
  {
    id: "vent-01",
    name: "Mechanical Ventilator",
    category: "ventilators",
    description:
      "Life-support device that provides mechanical ventilation to patients who cannot breathe adequately on their own. Critical for respiratory failure management.",
    operatingInstructions: [
      "Select appropriate mode (AC, SIMV, PS, CPAP)",
      "Set tidal volume (6-8 mL/kg ideal body weight)",
      "Set respiratory rate (12-20 breaths/min)",
      "Set FiO2 (start at 100%, titrate to SpO2 >92%)",
      "Set PEEP (typically 5-10 cmH2O)",
      "Set pressure support if using spontaneous modes",
      "Set alarm limits for high/low pressure, low minute volume",
    ],
    safetyPrecautions: [
      "Always have backup ventilation equipment ready",
      "Check circuit connections before leaving patient",
      "Monitor for signs of barotrauma, volutrauma",
      "Ensure adequate humidification",
      "Check endotracheal tube cuff pressure (20-30 cmH2O)",
    ],
    commonAlarms: [
      { parameter: "Peak Pressure", lowThreshold: 10, highThreshold: 35, priority: "critical", sound: "Continuous alarm" },
      { parameter: "Minute Volume", lowThreshold: 5, highThreshold: 15, priority: "high", sound: "Pulsed alarm" },
      { parameter: "FiO2", lowThreshold: 21, highThreshold: 100, priority: "medium", sound: "Single beep" },
    ],
    troubleshootingTips: [
      "High pressure alarm: check for coughing, secretions, bronchospasm, pneumothorax",
      "Low pressure alarm: check for circuit disconnect, cuff leak, circuit leak",
      "Low minute volume: check for apnea, shallow breathing, circuit leak",
    ],
  },
  {
    id: "vent-02",
    name: "High-Frequency Oscillatory Ventilator (HFOV)",
    category: "ventilators",
    description:
      "Specialized ventilator delivering very small tidal volumes at high frequencies (3-15 Hz). Used for severe ARDS when conventional ventilation fails.",
    operatingInstructions: [
      "Set mean airway pressure (mPaw) - typically 25-35 cmH2O",
      "Set amplitude (ΔP) to achieve visible chest wall vibration",
      "Set frequency (Hz) - typically 5-10 Hz",
      "Set FiO2 to maintain SpO2 >88%",
      "Monitor for auto-PEEP and hemodynamic compromise",
    ],
    safetyPrecautions: [
      "Requires deep sedation and often paralysis",
      "Monitor for pneumothorax, barotrauma",
      "Frequent hemodynamic monitoring required",
      "Ensure adequate humidification",
    ],
    commonAlarms: [
      { parameter: "mPaw", lowThreshold: 20, highThreshold: 40, priority: "critical", sound: "Continuous alarm" },
      { parameter: "Amplitude", lowThreshold: 30, highThreshold: 90, priority: "high", sound: "Pulsed alarm" },
    ],
    troubleshootingTips: [
      "Inadequate chest wiggle: increase amplitude, check ETT position",
      "Hypotension: decrease mPaw, give fluids, check for pneumothorax",
      "Hypoxia: increase FiO2, increase mPaw, consider recruitment maneuver",
    ],
  },
  {
    id: "vent-03",
    name: "Non-Invasive Ventilator (BiPAP/CPAP)",
    category: "ventilators",
    description:
      "Provides respiratory support via mask without endotracheal intubation. Used for COPD exacerbation, cardiogenic pulmonary edema, and sleep apnea.",
    operatingInstructions: [
      "Select appropriate interface (full face mask, nasal mask, helmet)",
      "Set IPAP (inspiratory positive airway pressure)",
      "Set EPAP (expiratory positive airway pressure)",
      "Set backup respiratory rate if needed",
      "Set FiO2 or connect to oxygen source",
      "Ensure proper mask fit to minimize leaks",
    ],
    safetyPrecautions: [
      "Contraindicated in patients with decreased consciousness, vomiting risk",
      "Monitor for skin breakdown at mask interface",
      "Ensure patient can remove mask if needed",
      "Monitor for gastric distension",
    ],
    commonAlarms: [
      { parameter: "Leak", lowThreshold: 0, highThreshold: 40, priority: "medium", sound: "Soft beep" },
      { parameter: "Minute Volume", lowThreshold: 4, highThreshold: 15, priority: "high", sound: "Pulsed alarm" },
    ],
    troubleshootingTips: [
      "Large leak: readjust mask, check for mouth breathing, consider different interface",
      "Patient intolerance: reassure patient, adjust pressures, consider sedation",
      "Inadequate support: increase IPAP, check for mask leak",
    ],
  },

  // INFUSION EQUIPMENT
  {
    id: "infusion-01",
    name: "Infusion Pump (IV Pump)",
    category: "infusion",
    description:
      "Precision device for controlled delivery of intravenous fluids and medications. Essential for accurate medication administration in ICU.",
    operatingInstructions: [
      "Load IV tubing into pump correctly",
      "Program rate (mL/hour) and volume to be infused",
      "Set drug library limits if available",
      "Prime tubing to remove air",
      "Connect to patient access and start infusion",
      "Document start time, rate, and total volume",
    ],
    safetyPrecautions: [
      "Double-check medication, concentration, rate before starting",
      "Monitor for infiltration, phlebitis at IV site",
      "Check for free-flow protection",
      "Ensure correct drug concentration in pump library",
      "Never override pump alarms without assessment",
    ],
    commonAlarms: [
      { parameter: "Occlusion", lowThreshold: 0, highThreshold: 0, priority: "high", sound: "Continuous alarm" },
      { parameter: "Air in Line", lowThreshold: 0, highThreshold: 0, priority: "critical", sound: "Urgent alarm" },
      { parameter: "Low Battery", lowThreshold: 0, highThreshold: 0, priority: "medium", sound: "Single beep" },
    ],
    troubleshootingTips: [
      "Occlusion alarm: check for kinked tubing, clamped line, infiltration",
      "Air alarm: prime tubing, check connections",
      "Pump malfunction: switch to backup pump, manual drip rate calculation",
    ],
  },
  {
    id: "infusion-02",
    name: "Syringe Pump",
    category: "infusion",
    description:
      "Precision pump for delivering small volumes of concentrated medications. Used for vasoactive drugs, sedatives, and other critical medications.",
    operatingInstructions: [
      "Draw medication into syringe at correct concentration",
      "Load syringe into pump with correct orientation",
      "Program rate (mL/hour or mcg/kg/min)",
      "Connect to dedicated IV line or port",
      "Ensure line is free of air and properly primed",
    ],
    safetyPrecautions: [
      "Label syringe with drug name, concentration, rate",
      "Never bolus through a line with vasoactive drugs",
      "Have backup syringe ready before current one empties",
      "Use dedicated line for vasoactive medications",
      "Monitor for precipitation in line",
    ],
    commonAlarms: [
      { parameter: "Occlusion", lowThreshold: 0, highThreshold: 0, priority: "critical", sound: "Continuous alarm" },
      { parameter: "Syringe Empty", lowThreshold: 0, highThreshold: 0, priority: "high", sound: "Pulsed alarm" },
      { parameter: "Low Battery", lowThreshold: 0, highThreshold: 0, priority: "medium", sound: "Single beep" },
    ],
    troubleshootingTips: [
      "Occlusion: check for kinked line, clotted catheter",
      "Rate error: verify syringe size setting, concentration",
      "End of infusion: prepare and connect new syringe promptly",
    ],
  },
  {
    id: "infusion-03",
    name: "Patient-Controlled Analgesia (PCA) Pump",
    category: "infusion",
    description:
      "Allows patients to self-administer pain medication within prescribed limits. Provides better pain control with less risk of over-sedation.",
    operatingInstructions: [
      "Load syringe or bag with prescribed opioid",
      "Program basal rate (if ordered), bolus dose, lockout interval",
      "Set 4-hour limit",
      "Connect to dedicated IV line",
      "Instruct patient on proper use of demand button",
    ],
    safetyPrecautions: [
      "Only patient should press demand button (not family)",
      "Monitor respiratory status frequently",
      "Have naloxone readily available",
      "Use capnography for respiratory monitoring",
      "Assess sedation level using validated scale",
    ],
    commonAlarms: [
      { parameter: "Occlusion", lowThreshold: 0, highThreshold: 0, priority: "high", sound: "Continuous alarm" },
      { parameter: "Low Reservoir", lowThreshold: 0, highThreshold: 0, priority: "medium", sound: "Single beep" },
    ],
    troubleshootingTips: [
      "Inadequate pain control: assess pain, consider dose adjustment",
      "Over-sedation: stop PCA, administer naloxone, notify provider",
      "Pump malfunction: switch to manual administration, call pharmacy",
    ],
  },

  // CARDIAC EQUIPMENT
  {
    id: "cardiac-01",
    name: "Defibrillator",
    category: "cardiac",
    description:
      "Delivers therapeutic electrical shock to heart for life-threatening arrhythmias (VF, VT). Essential equipment for cardiac arrest management.",
    operatingInstructions: [
      "Apply defibrillation pads in anterior-lateral or anterior-posterior position",
      "Analyze rhythm (if AED mode)",
      "Select appropriate energy (biphasic: 120-200J for VF/VT)",
      "Ensure no one is touching patient",
      "Deliver shock",
      "Resume CPR immediately after shock",
    ],
    safetyPrecautions: [
      "Ensure no one touching patient during shock delivery",
      "Remove transdermal patches before defibrillation",
      "Avoid placing pads over pacemaker/ICD",
      "Check for oxygen sources near pads",
      "Document all shocks delivered",
    ],
    commonAlarms: [
      { parameter: "Low Battery", lowThreshold: 0, highThreshold: 0, priority: "high", sound: "Periodic beep" },
      { parameter: "Pads Off", lowThreshold: 0, highThreshold: 0, priority: "critical", sound: "Continuous alarm" },
    ],
    troubleshootingTips: [
      "No shock advised: continue CPR, check rhythm",
      "High impedance: check pad contact, skin prep, pad placement",
      "Device malfunction: use backup defibrillator",
    ],
  },
  {
    id: "cardiac-02",
    name: "External Cardiac Pacemaker",
    category: "cardiac",
    description:
      "Provides temporary cardiac pacing for bradyarrhythmias. Used as bridge to permanent pacemaker or for temporary conduction disturbances.",
    operatingInstructions: [
      "Apply pacing pads in anterior-posterior position",
      "Select pacing mode (demand or fixed)",
      "Set rate (typically 60-80 bpm)",
      "Gradually increase output until capture achieved",
      "Confirm electrical and mechanical capture",
    ],
    safetyPrecautions: [
      "Monitor for skin burns at pad sites",
      "Ensure adequate sedation/analgesia (pacing is painful)",
      "Have defibrillation capability ready",
      "Document capture threshold and settings",
    ],
    commonAlarms: [
      { parameter: "Loss of Capture", lowThreshold: 0, highThreshold: 0, priority: "critical", sound: "Continuous alarm" },
      { parameter: "Low Battery", lowThreshold: 0, highThreshold: 0, priority: "high", sound: "Periodic beep" },
    ],
    troubleshootingTips: [
      "No capture: increase output, reposition pads, check connections",
      "Patient discomfort: increase sedation, consider transvenous pacing",
      "Oversensing: decrease sensitivity, check for artifact sources",
    ],
  },
  {
    id: "cardiac-03",
    name: "Intra-Aortic Balloon Pump (IABP)",
    category: "cardiac",
    description:
      "Mechanical circulatory support device that increases coronary perfusion and reduces afterload. Used for cardiogenic shock, high-risk PCI, and bridge to surgery.",
    operatingInstructions: [
      "Insert balloon catheter via femoral artery to descending aorta",
      "Connect to console and initiate pumping",
      "Set trigger source (ECG or arterial pressure)",
      "Adjust timing for optimal augmentation",
      "Start at 1:1 ratio, wean as patient improves",
    ],
    safetyPrecautions: [
      "Monitor affected limb for ischemia",
      "Keep patient on bed rest with affected leg straight",
      "Check balloon position on chest X-ray",
      "Monitor for signs of balloon leak (blood in tubing)",
      "Anticoagulation typically required",
    ],
    commonAlarms: [
      { parameter: "Loss of Trigger", lowThreshold: 0, highThreshold: 0, priority: "high", sound: "Continuous alarm" },
      { parameter: "Balloon Leak", lowThreshold: 0, highThreshold: 0, priority: "critical", sound: "Urgent alarm" },
      { parameter: "Irregular Heartbeat", lowThreshold: 0, highThreshold: 0, priority: "medium", sound: "Pulsed alarm" },
    ],
    troubleshootingTips: [
      "Poor augmentation: adjust timing, check catheter position",
      "Trigger failure: switch trigger source, check ECG leads",
      "Balloon leak: stop pumping, clamp catheter, notify physician",
    ],
  },

  // RESPIRATORY EQUIPMENT
  {
    id: "resp-01",
    name: "Pulse Oximeter",
    category: "respiratory",
    description:
      "Non-invasive device measuring oxygen saturation of hemoglobin. Essential for continuous respiratory monitoring in ICU.",
    operatingInstructions: [
      "Select appropriate probe type (finger, ear, forehead)",
      "Apply probe correctly with light source opposite detector",
      "Wait for stable reading and waveform",
      "Correlate with heart rate on cardiac monitor",
      "Document SpO2 and signal quality",
    ],
    safetyPrecautions: [
      "Rotate probe site every 2-4 hours",
      "Do not use on same arm as NIBP cuff",
      "Be aware of limitations (CO poisoning, methemoglobinemia)",
      "Consider waveform quality in interpretation",
    ],
    commonAlarms: [
      { parameter: "SpO2", lowThreshold: 90, highThreshold: 100, priority: "critical", sound: "Rapid beeping" },
      { parameter: "Signal Quality", lowThreshold: 0, highThreshold: 0, priority: "medium", sound: "Single beep" },
    ],
    troubleshootingTips: [
      "Poor signal: reposition probe, check perfusion, try different site",
      "Inaccurate reading: check for nail polish, motion artifact, ambient light",
      "No reading: check probe connection, cable integrity",
    ],
  },
  {
    id: "resp-02",
    name: "Capnograph (ETCO2 Monitor)",
    category: "respiratory",
    description:
      "Measures carbon dioxide concentration in exhaled breath. Essential for verifying endotracheal tube placement and monitoring ventilation adequacy.",
    operatingInstructions: [
      "Connect sensor between ETT and ventilator circuit",
      "Verify waveform presence (confirms ETT placement)",
      "Monitor ETCO2 value (normal: 35-45 mmHg)",
      "Assess waveform shape for respiratory pathology",
      "Use for procedural sedation monitoring",
    ],
    safetyPrecautions: [
      "Calibrate according to manufacturer guidelines",
      "Check for water accumulation in sensor",
      "Correlate with PaCO2 from blood gas",
      "Monitor for sudden drops indicating circuit leak or extubation",
    ],
    commonAlarms: [
      { parameter: "ETCO2", lowThreshold: 30, highThreshold: 50, priority: "high", sound: "Pulsed alarm" },
      { parameter: "Apnea", lowThreshold: 0, highThreshold: 0, priority: "critical", sound: "Continuous alarm" },
    ],
    troubleshootingTips: [
      "No waveform: check for extubation, circuit disconnect, apnea",
      "High ETCO2: assess ventilation, consider hypermetabolic states",
      "Low ETCO2: check for hyperventilation, decreased cardiac output",
    ],
  },
  {
    id: "resp-03",
    name: "Oxygen Delivery Systems",
    category: "respiratory",
    description:
      "Various devices for delivering supplemental oxygen. Selection depends on required FiO2 and patient condition.",
    operatingInstructions: [
      "Nasal Cannula: 1-6 L/min (FiO2 24-44%)",
      "Simple Face Mask: 5-10 L/min (FiO2 35-55%)",
      "Non-Rebreather Mask: 10-15 L/min (FiO2 60-90%)",
      "Venturi Mask: Precise FiO2 delivery (24-50%)",
      "High-Flow Nasal Cannula: Up to 60 L/min with precise FiO2",
    ],
    safetyPrecautions: [
      "Ensure adequate flow rate for device type",
      "Monitor for skin breakdown at interface",
      "Check for dry mucous membranes",
      "Ensure reservoir bag remains inflated on non-rebreather",
    ],
    commonAlarms: [],
    troubleshootingTips: [
      "Inadequate oxygenation: increase flow, change device, consider NIV",
      "Patient discomfort: adjust fit, humidify, try different interface",
      "Skin breakdown: use barrier dressing, rotate sites",
    ],
  },
  {
    id: "resp-04",
    name: "Suction Device",
    category: "respiratory",
    description:
      "Removes secretions from airway and respiratory tract. Essential for maintaining airway patency in ICU patients.",
    operatingInstructions: [
      "Set vacuum pressure (adults: 80-120 mmHg, pediatrics: 60-80 mmHg)",
      "Select appropriate suction catheter size (2x ETT size)",
      "Use sterile technique for deep suctioning",
      "Limit suctioning time to 10-15 seconds",
      "Pre-oxygenate before and after suctioning",
    ],
    safetyPrecautions: [
      "Use sterile technique to prevent infection",
      "Avoid excessive negative pressure",
      "Monitor for hypoxia, bradycardia during procedure",
      "Do not suction routinely - only when indicated",
    ],
    commonAlarms: [
      { parameter: "Canister Full", lowThreshold: 0, highThreshold: 0, priority: "medium", sound: "Single beep" },
    ],
    troubleshootingTips: [
      "Inadequate suction: check vacuum source, tubing, catheter patency",
      "Catheter won't pass: check for ETT obstruction, patient position",
      "Hypoxia during suctioning: pre-oxygenate, limit duration",
    ],
  },

  // NEUROLOGICAL EQUIPMENT
  {
    id: "neuro-01",
    name: "EEG Monitor",
    category: "neurological",
    description:
      "Records electrical activity of the brain. Used for seizure detection, monitoring sedation depth, and diagnosing brain death.",
    operatingInstructions: [
      "Apply electrodes according to 10-20 system",
      "Verify electrode impedance (<5 kΩ)",
      "Select appropriate montage",
      "Monitor for seizure activity",
      "Use processed EEG for sedation monitoring (BIS, CSA)",
    ],
    safetyPrecautions: [
      "Ensure good electrode contact",
      "Protect electrodes from moisture",
      "Correlate EEG findings with clinical assessment",
      "Document any patient movement or stimulation during recording",
    ],
    commonAlarms: [
      { parameter: "Seizure Detection", lowThreshold: 0, highThreshold: 0, priority: "critical", sound: "Continuous alarm" },
      { parameter: "Electrode Off", lowThreshold: 0, highThreshold: 0, priority: "medium", sound: "Single beep" },
    ],
    troubleshootingTips: [
      "Artifact: check electrode contact, eliminate electrical interference",
      "No signal: check electrode connections, amplifier settings",
      "Abnormal patterns: correlate with clinical state, consult neurology",
    ],
  },
  {
    id: "neuro-02",
    name: "Transcranial Doppler (TCD)",
    category: "neurological",
    description:
      "Non-invasive ultrasound measuring cerebral blood flow velocity. Used for vasospasm detection, brain death evaluation, and stroke assessment.",
    operatingInstructions: [
      "Apply ultrasound gel to temporal window",
      "Identify and insonate major cerebral vessels",
      "Measure flow velocities (peak systolic, mean, end diastolic)",
      "Calculate indices (PI, RI, Lindegaard ratio)",
      "Document findings and compare with baseline",
    ],
    safetyPrecautions: [
      "Requires trained operator for accurate results",
      "May be limited by inadequate temporal window",
      "Correlate with clinical findings",
      "Use consistent technique for serial measurements",
    ],
    commonAlarms: [],
    troubleshootingTips: [
      "Unable to obtain signal: try different window, adjust angle",
      "High velocities: consider vasospasm, hyperemia (use Lindegaard ratio)",
      "Absent flow: check technique, consider severe stenosis or brain death",
    ],
  },

  // RENAL EQUIPMENT
  {
    id: "renal-01",
    name: "Continuous Renal Replacement Therapy (CRRT) Machine",
    category: "renal",
    description:
      "Provides continuous dialysis for hemodynamically unstable patients. Used for acute kidney injury, fluid overload, and toxin removal.",
    operatingInstructions: [
      "Prime circuit according to manufacturer guidelines",
      "Set dialysate and replacement fluid rates",
      "Set ultrafiltration rate for fluid removal",
      "Set anticoagulation (heparin or citrate)",
      "Monitor circuit pressures and filter life",
    ],
    safetyPrecautions: [
      "Monitor electrolytes, especially with citrate anticoagulation",
      "Check access site for bleeding, infection",
      "Monitor for signs of hypothermia",
      "Ensure adequate staffing for frequent monitoring",
    ],
    commonAlarms: [
      { parameter: "Access Pressure", lowThreshold: -200, highThreshold: -50, priority: "high", sound: "Pulsed alarm" },
      { parameter: "Filter Pressure", lowThreshold: 0, highThreshold: 300, priority: "high", sound: "Continuous alarm" },
      { parameter: "Blood Leak", lowThreshold: 0, highThreshold: 0, priority: "critical", sound: "Urgent alarm" },
    ],
    troubleshootingTips: [
      "Access alarm: check catheter position, blood flow, kinking",
      "High filter pressure: consider filter clotting, change filter",
      "Blood leak: stop treatment, change filter, investigate cause",
    ],
  },
  {
    id: "renal-02",
    name: "Dialysis Machine (Hemodialysis)",
    category: "renal",
    description:
      "Provides intermittent hemodialysis for patients with acute or chronic kidney failure. More efficient than CRRT but requires hemodynamic stability.",
    operatingInstructions: [
      "Prepare dialysate composition per prescription",
      "Set blood flow rate (typically 300-500 mL/min)",
      "Set dialysate flow rate (typically 500-800 mL/min)",
      "Set ultrafiltration goal and time",
      "Set anticoagulation (heparin or saline flushes)",
    ],
    safetyPrecautions: [
      "Monitor for hypotension during treatment",
      "Check access site for bleeding, infection",
      "Monitor for dialysis disequilibrium syndrome",
      "Ensure emergency medications available",
    ],
    commonAlarms: [
      { parameter: "Blood Flow", lowThreshold: 100, highThreshold: 500, priority: "high", sound: "Pulsed alarm" },
      { parameter: "Air Detector", lowThreshold: 0, highThreshold: 0, priority: "critical", sound: "Continuous alarm" },
      { parameter: "Conductivity", lowThreshold: 13, highThreshold: 15, priority: "high", sound: "Double beep" },
    ],
    troubleshootingTips: [
      "Low blood flow: check access, blood lines, pump setting",
      "Air alarm: check connections, stop pump, investigate source",
      "Conductivity alarm: check dialysate composition, machine calibration",
    ],
  },

  // GENERAL EQUIPMENT
  {
    id: "general-01",
    name: "Bedside Ultrasound (POCUS)",
    category: "general",
    description:
      "Point-of-care ultrasound for rapid assessment of cardiac function, volume status, and procedural guidance. Essential tool in modern ICU.",
    operatingInstructions: [
      "Select appropriate probe (phased array, linear, curvilinear)",
      "Apply gel to probe and patient",
      "Obtain standard views (cardiac, lung, abdominal, vascular)",
      "Document findings with images",
      "Use for procedural guidance (central line, thoracentesis)",
    ],
    safetyPrecautions: [
      "Clean probe between patients",
      "Use sterile probe cover for invasive procedures",
      "Correlate findings with clinical picture",
      "Document limitations of examination",
    ],
    commonAlarms: [],
    troubleshootingTips: [
      "Poor image quality: adjust gain, depth, frequency; reposition patient",
      "Unable to obtain view: try different window, patient position",
      "Artifacts: recognize common artifacts, adjust technique",
    ],
  },
  {
    id: "general-02",
    name: "Feeding Pump (Enteral Nutrition)",
    category: "general",
    description:
      "Delivers enteral nutrition at controlled rates. Essential for providing nutrition to critically ill patients who cannot eat orally.",
    operatingInstructions: [
      "Prime feeding set with formula",
      "Set rate (typically 10-40 mL/hour initially)",
      "Connect to feeding tube (nasogastric, orogastric, PEG)",
      "Monitor for residual volumes per protocol",
      "Advance rate as tolerated to goal",
    ],
    safetyPrecautions: [
      "Verify tube placement before initiating feeds",
      "Monitor for signs of intolerance (distension, vomiting, diarrhea)",
      "Elevate head of bed to 30-45 degrees",
      "Check residuals per protocol",
    ],
    commonAlarms: [
      { parameter: "Occlusion", lowThreshold: 0, highThreshold: 0, priority: "medium", sound: "Pulsed alarm" },
      { parameter: "Empty Bag", lowThreshold: 0, highThreshold: 0, priority: "low", sound: "Single beep" },
    ],
    troubleshootingTips: [
      "Occlusion: flush tube, check for kinking, reposition tube",
      "High residuals: hold feeds, consider prokinetics, post-pyloric placement",
      "Diarrhea: assess cause, consider formula change, add fiber",
    ],
  },
  {
    id: "general-03",
    name: "Patient Lift/Sling System",
    category: "general",
    description:
      "Mechanical device for safe patient transfer and mobilization. Reduces injury risk for staff and patients during movement.",
    operatingInstructions: [
      "Select appropriate sling for patient size and procedure",
      "Position sling correctly under patient",
      "Attach sling to lift mechanism",
      "Operate lift controls smoothly",
      "Ensure patient safety throughout transfer",
    ],
    safetyPrecautions: [
      "Check weight capacity of lift and sling",
      "Ensure adequate staff for procedure",
      "Check for lines, tubes, drains before moving",
      "Never leave patient unattended in lift",
    ],
    commonAlarms: [
      { parameter: "Overload", lowThreshold: 0, highThreshold: 0, priority: "critical", sound: "Continuous alarm" },
      { parameter: "Low Battery", lowThreshold: 0, highThreshold: 0, priority: "medium", sound: "Single beep" },
    ],
    troubleshootingTips: [
      "Lift won't move: check battery, weight limit, brakes",
      "Patient discomfort: reposition sling, pause procedure",
      "Equipment malfunction: lower patient safely, use manual transfer",
    ],
  },
  {
    id: "general-04",
    name: "Sequential Compression Device (SCD)",
    category: "general",
    description:
      "Pneumatic compression device for DVT prophylaxis. Compresses lower extremity veins to promote blood flow and prevent clot formation.",
    operatingInstructions: [
      "Apply sleeves to patient's legs",
      "Connect sleeves to pump",
      "Turn on device and verify proper inflation cycle",
      "Ensure sleeves are properly sized and positioned",
      "Document application time",
    ],
    safetyPrecautions: [
      "Contraindicated with existing DVT, severe PAD",
      "Check skin integrity under sleeves",
      "Remove for patient ambulation",
      "Do not use on legs with wounds without physician order",
    ],
    commonAlarms: [
      { parameter: "Low Pressure", lowThreshold: 0, highThreshold: 0, priority: "medium", sound: "Single beep" },
      { parameter: "Sleeve Disconnect", lowThreshold: 0, highThreshold: 0, priority: "low", sound: "Soft beep" },
    ],
    troubleshootingTips: [
      "No inflation: check connections, power source, sleeve integrity",
      "Patient discomfort: check sleeve fit, skin condition",
      "Alarm persists: replace sleeves, check pump function",
    ],
  },
  {
    id: "general-05",
    name: "Warming Blanket/Device",
    category: "general",
    description:
      "Maintains normothermia in critically ill patients. Prevents hypothermia-related complications including coagulopathy and increased metabolic demand.",
    operatingInstructions: [
      "Select appropriate warming device (forced air, fluid warmer)",
      "Set temperature to desired level (typically 38-40°C)",
      "Position blanket correctly on patient",
      "Monitor core temperature",
      "Adjust settings as needed",
    ],
    safetyPrecautions: [
      "Monitor for overheating, especially with impaired sensation",
      "Do not place warming device directly on skin without cover",
      "Check skin integrity regularly",
      "Use with caution in patients with fever",
    ],
    commonAlarms: [
      { parameter: "Over Temperature", lowThreshold: 0, highThreshold: 43, priority: "high", sound: "Continuous alarm" },
      { parameter: "Low Flow", lowThreshold: 0, highThreshold: 0, priority: "medium", sound: "Pulsed alarm" },
    ],
    troubleshootingTips: [
      "Not warming: check power, hose connection, blanket integrity",
      "Overheating: reduce temperature setting, check patient temperature",
      "Alarm: check for hose kinking, blanket blockage",
    ],
  },
];

export const getEquipmentByCategory = (category: string): ICUEquipment[] => {
  return icuEquipment.filter((eq) => eq.category === category);
};

export const getEquipmentById = (id: string): ICUEquipment | undefined => {
  return icuEquipment.find((eq) => eq.id === id);
};

export const equipmentCategories = [
  { id: "monitoring", name: "Monitoring Equipment", icon: "📊" },
  { id: "ventilators", name: "Ventilators", icon: "💨" },
  { id: "infusion", name: "Infusion Equipment", icon: "💉" },
  { id: "cardiac", name: "Cardiac Equipment", icon: "❤️" },
  { id: "respiratory", name: "Respiratory Equipment", icon: "🫁" },
  { id: "neurological", name: "Neurological Equipment", icon: "🧠" },
  { id: "renal", name: "Renal Equipment", icon: "🫘" },
  { id: "general", name: "General Equipment", icon: "🏥" },
];
