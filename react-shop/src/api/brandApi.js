import axios from "axios";

const API_URL = "http://localhost:8080/api/brands";

const brandApi = {
  getAll: async () => {
    const token = localStorage.getItem("token");
    const res = await axios.get(`${API_URL}/list`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return Array.isArray(res.data) ? res.data : [];
  },
  create: async (data) => {
    const token = localStorage.getItem("token");
    const res = await axios.post(API_URL, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  },
  update: async (id, data) => {
    const token = localStorage.getItem("token");
    const res = await axios.put(`${API_URL}/${id}`, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  },
  delete: async (id) => {
    const token = localStorage.getItem("token");
    await axios.delete(`${API_URL}/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },
};

export default brandApi;
