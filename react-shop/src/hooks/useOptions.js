import { useState, useEffect } from "react";
import axiosClient from "../api/axiosClient";

export const useOptions = () => {
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        // Category simple list
        const catRes = await axiosClient.get("/categories/list");
        setCategories(catRes.data.map(c => ({ ...c, id: c.id.toString() })));

        // Brand simple list
        const brandRes = await axiosClient.get("/brands/list");
        setBrands(brandRes.data.map(b => ({ ...b, id: b.id.toString() })));
      } catch (err) {
        console.error("❌ Lỗi tải danh mục/thương hiệu:", err);
      }
    };

    fetchOptions();
  }, []);

  return { categories, brands };
};
