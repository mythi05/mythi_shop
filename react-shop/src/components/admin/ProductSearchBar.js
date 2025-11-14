import React, { useState } from "react";
import { useOptions } from "../../hooks/useOptions";
// import "bootstrap/dist/css/bootstrap.min.css";

export default function ProductSearchBar({ onSearch, onReset }) {
  const { categories, brands } = useOptions();
  const [filters, setFilters] = useState({
    name: "",
    priceFrom: "",
    priceTo: "",
    categoryId: "",
    brandId: "",
    quantity: "",
  });

  const handleChange = (e) =>
    setFilters({ ...filters, [e.target.name]: e.target.value });

  const handleReset = () => {
    const empty = {
      name: "",
      priceFrom: "",
      priceTo: "",
      categoryId: "",
      brandId: "",
      quantity: "",
    };
    setFilters(empty);
    onReset();
  };

  return (
    <div className="bg-white p-3 rounded-3 shadow-sm mb-3 border">
      <div className="d-flex flex-wrap align-items-center gap-2">
        <input
          name="name"
          placeholder="Tên sản phẩm"
          value={filters.name}
          onChange={handleChange}
          className="form-control w-auto"
          style={{ minWidth: 160 }}
        />
        <input
          name="priceFrom"
          type="number"
          placeholder="Giá từ"
          value={filters.priceFrom}
          onChange={handleChange}
          className="form-control w-auto"
          style={{ width: 110 }}
        />
        <input
          name="priceTo"
          type="number"
          placeholder="Giá đến"
          value={filters.priceTo}
          onChange={handleChange}
          className="form-control w-auto"
          style={{ width: 110 }}
        />
        <select
          name="categoryId"
          value={filters.categoryId}
          onChange={handleChange}
          className="form-select w-auto"
        >
          <option value="">Danh mục</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <select
          name="brandId"
          value={filters.brandId}
          onChange={handleChange}
          className="form-select w-auto"
        >
          <option value="">Thương hiệu</option>
          {brands.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>
        <input
          name="quantity"
          type="number"
          placeholder="Số lượng ≥"
          value={filters.quantity}
          onChange={handleChange}
          className="form-control w-auto"
          style={{ width: 120 }}
        />

        <button
          onClick={() => onSearch(filters)}
          className="btn btn-primary px-3"
        >
          🔍 Tìm
        </button>
        <button
          onClick={handleReset}
          className="btn btn-outline-secondary px-3"
        >
          ♻️ Reset
        </button>
      </div>
    </div>
  );
}
