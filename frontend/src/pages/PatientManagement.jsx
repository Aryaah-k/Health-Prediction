import { Plus } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

import ConfirmationModal from "../components/ConfirmationModal.jsx";
import Pagination from "../components/Pagination.jsx";
import PatientForm from "../components/PatientForm.jsx";
import PatientTable from "../components/PatientTable.jsx";
import SearchBar from "../components/SearchBar.jsx";
import { usePatients } from "../hooks/usePatients.js";
import { patientService } from "../services/patientService.js";

function serializeApiErrors(error) {
  const data = error.response?.data;
  if (!data || typeof data !== "object") return error.userMessage || "Request failed.";
  return Object.entries(data)
    .map(([field, messages]) => `${field}: ${Array.isArray(messages) ? messages.join(", ") : messages}`)
    .join(" ");
}

export default function PatientManagement() {
  const patientsState = usePatients();
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const savePatient = async (payload) => {
    setSubmitting(true);
    try {
      const saved = selectedPatient
        ? await patientService.update(selectedPatient.id, payload)
        : await patientService.create(payload);
      toast.success(`Saved. AI remark: ${saved.remarks}`);
      setSelectedPatient(null);
      patientsState.refresh();
    } catch (error) {
      toast.error(serializeApiErrors(error));
    } finally {
      setSubmitting(false);
    }
  };

  const deletePatient = async () => {
    setDeleting(true);
    try {
      await patientService.remove(deleteTarget.id);
      toast.success("Patient deleted.");
      setDeleteTarget(null);
      patientsState.refresh();
    } catch (error) {
      toast.error(error.userMessage || "Unable to delete patient.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-950">Patient Management</h2>
          <p className="text-sm text-slate-500">Create records and generate ML-backed health remarks.</p>
        </div>
        <button
          type="button"
          onClick={() => setSelectedPatient(null)}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-healthcare-600 px-4 py-2 text-sm font-semibold text-white hover:bg-healthcare-700"
        >
          <Plus size={17} />
          New Patient
        </button>
      </div>

      <PatientForm
        selectedPatient={selectedPatient}
        onSubmit={savePatient}
        onCancel={() => setSelectedPatient(null)}
        submitting={submitting}
      />

      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <SearchBar
            value={patientsState.search}
            onChange={(value) => {
              patientsState.setPage(1);
              patientsState.setSearch(value);
            }}
          />
          <p className="text-sm text-slate-500">{patientsState.total} total patients</p>
        </div>
        {patientsState.error && (
          <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {patientsState.error}
          </div>
        )}
        <PatientTable
          patients={patientsState.patients}
          loading={patientsState.loading}
          onEdit={setSelectedPatient}
          onDelete={setDeleteTarget}
        />
        <Pagination
          page={patientsState.page}
          total={patientsState.total}
          hasNext={Boolean(patientsState.next)}
          hasPrevious={Boolean(patientsState.previous)}
          onPageChange={patientsState.setPage}
        />
      </section>

      <ConfirmationModal
        open={Boolean(deleteTarget)}
        title="Delete patient"
        message={`Delete ${deleteTarget?.full_name || "this patient"}? This action cannot be undone.`}
        onConfirm={deletePatient}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </div>
  );
}
