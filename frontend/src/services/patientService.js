import api from "./api";

export const patientService = {
  async list({ page = 1, search = "" } = {}) {
    const response = await api.get("/patients/", {
      params: { page, search },
    });
    return response.data;
  },

  async stats() {
    const response = await api.get("/patients/stats/");
    return response.data;
  },

  async create(payload) {
    const response = await api.post("/patients/", payload);
    return response.data;
  },

  async update(id, payload) {
    const response = await api.put(`/patients/${id}/`, payload);
    return response.data;
  },

  async remove(id) {
    await api.delete(`/patients/${id}/`);
  },
};
