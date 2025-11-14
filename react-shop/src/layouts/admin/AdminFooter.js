import React from "react";

function AdminFooter() {
  return (
    <footer className="bg-dark text-white py-3 mt-auto shadow-sm">
      <div className="container text-center">
        &copy; {new Date().getFullYear()} Quản trị nội thất. All rights reserved.
      </div>
    </footer>
  );
}

export default AdminFooter;
