import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  AiOutlineHeart,
  AiOutlineShoppingCart,
  AiOutlineSearch,
} from "react-icons/ai";
import { FiMenu, FiX } from "react-icons/fi"; // FiX = close icon
import "../Style/Topbar.css";

import logo from "../assets/pages/logo/logo.jpg";

const Topbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <>
      <header className="topbar">
        {/* Left side - Hamburger + Logo (mobile) */}
        <div className="topbar-left-mobile">
          <button className="menu-btn" onClick={toggleSidebar}>
            <FiMenu className="menu-icon" />
          </button>
          <div className="logo">
            <Link to="/">
              <img src={logo} alt="Ever Bright Logo" />
            </Link>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="topbar-left">
          <a href="#gallery">Gallery</a>
          <a href="mailto:EverBrightCeramics@gmail.com">
            📧 EverBrightCeramics@gmail.com
          </a>
          <a href="tel:+917625094292">📞 +91-7625094292</a>
        </nav>

        {/* Desktop Search Bar */}
        <div className="topbar-search">
          <input type="text" placeholder="Search" />
        </div>

        {/* Right side */}
        <div className="topbar-right">
          {/* Search icon (only mobile) */}
          <button className="icon-btn search-mobile">
            <AiOutlineSearch className="icon" />
          </button>

          {/* Wishlist */}
          <Link to="/wishlist" className="icon-link">
            <AiOutlineHeart className="icon" />
            <span>Wishlist</span>
          </Link>

          {/* Cart */}
          <Link to="/cart" className="icon-link">
            <AiOutlineShoppingCart className="icon" />
            <span>Cart</span>
          </Link>

          {/* Sign In */}
          <Link to="/signin" className="signin-btn">
            Sign In
          </Link>
        </div>
      </header>

      {/* Sidebar (mobile only) */}
      <div className={`sidebar ${isSidebarOpen ? "open" : ""}`}>
        <button className="close-btn" onClick={toggleSidebar}>
          <FiX className="close-icon" />
        </button>
        <nav className="sidebar-links">
          <a href="#gallery" onClick={toggleSidebar}>Gallery</a>
          <a href="mailto:EverBrightCeramics@gmail.com" onClick={toggleSidebar}>
            📧 EverBrightCeramics@gmail.com
          </a>
          <a href="tel:+917625094292" onClick={toggleSidebar}>
            📞 +91-7625094292
          </a>
        </nav>
      </div>

      {/* Overlay */}
      {isSidebarOpen && <div className="overlay" onClick={toggleSidebar}></div>}
    </>
  );
};

export default Topbar;
