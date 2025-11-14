// src/components/UserFooter.js
import React from "react";
import { Link } from "react-router-dom";

const UserFooter = () => {
  return (
    <footer className="bg-dark text-white pt-5 pb-4">
      <div className="container">
        <div className="row">
          {/* Logo & mô tả */}
          <div className="col-md-4 mb-4">
            <h3 className="text-warning fw-bold">My Thi Shop</h3>
            <p>High-quality furniture for your dream home. Stylish, modern, and comfortable.</p>
          </div>

          {/* Liên kết nhanh */}
          <div className="col-md-2 mb-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><Link className="text-white text-decoration-none" to="/">Home</Link></li>
              <li><Link className="text-white text-decoration-none" to="/shop">Shop</Link></li>
              <li><Link className="text-white text-decoration-none" to="/about">About Us</Link></li>
              <li><Link className="text-white text-decoration-none" to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="col-md-2 mb-4">
            <h5>Categories</h5>
            <ul className="list-unstyled">
              <li><Link className="text-white text-decoration-none" to="/shop/category/chair">Chair</Link></li>
              <li><Link className="text-white text-decoration-none" to="/shop/category/table">Table</Link></li>
              <li><Link className="text-white text-decoration-none" to="/shop/category/sofa">Sofa</Link></li>
              <li><Link className="text-white text-decoration-none" to="/shop/category/bed">Bed</Link></li>
            </ul>
          </div>

          {/* Contact & newsletter */}
          <div className="col-md-4 mb-4">
            <h5>Contact Us</h5>
            <p>Email: support@furnihome.com</p>
            <p>Phone: +84 123 456 789</p>
            <form className="d-flex">
              <input type="email" className="form-control me-2" placeholder="Subscribe to newsletter" />
              <button className="btn btn-warning text-dark" type="submit">Subscribe</button>
            </form>
          </div>
        </div>

        <hr className="bg-secondary" />

        {/* Social & copyright */}
        <div className="d-flex justify-content-between align-items-center pt-3">
          <p className="mb-0">&copy; 2025 FurniHome. All rights reserved.</p>
          <div>
            <a href="#!" className="text-white me-3">Facebook</a>
            <a href="#!" className="text-white me-3">Twitter</a>
            <a href="#!" className="text-white">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default UserFooter;
