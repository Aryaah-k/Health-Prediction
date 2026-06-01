import { useCallback, useEffect, useState } from "react";

import { patientService } from "../services/patientService";

export function usePatients() {
  const [patients, setPatients] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [total, setTotal] = useState(0);
  const [next, setNext] = useState(null);
  const [previous, setPrevious] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchPatients = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await patientService.list({ page, search });
      setPatients(data.results || []);
      setTotal(data.count || 0);
      setNext(data.next);
      setPrevious(data.previous);
    } catch (err) {
      setError(err.userMessage || "Unable to load patients.");
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  return {
    patients,
    page,
    setPage,
    search,
    setSearch,
    total,
    next,
    previous,
    loading,
    error,
    refresh: fetchPatients,
  };
}
