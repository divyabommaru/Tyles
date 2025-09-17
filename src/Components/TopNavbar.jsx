import React from "react";
import "../Style/topnavbar.css";

const TopNavbar = () => {
  return (
    <div className="top-navbar">
      {/* ================= TOPBAR ================= */}
      <div className="topbar">
        <div className="topbar-left">
            <a href="#watch">Watch</a>
        <a href="#choose">Choose</a>
        <a href="#phone">📞 +91 9856235689</a>
          {/* <span>📞 +91 98765 43210</span>
          <span>✉ support@supershop.com</span> */}
        </div>
        <div className="topbar-right">
          {/* <a href="#">Login</a>
          <a href="#">Register</a> */}
           
           <a href="#account">My Account</a>
        <a href="#wishlist">My Wishlist</a>
        <a href="#checkout">Checkout</a>
        <a href="#signout">Sign In</a>
        </div>
      </div>

      {/* ================= NAVBAR ================= */}
      <nav className="navbar">
        {/* Left side Logo */}
        <div className="logo">SUPERSHOP</div>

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

          {/* Bathroom Tiles */}
          <li className="nav-item">
            <a href="#">Bathroom Tiles</a>
            <div className="mega-dropdown">
              <div className="dropdown-column">
                <h4>Wall Types</h4>
                <a href="#">Kitchen Wall</a>
                <a href="#">Bathroom Wall</a>
                <a href="#">Outdoor Wall</a>
              </div>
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

          {/* Kitchen Tiles */}
          <li className="nav-item">
            <a href="#">Kitchen Tiles</a>
            <div className="mega-dropdown">
              <div className="dropdown-column">
                <h4>Wall Types</h4>
                <a href="#">Kitchen Wall</a>
                <a href="#">Bathroom Wall</a>
                <a href="#">Outdoor Wall</a>
              </div>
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

          {/* Outdoor Tiles */}
          <li className="nav-item">
            <a href="#">Outdoor Tiles</a>
            <div className="mega-dropdown">
              <div className="dropdown-column">
                <h4>Wall Types</h4>
                <a href="#">Kitchen Wall</a>
                <a href="#">Bathroom Wall</a>
                <a href="#">Outdoor Wall</a>
              </div>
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

          {/* Parking Tiles */}
          <li className="nav-item">
            <a href="#">Parking Tiles</a>
            <div className="mega-dropdown">
              <div className="dropdown-column">
                <h4>Wall Types</h4>
                <a href="#">Kitchen Wall</a>
                <a href="#">Bathroom Wall</a>
                <a href="#">Outdoor Wall</a>
              </div>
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
        </ul>

        {/* Right side Cart */}
        <div className="cart">
          <a href="/cart">3 items | ₹1092 🛒</a>
          
        </div>
      </nav>
     </div>
  );
};

export default TopNavbar;

