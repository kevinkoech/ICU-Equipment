"use client";

import { useState, useEffect } from "react";

// Types
interface Patient {
  id: string;
  name: string;
  age: number;
  room: string;
  status: "critical" | "stable" | "recovering";
  vitals: {
    heartRate: number;
    bloodPressure: { systolic: number; diastolic: number };
    oxygenSaturation: number;
    temperature: number;
  };
  admitted: string;
  diagnosis: string;
}

// Simulated patient data
const initialPatients: Patient[] = [
  {
    id: "1",
    name: "John Smith",
    age: 67,
    room: "ICU-101",
    status: "critical",
    vitals: {
      heartRate: 92,
      bloodPressure: { systolic: 145, diastolic: 95 },
      oxygenSaturation: 89,
      temperature: 38.5,
    },
    admitted: "2024-02-20",
    diagnosis: "Severe Pneumonia",
  },
  {
    id: "2",
    name: "Maria Garcia",
    age: 54,
    room: "ICU-102",
    status: "stable",
    vitals: {
      heartRate: 72,
      bloodPressure: { systolic: 120, diastolic: 80 },
      oxygenSaturation: 96,
      temperature: 37.1,
    },
    admitted: "2024-02-19",
    diagnosis: "Post-Cardiac Surgery",
  },
  {
    id: "3",
    name: "Robert Johnson",
    age: 72,
    room: "ICU-103",
    status: "recovering",
    vitals: {
      heartRate: 68,
      bloodPressure: { systolic: 118, diastolic: 75 },
      oxygenSaturation: 98,
      temperature: 36.8,
    },
    admitted: "2024-02-18",
    diagnosis: "Respiratory Failure",
  },
  {
    id: "4",
    name: "Emily Chen",
    age: 45,
    room: "ICU-104",
    status: "stable",
    vitals: {
      heartRate: 78,
      bloodPressure: { systolic: 125, diastolic: 82 },
      oxygenSaturation: 94,
      temperature: 37.3,
    },
    admitted: "2024-02-21",
    diagnosis: "Sepsis Recovery",
  },
  {
    id: "5",
    name: "James Wilson",
    age: 81,
    room: "ICU-105",
    status: "critical",
    vitals: {
      heartRate: 110,
      bloodPressure: { systolic: 160, diastolic: 100 },
      oxygenSaturation: 85,
      temperature: 39.2,
    },
    admitted: "2024-02-21",
    diagnosis: "Acute Kidney Injury",
  },
];

// Status badge component
function StatusBadge({ status }: { status: Patient["status"] }) {
  const styles = {
    critical: "bg-red-500/20 text-red-400 border-red-500/50",
    stable: "bg-yellow-500/20 text-yellow-400 border-yellow-500/50",
    recovering: "bg-green-500/20 text-green-400 border-green-500/50",
  };

  return (
    <span
      className={`px-2 py-1 text-xs font-medium rounded-full border ${styles[status]}`}
    >
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

// Vital sign card component
function VitalCard({
  label,
  value,
  unit,
  icon,
  warning = false,
}: {
  label: string;
  value: number | string;
  unit: string;
  icon: React.ReactNode;
  warning?: boolean;
}) {
  return (
    <div
      className={`p-3 rounded-lg border ${
        warning
          ? "bg-red-500/10 border-red-500/30"
          : "bg-slate-800/50 border-slate-700/50"
      }`}
    >
      <div className="flex items-center gap-2 text-slate-400 text-sm mb-1">
        {icon}
        <span>{label}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <span
          className={`text-xl font-semibold ${warning ? "text-red-400" : "text-white"}`}
        >
          {value}
        </span>
        <span className="text-slate-500 text-sm">{unit}</span>
      </div>
    </div>
  );
}

// Patient card component
function PatientCard({ patient }: { patient: Patient }) {
  const isCritical = patient.status === "critical";

  return (
    <div
      className={`p-4 rounded-xl border ${
        isCritical
          ? "bg-red-950/30 border-red-500/30"
          : "bg-slate-800/30 border-slate-700/50"
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-white font-semibold text-lg">{patient.name}</h3>
          <p className="text-slate-400 text-sm">
            Room {patient.room} • Age {patient.age}
          </p>
        </div>
        <StatusBadge status={patient.status} />
      </div>

      {/* Diagnosis */}
      <div className="mb-4">
        <p className="text-slate-500 text-xs uppercase tracking-wide mb-1">
          Diagnosis
        </p>
        <p className="text-slate-300 text-sm">{patient.diagnosis}</p>
      </div>

      {/* Vitals Grid */}
      <div className="grid grid-cols-2 gap-2">
        <VitalCard
          label="Heart Rate"
          value={patient.vitals.heartRate}
          unit="bpm"
          warning={patient.vitals.heartRate > 100 || patient.vitals.heartRate < 60}
          icon={
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          }
        />
        <VitalCard
          label="Blood Pressure"
          value={`${patient.vitals.bloodPressure.systolic}/${patient.vitals.bloodPressure.diastolic}`}
          unit="mmHg"
          warning={
            patient.vitals.bloodPressure.systolic > 140 ||
            patient.vitals.bloodPressure.diastolic > 90
          }
          icon={
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
          }
        />
        <VitalCard
          label="O₂ Saturation"
          value={patient.vitals.oxygenSaturation}
          unit="%"
          warning={patient.vitals.oxygenSaturation < 90}
          icon={
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          }
        />
        <VitalCard
          label="Temperature"
          value={patient.vitals.temperature.toFixed(1)}
          unit="°C"
          warning={patient.vitals.temperature > 38}
          icon={
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707"
              />
            </svg>
          }
        />
      </div>

      {/* Admitted date */}
      <div className="mt-4 pt-3 border-t border-slate-700/50">
        <p className="text-slate-500 text-xs">
          Admitted: {new Date(patient.admitted).toLocaleDateString()}
        </p>
      </div>
    </div>
  );
}

// Stats summary component
function StatsSummary({ patients }: { patients: Patient[] }) {
  const critical = patients.filter((p) => p.status === "critical").length;
  const stable = patients.filter((p) => p.status === "stable").length;
  const recovering = patients.filter((p) => p.status === "recovering").length;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
        <p className="text-slate-400 text-sm">Total Patients</p>
        <p className="text-3xl font-bold text-white">{patients.length}</p>
      </div>
      <div className="bg-red-500/10 rounded-xl p-4 border border-red-500/30">
        <p className="text-red-400 text-sm">Critical</p>
        <p className="text-3xl font-bold text-red-400">{critical}</p>
      </div>
      <div className="bg-yellow-500/10 rounded-xl p-4 border border-yellow-500/30">
        <p className="text-yellow-400 text-sm">Stable</p>
        <p className="text-3xl font-bold text-yellow-400">{stable}</p>
      </div>
      <div className="bg-green-500/10 rounded-xl p-4 border border-green-500/30">
        <p className="text-green-400 text-sm">Recovering</p>
        <p className="text-3xl font-bold text-green-400">{recovering}</p>
      </div>
    </div>
  );
}

// Main component
export default function ICUDashboard() {
  const [patients, setPatients] = useState<Patient[]>(initialPatients);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [filter, setFilter] = useState<"all" | "critical" | "stable" | "recovering">("all");

  // Update time every second
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Simulate vital signs fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setPatients((prev) =>
        prev.map((patient) => ({
          ...patient,
          vitals: {
            ...patient.vitals,
            heartRate: Math.max(
              50,
              Math.min(
                130,
                patient.vitals.heartRate + (Math.random() - 0.5) * 4
              )
            ),
            oxygenSaturation: Math.max(
              80,
              Math.min(
                100,
                patient.vitals.oxygenSaturation + (Math.random() - 0.5) * 2
              )
            ),
            temperature:
              Math.round(
                (patient.vitals.temperature + (Math.random() - 0.5) * 0.2) * 10
              ) / 10,
          },
        }))
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const filteredPatients =
    filter === "all" ? patients : patients.filter((p) => p.status === filter);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="bg-slate-900/80 backdrop-blur-sm border-b border-slate-700/50 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-500/20 p-2 rounded-lg">
                <svg
                  className="w-8 h-8 text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-white">
                  ICU Monitoring Dashboard
                </h1>
                <p className="text-slate-400 text-sm">
                  Real-time patient monitoring system
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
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
              </div>
              <div className="flex items-center gap-2 bg-green-500/20 px-3 py-1.5 rounded-full">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <span className="text-green-400 text-sm font-medium">Live</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Stats Summary */}
        <div className="mb-6">
          <StatsSummary patients={patients} />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {(["all", "critical", "stable", "recovering"] as const).map(
            (status) => (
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
            )
          )}
        </div>

        {/* Patient Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPatients.map((patient) => (
            <PatientCard key={patient.id} patient={patient} />
          ))}
        </div>

        {/* Empty State */}
        {filteredPatients.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-400">No patients match the selected filter.</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-700/50 mt-8">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <p className="text-slate-500 text-sm text-center">
            ICU Monitoring Dashboard • For demonstration purposes only
          </p>
        </div>
      </footer>
    </main>
  );
}
