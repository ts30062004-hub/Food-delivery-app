import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../../assets/logo/logo.png';
import '../../styles/HeaderStyle.css';

const Header = () => {
  const [nav, setNav] = useState(false);

  const changeValueOnScroll = () => {
    const scrollValue = document.documentElement.scrollTop;
    setNav(scrollValue > 100);
  };

  useEffect(() => {
    window.addEventListener("scroll", changeValueOnScroll);
    return () => window.removeEventListener("scroll", changeValueOnScroll); // Cleanup
  }, []);

  return (
    <header className={`${nav === true ? "sticky" : ""}`}>
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid d-flex align-items-center justify-content-between">
          
          {/* Logo */}
          <Link to="/" className="navbar-brand">
            <img src={Logo} alt="Logo" className="img-fluid" style={{ maxWidth: '120px' }} />
          </Link>

          {/* Toggler */}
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

          {/* Links */}
          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul className="navbar-nav align-items-center gap-3">
              <li className="nav-item nav-link">Home</li>
              <li className="nav-item nav-link">About</li>
              <li className="nav-item nav-link">Our Menu</li>
              <li className="nav-item nav-link">Shop</li>
              <li className="nav-item nav-link">Blog</li>
              <li className="nav-item nav-link">Contact</li>
              <li className="nav-item">
                <Link to="/" className="nav-link position-relative">
                  <i className="bi bi-bag fs-5"></i>
                  <em className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">2</em>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
