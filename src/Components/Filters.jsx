import React, { useState } from "react";
// import "./filter.css";
import "../Style/filters.css";

const Filter = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [selectedFilters, setSelectedFilters] = useState({
    room: [],
    productUse: [],
    categories: [],
    finish: [],
    material: [],
    size: [],
    color: [],
    priceRange: [],
  });

  // Options for each filter (edit these arrays as needed)
  const options = {
    room: ["Living Room", "Bedroom", "Kitchen"],
    productUse: ["Floor", "Wall", "Outdoor"],
    categories: ["Glossy", "Matte", "3D", "Digital"],
    finish: ["Glossy", "Matte", "Textured", "Polished"],
    material: ["Ceramic", "Porcelain", "Vitrified", "Marble", "Cement"],
    size: ["600x600", "800x800", "1200x600", "300x600"],
    color: ["White", "Black", "Beige", "Grey", "Brown"],
    priceRange: ["< ₹50", "₹50 - ₹100", "₹100 - ₹200", "₹200+"],
  };

  const toggleDropdown = (dropdown) => {
    setOpenDropdown((prev) => (prev === dropdown ? null : dropdown));
  };

  const handleCheckboxChange = (category, value) => {
    setSelectedFilters((prev) => {
      const alreadySelected = prev[category].includes(value);
      return {
        ...prev,
        [category]: alreadySelected
          ? prev[category].filter((item) => item !== value)
          : [...prev[category], value],
      };
    });
  };

  const clearAll = () => {
    setSelectedFilters({
      room: [],
      productUse: [],
      categories: [],
      finish: [],
      material: [],
      size: [],
      color: [],
      priceRange: [],
    });
    setOpenDropdown(null);
  };

  const renderButtonLabel = (label, key) => {
    const count = selectedFilters[key].length;
    return count > 0 ? `${label} (${count})` : label;
  };

  const renderDropdownBlock = (key, label, extraClass = "") => (
    <div className="custom-dropdown" key={key}>
      <button
        className={`dropdown-btn ${openDropdown === key ? "active" : ""}`}
        onClick={() => toggleDropdown(key)}
        type="button"
      >
        {renderButtonLabel(label, key)}
        <span className="arrow">{openDropdown === key ? "▲" : "▼"}</span>
      </button>

      {openDropdown === key && (
        <div className={`dropdown-menu ${extraClass}`}>
          {options[key].map((item) => (
            <label key={item} className="dropdown-item">
              <input
                type="checkbox"
                checked={selectedFilters[key].includes(item)}
                onChange={() => handleCheckboxChange(key, item)}
              />
              {item}
            </label>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="filter-container">
      <label className="name">Filters</label>

      {renderDropdownBlock("room", "Room")}
      {renderDropdownBlock("productUse", "Product Use")}
      {renderDropdownBlock("categories", "Categories")}
      {renderDropdownBlock("finish", "Finish")}
      {renderDropdownBlock("material", "Material Type", "dropdown-down")}
      {renderDropdownBlock("size", "Filter Size")}
      {renderDropdownBlock("color", "Color")}
      {renderDropdownBlock("priceRange", "Price Range")}

      <button className="clear-btn" onClick={clearAll}>
        Clear All
      </button>
    </div>
  );
};

export default Filter;
