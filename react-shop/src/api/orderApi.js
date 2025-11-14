import axios from "axios";

export const getOrders = async () => {
  try {
    const token = localStorage.getItem("token"); // token JWT
    const response = await axios.get("http://localhost:8080/api/orders", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Lỗi lấy orders:", error);
    return []; // trả về mảng rỗng nếu có lỗi
  }
};
