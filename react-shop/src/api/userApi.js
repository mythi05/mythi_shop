import axiosClient from "./axiosClient";

const userApi = {
  getAll: () => axiosClient.get("/users"), // Gọi GET http://localhost:8080/api/users
};

export default userApi;
