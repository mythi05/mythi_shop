import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaUser, FaChevronDown } from "react-icons/fa";
import axiosClient from "../../api/axiosClient";

const UserHeader = () => {
  const [categories, setCategories] = useState([]);
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [openCats, setOpenCats] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axiosClient.get("/categories");
        const embedded = res.data._embedded;
        let data = [];
        if (embedded?.categoryDtoList) data = embedded.categoryDtoList;
        else if (Array.isArray(res.data)) data = res.data;
        setCategories(data);
      } catch (err) {
        console.error("❌ Lỗi tải danh mục:", err);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");
    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        if (parsedUser?.id) fetchCartCount(parsedUser.id);
      } catch {
        console.error("❌ Lỗi parse user data");
      }
    }
  }, []);

  const fetchCartCount = async (userId) => {
    try {
      const res = await axiosClient.get(`/cart/get/${userId}`);
      const cartId = res.data?.id;
      if (cartId) {
        const itemsRes = await axiosClient.get(`/cart_items/get/${cartId}`);
        setCartCount(itemsRes.data?.length || 0);
      }
    } catch (err) {
      console.error("❌ Lỗi tải giỏ hàng:", err);
    }
  };

  const handleLogout = () => {
    if (window.confirm("Bạn có chắc muốn đăng xuất không?")) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setUser(null);
      navigate("/");
    }
  };

  const mainCategories = categories.filter(c => !c.parentId);
  const getSubCategories = (parentId) => categories.filter(c => c.parentId === parentId);
  const toggleCategory = (id) => setOpenCats(prev => ({ ...prev, [id]: !prev[id] }));

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search/${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm("");
    }
  };

  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-3">
        <div className="container">
          <Link className="navbar-brand fw-bold fs-2 text-dark" to="/">
            <span style={{ color: "#ff6f61" }}>My Thi</span> Shop
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 fs-5">
              <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>

              <li className="nav-item dropdown">
                <button
                  className="nav-link dropdown-toggle btn btn-link"
                  onClick={() => toggleCategory("all")}
                >
                  Danh mục
                </button>

                {openCats["all"] && (
                  <ul className="dropdown-menu show" style={{ position: "absolute", minWidth: "200px" }}>
                    {mainCategories.map(cat => {
                      const subCats = getSubCategories(cat.id);
                      return (
                        <li key={cat.id} className="position-relative">
                          <button
                            className="dropdown-item d-flex justify-content-between align-items-center"
                            onClick={() => {
                              if (subCats.length === 0) {
                                navigate(`/category/${cat.id}`);
                                setOpenCats({});
                              } else toggleCategory(cat.id);
                            }}
                          >
                            {cat.name} {subCats.length > 0 && <FaChevronDown />}
                          </button>

                          {subCats.length > 0 && openCats[cat.id] && (
                            <ul className="dropdown-menu show ms-3 mt-0" style={{ position: "static", minWidth: "180px" }}>
                              {subCats.map(sub => (
                                <li key={sub.id}>
                                  <button
                                    className="dropdown-item"
                                    onClick={() => {
                                      navigate(`/category/${sub.id}`);
                                      setOpenCats({});
                                    }}
                                  >
                                    {sub.name}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>

              <li className="nav-item"><Link className="nav-link" to="/product">Sản phẩm</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
            </ul>

            <form className="d-flex me-3" onSubmit={handleSearch}>
              <input
                className="form-control me-2 fs-5"
                type="search"
                placeholder="Search furniture..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button className="btn btn-primary fs-5" type="submit">Search</button>
            </form>

            <ul className="navbar-nav mb-2 mb-lg-0 d-flex align-items-center fs-5">
              <li className="nav-item me-4 position-relative">
                <Link className="nav-link position-relative" to="/cart">
                  <FaShoppingCart size={28} />
                  {cartCount > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </li>

              <li className="nav-item" style={{ position: "relative" }}>
                {user ? (
                  <>
                    <div
                      className="nav-link d-flex align-items-center"
                      style={{ cursor: "pointer" }}
                      onClick={() => setOpenCats(prev => ({ ...prev, user: !prev.user }))}
                    >
                      <FaUser size={28} />
                      <span className="ms-2 fw-semibold">{user.name || ""}</span>
                    </div>
                    {openCats.user && (
                      <ul className="dropdown-menu show" style={{ position: "absolute", right: 0, minWidth: "180px" }}>
                        <li><Link className="dropdown-item" to="/profile">Hồ sơ</Link></li>
                        <li><Link className="dropdown-item" to="/list-orders">Đơn hàng</Link></li>
                        <li><hr className="dropdown-divider" /></li>
                        <li><button className="dropdown-item text-danger" onClick={handleLogout}>Đăng xuất</button></li>
                      </ul>
                    )}
                  </>
                ) : (
                  <Link className="nav-link d-flex align-items-center" to="/login">
                    <FaUser size={28} /> <span className="ms-2">Đăng nhập / Đăng ký</span>
                  </Link>
                )}
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default UserHeader;
