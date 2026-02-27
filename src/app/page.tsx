"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { trainingPatients, vitalReferenceRanges, checkVitalStatus } from "@/lib/data/patients";
import { icuEquipment, equipmentCategories } from "@/lib/data/equipment";
import { educationalContent, contentCategories } from "@/lib/data/education";
import { trainingScenarios } from "@/lib/data/scenarios";
import { Patient, ICUEquipment, EducationalContent, TrainingScenario, TraineeSession, ScenarioResult, VitalReadingRecord, Report, VitalSigns } from "@/lib/types";

// Types for component state
type View = "dashboard" | "patients" | "equipment" | "education" | "scenarios" | "reports";
type VitalTab = "cardiovascular" | "respiratory" | "neurological" | "all";

export default function ICUTrainingPlatform() {
  // Navigation state
  const [currentView, setCurrentView] = useState<View>("dashboard");
  const [traineeName, setTraineeName] = useState("");
  const [sessionStarted, setSessionStarted] = useState(false);
  const [session, setSession] = useState<TraineeSession | null>(null);

  // Patient monitoring state
  const [patients, setPatients] = useState<Patient[]>(trainingPatients);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [filter, setFilter] = useState<"all" | "critical" | "stable" | "recovering">("all");
  const [vitalTab, setVitalTab] = useState<VitalTab>("all");
  const [currentTime, setCurrentTime] = useState(new Date());

  // Equipment state
  const [selectedEquipment, setSelectedEquipment] = useState<ICUEquipment | null>(null);
  const [equipmentCategory, setEquipmentCategory] = useState<string>("all");
  const [searchEquipment, setSearchEquipment] = useState("");

  // Education state
  const [selectedContent, setSelectedContent] = useState<EducationalContent | null>(null);
  const [contentCategory, setContentCategory] = useState<string>("all");

  // Scenarios state
  const [selectedScenario, setSelectedScenario] = useState<TrainingScenario | null>(null);
  const [scenarioDifficulty, setScenarioDifficulty] = useState<string>("all");
  const [scenarioStep, setScenarioStep] = useState(0);
  const [scenarioNotes, setScenarioNotes] = useState("");
  const [scenarioScore, setScenarioScore] = useState(0);

  // Report state
  const [reportGenerated, setReportGenerated] = useState(false);
  const [report, setReport] = useState<Report | null>(null);
  const [vitalReadings, setVitalReadings] = useState<VitalReadingRecord[]>([]);

  // Refs
  const reportRef = useRef<HTMLDivElement>(null);

  // Update time every second
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Simulate vital signs fluctuation every 3 seconds
  useEffect(() => {
    if (!sessionStarted) return;
    
    const interval = setInterval(() => {
      setPatients((prev) =>
        prev.map((patient) => ({
          ...patient,
          vitals: {
            ...patient.vitals,
            heartRate: Math.max(
              40,
              Math.min(
                140,
                patient.vitals.heartRate + (Math.random() - 0.5) * 6
              )
            ),
            oxygenSaturation: Math.max(
              80,
              Math.min(
                100,
                patient.vitals.oxygenSaturation + (Math.random() - 0.5) * 2
              )
            ),
            respiratoryRate: Math.max(
              8,
              Math.min(
                35,
                patient.vitals.respiratoryRate + (Math.random() - 0.5) * 2
              )
            ),
            temperature: Math.round(
              (patient.vitals.temperature + (Math.random() - 0.5) * 0.2) * 10
            ) / 10,
            endTidalCO2: Math.max(
              20,
              Math.min(
                55,
                patient.vitals.endTidalCO2 + (Math.random() - 0.5) * 3
              )
            ),
            cardiacOutput: Math.max(
              2,
              Math.min(
                10,
                patient.vitals.cardiacOutput + (Math.random() - 0.5) * 0.3
              )
            ),
            centralVenousPressure: Math.max(
              0,
              Math.min(
                15,
                patient.vitals.centralVenousPressure + (Math.random() - 0.5) * 1
              )
            ),
            intracranialPressure: Math.max(
              0,
              Math.min(
                30,
                patient.vitals.intracranialPressure + (Math.random() - 0.5) * 2
              )
            ),
            bloodPressure: {
              systolic: Math.max(
                70,
                Math.min(
                  200,
                  patient.vitals.bloodPressure.systolic + (Math.random() - 0.5) * 8
                )
              ),
              diastolic: Math.max(
                40,
                Math.min(
                  120,
                  patient.vitals.bloodPressure.diastolic + (Math.random() - 0.5) * 5
                )
              ),
            },
          },
        }))
      );

      // Record vital readings periodically
      if (Math.random() > 0.7) {
        const newReading: VitalReadingRecord = {
          timestamp: new Date(),
          patientId: patients[Math.floor(Math.random() * patients.length)]?.id || "",
          vitals: patients[Math.floor(Math.random() * patients.length)]?.vitals || {} as VitalSigns,
          notes: "",
        };
        setVitalReadings((prev) => [...prev.slice(-50), newReading]);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [sessionStarted, patients]);

  // Start trainee session
  const startSession = () => {
    if (!traineeName.trim()) return;
    
    const newSession: TraineeSession = {
      id: `session-${Date.now()}`,
      traineeName,
      startTime: new Date(),
      scenarios: [],
      notes: "",
      vitalReadings: [],
    };
    setSession(newSession);
    setSessionStarted(true);
    setCurrentView("dashboard");
  };

  // Complete scenario
  const completeScenario = () => {
    if (!selectedScenario || !session) return;

    const result: ScenarioResult = {
      scenarioId: selectedScenario.id,
      scenarioName: selectedScenario.title,
      completed: true,
      score: scenarioScore,
      timeSpent: 0,
      actions: [scenarioNotes],
      timestamp: new Date(),
    };

    setSession((prev) => prev ? {
      ...prev,
      scenarios: [...prev.scenarios, result],
    } : null);

    setSelectedScenario(null);
    setScenarioStep(0);
    setScenarioNotes("");
    setScenarioScore(0);
    setCurrentView("scenarios");
  };

  // Generate report
  const generateReport = useCallback(() => {
    if (!session) return;

    const endTime = new Date();
    const duration = Math.round((endTime.getTime() - session.startTime.getTime()) / 60000);
    const completedScenarios = session.scenarios.filter((s) => s.completed);
    const totalScore = completedScenarios.reduce((sum, s) => sum + s.score, 0);

    const newReport: Report = {
      id: `report-${Date.now()}`,
      traineeName: session.traineeName,
      generatedAt: endTime,
      sessionDuration: duration,
      scenariosCompleted: completedScenarios.length,
      totalScore,
      vitalReadingsCount: vitalReadings.length,
      notes: session.notes,
      recommendations: [
        completedScenarios.length < 3 ? "Complete more scenarios to improve skills" : "Good progress!",
        "Review equipment documentation regularly",
        "Practice vital signs interpretation daily",
      ],
    };

    setReport(newReport);
    setReportGenerated(true);
  }, [session, vitalReadings]);

  // Print report
  const printReport = useCallback(() => {
    if (!reportRef.current) return;
    window.print();
  }, [report]);

  // Filter patients
  const filteredPatients =
    filter === "all" ? patients : patients.filter((p) => p.status === filter);

  // Filter equipment
  const filteredEquipment = icuEquipment.filter((eq) => {
    const matchesCategory = equipmentCategory === "all" || eq.category === equipmentCategory;
    const matchesSearch = eq.name.toLowerCase().includes(searchEquipment.toLowerCase()) ||
      eq.description.toLowerCase().includes(searchEquipment.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Filter educational content
  const filteredContent = educationalContent.filter((c) =>
    contentCategory === "all" || c.category === contentCategory
  );

  // Filter scenarios
  const filteredScenarios = trainingScenarios.filter((s) =>
    scenarioDifficulty === "all" || s.difficulty === scenarioDifficulty
  );

  // Get vital status color
  const getVitalColor = (vital: string, value: number): string => {
    const status = checkVitalStatus(vital, value);
    if (status === "critical") return "text-red-400";
    if (status === "warning") return "text-yellow-400";
    return "text-green-400";
  };

  // Render navigation
  const renderNav = () => (
    <nav className="bg-slate-900/95 backdrop-blur-sm border-b border-slate-700/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="bg-blue-500/20 p-2 rounded-lg">
              <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">ICU Training Platform</h1>
              <p className="text-xs text-slate-400">Comprehensive Nursing Education</p>
            </div>
          </div>
          
          {sessionStarted && (
            <div className="flex items-center gap-2">
              <span className="text-slate-400 text-sm">Trainee: {traineeName}</span>
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            </div>
          )}
        </div>

        {sessionStarted && (
          <div className="flex gap-1 pb-2 overflow-x-auto">
            {[
              { id: "dashboard", label: "Dashboard", icon: "📊" },
              { id: "patients", label: "Patients", icon: "👨‍⚕️" },
              { id: "equipment", label: "Equipment", icon: "🔬" },
              { id: "education", label: "Education", icon: "📚" },
              { id: "scenarios", label: "Scenarios", icon: "🎯" },
              { id: "reports", label: "Reports", icon: "📄" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id as View)}
                className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors ${
                  currentView === item.id
                    ? "bg-blue-500 text-white"
                    : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                }`}
              >
                {item.icon} {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );

  // Render login screen
  if (!sessionStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-800/50 rounded-2xl border border-slate-700/50 p-8">
          <div className="text-center mb-8">
            <div className="bg-blue-500/20 p-4 rounded-full w-20 h-20 mx-auto mb-4">
              <svg className="w-12 h-12 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">ICU Training Platform</h1>
            <p className="text-slate-400">Comprehensive nursing education and simulation platform</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Trainee Name
              </label>
              <input
                type="text"
                value={traineeName}
                onChange={(e) => setTraineeName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              onClick={startSession}
              disabled={!traineeName.trim()}
              className="w-full py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
            >
              Start Training Session
            </button>

            <div className="text-center text-sm text-slate-500">
              <p>Features include:</p>
              <ul className="mt-2 space-y-1">
                <li>✓ Real-time vital signs monitoring</li>
                <li>✓ Comprehensive equipment library</li>
                <li>✓ Interactive training scenarios</li>
                <li>✓ Educational content</li>
                <li>✓ Progress reports & printouts</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render dashboard
  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Stats and Time */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
            <p className="text-slate-400 text-sm">Total Patients</p>
            <p className="text-3xl font-bold text-white">{patients.length}</p>
          </div>
          <div className="bg-red-500/10 rounded-xl p-4 border border-red-500/30">
            <p className="text-red-400 text-sm">Critical</p>
            <p className="text-3xl font-bold text-red-400">
              {patients.filter((p) => p.status === "critical").length}
            </p>
          </div>
          <div className="bg-yellow-500/10 rounded-xl p-4 border border-yellow-500/30">
            <p className="text-yellow-400 text-sm">Stable</p>
            <p className="text-3xl font-bold text-yellow-400">
              {patients.filter((p) => p.status === "stable").length}
            </p>
          </div>
          <div className="bg-green-500/10 rounded-xl p-4 border border-green-500/30">
            <p className="text-green-400 text-sm">Recovering</p>
            <p className="text-3xl font-bold text-green-400">
              {patients.filter((p) => p.status === "recovering").length}
            </p>
          </div>
        </div>

        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50 text-right">
          <p className="text-white font-mono text-lg">
            {currentTime.toLocaleTimeString()}
          </p>
          <p className="text-slate-400 text-sm">
            {currentTime.toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          <div className="flex items-center gap-2 justify-end mt-2">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            <span className="text-green-400 text-sm">Live Simulation</span>
          </div>
        </div>
      </div>

      {/* Quick Access Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={() => setCurrentView("patients")}
          className="bg-gradient-to-br from-blue-600/20 to-blue-800/20 p-6 rounded-xl border border-blue-500/30 hover:border-blue-400/50 transition-colors text-left"
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">👨‍⚕️</span>
            <h3 className="text-xl font-semibold text-white">Patient Monitoring</h3>
          </div>
          <p className="text-slate-400">View all patients with real-time vital signs simulation</p>
        </button>

        <button
          onClick={() => setCurrentView("scenarios")}
          className="bg-gradient-to-br from-purple-600/20 to-purple-800/20 p-6 rounded-xl border border-purple-500/30 hover:border-purple-400/50 transition-colors text-left"
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">🎯</span>
            <h3 className="text-xl font-semibold text-white">Training Scenarios</h3>
          </div>
          <p className="text-slate-400">Practice clinical decision-making with interactive cases</p>
        </button>

        <button
          onClick={() => setCurrentView("equipment")}
          className="bg-gradient-to-br from-teal-600/20 to-teal-800/20 p-6 rounded-xl border border-teal-500/30 hover:border-teal-400/50 transition-colors text-left"
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">🔬</span>
            <h3 className="text-xl font-semibold text-white">Equipment Library</h3>
          </div>
          <p className="text-slate-400">Learn about all ICU equipment with operating guides</p>
        </button>
      </div>

      {/* Patient Overview */}
      <div className="bg-slate-800/30 rounded-xl border border-slate-700/50">
        <div className="p-4 border-b border-slate-700/50">
          <h2 className="text-xl font-semibold text-white">Patient Overview</h2>
        </div>
        <div className="p-4">
          <div className="flex flex-wrap gap-2 mb-4">
            {(["all", "critical", "stable", "recovering"] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                  filter === status
                    ? "bg-blue-500 text-white"
                    : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPatients.slice(0, 6).map((patient) => (
              <button
                key={patient.id}
                onClick={() => {
                  setSelectedPatient(patient);
                  setCurrentView("patients");
                }}
                className={`p-4 rounded-xl border text-left transition-colors ${
                  patient.status === "critical"
                    ? "bg-red-950/30 border-red-500/30 hover:border-red-400/50"
                    : patient.status === "stable"
                    ? "bg-yellow-950/30 border-yellow-500/30 hover:border-yellow-400/50"
                    : "bg-green-950/30 border-green-500/30 hover:border-green-400/50"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-white font-semibold">{patient.name}</h3>
                    <p className="text-slate-400 text-sm">Room {patient.room}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    patient.status === "critical"
                      ? "bg-red-500/20 text-red-400 border border-red-500/50"
                      : patient.status === "stable"
                      ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/50"
                      : "bg-green-500/20 text-green-400 border border-green-500/50"
                  }`}>
                    {patient.status}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-3">
                  <div className={`text-sm ${getVitalColor("heartRate", patient.vitals.heartRate)}`}>
                    HR: {patient.vitals.heartRate.toFixed(0)} bpm
                  </div>
                  <div className={`text-sm ${getVitalColor("systolicBP", patient.vitals.bloodPressure.systolic)}`}>
                    BP: {patient.vitals.bloodPressure.systolic.toFixed(0)}/{patient.vitals.bloodPressure.diastolic.toFixed(0)}
                  </div>
                  <div className={`text-sm ${getVitalColor("oxygenSaturation", patient.vitals.oxygenSaturation)}`}>
                    SpO2: {patient.vitals.oxygenSaturation.toFixed(0)}%
                  </div>
                  <div className={`text-sm ${getVitalColor("respiratoryRate", patient.vitals.respiratoryRate)}`}>
                    RR: {patient.vitals.respiratoryRate.toFixed(0)}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Session Progress */}
      <div className="bg-slate-800/30 rounded-xl border border-slate-700/50 p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-white">Session Progress</h2>
          <button
            onClick={() => setCurrentView("reports")}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm"
          >
            Generate Report
          </button>
        </div>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-slate-900/50 rounded-lg p-4">
            <p className="text-2xl font-bold text-white">{session?.scenarios.filter((s) => s.completed).length || 0}</p>
            <p className="text-slate-400 text-sm">Scenarios Completed</p>
          </div>
          <div className="bg-slate-900/50 rounded-lg p-4">
            <p className="text-2xl font-bold text-white">{vitalReadings.length}</p>
            <p className="text-slate-400 text-sm">Vital Readings</p>
          </div>
          <div className="bg-slate-900/50 rounded-lg p-4">
            <p className="text-2xl font-bold text-white">
              {session?.scenarios.reduce((sum, s) => sum + s.score, 0) || 0}
            </p>
            <p className="text-slate-400 text-sm">Total Points</p>
          </div>
        </div>
      </div>
    </div>
  );

  // Render patients view
  const renderPatients = () => (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {(["all", "critical", "stable", "recovering"] as const).map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
              filter === status
                ? "bg-blue-500 text-white"
                : "bg-slate-800 text-slate-400 hover:bg-slate-700"
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredPatients.map((patient) => (
          <div
            key={patient.id}
            className={`p-6 rounded-xl border ${
              patient.status === "critical"
                ? "bg-red-950/30 border-red-500/30"
                : patient.status === "stable"
                ? "bg-yellow-950/30 border-yellow-500/30"
                : "bg-green-950/30 border-green-500/30"
            }`}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-white">{patient.name}</h3>
                <p className="text-slate-400">
                  Room {patient.room} • Age {patient.age}
                </p>
              </div>
              <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                patient.status === "critical"
                  ? "bg-red-500/20 text-red-400 border border-red-500/50"
                  : patient.status === "stable"
                  ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/50"
                  : "bg-green-500/20 text-green-400 border border-green-500/50"
              }`}>
                {patient.status}
              </span>
            </div>

            {/* Diagnosis */}
            <div className="mb-4">
              <p className="text-slate-500 text-xs uppercase tracking-wide mb-1">Diagnosis</p>
              <p className="text-slate-300">{patient.diagnosis}</p>
            </div>

            {/* Vital Tabs */}
            <div className="flex flex-wrap gap-1 mb-4">
              {(["all", "cardiovascular", "respiratory", "neurological"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setVitalTab(tab)}
                  className={`px-3 py-1 text-xs rounded ${
                    vitalTab === tab
                      ? "bg-blue-500/20 text-blue-400 border border-blue-500/50"
                      : "bg-slate-800 text-slate-400"
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* Vitals Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {(vitalTab === "all" || vitalTab === "cardiovascular") && (
                <>
                  <VitalCard
                    label="Heart Rate"
                    value={patient.vitals.heartRate.toFixed(0)}
                    unit="bpm"
                    status={checkVitalStatus("heartRate", patient.vitals.heartRate)}
                    icon={<HeartIcon />}
                  />
                  <VitalCard
                    label="Blood Pressure"
                    value={`${patient.vitals.bloodPressure.systolic.toFixed(0)}/${patient.vitals.bloodPressure.diastolic.toFixed(0)}`}
                    unit="mmHg"
                    status={checkVitalStatus("systolicBP", patient.vitals.bloodPressure.systolic)}
                    icon={<BPIcon />}
                  />
                  <VitalCard
                    label="Cardiac Output"
                    value={patient.vitals.cardiacOutput.toFixed(1)}
                    unit="L/min"
                    status={checkVitalStatus("cardiacOutput", patient.vitals.cardiacOutput)}
                    icon={<HeartIcon />}
                  />
                  <VitalCard
                    label="CVP"
                    value={patient.vitals.centralVenousPressure.toFixed(0)}
                    unit="mmHg"
                    status={checkVitalStatus("centralVenousPressure", patient.vitals.centralVenousPressure)}
                    icon={<BPIcon />}
                  />
                </>
              )}
              {(vitalTab === "all" || vitalTab === "respiratory") && (
                <>
                  <VitalCard
                    label="SpO2"
                    value={patient.vitals.oxygenSaturation.toFixed(0)}
                    unit="%"
                    status={checkVitalStatus("oxygenSaturation", patient.vitals.oxygenSaturation)}
                    icon={<O2Icon />}
                  />
                  <VitalCard
                    label="Resp Rate"
                    value={patient.vitals.respiratoryRate.toFixed(0)}
                    unit="/min"
                    status={checkVitalStatus("respiratoryRate", patient.vitals.respiratoryRate)}
                    icon={<RespIcon />}
                  />
                  <VitalCard
                    label="ETCO2"
                    value={patient.vitals.endTidalCO2.toFixed(0)}
                    unit="mmHg"
                    status={checkVitalStatus("endTidalCO2", patient.vitals.endTidalCO2)}
                    icon={<O2Icon />}
                  />
                  <VitalCard
                    label="Temperature"
                    value={patient.vitals.temperature.toFixed(1)}
                    unit="°C"
                    status={checkVitalStatus("temperature", patient.vitals.temperature)}
                    icon={<TempIcon />}
                  />
                </>
              )}
              {(vitalTab === "all" || vitalTab === "neurological") && (
                <VitalCard
                  label="ICP"
                  value={patient.vitals.intracranialPressure.toFixed(0)}
                  unit="mmHg"
                  status={checkVitalStatus("intracranialPressure", patient.vitals.intracranialPressure)}
                  icon={<BrainIcon />}
                />
              )}
            </div>

            {/* Medications */}
            {patient.medications.length > 0 && (
              <div className="mt-4 pt-4 border-t border-slate-700/50">
                <p className="text-slate-500 text-xs uppercase tracking-wide mb-2">Active Medications</p>
                <div className="flex flex-wrap gap-2">
                  {patient.medications.map((med, idx) => (
                    <span key={idx} className="px-2 py-1 bg-slate-800/50 text-slate-300 text-xs rounded">
                      {med.name} - {med.dosage}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Ventilator Settings */}
            {patient.ventilatorSettings && (
              <div className="mt-4 pt-4 border-t border-slate-700/50">
                <p className="text-slate-500 text-xs uppercase tracking-wide mb-2">Ventilator Settings</p>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="bg-slate-800/50 p-2 rounded">
                    <span className="text-slate-500">Mode:</span> {patient.ventilatorSettings.mode}
                  </div>
                  <div className="bg-slate-800/50 p-2 rounded">
                    <span className="text-slate-500">TV:</span> {patient.ventilatorSettings.tidalVolume} mL
                  </div>
                  <div className="bg-slate-800/50 p-2 rounded">
                    <span className="text-slate-500">FiO2:</span> {patient.ventilatorSettings.fiO2}%
                  </div>
                  <div className="bg-slate-800/50 p-2 rounded">
                    <span className="text-slate-500">RR:</span> {patient.ventilatorSettings.respiratoryRate}
                  </div>
                  <div className="bg-slate-800/50 p-2 rounded">
                    <span className="text-slate-500">PEEP:</span> {patient.ventilatorSettings.peep}
                  </div>
                  <div className="bg-slate-800/50 p-2 rounded">
                    <span className="text-slate-500">I:E:</span> {patient.ventilatorSettings.ieRatio}
                  </div>
                </div>
              </div>
            )}

            {/* Record Reading Button */}
            <button
              onClick={() => {
                const reading: VitalReadingRecord = {
                  timestamp: new Date(),
                  patientId: patient.id,
                  vitals: patient.vitals,
                  notes: "",
                };
                setVitalReadings((prev) => [...prev, reading]);
              }}
              className="mt-4 w-full py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 border border-blue-500/50 rounded-lg text-sm"
            >
              📝 Record Vital Signs
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  // Render equipment view
  const renderEquipment = () => (
    <div className="space-y-6">
      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <input
          type="text"
          value={searchEquipment}
          onChange={(e) => setSearchEquipment(e.target.value)}
          placeholder="Search equipment..."
          className="flex-1 px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={equipmentCategory}
          onChange={(e) => setEquipmentCategory(e.target.value)}
          className="px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Categories</option>
          {equipmentCategories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.icon} {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredEquipment.map((eq) => (
          <button
            key={eq.id}
            onClick={() => setSelectedEquipment(eq)}
            className="p-4 bg-slate-800/30 rounded-xl border border-slate-700/50 hover:border-blue-500/50 transition-colors text-left"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">
                {equipmentCategories.find((c) => c.id === eq.category)?.icon || "🏥"}
              </span>
              <h3 className="text-white font-semibold">{eq.name}</h3>
            </div>
            <p className="text-slate-400 text-sm line-clamp-2">{eq.description}</p>
            <div className="mt-2 flex flex-wrap gap-1">
              {eq.commonAlarms.slice(0, 2).map((alarm, idx) => (
                <span key={idx} className={`px-2 py-0.5 text-xs rounded ${
                  alarm.priority === "critical" ? "bg-red-500/20 text-red-400" :
                  alarm.priority === "high" ? "bg-yellow-500/20 text-yellow-400" :
                  "bg-slate-700 text-slate-400"
                }`}>
                  {alarm.parameter}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>

      {/* Equipment Detail Modal */}
      {selectedEquipment && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 rounded-2xl border border-slate-700/50 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-slate-800 p-4 border-b border-slate-700/50 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-white">{selectedEquipment.name}</h2>
              <button
                onClick={() => setSelectedEquipment(null)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <p className="text-slate-400">{selectedEquipment.description}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Operating Instructions</h3>
                <ol className="list-decimal list-inside space-y-2">
                  {selectedEquipment.operatingInstructions.map((inst, idx) => (
                    <li key={idx} className="text-slate-300">{inst}</li>
                  ))}
                </ol>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Safety Precautions</h3>
                <ul className="list-disc list-inside space-y-2">
                  {selectedEquipment.safetyPrecautions.map((precaution, idx) => (
                    <li key={idx} className="text-yellow-400">{precaution}</li>
                  ))}
                </ul>
              </div>

              {selectedEquipment.commonAlarms.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Alarm Parameters</h3>
                  <div className="bg-slate-900/50 rounded-lg overflow-hidden">
                    <table className="w-full text-sm">
                      <thead className="bg-slate-800/50">
                        <tr>
                          <th className="px-4 py-2 text-left text-slate-400">Parameter</th>
                          <th className="px-4 py-2 text-left text-slate-400">Low</th>
                          <th className="px-4 py-2 text-left text-slate-400">High</th>
                          <th className="px-4 py-2 text-left text-slate-400">Priority</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedEquipment.commonAlarms.map((alarm, idx) => (
                          <tr key={idx} className="border-t border-slate-700/50">
                            <td className="px-4 py-2 text-white">{alarm.parameter}</td>
                            <td className="px-4 py-2 text-slate-400">{alarm.lowThreshold}</td>
                            <td className="px-4 py-2 text-slate-400">{alarm.highThreshold}</td>
                            <td className="px-4 py-2">
                              <span className={`px-2 py-0.5 text-xs rounded ${
                                alarm.priority === "critical" ? "bg-red-500/20 text-red-400" :
                                alarm.priority === "high" ? "bg-yellow-500/20 text-yellow-400" :
                                "bg-slate-700 text-slate-400"
                              }`}>
                                {alarm.priority}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Troubleshooting Tips</h3>
                <ul className="list-disc list-inside space-y-2">
                  {selectedEquipment.troubleshootingTips.map((tip, idx) => (
                    <li key={idx} className="text-slate-300">{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // Render education view
  const renderEducation = () => (
    <div className="space-y-6">
      <div className="flex gap-2">
        <select
          value={contentCategory}
          onChange={(e) => setContentCategory(e.target.value)}
          className="px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Categories</option>
          {contentCategories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredContent.map((content) => (
          <button
            key={content.id}
            onClick={() => setSelectedContent(content)}
            className="p-4 bg-slate-800/30 rounded-xl border border-slate-700/50 hover:border-purple-500/50 transition-colors text-left"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="px-2 py-1 bg-purple-500/20 text-purple-400 text-xs rounded">
                {content.category}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">{content.title}</h3>
            <p className="text-slate-400 text-sm line-clamp-2">{content.content.substring(0, 150)}...</p>
            <div className="mt-3 flex flex-wrap gap-1">
              {content.keyPoints.slice(0, 3).map((point, idx) => (
                <span key={idx} className="px-2 py-0.5 bg-slate-700/50 text-slate-400 text-xs rounded">
                  {point.substring(0, 30)}...
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>

      {/* Content Detail Modal */}
      {selectedContent && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 rounded-2xl border border-slate-700/50 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-slate-800 p-4 border-b border-slate-700/50 flex items-center justify-between">
              <div>
                <span className="px-2 py-1 bg-purple-500/20 text-purple-400 text-xs rounded">
                  {selectedContent.category}
                </span>
                <h2 className="text-xl font-semibold text-white mt-2">{selectedContent.title}</h2>
              </div>
              <button
                onClick={() => setSelectedContent(null)}
                className="text-slate-400 hover:text-white text-2xl"
              >
                ✕
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="prose prose-invert max-w-none">
                {selectedContent.content.split("\n\n").map((para, idx) => (
                  <p key={idx} className="text-slate-300 mb-4">{para}</p>
                ))}
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Key Points</h3>
                <ul className="space-y-2">
                  {selectedContent.keyPoints.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-300">
                      <span className="text-green-400 mt-1">✓</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-3">References</h3>
                <ul className="space-y-1">
                  {selectedContent.references.map((ref, idx) => (
                    <li key={idx} className="text-slate-400 text-sm">• {ref}</li>
                  ))}
                </ul>
              </div>

              {selectedContent.quizQuestions && selectedContent.quizQuestions.length > 0 && (
                <div className="bg-purple-500/10 rounded-xl p-4 border border-purple-500/30">
                  <h3 className="text-lg font-semibold text-white mb-3">Quiz Questions</h3>
                  {selectedContent.quizQuestions.map((q, idx) => (
                    <div key={idx} className="mb-4">
                      <p className="text-slate-300 mb-2">{idx + 1}. {q.question}</p>
                      {q.options.map((opt, optIdx) => (
                        <p key={optIdx} className={`text-sm ml-4 ${
                          optIdx === q.correctAnswer ? "text-green-400" : "text-slate-500"
                        }`}>
                          {String.fromCharCode(65 + optIdx)}. {opt}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // Render scenarios view
  const renderScenarios = () => (
    <div className="space-y-6">
      <div className="flex gap-2">
        <select
          value={scenarioDifficulty}
          onChange={(e) => setScenarioDifficulty(e.target.value)}
          className="px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Levels</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredScenarios.map((scenario) => (
          <button
            key={scenario.id}
            onClick={() => {
              setSelectedScenario(scenario);
              setScenarioStep(0);
              setScenarioNotes("");
              setScenarioScore(0);
            }}
            className="p-4 bg-slate-800/30 rounded-xl border border-slate-700/50 hover:border-green-500/50 transition-colors text-left"
          >
            <div className="flex items-center justify-between mb-2">
              <span className={`px-2 py-1 text-xs rounded ${
                scenario.difficulty === "beginner" ? "bg-green-500/20 text-green-400" :
                scenario.difficulty === "intermediate" ? "bg-yellow-500/20 text-yellow-400" :
                "bg-red-500/20 text-red-400"
              }`}>
                {scenario.difficulty}
              </span>
              <span className="text-slate-400 text-sm">{scenario.points} pts</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">{scenario.title}</h3>
            <p className="text-slate-400 text-sm mb-3">{scenario.description}</p>
            <div className="flex flex-wrap gap-1">
              {scenario.category && (
                <span className="px-2 py-0.5 bg-slate-700/50 text-slate-400 text-xs rounded">
                  {scenario.category}
                </span>
              )}
              <span className="px-2 py-0.5 bg-slate-700/50 text-slate-400 text-xs rounded">
                ⏱ {scenario.timeLimit} min
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Scenario Detail Modal */}
      {selectedScenario && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 rounded-2xl border border-slate-700/50 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-slate-800 p-4 border-b border-slate-700/50 flex items-center justify-between">
              <div>
                <span className={`px-2 py-1 text-xs rounded ${
                  selectedScenario.difficulty === "beginner" ? "bg-green-500/20 text-green-400" :
                  selectedScenario.difficulty === "intermediate" ? "bg-yellow-500/20 text-yellow-400" :
                  "bg-red-500/20 text-red-400"
                }`}>
                  {selectedScenario.difficulty}
                </span>
                <h2 className="text-xl font-semibold text-white mt-2">{selectedScenario.title}</h2>
              </div>
              <button
                onClick={() => setSelectedScenario(null)}
                className="text-slate-400 hover:text-white text-2xl"
              >
                ✕
              </button>
            </div>
            <div className="p-6 space-y-6">
              <p className="text-slate-400">{selectedScenario.description}</p>

              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Learning Objectives</h3>
                <ul className="space-y-2">
                  {selectedScenario.objectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-300">
                      <span className="text-blue-400 mt-1">•</span>
                      {obj}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Scenario Steps */}
              <div className="bg-slate-900/50 rounded-xl p-4">
                <h3 className="text-lg font-semibold text-white mb-4">Scenario Steps</h3>
                <div className="space-y-4">
                  {selectedScenario.steps.map((step, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-lg border ${
                        idx === scenarioStep
                          ? "bg-blue-500/10 border-blue-500/50"
                          : idx < scenarioStep
                          ? "bg-green-500/10 border-green-500/50"
                          : "bg-slate-800/50 border-slate-700/50"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                          idx === scenarioStep
                            ? "bg-blue-500 text-white"
                            : idx < scenarioStep
                            ? "bg-green-500 text-white"
                            : "bg-slate-700 text-slate-400"
                        }`}>
                          {idx + 1}
                        </span>
                        <div className="flex-1">
                          <p className="text-white mb-2">{step.instruction}</p>
                          {idx === scenarioStep && step.hints.length > 0 && (
                            <div className="bg-yellow-500/10 rounded p-3 mb-2">
                              <p className="text-yellow-400 text-sm font-medium mb-1">💡 Hints:</p>
                              <ul className="text-yellow-300/80 text-sm space-y-1">
                                {step.hints.map((hint, hIdx) => (
                                  <li key={hIdx}>• {hint}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {idx < scenarioStep && (
                            <p className="text-green-400 text-sm">✓ Completed</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Step Actions */}
                <div className="mt-4 flex gap-2">
                  {scenarioStep > 0 && (
                    <button
                      onClick={() => setScenarioStep((prev) => prev - 1)}
                      className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg"
                    >
                      Previous
                    </button>
                  )}
                  {scenarioStep < selectedScenario.steps.length - 1 ? (
                    <button
                      onClick={() => setScenarioStep((prev) => prev + 1)}
                      className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg"
                    >
                      Next Step
                    </button>
                  ) : (
                    <button
                      onClick={completeScenario}
                      className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg"
                    >
                      Complete Scenario (+{selectedScenario.points} pts)
                    </button>
                  )}
                </div>
              </div>

              {/* Notes Input */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Notes / Reflection
                </label>
                <textarea
                  value={scenarioNotes}
                  onChange={(e) => setScenarioNotes(e.target.value)}
                  placeholder="Record your observations and learning points..."
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 h-32"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // Render reports view
  const renderReports = () => (
    <div className="space-y-6">
      <div className="flex gap-4">
        <button
          onClick={generateReport}
          disabled={!session}
          className="px-6 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-semibold rounded-lg"
        >
          📊 Generate Report
        </button>
        {reportGenerated && (
          <button
            onClick={printReport}
            className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg"
          >
            🖨️ Print Report
          </button>
        )}
      </div>

      {report && (
        <div ref={reportRef} className="bg-white text-slate-900 rounded-2xl p-8 max-w-4xl mx-auto">
          {/* Report Header */}
          <div className="border-b-2 border-slate-200 pb-4 mb-6">
            <h1 className="text-2xl font-bold text-slate-900 mb-2">
              ICU Training Platform - Trainee Report
            </h1>
            <p className="text-slate-600">
              Generated: {report.generatedAt.toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>

          {/* Trainee Info */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">Trainee Information</h2>
            <div className="bg-slate-100 rounded-lg p-4">
              <p className="text-slate-700"><strong>Name:</strong> {report.traineeName}</p>
              <p className="text-slate-700"><strong>Session Duration:</strong> {report.sessionDuration} minutes</p>
            </div>
          </div>

          {/* Performance Summary */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">Performance Summary</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-slate-100 rounded-lg p-4 text-center">
                <p className="text-3xl font-bold text-blue-600">{report.scenariosCompleted}</p>
                <p className="text-slate-600 text-sm">Scenarios Completed</p>
              </div>
              <div className="bg-slate-100 rounded-lg p-4 text-center">
                <p className="text-3xl font-bold text-green-600">{report.totalScore}</p>
                <p className="text-slate-600 text-sm">Total Points</p>
              </div>
              <div className="bg-slate-100 rounded-lg p-4 text-center">
                <p className="text-3xl font-bold text-purple-600">{report.vitalReadingsCount}</p>
                <p className="text-slate-600 text-sm">Vital Readings Recorded</p>
              </div>
              <div className="bg-slate-100 rounded-lg p-4 text-center">
                <p className="text-3xl font-bold text-orange-600">{report.sessionDuration}</p>
                <p className="text-slate-600 text-sm">Minutes Active</p>
              </div>
            </div>
          </div>

          {/* Scenarios Completed */}
          {session && session.scenarios.length > 0 && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-2">Scenarios Completed</h2>
              <table className="w-full text-sm">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="px-4 py-2 text-left text-slate-700">Scenario</th>
                    <th className="px-4 py-2 text-left text-slate-700">Score</th>
                    <th className="px-4 py-2 text-left text-slate-700">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {session.scenarios.map((s, idx) => (
                    <tr key={idx} className="border-t border-slate-200">
                      <td className="px-4 py-2 text-slate-700">{s.scenarioName}</td>
                      <td className="px-4 py-2 text-slate-700">{s.score} pts</td>
                      <td className="px-4 py-2 text-slate-700">
                        {new Date(s.timestamp).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Recommendations */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">Recommendations</h2>
            <ul className="bg-slate-100 rounded-lg p-4 space-y-2">
              {report.recommendations.map((rec, idx) => (
                <li key={idx} className="text-slate-700 flex items-start gap-2">
                  <span className="text-blue-500 mt-1">→</span>
                  {rec}
                </li>
              ))}
            </ul>
          </div>

          {/* Footer */}
          <div className="border-t-2 border-slate-200 pt-4 text-center text-slate-500 text-sm">
            <p>ICU Training Platform - Comprehensive Nursing Education</p>
            <p>This report is for educational purposes only.</p>
          </div>
        </div>
      )}

      {!reportGenerated && (
        <div className="text-center py-12 text-slate-400">
          <p className="text-xl mb-2">📊</p>
          <p>Click &quot;Generate Report&quot; to create your training summary</p>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {renderNav()}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {currentView === "dashboard" && renderDashboard()}
        {currentView === "patients" && renderPatients()}
        {currentView === "equipment" && renderEquipment()}
        {currentView === "education" && renderEducation()}
        {currentView === "scenarios" && renderScenarios()}
        {currentView === "reports" && renderReports()}
      </main>

      {/* Print styles */}
      <style jsx global>{`
        @media print {
          body {
            background: white !important;
          }
          nav, button {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}

// Helper Components
function VitalCard({
  label,
  value,
  unit,
  status,
  icon,
}: {
  label: string;
  value: string;
  unit: string;
  status: "normal" | "warning" | "critical";
  icon: React.ReactNode;
}) {
  const bgColor = status === "critical" ? "bg-red-500/10" : status === "warning" ? "bg-yellow-500/10" : "bg-slate-800/50";
  const borderColor = status === "critical" ? "border-red-500/30" : status === "warning" ? "border-yellow-500/30" : "border-slate-700/50";
  const textColor = status === "critical" ? "text-red-400" : status === "warning" ? "text-yellow-400" : "text-white";

  return (
    <div className={`p-3 rounded-lg border ${bgColor} ${borderColor}`}>
      <div className="flex items-center gap-2 text-slate-400 text-sm mb-1">
        {icon}
        <span>{label}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <span className={`text-xl font-semibold ${textColor}`}>{value}</span>
        <span className="text-slate-500 text-sm">{unit}</span>
      </div>
    </div>
  );
}

// Icons
function HeartIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  );
}

function BPIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  );
}

function O2Icon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );
}

function RespIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
    </svg>
  );
}

function TempIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
    </svg>
  );
}

function BrainIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  );
}
