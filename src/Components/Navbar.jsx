import React from "react";
import { Link } from "react-router-dom";
import "../Style/navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Left side Logo */}
      

      {/* Middle Nav Links */}
      <ul className="nav-links">
        {/* All Tiles */}
        <li className="nav-item">
          <a href="#">All Tiles</a>
          <div className="mega-dropdown">
            <div className="dropdown-column">
              <h4>Tiles By Size</h4>
              <a href="#">1x1 Tiles</a>
              <a href="#">2x2 Tiles</a>
              <a href="#">2x4 Tiles</a>
              <a href="#">4x4 Tiles</a>
            </div>
            <div className="dropdown-column">
              <h4>Tiles By Design</h4>
              <a href="#">3D Tiles</a>
              <a href="#">Wooden Tiles</a>
              <a href="#">Marble Tiles</a>
              <a href="#">Texture Tiles</a>
            </div>
            <div className="dropdown-column">
              <h4>Tiles By Type</h4>
              <a href="#">Vitrified Tiles</a>
              <a href="#">Ceramic Tiles</a>
              <a href="#">Porcelain Tiles</a>
              <a href="#">Designer Tiles</a>
            </div>
          </div>
        </li>

        {/* Floor Tiles */}
        <li className="nav-item">
          <a href="#">Floor Tiles</a>
          <div className="mega-dropdown">
            <div className="dropdown-column">
              <h4>Room Types</h4>
              <a href="#">Living Room</a>
              <a href="#">Bedroom</a>
              <a href="#">Kitchen</a>
              <a href="#">Bathroom</a>
            </div>
          </div>
        </li>

        {/* Wall Tiles */}
        <li className="nav-item">
          <a href="#">Wall Tiles</a>
          <div className="mega-dropdown">
            <div className="dropdown-column">
              <h4>Wall Types</h4>
              <a href="#">Kitchen Wall</a>
              <a href="#">Bathroom Wall</a>
              <a href="#">Outdoor Wall</a>
            </div>
          </div>
        </li>

        <li className="nav-item"><a href="#">Bathroom Tiles</a></li>
        <li className="nav-item"><a href="#">Kitchen Tiles</a></li>
        <li className="nav-item"><a href="#">Outdoor Tiles</a></li>
        <li className="nav-item"><a href="#">Parking Tiles</a></li>
      </ul>

      {/* Right side Cart */}
      
    </nav>
  );
};
export default Navbar;