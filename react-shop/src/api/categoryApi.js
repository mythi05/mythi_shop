import axiosClient from "./axiosClient";

export const getAllCategories = () => axiosClient.get("/categories");
export const getCategoryById = (id) => axiosClient.get(`/categories/${id}`);
export const createCategory = (data) => axiosClient.post("/categories", data);
export const updateCategory = (id, data) => axiosClient.put(`/categories/${id}`, data);
export const deleteCategory = (id) => axiosClient.delete(`/categories/${id}`);

// Search
export const searchCategoryByName = (keyword) =>
  axiosClient.get("/categories/searchByName", { params: { keyword } });
