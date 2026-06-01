import { yupResolver } from "@hookform/resolvers/yup";
import { Save, X } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";

const schema = yup.object({
  full_name: yup.string().trim().required("Full name is required"),
  date_of_birth: yup
    .string()
    .required("Date of birth is required")
    .test("not-future", "Date of birth cannot be in the future", (value) => {
      if (!value) return false;
      const today = new Date().toISOString().slice(0, 10);
      return value <= today;
    }),
  email: yup.string().email("Enter a valid email address").required("Email is required"),
  glucose: yup.number().typeError("Glucose must be numeric").min(0).required("Glucose is required"),
  haemoglobin: yup
    .number()
    .typeError("Haemoglobin must be numeric")
    .min(0)
    .required("Haemoglobin is required"),
  cholesterol: yup
    .number()
    .typeError("Cholesterol must be numeric")
    .min(0)
    .required("Cholesterol is required"),
});

const emptyValues = {
  full_name: "",
  date_of_birth: "",
  email: "",
  glucose: "",
  haemoglobin: "",
  cholesterol: "",
};

export default function PatientForm({ selectedPatient, onSubmit, onCancel, submitting }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: emptyValues,
  });

  useEffect(() => {
    reset(selectedPatient || emptyValues);
  }, [selectedPatient, reset]);

  const submit = (values) => {
    onSubmit({
      ...values,
      glucose: Number(values.glucose),
      haemoglobin: Number(values.haemoglobin),
      cholesterol: Number(values.cholesterol),
    });
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="rounded-lg border border-slate-200 bg-white p-5 shadow-card">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-950">
            {selectedPatient ? "Update Patient" : "Create Patient"}
          </h2>
          <p className="text-sm text-slate-500">AI remarks are generated after saving.</p>
        </div>
        {selectedPatient && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            title="Cancel editing"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label>
          <span className="field-label">Full Name</span>
          <input className="field-input" {...register("full_name")} />
          {errors.full_name && <p className="field-error">{errors.full_name.message}</p>}
        </label>
        <label>
          <span className="field-label">Email Address</span>
          <input className="field-input" type="email" {...register("email")} />
          {errors.email && <p className="field-error">{errors.email.message}</p>}
        </label>
        <label>
          <span className="field-label">Date of Birth</span>
          <input className="field-input" type="date" {...register("date_of_birth")} />
          {errors.date_of_birth && <p className="field-error">{errors.date_of_birth.message}</p>}
        </label>
        <label>
          <span className="field-label">Glucose</span>
          <input className="field-input" type="number" step="0.1" {...register("glucose")} />
          {errors.glucose && <p className="field-error">{errors.glucose.message}</p>}
        </label>
        <label>
          <span className="field-label">Haemoglobin</span>
          <input className="field-input" type="number" step="0.1" {...register("haemoglobin")} />
          {errors.haemoglobin && <p className="field-error">{errors.haemoglobin.message}</p>}
        </label>
        <label>
          <span className="field-label">Cholesterol</span>
          <input className="field-input" type="number" step="0.1" {...register("cholesterol")} />
          {errors.cholesterol && <p className="field-error">{errors.cholesterol.message}</p>}
        </label>
      </div>

      <div className="mt-5 flex justify-end gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-md bg-healthcare-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-healthcare-700 disabled:opacity-60"
        >
          <Save size={17} />
          {submitting ? "Saving..." : selectedPatient ? "Update Patient" : "Create Patient"}
        </button>
      </div>
    </form>
  );
}
