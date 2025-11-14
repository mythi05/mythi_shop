import axiosClient from "./axiosClient";

// ✅ Đăng nhập user
export const login = async (data) => {
  const response = await axiosClient.post("/auth/login", data);
  return response;
};

// ✅ Đăng ký user
export const register = async (data) => {
  const response = await axiosClient.post("/auth/register", data);
  return response;
};
