import { Pencil, Trash2 } from "lucide-react";

const riskClass = {
  Healthy: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  "Diabetes Risk": "bg-red-50 text-red-700 ring-red-200",
  "Prediabetes Risk": "bg-amber-50 text-amber-700 ring-amber-200",
  "High Cholesterol Risk": "bg-orange-50 text-orange-700 ring-orange-200",
  "Anemia Risk": "bg-purple-50 text-purple-700 ring-purple-200",
  "Needs Medical Consultation": "bg-slate-100 text-slate-800 ring-slate-300",
};

export default function PatientTable({ patients, loading, onEdit, onDelete }) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-card">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              {["Patient", "DOB", "Glucose", "Haemoglobin", "Cholesterol", "Remarks", ""].map(
                (heading) => (
                  <th
                    key={heading}
                    className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500"
                  >
                    {heading}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {loading ? (
              <tr>
                <td className="px-4 py-8 text-center text-sm text-slate-500" colSpan="7">
                  Loading patients...
                </td>
              </tr>
            ) : patients.length === 0 ? (
              <tr>
                <td className="px-4 py-8 text-center text-sm text-slate-500" colSpan="7">
                  No patients found.
                </td>
              </tr>
            ) : (
              patients.map((patient) => (
                <tr key={patient.id} className="hover:bg-slate-50">
                  <td className="px-4 py-4">
                    <div className="font-medium text-slate-950">{patient.full_name}</div>
                    <div className="text-sm text-slate-500">{patient.email}</div>
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-600">{patient.date_of_birth}</td>
                  <td className="px-4 py-4 text-sm text-slate-600">{patient.glucose}</td>
                  <td className="px-4 py-4 text-sm text-slate-600">{patient.haemoglobin}</td>
                  <td className="px-4 py-4 text-sm text-slate-600">{patient.cholesterol}</td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex rounded-md px-2 py-1 text-xs font-semibold ring-1 ${
                        riskClass[patient.remarks] || "bg-slate-100 text-slate-700 ring-slate-200"
                      }`}
                    >
                      {patient.remarks}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(patient)}
                        className="rounded-md p-2 text-slate-500 transition hover:bg-healthcare-50 hover:text-healthcare-700"
                        title="Edit patient"
                      >
                        <Pencil size={17} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(patient)}
                        className="rounded-md p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-700"
                        title="Delete patient"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
