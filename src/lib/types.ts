// ICU Training Platform Types

export interface VitalSigns {
  heartRate: number;
  bloodPressure: {
    systolic: number;
    diastolic: number;
  };
  oxygenSaturation: number;
  temperature: number;
  respiratoryRate: number;
  endTidalCO2: number;
  cardiacOutput: number;
  centralVenousPressure: number;
  intracranialPressure: number;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  room: string;
  status: "critical" | "stable" | "recovering";
  vitals: VitalSigns;
  admitted: string;
  diagnosis: string;
  medicalHistory: string[];
  medications: Medication[];
  ventilatorSettings?: VentilatorSettings;
  ivLines: IVLine[];
  monitors: string[];
}

export interface Medication {
  name: string;
  dosage: string;
  route: string;
  frequency: string;
  startTime: string;
}

export interface VentilatorSettings {
  mode: "AC" | "SIMV" | "PS" | "CPAP" | "BiPAP";
  tidalVolume: number;
  respiratoryRate: number;
  fiO2: number;
  peep: number;
  pressureSupport: number;
  ieRatio: string;
}

export interface IVLine {
  type: "Peripheral" | "Central" | "Arterial";
  location: string;
  fluid: string;
  rate: number;
  insertedDate: string;
}

export interface ICUEquipment {
  id: string;
  name: string;
  category: EquipmentCategory;
  description: string;
  operatingInstructions: string[];
  safetyPrecautions: string[];
  commonAlarms: AlarmConfig[];
  troubleshootingTips: string[];
  image?: string;
}

export type EquipmentCategory =
  | "monitoring"
  | "ventilators"
  | "infusion"
  | "cardiac"
  | "respiratory"
  | "neurological"
  | "renal"
  | "general";

export interface AlarmConfig {
  parameter: string;
  lowThreshold: number;
  highThreshold: number;
  priority: "low" | "medium" | "high" | "critical";
  sound: string;
}

export interface TraineeSession {
  id: string;
  traineeName: string;
  startTime: Date;
  endTime?: Date;
  scenarios: ScenarioResult[];
  notes: string;
  vitalReadings: VitalReadingRecord[];
}

export interface ScenarioResult {
  scenarioId: string;
  scenarioName: string;
  completed: boolean;
  score: number;
  timeSpent: number;
  actions: string[];
  timestamp: Date;
}

export interface VitalReadingRecord {
  timestamp: Date;
  patientId: string;
  vitals: VitalSigns;
  notes: string;
}

export interface TrainingScenario {
  id: string;
  title: string;
  description: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  category: string;
  objectives: string[];
  steps: ScenarioStep[];
  expectedActions: string[];
  timeLimit: number; // in minutes
  points: number;
}

export interface ScenarioStep {
  order: number;
  instruction: string;
  expectedResponse: string;
  hints: string[];
}

export interface EducationalContent {
  id: string;
  title: string;
  category: string;
  content: string;
  keyPoints: string[];
  references: string[];
  quizQuestions?: QuizQuestion[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Report {
  id: string;
  traineeName: string;
  generatedAt: Date;
  sessionDuration: number;
  scenariosCompleted: number;
  totalScore: number;
  vitalReadingsCount: number;
  notes: string;
  recommendations: string[];
}
