import axios from "axios";

const BASE_URL = "http://localhost:8080/api";

// Tạo axios instance
const axiosClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // nếu cần gửi cookie
});

// -------------------- CRUD cơ bản --------------------
export const getAllProducts = () => axiosClient.get("/products");
export const getProductById = (id) => {
  // Chuyển id sang số nguyên để backend không bị lỗi convert
  return axiosClient.get(`/products/${Number(id)}`);
};

// Lấy sản phẩm liên quan
export const getRelatedProducts = (categoryId) => {
  return axiosClient.get(`/products/related/${Number(categoryId)}`);
};
export const createProduct = (data) => axiosClient.post("/products", data);
export const updateProduct = (id, data) => axiosClient.put(`/products/${id}`, data);
export const deleteProduct = (id) => axiosClient.delete(`/products/${id}`);

// -------------------- Truy vấn custom --------------------
export const searchByName = (keyword) => axiosClient.get(`/products/searchByName?keyword=${keyword}`);
export const searchByPriceRange = (min, max) => axiosClient.get(`/products/searchByPriceRange?min=${min}&max=${max}`);
export const searchByCategory = (categoryId) => axiosClient.get(`/products/searchByCategory?categoryId=${categoryId}`);
export const searchByQuantityGreaterThan = (minQuantity) => axiosClient.get(`/products/searchByQuantityGreaterThan?minQuantity=${minQuantity}`);
export const searchByPriceLessThan = (price) => axiosClient.get(`/products/searchByPriceLessThan?price=${price}`);

// -------------------- Helper HATEOAS --------------------
const toArray = (data) => {
  if (!data) return [];
  if (Array.isArray(data)) return data;
  if (data._embedded?.productDtoList) return data._embedded.productDtoList;
  return [];
};

// -------------------- Safe fallback --------------------
export const safeGetAll = async () => {
  try {
    const res = await getAllProducts();
    return toArray(res.data);
  } catch (e) {
    console.error("productApi.safeGetAll error:", e);
    return [];
  }
};

// -------------------- ShopPage --------------------
export const getNewProducts = async () => {
  try {
    const res = await axiosClient.get("/products/new");
    return { data: toArray(res.data) };
  } catch (err) {
    const all = await safeGetAll();
    const sorted = all.slice().sort((a, b) => (b.id || 0) - (a.id || 0)).slice(0, 8);
    return { data: sorted };
  }
};


export const getDiscountProducts = async () => {
  try {
    const res = await axiosClient.get("/products/discount");
    return { data: toArray(res.data) };
  } catch (err) {
    const all = await safeGetAll();
    const filtered = all.filter(p => {
      const sale = p.salePrice ?? p.sale_price ?? null;
      const price = p.price ?? null;
      return sale !== null && price !== null && Number(sale) < Number(price);
    }).slice(0, 8);
    return { data: filtered };
  }
};

export const getPopularProducts = async () => {
  try {
    const res = await axiosClient.get("/products/popular");
    return { data: toArray(res.data) };
  } catch (err) {
    const all = await safeGetAll();
    const sorted = all.slice().sort((a, b) => ((b.views ?? b.view ?? 0) - (a.views ?? a.view ?? 0))).slice(0, 8);
    return { data: sorted };
  }
};
