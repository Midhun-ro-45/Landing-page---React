import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-white sticky-top py-3 shadow-sm">
      <div className="container">
        <a className="navbar-brand" href="#">
          <img src="https://placehold.co/150x50/ffffff/0a1c3c?text=eGov+Logo" alt="eGov Foundation Logo" />
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav align-items-center">
            <li className="nav-item"><a className="nav-link" href="#">About Us</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Platforms</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Partners & Alliances</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Our Network</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Resources</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Join Us</a></li>
            <li className="nav-item ms-lg-3">
              <a className="nav-link text-primary" href="#"><i className="fas fa-search"></i></a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">ENG <i className="fas fa-chevron-down ms-1" style={{ fontSize: '0.8em' }}></i></a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
