import { TrainingScenario } from "../types";

export const trainingScenarios: TrainingScenario[] = [
  // BEGINNER SCENARIOS
  {
    id: "scenario-beginner-01",
    title: "Vital Signs Monitoring Basics",
    description:
      "Learn to identify normal and abnormal vital signs, set appropriate alarm limits, and document readings accurately.",
    difficulty: "beginner",
    category: "Vital Signs",
    objectives: [
      "Identify normal vital sign ranges",
      "Recognize abnormal vital signs requiring intervention",
      "Set appropriate alarm parameters",
      "Document vital signs correctly",
    ],
    steps: [
      {
        order: 1,
        instruction:
          "Review the vital signs monitor and identify each parameter displayed.",
        expectedResponse: "HR, BP, SpO2, Resp Rate, Temp",
        hints: ["Look at all numeric displays", "Check waveform displays"],
      },
      {
        order: 2,
        instruction: "Identify which vital signs are abnormal.",
        expectedResponse: "HR 115 (tachycardia), Temp 38.5°C (fever)",
        hints: [
          "Compare to normal ranges",
          "HR normal: 60-100",
          "Temp normal: 36.5-37.5°C",
        ],
      },
      {
        order: 3,
        instruction: "Set appropriate alarm limits for this patient.",
        expectedResponse: "HR: 60-100, SpO2: >90%, BP: 90-140/60-90",
        hints: [
          "Set alarms slightly outside normal range",
          "Consider patient's baseline",
        ],
      },
    ],
    expectedActions: [
      "Identify abnormal vital signs",
      "Set alarm parameters",
      "Notify provider of significant changes",
    ],
    timeLimit: 10,
    points: 10,
  },
  {
    id: "scenario-beginner-02",
    title: "Oxygen Therapy Administration",
    description:
      "Practice selecting and applying appropriate oxygen delivery devices based on patient needs.",
    difficulty: "beginner",
    category: "Respiratory",
    objectives: [
      "Select appropriate oxygen delivery device",
      "Set correct flow rates",
      "Monitor patient response to oxygen therapy",
    ],
    steps: [
      {
        order: 1,
        instruction:
          "Patient has SpO2 of 88% on room air. Select initial oxygen therapy.",
        expectedResponse: "Nasal cannula at 2-4 L/min",
        hints: [
          "Mild hypoxemia - start with low-flow device",
          "NC provides 24-44% FiO2",
        ],
      },
      {
        order: 2,
        instruction: "SpO2 improved to 92% on NC 4L. What is the next step?",
        expectedResponse: "Titrate down to lowest effective flow rate",
        hints: [
          "Goal is SpO2 94-98% in most patients",
          "Use lowest FiO2 to achieve goal",
        ],
      },
      {
        order: 3,
        instruction: "Patient deteriorates to SpO2 85% despite NC 6L.",
        expectedResponse: "Switch to non-rebreather mask at 10-15 L/min",
        hints: [
          "Non-rebreather provides higher FiO2 (60-90%)",
          "Ensure reservoir bag is inflated",
        ],
      },
    ],
    expectedActions: [
      "Select appropriate oxygen device",
      "Adjust flow rates appropriately",
      "Escalate when initial therapy fails",
    ],
    timeLimit: 10,
    points: 10,
  },
  {
    id: "scenario-beginner-03",
    title: "IV Pump Programming",
    description:
      "Learn to program IV infusion pumps correctly for medication administration.",
    difficulty: "beginner",
    category: "Medications",
    objectives: [
      "Program infusion rate correctly",
      "Verify medication and concentration",
      "Set appropriate limits and alarms",
    ],
    steps: [
      {
        order: 1,
        instruction:
          "Order: Heparin infusion at 12 units/kg/hr. Patient weight: 80kg. Concentration: 25,000 units/250mL.",
        expectedResponse: "Rate = 960 units/hr ÷ 100 units/mL = 9.6 mL/hr",
        hints: [
          "Calculate units per hour: 12 × 80 = 960 units/hr",
          "Concentration: 25,000/250 = 100 units/mL",
        ],
      },
      {
        order: 2,
        instruction:
          "Order: Dopamine at 5 mcg/kg/min. Patient weight: 70kg. Concentration: 400mg/250mL.",
        expectedResponse: "Rate = 5 × 70 = 350 mcg/min = 21,000 mcg/hr",
        hints: [
          "Convert to mcg/hr: 350 × 60 = 21,000 mcg/hr",
          "Convert mg to mcg: 400mg = 400,000 mcg",
          "Rate = 21,000 × 250 / 400,000 = 13.125 mL/hr",
        ],
      },
    ],
    expectedActions: [
      "Calculate correct infusion rates",
      "Verify calculations",
      "Set appropriate alarm limits",
    ],
    timeLimit: 15,
    points: 10,
  },

  // INTERMEDIATE SCENARIOS
  {
    id: "scenario-intermediate-01",
    title: "Sepsis Early Recognition",
    description:
      "Identify early signs of sepsis and initiate the sepsis bundle within the first hour.",
    difficulty: "intermediate",
    category: "Critical Care",
    objectives: [
      "Recognize early signs of sepsis",
      "Initiate sepsis bundle promptly",
      "Document interventions accurately",
    ],
    steps: [
      {
        order: 1,
        instruction:
          "Patient in ICU develops: HR 115, BP 95/60, RR 24, Temp 38.8°C, WBC 18,000. What is your assessment?",
        expectedResponse: "Patient meets criteria for sepsis - notify provider immediately",
        hints: [
          "SIRS criteria: HR>90, RR>20, Temp>38 or <36, WBC>12",
          "Two or more SIRS + infection = sepsis",
        ],
      },
      {
        order: 2,
        instruction: "What interventions should be initiated immediately?",
        expectedResponse:
          "Obtain lactate, cultures, broad-spectrum antibiotics, fluid resuscitation",
        hints: [
          "Within 1 hour: cultures, antibiotics, 30mL/kg crystalloid",
          "Do not delay antibiotics for any reason",
        ],
      },
      {
        order: 3,
        instruction: "Initial lactate returns at 4.2 mmol/L. What does this indicate?",
        expectedResponse: "Tissue hypoperfusion - indicates septic shock risk",
        hints: [
          "Lactate >2 indicates tissue hypoperfusion",
          "Lactate >4 indicates severe shock",
          "Requires aggressive fluid resuscitation",
        ],
      },
      {
        order: 4,
        instruction:
          "After 2L crystalloid, BP remains 88/55. What is the next step?",
        expectedResponse: "Initiate vasopressors to maintain MAP >65 mmHg",
        hints: [
          "Norepinephrine is first-line vasopressor",
          "Continue fluids while starting vasopressors",
        ],
      },
    ],
    expectedActions: [
      "Recognize sepsis criteria",
      "Initiate bundle within 1 hour",
      "Escalate care appropriately",
    ],
    timeLimit: 20,
    points: 20,
  },
  {
    id: "scenario-intermediate-02",
    title: "Ventilator Alarm Response",
    description:
      "Learn to identify and troubleshoot common ventilator alarms appropriately.",
    difficulty: "intermediate",
    category: "Respiratory",
    objectives: [
      "Identify ventilator alarm causes",
      "Troubleshoot alarms systematically",
      "Recognize emergencies requiring immediate action",
    ],
    steps: [
      {
        order: 1,
        instruction: "High pressure alarm sounds on ventilator. Patient is on AC mode. What do you assess first?",
        expectedResponse:
          "Check patient - cough, gag, disconnect, distress? Then check circuit",
        hints: [
          "Patient-related: secretions, coughing, bronchospasm",
          "Circuit-related: kinks, water in tubing, condenser",
        ],
      },
      {
        order: 2,
        instruction: "On assessment, patient has diminished breath sounds on right, trachea deviates left.",
        expectedResponse: "Suspect right tension pneumothorax - notify physician immediately",
        hints: [
          "Tension pneumothorax is a medical emergency",
          "Signs: tracheal deviation, absent breath sounds, hypotension",
          "Requires immediate needle decompression",
        ],
      },
      {
        order: 3,
        instruction: "Low minute volume alarm is sounding. Patient is sedated.",
        expectedResponse:
          "Check for: apnea, circuit disconnect, leak, decreased respiratory effort",
        hints: [
          "Check if patient is breathing",
          "Check circuit connections",
          "Assess sedation level",
        ],
      },
    ],
    expectedActions: [
      "Assess patient first",
      "Differentiate between urgent and non-urgent alarms",
      "Take appropriate action for each alarm type",
    ],
    timeLimit: 15,
    points: 20,
  },
  {
    id: "scenario-intermediate-03",
    title: "Hemodynamic Monitoring Interpretation",
    description:
      "Interpret hemodynamic data from arterial line and central venous catheter to guide treatment.",
    difficulty: "intermediate",
    category: "Cardiovascular",
    objectives: [
      "Interpret CVP and arterial pressure waveforms",
      "Calculate derived hemodynamic parameters",
      "Apply findings to clinical decision-making",
    ],
    steps: [
      {
        order: 1,
        instruction: "CVP reads 15 mmHg (elevated). What does this indicate?",
        expectedResponse: "Elevated right heart filling pressures - possible right heart failure, fluid overload",
        hints: [
          "Normal CVP: 2-8 mmHg",
          "Elevated CVP suggests impaired venous return or pump failure",
        ],
      },
      {
        order: 2,
        instruction: "Patient has low MAP (58 mmHg) with normal CVP. What is the issue?",
        expectedResponse: "Normal CVP but low MAP indicates problem with systemic vascular resistance or pump function",
        hints: [
          "MAP = CO × SVR",
          "Low MAP with normal preload suggests low SVR or low CO",
        ],
      },
      {
        order: 3,
        instruction: "Cardiac output is 3.2 L/min (low). What interventions might help?",
        expectedResponse:
          "Optimize preload (fluids if CVP low), consider inotropes, reduce afterload",
        hints: [
          "CO = HR × SV",
          "Address preload, afterload, contractility, or heart rate",
        ],
      },
    ],
    expectedActions: [
      "Interpret hemodynamic data correctly",
      "Correlate findings with clinical picture",
      "Recommend appropriate interventions",
    ],
    timeLimit: 20,
    points: 20,
  },

  // ADVANCED SCENARIOS
  {
    id: "scenario-advanced-01",
    title: "ARDS Management",
    description:
      "Manage a patient with severe ARDS using lung-protective ventilation strategies and adjunctive therapies.",
    difficulty: "advanced",
    category: "Respiratory",
    objectives: [
      "Apply lung-protective ventilation",
      "Implement prone positioning",
      "Manage sedation and neuromuscular blockade",
    ],
    steps: [
      {
        order: 1,
        instruction:
          "Patient with pneumonia develops PaO2/FiO2 of 120 on PEEP 5. What is your assessment and initial action?",
        expectedResponse: "Severe ARDS - initiate lung-protective ventilation, consider prone positioning",
        hints: [
          "PaO2/FiO2 <150 = severe ARDS",
          "Prone positioning improves outcomes in severe ARDS",
        ],
      },
      {
        order: 2,
        instruction: "Current ventilator settings: TV 6mL/kg, RR 28, PEEP 5, FiO2 80%. PaO2 is 68. What adjustments?",
        expectedResponse: "Increase PEEP to 10-15, consider prone positioning",
        hints: [
          "Higher PEEP often needed in severe ARDS",
          "Driving pressure may guide PEEP adjustment",
        ],
      },
      {
        order: 3,
        instruction: "After optimization, PaO2/FiO2 remains <100. What additional interventions?",
        expectedResponse:
          "Consider neuromuscular blockade, ECMO evaluation, conservative fluid management",
        hints: [
          "Early paralysis may improve oxygenation",
          "ECMO for refractory hypoxemia",
        ],
      },
    ],
    expectedActions: [
      "Apply evidence-based ARDS management",
      "Escalate appropriately when conventional therapy fails",
      "Balance oxygenation with prevention of VILI",
    ],
    timeLimit: 30,
    points: 30,
  },
  {
    id: "scenario-advanced-02",
    title: "Cardiac Arrest Management",
    description:
      "Lead cardiac arrest resuscitation following ACLS guidelines with appropriate team coordination.",
    difficulty: "advanced",
    category: "Critical Care",
    objectives: [
      "Initiate high-quality CPR",
      "Recognize and treat reversible causes",
      "Coordinate team effectively",
    ],
    steps: [
      {
        order: 1,
        instruction: "Patient in ICU has cardiac arrest. Rhythm is VF. What is the first intervention?",
        expectedResponse: "Defibrillation immediately - 200J biphasic",
        hints: [
          "VF/pVT requires immediate defibrillation",
          "Minimize interruptions in CPR",
          "Resume CPR immediately after shock",
        ],
      },
      {
        order: 2,
        instruction: "After second shock, rhythm is still VF. What medication do you give and when?",
        expectedResponse: "Epinephrine 1mg after second shock, then every 3-5 minutes",
        hints: [
          "Vasopressors after second defibrillation",
          "Amiodarone 300mg after third shock if VF persists",
        ],
      },
      {
        order: 3,
        instruction: "Patient remains in VF after 5 shocks. What reversible causes do you consider?",
        expectedResponse:
          "H's and T's: Hypoxia, Hypovolemia, Hydrogen ion (acidosis), Hypo/Hyperkalemia, Hypothermia, Tension pneumothorax, Tamponade, Toxins, Thrombosis (PE)",
        hints: [
          "Consider and treat reversible causes",
          "Continue CPR while investigating",
        ],
      },
      {
        order: 4,
        instruction: "ROSC achieved. What are your immediate post-ROSC priorities?",
        expectedResponse:
          "Targeted temperature management, coronary angiography if STEMI, optimize hemodynamics, neuroprognostication",
        hints: [
          "Post-cardiac arrest care is crucial",
          "TTM improves neurological outcomes",
        ],
      },
    ],
    expectedActions: [
      "Provide high-quality CPR",
      "Defibrillate appropriately",
      "Treat reversible causes",
      "Optimize post-ROSC care",
    ],
    timeLimit: 30,
    points: 30,
  },
  {
    id: "scenario-advanced-03",
    title: "ICP Crisis Management",
    description:
      "Manage elevated intracranial pressure in a traumatic brain injury patient.",
    difficulty: "advanced",
    category: "Neurological",
    objectives: [
      "Recognize signs of elevated ICP",
      "Implement ICP-lowering interventions",
      "Coordinate with neurosurgery",
    ],
    steps: [
      {
        order: 1,
        instruction:
          "TBI patient with ICP monitor shows ICP 25 mmHg (elevated). MAP is 85. Calculate CPP.",
        expectedResponse: "CPP = MAP - ICP = 85 - 25 = 60 mmHg (at lower limit of acceptable)",
        hints: [
          "CPP normal: 60-70 mmHg",
          "CPP <60 may cause cerebral ischemia",
        ],
      },
      {
        order: 2,
        instruction: "What immediate interventions do you implement?",
        expectedResponse:
          "Head of bed to 30°, Sedation, Mannitol or hypertonic saline, Consider hyperventilation",
        hints: [
          "First-tier ICP interventions",
          "Avoid activities that increase ICP",
        ],
      },
      {
        order: 3,
        instruction: "ICP increases to 35 mmHg despite interventions. Pupils are unequal (left > right).",
        expectedResponse:
          "Signs of herniation - notify neurosurgery immediately, prepare for surgical intervention",
        hints: [
          "Unilateral pupil dilation suggests uncal herniation",
          "Surgical decompression may be needed",
        ],
      },
    ],
    expectedActions: [
      "Calculate and maintain adequate CPP",
      "Implement tiered ICP management",
      "Recognize herniation signs",
    ],
    timeLimit: 25,
    points: 30,
  },
];

export const getScenariosByDifficulty = (
  difficulty: "beginner" | "intermediate" | "advanced"
): TrainingScenario[] => {
  return trainingScenarios.filter((s) => s.difficulty === difficulty);
};

export const getScenariosByCategory = (category: string): TrainingScenario[] => {
  return trainingScenarios.filter((s) => s.category === category);
};
