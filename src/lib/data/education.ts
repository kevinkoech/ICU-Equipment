import { EducationalContent } from "../types";

export const educationalContent: EducationalContent[] = [
  // VITAL SIGNS MONITORING
  {
    id: "vital-01",
    title: "Cardiovascular Assessment in ICU",
    category: "Vital Signs",
    content: `The cardiovascular system requires continuous monitoring in ICU patients. Understanding normal and abnormal findings is crucial for early intervention.

**Heart Rate Monitoring**
- Normal range: 60-100 bpm
- Tachycardia: HR >100 bpm - causes include pain, fever, hypovolemia, sepsis, anxiety
- Bradycardia: HR <60 bpm - causes include medications (beta-blockers), increased ICP, hypothermia

**Blood Pressure Monitoring**
- Normal: <120/80 mmHg
- Hypertension: >140/90 mmHg - causes include pain, agitation, IICP, withdrawal
- Hypotension: <90/60 mmHg - causes include shock, sepsis, bleeding, cardiac failure

**Hemodynamic Parameters**
- Mean Arterial Pressure (MAP): Normal 65-100 mmHg
- Central Venous Pressure (CVP): Normal 2-8 mmHg
- Pulmonary Capillary Wedge Pressure (PCWP): Normal 8-12 mmHg
- Cardiac Output: Normal 4-8 L/min
- Systemic Vascular Resistance: Normal 800-1200 dynes/sec/cm-5`,
    keyPoints: [
      "MAP is the best indicator of tissue perfusion",
      "CVP reflects right heart preload",
      "PCWP reflects left heart filling pressure",
      "Cardiac Index = CO/BSA (normal 2.5-4 L/min/m2)",
      "Trend values over time rather than single readings",
    ],
    references: [
      "Marino's The ICU Book",
      "American Heart Association Guidelines",
      "Critical Care Medicine Guidelines",
    ],
    quizQuestions: [
      {
        question: "What is the normal MAP range for adequate tissue perfusion?",
        options: ["50-70 mmHg", "65-100 mmHg", "80-120 mmHg", "100-130 mmHg"],
        correctAnswer: 1,
        explanation: "Normal MAP is 65-100 mmHg. MAP below 65 may indicate inadequate perfusion.",
      },
      {
        question: "Which parameter best reflects left ventricular preload?",
        options: ["CVP", "PCWP", "SVR", "Heart Rate"],
        correctAnswer: 1,
        explanation: "Pulmonary Capillary Wedge Pressure (PCWP) reflects left atrial pressure and LV preload.",
      },
    ],
  },
  {
    id: "vital-02",
    title: "Respiratory Assessment and Ventilation",
    category: "Vital Signs",
    content: `Respiratory monitoring is essential in ICU patients, especially those on mechanical ventilation.

**Respiratory Rate**
- Normal: 12-20 breaths/min
- Tachypnea: >24 breaths/min - indicates respiratory distress, hypoxia, metabolic acidosis
- Bradypnea: <8 breaths/min - indicates respiratory failure, drug overdose, increased ICP

**Oxygenation**
- SpO2 normal: 95-100%
- PaO2 normal: 80-100 mmHg
- PaO2/FiO2 ratio: Normal >300, ARDS <300, Severe ARDS <200
- A-a gradient: Normal 5-15 mmHg (increases with age)

**Ventilation**
- PaCO2 normal: 35-45 mmHg
- Hypercapnia: >45 mmHg - hypoventilation, COPD exacerbation
- Hypocapnia: <35 mmHg - hyperventilation, pain, anxiety

**Mechanical Ventilation Parameters**
- Tidal Volume: 6-8 mL/kg ideal body weight
- Respiratory Rate: 12-20 breaths/min
- FiO2: Titrate to SpO2 >92%
- PEEP: 5-10 cmH2O typically
- Peak Pressure: <35 cmH2O`,
    keyPoints: [
      "Always assess respiratory effort along with numbers",
      "SpO2 does not reflect ventilation status - check PaCO2",
      "Low PaO2/FiO2 ratio indicates acute lung injury",
      "High peak pressures may indicate bronchospasm, secretions, pneumothorax",
      "Daily spontaneous breathing trials for weaning readiness",
    ],
    references: [
      "ARDSNet Protocol",
      "Mechanical Ventilation Guidelines",
      "British Thoracic Society",
    ],
    quizQuestions: [
      {
        question: "What is the recommended tidal volume setting on mechanical ventilation?",
        options: ["10-12 mL/kg", "6-8 mL/kg", "4-6 mL/kg", "12-15 mL/kg"],
        correctAnswer: 1,
        explanation: "6-8 mL/kg ideal body weight is recommended to prevent ventilator-induced lung injury.",
      },
    ],
  },
  {
    id: "vital-03",
    title: "Temperature Monitoring and Fever Management",
    category: "Vital Signs",
    content: `Temperature monitoring is crucial in ICU as fever or hypothermia can indicate serious conditions.

**Normal Body Temperature**
- Core: 36.5-37.5C (97.7-99.5F)
- Oral: 36.5-37.5C
- Axillary: 36-37C
- Rectal: 37-38C

**Fever Classifications**
- Low grade: 37.5-38.3C
- Moderate: 38.3-39.4C
- High: 39.4-40.5C
- Hyperpyrexia: >40.5C

**Causes of Fever in ICU**
- Infection (most common): pneumonia, UTI, line sepsis, wound infection
- Non-infectious: drug fever, transfusion reaction, DVT, PE, inflammatory response

**Hypothermia**
- Mild: 32-36C
- Moderate: 28-32C
- Severe: <28C
- Causes: exposure, sepsis, hypothyroidism, hypoglycemia, CNS injury

**Temperature Management**
- Antipyretics for fever >38.5C if symptomatic
- Cooling/warming devices for extreme temperatures
- Treat underlying cause`,
    keyPoints: [
      "Fever increases metabolic demand by 10% per degree Celsius",
      "Cooling should be gradual - no more than 0.5C per hour",
      "Shivering increases oxygen consumption - may worsen condition",
      "Blood cultures should be drawn before antipyretics if infection suspected",
    ],
    references: [
      "SCCM Guidelines on Fever Management",
      "Infectious Diseases Society of America",
    ],
    quizQuestions: [],
  },
  {
    id: "vital-04",
    title: "Neurological Assessment and ICP Monitoring",
    category: "Vital Signs",
    content: `Neurological monitoring is essential for patients with brain injury or altered consciousness.

**Glasgow Coma Scale (GCS)**
- Eye Opening: 1-4
- Verbal Response: 1-5
- Motor Response: 1-6
- Total: 3-15
- Severe: less than or equal to 8

**Pupil Assessment**
- Size: 2-7mm (normally equal)
- Reactivity: Direct and consensual
- Abnormal: Unilateral dilation suggests herniation
- Fixed and dilated: Brainstem injury

**Intracranial Pressure (ICP)**
- Normal: 0-15 mmHg
- Elevated: >20 mmHg
- Cerebral Perfusion Pressure (CPP) = MAP - ICP
- Target CPP: 60-70 mmHg

**ICP Waveforms**
- A waves: Plateau waves - indicate severe intracranial hypertension
- B waves: Rhythmic oscillations - may precede A waves
- C waves: Small rhythmic - normal variation

**Brain Death Criteria**
- Coma with known cause
- Absence of brainstem reflexes
- Apnea test positive
- Confirmatory tests: EEG, TCD, angiography`,
    keyPoints: [
      "Serial neurological exams are more important than single assessments",
      "Pupil changes are early signs of herniation",
      "Maintain CPP >60 mmHg for adequate cerebral perfusion",
      "Elevate head of bed 30 degrees for ICP management",
    ],
    references: [
      "Brain Trauma Foundation Guidelines",
      "American Academy of Neurology",
    ],
    quizQuestions: [],
  },

  // EQUIPMENT
  {
    id: "equip-01",
    title: "Central Venous Catheterization",
    category: "Equipment",
    content: `Central venous catheters are essential for critical care but carry significant risks.

**Indications**
- Vasopressor/inotrope administration
- TPN or chemotherapy
- Hemodialysis access
- CVP monitoring
- Poor peripheral access

**Sites**
- Internal jugular (right preferred)
- Subclavian (left or right)
- Femoral (less preferred)
- PICC (peripherally inserted)

**Complications**
- Pneumothorax ( subclavian, IJ)
- Arterial puncture
- Hemothorax
- Nerve injury
- Infection
- Thrombosis
- Air embolism

**Maintenance**
- Daily site inspection
- Dressing changes per protocol
- Cap changes every 72-96 hours
- Line necessity review daily`,
    keyPoints: [
      "Use maximal sterile barrier during insertion",
      "Ultrasound guidance reduces complications",
      "Remove lines when no longer needed",
      "Maintain aseptic technique",
    ],
    references: [
      "CDC Guidelines for Catheter Care",
      "INS Standards of Practice",
    ],
    quizQuestions: [],
  },
  {
    id: "equip-02",
    title: "Mechanical Ventilation Modes",
    category: "Equipment",
    content: `Understanding ventilator modes is essential for ICU nurses.

**Volume Modes**
- AC (Assist-Control): Machine delivers preset volume with each breath, patient can trigger
- SIMV (Synchronized Intermittent Mandatory Vent): Preset volume + spontaneous breaths
- PSV (Pressure Support Ventilation): Patient-triggered, pressure-assisted

**Pressure Modes**
- PC (Pressure Control): Set inspiratory pressure
- CPAP/BiPAP: Constant pressure during spontaneous breathing

**Key Parameters**
- PEEP: Positive end-expiratory pressure
- FiO2: Fraction of inspired oxygen
- I:E Ratio: Inspiratory:Expiratory ratio
- Trigger: Sensitivity for patient-initiated breaths

**Weaning Parameters**
- RSBI less than 105
- PaO2/FiO2 >150
- PEEP less than 5-8 cmH2O
- Adequate mental status`,
    keyPoints: [
      "AC mode provides full support - use for most ventilated patients",
      "SIMV allows for gradual weaning",
      "PSV requires patient effort - good for weaning",
      "High PEEP may be needed for ARDS but affects hemodynamics",
    ],
    references: [
      "ARDSNet Protocol",
      "Weaning Guidelines - SCCM",
    ],
    quizQuestions: [],
  },

  // CLINICAL SCENARIOS
  {
    id: "scenario-01",
    title: "Sepsis Recognition and Management",
    category: "Clinical",
    content: `Sepsis is a life-threatening organ dysfunction caused by a dysregulated host response to infection.

**Sepsis Definition (Sepsis-3)**
- Life-threatening organ dysfunction
- SOFA score greater than or equal to 2 points
- Infection suspected or confirmed

**Septic Shock**
- Sepsis with persisting hypotension
- Vasopressor requirement to maintain MAP greater than or equal to 65 mmHg
- Serum lactate >2 mmol/L
- Despite adequate fluid resuscitation

**Management Bundle (First Hour)**
1. Measure lactate level
2. Obtain blood cultures
3. Administer broad-spectrum antibiotics
4. Begin rapid crystalloid infusion (30 mL/kg)
5. Apply vasopressors if hypotensive

**qSOFA Score**
- Respiratory rate greater than or equal to 22/min
- Altered mental status
- Systolic BP less than or equal to 100 mmHg
- 2 or more = positive qSOFA`,
    keyPoints: [
      "Time is life - early recognition improves outcomes",
      "Lactate >4 mmol/L indicates severe shock",
      "Source control is crucial",
      "Fluid resuscitation before vasopressors",
    ],
    references: [
      "Surviving Sepsis Campaign Guidelines",
      "Sepsis-3 Definitions",
    ],
    quizQuestions: [],
  },
  {
    id: "scenario-02",
    title: "Acute Respiratory Distress Syndrome (ARDS)",
    category: "Clinical",
    content: `ARDS is a syndrome of acute, severe hypoxemic respiratory failure.

**Berlin Definition**
- Timing: Acute onset within 1 week
- Imaging: Bilateral opacities
- Origin: Edema not fully explained by cardiac failure
- Oxygenation (PaO2/FiO2):
  - Mild: 200-300 mmHg with PEEP greater than or equal to 5
  - Moderate: 100-200 mmHg with PEEP greater than or equal to 5
  - Severe: less than 100 mmHg with PEEP greater than or equal to 5

**Management**
- Lung-protective ventilation (tidal volume 6 mL/kg)
- Adequate PEEP (often 8-15 cmH2O)
- Prone positioning (PaO2/FiO2 less than 150)
- Conservative fluid management after stabilization
- Consider neuromuscular blockade early
- ECMO for severe cases

**Causes**
- Pneumonia (most common)
- Sepsis
- Aspiration
- Pancreatitis
- Trauma`,
    keyPoints: [
      "Low tidal volume is crucial to prevent VILI",
      "Prone positioning improves oxygenation in severe ARDS",
      "Driving pressure may be better predictor of outcome",
      "Multidisciplinary approach improves outcomes",
    ],
    references: [
      "ARDSNet Protocol",
      "PROSEVA Trial",
    ],
    quizQuestions: [],
  },
];

export const getContentByCategory = (category: string): EducationalContent[] => {
  return educationalContent.filter((content) => content.category === category);
};

export const getContentById = (id: string): EducationalContent | undefined => {
  return educationalContent.find((content) => content.id === id);
};

export const contentCategories = [
  "Vital Signs",
  "Equipment",
  "Clinical",
];
