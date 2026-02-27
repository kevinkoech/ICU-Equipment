import { Patient, VitalSigns } from "../types";

// Re-export VitalSigns for use in other modules
export type { VitalSigns };

// Comprehensive vital signs with all parameters
export const generateVitalSigns = (baseVitals: Partial<VitalSigns>): VitalSigns => {
  return {
    heartRate: baseVitals.heartRate ?? 75,
    bloodPressure: baseVitals.bloodPressure ?? { systolic: 120, diastolic: 80 },
    oxygenSaturation: baseVitals.oxygenSaturation ?? 98,
    temperature: baseVitals.temperature ?? 37.0,
    respiratoryRate: baseVitals.respiratoryRate ?? 16,
    endTidalCO2: baseVitals.endTidalCO2 ?? 38,
    cardiacOutput: baseVitals.cardiacOutput ?? 5.2,
    centralVenousPressure: baseVitals.centralVenousPressure ?? 5,
    intracranialPressure: baseVitals.intracranialPressure ?? 8,
  };
};

// Sample patients for training
export const trainingPatients: Patient[] = [
  {
    id: "patient-001",
    name: "John Smith",
    age: 65,
    room: "ICU-101",
    status: "critical",
    vitals: generateVitalSigns({
      heartRate: 108,
      bloodPressure: { systolic: 88, diastolic: 55 },
      oxygenSaturation: 91,
      temperature: 38.8,
      respiratoryRate: 24,
      endTidalCO2: 32,
      cardiacOutput: 3.8,
      centralVenousPressure: 3,
      intracranialPressure: 12,
    }),
    admitted: "2024-02-20",
    diagnosis: "Severe Sepsis - Community Acquired Pneumonia",
    medicalHistory: [
      "Type 2 Diabetes",
      "Hypertension",
      "COPD",
    ],
    medications: [
      {
        name: "Norepinephrine",
        dosage: "0.15 mcg/kg/min",
        route: "IV",
        frequency: "Continuous",
        startTime: "2024-02-20 08:00",
      },
      {
        name: "Piperacillin-Tazobactam",
        dosage: "4.5g",
        route: "IV",
        frequency: "Q8H",
        startTime: "2024-02-20 08:00",
      },
    ],
    ventilatorSettings: undefined,
    ivLines: [
      {
        type: "Central",
        location: "Right Internal Jugular",
        fluid: "Normal Saline",
        rate: 150,
        insertedDate: "2024-02-20",
      },
    ],
    monitors: ["Multi-parameter monitor", "Arterial line"],
  },
  {
    id: "patient-002",
    name: "Maria Garcia",
    age: 72,
    room: "ICU-102",
    status: "critical",
    vitals: generateVitalSigns({
      heartRate: 52,
      bloodPressure: { systolic: 95, diastolic: 60 },
      oxygenSaturation: 94,
      temperature: 36.2,
      respiratoryRate: 14,
      endTidalCO2: 42,
      cardiacOutput: 4.2,
      centralVenousPressure: 8,
      intracranialPressure: 10,
    }),
    admitted: "2024-02-19",
    diagnosis: "Cardiogenic Shock - Acute MI",
    medicalHistory: [
      "Coronary Artery Disease",
      "Prior MI (2018)",
      "Heart Failure with reduced EF",
    ],
    medications: [
      {
        name: "Dobutamine",
        dosage: "7.5 mcg/kg/min",
        route: "IV",
        frequency: "Continuous",
        startTime: "2024-02-19 14:00",
      },
      {
        name: "Aspirin",
        dosage: "325mg",
        route: "PO",
        frequency: "Daily",
        startTime: "2024-02-19",
      },
    ],
    ventilatorSettings: undefined,
    ivLines: [
      {
        type: "Central",
        location: "Left Subclavian",
        fluid: "D5W",
        rate: 50,
        insertedDate: "2024-02-19",
      },
    ],
    monitors: ["Multi-parameter monitor", "Arterial line", "PA catheter"],
  },
  {
    id: "patient-003",
    name: "Robert Chen",
    age: 45,
    room: "ICU-103",
    status: "stable",
    vitals: generateVitalSigns({
      heartRate: 82,
      bloodPressure: { systolic: 128, diastolic: 82 },
      oxygenSaturation: 99,
      temperature: 37.2,
      respiratoryRate: 18,
      endTidalCO2: 38,
      cardiacOutput: 5.8,
      centralVenousPressure: 6,
      intracranialPressure: 8,
    }),
    admitted: "2024-02-18",
    diagnosis: "Post-Op Cardiac Surgery - CABG x3",
    medicalHistory: [
      "Hyperlipidemia",
      "Former smoker",
    ],
    medications: [
      {
        name: "Metoprolol",
        dosage: "25mg",
        route: "PO",
        frequency: "BID",
        startTime: "2024-02-20",
      },
      {
        name: "Lisinopril",
        dosage: "10mg",
        route: "PO",
        frequency: "Daily",
        startTime: "2024-02-20",
      },
    ],
    ventilatorSettings: undefined,
    ivLines: [
      {
        type: "Peripheral",
        location: "Left forearm",
        fluid: "Normal Saline",
        rate: 75,
        insertedDate: "2024-02-20",
      },
    ],
    monitors: ["Multi-parameter monitor"],
  },
  {
    id: "patient-004",
    name: "Sarah Johnson",
    age: 34,
    room: "ICU-104",
    status: "recovering",
    vitals: generateVitalSigns({
      heartRate: 76,
      bloodPressure: { systolic: 118, diastolic: 75 },
      oxygenSaturation: 100,
      temperature: 37.0,
      respiratoryRate: 14,
      endTidalCO2: 36,
      cardiacOutput: 5.5,
      centralVenousPressure: 4,
      intracranialPressure: 6,
    }),
    admitted: "2024-02-15",
    diagnosis: "Acute Pancreatitis - Recovering",
    medicalHistory: [
      "Gallstones",
      "Obesity",
    ],
    medications: [
      {
        name: "Ondansetron",
        dosage: "4mg",
        route: "IV",
        frequency: "Q8H PRN",
        startTime: "2024-02-16",
      },
    ],
    ventilatorSettings: undefined,
    ivLines: [
      {
        type: "Peripheral",
        location: "Right hand",
        fluid: "LR",
        rate: 100,
        insertedDate: "2024-02-15",
      },
    ],
    monitors: ["Multi-parameter monitor"],
  },
  {
    id: "patient-005",
    name: "William Thompson",
    age: 58,
    room: "ICU-105",
    status: "critical",
    vitals: generateVitalSigns({
      heartRate: 45,
      bloodPressure: { systolic: 105, diastolic: 65 },
      oxygenSaturation: 92,
      temperature: 37.8,
      respiratoryRate: 28,
      endTidalCO2: 45,
      cardiacOutput: 3.5,
      centralVenousPressure: 10,
      intracranialPressure: 18,
    }),
    admitted: "2024-02-21",
    diagnosis: "Traumatic Brain Injury - Subdural Hematoma",
    medicalHistory: [
      "Atrial Fibrillation",
      "On Warfarin (reversed)",
    ],
    medications: [
      {
        name: "Phenytoin",
        dosage: "100mg",
        route: "IV",
        frequency: "Q8H",
        startTime: "2024-02-21 10:00",
      },
      {
        name: "Mannitol",
        dosage: "20%",
        route: "IV",
        frequency: "Q6H PRN ICP>20",
        startTime: "2024-02-21 12:00",
      },
    ],
    ventilatorSettings: {
      mode: "AC",
      tidalVolume: 480,
      respiratoryRate: 16,
      fiO2: 40,
      peep: 5,
      pressureSupport: 0,
      ieRatio: "1:2",
    },
    ivLines: [
      {
        type: "Central",
        location: "Right Femoral",
        fluid: "Normal Saline",
        rate: 100,
        insertedDate: "2024-02-21",
      },
    ],
    monitors: ["Multi-parameter monitor", "ICP monitor", "Arterial line"],
  },
  {
    id: "patient-006",
    name: "Emily Davis",
    age: 28,
    room: "ICU-106",
    status: "stable",
    vitals: generateVitalSigns({
      heartRate: 88,
      bloodPressure: { systolic: 110, diastolic: 70 },
      oxygenSaturation: 97,
      temperature: 37.4,
      respiratoryRate: 20,
      endTidalCO2: 35,
      cardiacOutput: 6.0,
      centralVenousPressure: 5,
      intracranialPressure: 7,
    }),
    admitted: "2024-02-20",
    diagnosis: "Acute Severe Asthma Exacerbation",
    medicalHistory: [
      "Asthma since childhood",
      "Seasonal allergies",
    ],
    medications: [
      {
        name: "Albuterol",
        dosage: "2.5mg",
        route: "Neb",
        frequency: "Q1H",
        startTime: "2024-02-20 09:00",
      },
      {
        name: "Methylprednisolone",
        dosage: "60mg",
        route: "IV",
        frequency: "Q6H",
        startTime: "2024-02-20 09:00",
      },
    ],
    ventilatorSettings: undefined,
    ivLines: [
      {
        type: "Peripheral",
        location: "Left AC",
        fluid: "Normal Saline",
        rate: 75,
        insertedDate: "2024-02-20",
      },
    ],
    monitors: ["Multi-parameter monitor", "Peak flow"],
  },
  {
    id: "patient-007",
    name: "Michael Brown",
    age: 70,
    room: "ICU-107",
    status: "critical",
    vitals: generateVitalSigns({
      heartRate: 115,
      bloodPressure: { systolic: 82, diastolic: 50 },
      oxygenSaturation: 88,
      temperature: 39.1,
      respiratoryRate: 30,
      endTidalCO2: 28,
      cardiacOutput: 7.2,
      centralVenousPressure: 2,
      intracranialPressure: 9,
    }),
    admitted: "2024-02-22",
    diagnosis: "Septic Shock - Intra-abdominal Infection",
    medicalHistory: [
      "Colorectal cancer",
      "Chemotherapy (recent)",
      "Immunosuppression",
    ],
    medications: [
      {
        name: "Norepinephrine",
        dosage: "0.25 mcg/kg/min",
        route: "IV",
        frequency: "Continuous",
        startTime: "2024-02-22 06:00",
      },
      {
        name: "Vasopressin",
        dosage: "0.03 units/min",
        route: "IV",
        frequency: "Continuous",
        startTime: "2024-02-22 07:00",
      },
      {
        name: "Meropenem",
        dosage: "1g",
        route: "IV",
        frequency: "Q8H",
        startTime: "2024-02-22 06:00",
      },
    ],
    ventilatorSettings: {
      mode: "SIMV",
      tidalVolume: 420,
      respiratoryRate: 22,
      fiO2: 60,
      peep: 8,
      pressureSupport: 10,
      ieRatio: "1:2",
    },
    ivLines: [
      {
        type: "Central",
        location: "Right IJ",
        fluid: "Normal Saline",
        rate: 200,
        insertedDate: "2024-02-22",
      },
    ],
    monitors: ["Multi-parameter monitor", "Arterial line", "CVP"],
  },
  {
    id: "patient-008",
    name: "Linda Martinez",
    age: 55,
    room: "ICU-108",
    status: "recovering",
    vitals: generateVitalSigns({
      heartRate: 68,
      bloodPressure: { systolic: 125, diastolic: 78 },
      oxygenSaturation: 98,
      temperature: 36.8,
      respiratoryRate: 12,
      endTidalCO2: 40,
      cardiacOutput: 5.0,
      centralVenousPressure: 5,
      intracranialPressure: 5,
    }),
    admitted: "2024-02-14",
    diagnosis: "Post-Op - Emergency Exploratory Laparotomy",
    medicalHistory: [
      "Appendicitis",
    ],
    medications: [
      {
        name: "Morphine",
        dosage: "2mg",
        route: "IV",
        frequency: "Q4H PRN",
        startTime: "2024-02-14",
      },
    ],
    ventilatorSettings: undefined,
    ivLines: [
      {
        type: "Peripheral",
        location: "Right hand",
        fluid: "D5 1/2 NS",
        rate: 80,
        insertedDate: "2024-02-14",
      },
    ],
    monitors: ["Multi-parameter monitor"],
  },
];

// Normal vital signs reference ranges
export const vitalReferenceRanges = {
  heartRate: { min: 60, max: 100, unit: "bpm" },
  systolicBP: { min: 90, max: 140, unit: "mmHg" },
  diastolicBP: { min: 60, max: 90, unit: "mmHg" },
  oxygenSaturation: { min: 95, max: 100, unit: "%" },
  temperature: { min: 36.1, max: 37.2, unit: "°C" },
  respiratoryRate: { min: 12, max: 20, unit: "breaths/min" },
  endTidalCO2: { min: 35, max: 45, unit: "mmHg" },
  cardiacOutput: { min: 4, max: 8, unit: "L/min" },
  centralVenousPressure: { min: 2, max: 8, unit: "mmHg" },
  intracranialPressure: { min: 0, max: 15, unit: "mmHg" },
};

export const checkVitalStatus = (
  vital: string,
  value: number
): "normal" | "warning" | "critical" => {
  const ranges: Record<string, { min: number; max: number }> = {
    heartRate: { min: 60, max: 100 },
    systolicBP: { min: 90, max: 140 },
    diastolicBP: { min: 60, max: 90 },
    oxygenSaturation: { min: 95, max: 100 },
    temperature: { min: 36.1, max: 37.2 },
    respiratoryRate: { min: 12, max: 20 },
    endTidalCO2: { min: 35, max: 45 },
    cardiacOutput: { min: 4, max: 8 },
    centralVenousPressure: { min: 2, max: 8 },
    intracranialPressure: { min: 0, max: 15 },
  };

  const range = ranges[vital];
  if (!range) return "normal";

  if (value < range.min || value > range.max) {
    // Determine if critical based on severity
    const deviation = value < range.min 
      ? (range.min - value) / range.min 
      : (value - range.max) / range.max;
    
    return deviation > 0.2 ? "critical" : "warning";
  }

  return "normal";
};
