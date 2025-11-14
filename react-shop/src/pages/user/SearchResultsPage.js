import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axiosClient from "../../api/axiosClient";
import UserHeader from "../../layouts/user/UserHeader";
import UserFooter from "../../layouts/user/UserFooter";

const formatPrice = (price) => (price ? Number(price).toLocaleString("vi-VN") + "₫" : "—");
const getImageUrl = (img) => img || "https://via.placeholder.com/200x200?text=No+Image";

const SearchResultsPage = () => {
  const { keyword } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axiosClient.get(`/products/search?name=${encodeURIComponent(keyword)}`);
        setProducts(res.data || []);
      } catch (err) {
        console.error("❌ Lỗi tìm kiếm sản phẩm:", err);
      }
    };
    fetchProducts();
  }, [keyword]);

  return (
    <>
      <UserHeader />
      <div className="container my-5">
        <h3 className="text-center mb-4">
          Kết quả tìm kiếm: <span className="text-danger">{keyword}</span>
        </h3>
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
          {products.length > 0 ? (
            products.map((p) => {
              const color = p.colors?.map(c => c.colorName).join(", ");
              const material = p.materials?.map(m => m.materialName).join(", ");
              return (
                <div key={p.id} className="col">
                  <div className="card h-100 shadow-sm rounded-4 overflow-hidden hover-shadow">
                    <img
                      src={getImageUrl(p.image)}
                      className="card-img-top"
                      alt={p.name}
                      style={{ height: "220px", objectFit: "cover" }}
                    />
                    <div className="card-body d-flex flex-column">
                      <h5 className="card-title text-truncate">{p.name}</h5>
                      <p className="mb-1">
                        {p.salePrice ? (
                          <>
                            <span className="fw-bold text-danger">{formatPrice(p.salePrice)}</span>{" "}
                            <span className="text-muted text-decoration-line-through">{formatPrice(p.price)}</span>
                          </>
                        ) : (
                          <span className="fw-bold">{formatPrice(p.price)}</span>
                        )}
                      </p>
                      {color && <p className="mb-1 text-truncate"><strong>Màu:</strong> {color}</p>}
                      {material && <p className="mb-2 text-truncate"><strong>Chất liệu:</strong> {material}</p>}
                      <Link to={`/product/${p.id}`} className="btn btn-primary mt-auto rounded-3 fw-semibold">
                        Xem chi tiết
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-center text-muted mt-4">Không có sản phẩm nào phù hợp với từ khóa.</p>
          )}
        </div>
      </div>
      <UserFooter />
    </>
  );
};

export default SearchResultsPage;
