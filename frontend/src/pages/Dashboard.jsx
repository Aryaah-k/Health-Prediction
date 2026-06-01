import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from "chart.js";
import { Activity, HeartPulse, ShieldCheck, UsersRound } from "lucide-react";
import { useEffect, useState } from "react";
import { Bar, Doughnut } from "react-chartjs-2";

import { patientService } from "../services/patientService.js";

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const chartColors = ["#2563eb", "#059669", "#dc2626", "#d97706", "#7c3aed", "#475569"];

function StatCard({ title, value, icon: Icon, tone }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-card">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-3xl font-bold text-slate-950">{value}</p>
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-md ${tone}`}>
          <Icon size={23} />
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadStats() {
      setLoading(true);
      try {
        setStats(await patientService.stats());
      } catch (err) {
        setError(err.userMessage || "Unable to load dashboard.");
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  const distribution = stats?.risk_distribution || [];
  const labels = distribution.map((item) => item.remarks || "Unknown");
  const values = distribution.map((item) => item.count);

  const doughnutData = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: chartColors,
        borderWidth: 0,
      },
    ],
  };

  const barData = {
    labels: ["Healthy", "At Risk", "Critical"],
    datasets: [
      {
        label: "Patients",
        data: [
          stats?.healthy_patients || 0,
          stats?.at_risk_patients || 0,
          stats?.critical_patients || 0,
        ],
        backgroundColor: ["#059669", "#2563eb", "#dc2626"],
        borderRadius: 6,
      },
    ],
  };

  if (loading) {
    return <div className="rounded-lg bg-white p-8 text-center text-slate-500 shadow-card">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">{error}</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-950">Dashboard</h2>
        <p className="text-sm text-slate-500">Operational overview of patient health risk predictions.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Patients"
          value={stats.total_patients}
          icon={UsersRound}
          tone="bg-healthcare-50 text-healthcare-700"
        />
        <StatCard
          title="Healthy Patients"
          value={stats.healthy_patients}
          icon={ShieldCheck}
          tone="bg-emerald-50 text-emerald-700"
        />
        <StatCard
          title="At Risk Patients"
          value={stats.at_risk_patients}
          icon={HeartPulse}
          tone="bg-amber-50 text-amber-700"
        />
        <StatCard
          title="Critical Patients"
          value={stats.critical_patients}
          icon={Activity}
          tone="bg-red-50 text-red-700"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-card">
          <h3 className="text-base font-semibold text-slate-950">Risk Distribution</h3>
          <div className="mt-4 h-72">
            {values.length ? <Doughnut data={doughnutData} options={{ maintainAspectRatio: false }} /> : <EmptyChart />}
          </div>
        </section>
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-card">
          <h3 className="text-base font-semibold text-slate-950">Patient Statistics</h3>
          <div className="mt-4 h-72">
            <Bar data={barData} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
          </div>
        </section>
      </div>

      <section className="rounded-lg border border-slate-200 bg-white shadow-card">
        <div className="border-b border-slate-200 px-5 py-4">
          <h3 className="text-base font-semibold text-slate-950">Recent Patients</h3>
        </div>
        <div className="divide-y divide-slate-100">
          {stats.recent_patients.length ? (
            stats.recent_patients.map((patient) => (
              <div key={patient.id} className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-medium text-slate-950">{patient.full_name}</p>
                  <p className="text-sm text-slate-500">{patient.email}</p>
                </div>
                <span className="w-fit rounded-md bg-healthcare-50 px-2 py-1 text-xs font-semibold text-healthcare-700">
                  {patient.remarks}
                </span>
              </div>
            ))
          ) : (
            <p className="px-5 py-8 text-center text-sm text-slate-500">No recent patients yet.</p>
          )}
        </div>
      </section>
    </div>
  );
}

function EmptyChart() {
  return (
    <div className="flex h-full items-center justify-center rounded-md bg-slate-50 text-sm text-slate-500">
      No chart data available.
    </div>
  );
}
