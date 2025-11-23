import React, { useState } from "react";
import logo from "../assets/logo.png";
import "./Navbar.css";

function Navbar() {
  const [menuActive, setMenuActive] = useState(false);

  const toggleMenu = () => {
    setMenuActive(!menuActive);
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <img src={logo} alt="logo" className="logo" />
      </div>

      <ul className={`nav-menu ${menuActive ? "active" : ""}`}>
        <li className="nav-item" onClick={() => setMenuActive(false)}>Home</li>
        <li className="nav-item" onClick={() => setMenuActive(false)}>Shop</li>
        <li className="nav-item" onClick={() => setMenuActive(false)}>Plants</li>
        <li className="nav-item" onClick={() => setMenuActive(false)}>Accessories & Services</li>
        <li className="nav-item" onClick={() => setMenuActive(false)}>About</li>
      </ul>

      <div className="nav-icons">
        <span className="icon">🔍</span>
        <span className="icon">🛒</span>
        <span className="icon">👤</span>
      </div>

      <div className="menu-icon" onClick={toggleMenu}>
        ☰
      </div>
    </nav>
  );
}

export default Navbar;
