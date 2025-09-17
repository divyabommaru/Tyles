import React, { useState } from "react";
import "../Style/ColorSection.css";

const colors = [
  { id: 1, name: "Teal", hex: "#008080" },
  { id: 2, name: "Gold and Black", gradient: "linear-gradient(to bottom right, #FFD700 50%, #000 50%)" },
  { id: 3, name: "Checkered", pattern: "url(https://via.placeholder.com/50/000000/FFFFFF?text=X)" },
  { id: 4, name: "Brown", hex: "#654321" },
  { id: 5, name: "Metallic Gold", gradient: "linear-gradient(135deg, #a87d25 0%, #d4af37 50%, #a87d25 100%)" },
  { id: 6, name: "Silver", hex: "#C0C0C0" },
  { id: 7, name: "Pink", hex: "#FFC0CB" },
  { id: 8, name: "Terracotta", hex: "#E2725B" },
  { id: 9, name: "Half Gold", gradient: "linear-gradient(to right, #FFD700 50%, #fff 50%)" },
  { id: 10, name: "White", hex: "#fff" },
  { id: 11, name: "Beige", hex: "#D2B48C" },
  { id: 12, name: "Black", hex: "#000" },
  { id: 13, name: "Blue", hex: "#007BFF" },
  { id: 14, name: "Cream", hex: "#FFFDD0" },
  { id: 15, name: "Forest Green", hex: "#228B22" },
  { id: 16, name: "Off-White", hex: "#F5F5DC" },
  { id: 17, name: "Orange", hex: "#FF4500" },
  { id: 18, name: "Blue and White", gradient: "linear-gradient(to right, #0000FF 50%, #fff 50%)" },
  { id: 19, name: "Grey Texture", pattern: "url(https://via.placeholder.com/50/808080/FFFFFF?text=T)" },
  { id: 20, name: "Yellow", hex: "#FFD700" },
];

function ColorSection() {
  const [selectedColor, setSelectedColor] = useState(null);

  const handleColorClick = (color) => {
    console.log(`Color clicked: ${color.name}`);
    setSelectedColor(color.id);
  };

  return (
    <section className="color-section-container">
      <h2 className="color-section-heading">Browse By Colors</h2>
      <div className="color-swatches-grid">
        {colors.map((color) => (
          <div
            key={color.id}
            className={`color-swatch-circle ${selectedColor === color.id ? "selected" : ""}`}
            style={{
              backgroundColor: color.hex || "transparent",
              backgroundImage: color.gradient || color.pattern || "none",
            }}
            title={color.name}
            onClick={() => handleColorClick(color)}
          ></div>
        ))}
      </div>
    </section>
  );
}

export default ColorSection;
