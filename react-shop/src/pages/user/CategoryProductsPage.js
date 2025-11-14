import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axiosClient from "../../api/axiosClient";
import UserHeader from "../../layouts/user/UserHeader";
import UserFooter from "../../layouts/user/UserFooter";

const CategoryProductsPage = () => {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [categoryName, setCategoryName] = useState("");

  useEffect(() => {
    if (categoryId) fetchProductsByCategory(categoryId);
  }, [categoryId]);

  const fetchProductsByCategory = async (id) => {
    try {
      const res = await axiosClient.get(`/products/category/${id}`);
      const productList = res.data._embedded?.productDtoList || res.data || [];
      const formattedProducts = productList.map((p) => ({
        ...p,
        color: p.colors?.map((c) => c.colorName).join(", "),
        material: p.materials?.map((m) => m.materialName).join(", "),
      }));
      setProducts(formattedProducts);

      const catRes = await axiosClient.get(`/categories/${id}`);
      const categoryDto = catRes.data.content || catRes.data;
      setCategoryName(categoryDto?.name || "Danh mục");
    } catch (err) {
      console.error("❌ Lỗi tải sản phẩm:", err);
    }
  };

  const formatPrice = (price) => {
    if (!price) return "";
    return Number(price).toLocaleString("vi-VN") + " ₫";
  };

  // ✅ Helper lấy ảnh từ Cloudinary hoặc placeholder
  const getImageUrl = (img) => img || "https://via.placeholder.com/220x220?text=No+Image";

  return (
    <>
      <UserHeader />

      <div className="container my-5">
        <h3 className="text-center mb-5">
          Sản phẩm trong danh mục{" "}
          <span className="text-danger">{categoryName}</span>
        </h3>

        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
          {products.length > 0 ? (
            products.map((p) => (
              <div key={p.id} className="col">
                <div className="card h-100 shadow-sm border-0 rounded-4 overflow-hidden hover-shadow">
                  <div className="position-relative">
                    <img
                      src={getImageUrl(p.image)}
                      className="card-img-top"
                      alt={p.name}
                      style={{ height: "220px", objectFit: "cover" }}
                    />
                    {p.salePrice && (
                      <span className="badge bg-danger position-absolute top-0 start-0 m-2 shadow-sm">
                        Giảm
                      </span>
                    )}
                  </div>
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title text-truncate">{p.name}</h5>

                    <p className="mb-1">
                      {p.salePrice ? (
                        <>
                          <span className="fw-bold text-danger">
                            {formatPrice(p.salePrice)}
                          </span>{" "}
                          <span className="text-muted text-decoration-line-through">
                            {formatPrice(p.price)}
                          </span>
                        </>
                      ) : (
                        <span className="fw-bold">{formatPrice(p.price)}</span>
                      )}
                    </p>

                    {p.color && (
                      <p className="mb-1 text-truncate">
                        <strong>Màu:</strong> {p.color}
                      </p>
                    )}
                    {p.material && (
                      <p className="mb-2 text-truncate">
                        <strong>Chất liệu:</strong> {p.material}
                      </p>
                    )}

                    <Link
                      to={`/product/${p.id}`}
                      className="btn btn-primary mt-auto rounded-3 fw-semibold"
                    >
                      Xem chi tiết
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-muted mt-4">
              Không có sản phẩm nào trong danh mục này.
            </p>
          )}
        </div>
      </div>

      <UserFooter />
    </>
  );
};

export default CategoryProductsPage;
