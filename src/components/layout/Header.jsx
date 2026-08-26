import React from "react";

function Header() {
  return (
    <header className="navbar navbar-dark sticky-top bg-dark flex-md-nowrap p-2 shadow">

      {/* Logo */}
      <a
        className="navbar-brand col-md-3 col-lg-2 me-0 px-3 d-flex align-items-center text-decoration-none"
        href="/"
      >
        <div
          className="bg-white rounded-circle d-flex align-items-center justify-content-center"
          style={{
            width: "45px",
            height: "45px",
            minWidth: "45px",
          }}
        >
          <i className="bi bi-people-fill text-primary fs-4"></i>
        </div>

        <div className="ms-2">
          <h5 className="mb-0 text-white fw-bold">HRMS</h5>
          <small className="text-light">Management System</small>
        </div>
      </a>

      {/* Mobile Sidebar Toggle */}
      <button
        className="navbar-toggler d-md-none"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#sidebarMenu"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* Search */}
      <input
        className="form-control w-50"
        type="text"
        placeholder="Search Employee..."
      />

      {/* Sign Out */}
      <button className="btn btn-outline-light me-3">
        Sign Out
      </button>

    </header>
  );
}

export default Header;