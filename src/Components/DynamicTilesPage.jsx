import React, { useState } from "react";
import "../Style/dynamic.css";

const categories = {
  vitrified: {
    faqs: [
      { q: "What are vitrified tiles?", a: "They are durable, low-porosity tiles suitable for all spaces." },
      { q: "Are vitrified tiles water-resistant?", a: "Yes, they have very low water absorption." },
      { q: "Which is better, porcelain or vitrified tiles?", a: "Vitrified is more durable for heavy traffic areas." },
      { q: "Are vitrified tiles water-resistant?", a: "Yes, they absorb less than 0.5% water." },
      { q: "Can vitrified tiles be used outdoors?", a: "Yes, especially anti-skid vitrified tiles." },
      { q: "Are vitrified tiles scratch resistant?", a: "Yes, they are highly scratch resistant." },
      { q: "How to clean vitrified tiles?", a: "Use mild detergent and water for cleaning." },
      { q: "Are vitrified tiles suitable for living rooms?", a: "Yes, they are stylish and durable." },
      { q: "Do vitrified tiles require polishing?", a: "No, they come with pre-polished surfaces." },
      { q: "Are vitrified tiles costlier than ceramic?", a: "Yes, but they last longer." },
      { q: "Can vitrified tiles be laid without grout?", a: "It’s recommended to keep a small gap for grouting." },
      { q: "Do vitrified tiles fade in sunlight?", a: "No, they are UV resistant." },
      { q: "What sizes do vitrified tiles come in?", a: "They are available in 2x2, 4x2, and larger formats." },
    ],
  },
  floor: {
    faqs: [
      { q: "Which tiles are best for flooring?", a: "Vitrified and ceramic tiles are common choices." },
      { q: "Are floor tiles slippery?", a: "Anti-skid options are available for safety." },
      { q: "Are large format tiles good for floors?", a: "Yes, they make rooms look spacious." },
      { q: "How durable are floor tiles?", a: "They can last over 15 years with proper care." },
      { q: "Can floor tiles be used on walls?", a: "Yes, but wall tiles cannot always be used on floors." },
      { q: "What thickness are floor tiles?", a: "Usually 8–12mm." },
      { q: "Which is better: glossy or matte floor tiles?", a: "Glossy for looks, matte for safety." },
      { q: "Do floor tiles crack easily?", a: "No, unless there is poor installation." },
      { q: "Can floor tiles handle heavy furniture?", a: "Yes, they are designed for weight-bearing." },
      { q: "How to maintain floor tiles?", a: "Regular sweeping & mopping." },
      { q: "Are floor tiles eco-friendly?", a: "Yes, most are made from natural materials." },
      { q: "Do floor tiles fade?", a: "No, they maintain color for years." },
      { q: "Which tiles are budget friendly?", a: "Ceramic and porcelain tiles are affordable." },
    ],
  },
  wall: {
    faqs: [
      { q: "Can wall tiles be used on floors?", a: "Not recommended as wall tiles are thinner." },
      { q: "Are wall tiles easy to clean?", a: "Yes, most wall tiles are stain-resistant." },
      { q: "Are 3D wall tiles available?", a: "Yes, in ceramic and PVC options." },
      { q: "Do wall tiles protect against dampness?", a: "Yes, they add a protective layer." },
      { q: "What size wall tiles are popular?", a: "12x18 and 12x24 inches are common." },
      { q: "Can floor tiles be used as wall tiles?", a: "Yes, if lighter in weight." },
      { q: "Do wall tiles need sealing?", a: "No, ceramic & vitrified don’t require sealing." },
      { q: "Can wall tiles be painted?", a: "Yes, with tile paint." },
      { q: "Do wall tiles crack?", a: "Only with strong impact." },
      { q: "Are wall tiles waterproof?", a: "Yes, ideal for bathrooms." },
      { q: "Can wall tiles increase resale value?", a: "Yes, they enhance aesthetics." },
      { q: "Are wall tiles good for exteriors?", a: "Special outdoor wall tiles are available." },
      { q: "Are wall tiles cheaper than paint?", a: "Long-term, yes because they last longer." },
    ],
  },
  // ... keep bathroom, kitchen, outdoor, parking, living the same
};

function DynamicTilesPage() {
  const [selectedCategory, setSelectedCategory] = useState("vitrified");
  const [activeFAQ, setActiveFAQ] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  return (
    <div className="tiles-page">
      <div className="tiles-grid">
        {/* Mobile Toggle Button */}
        <button
          className="filter-toggle-btn"
          onClick={() => setShowFilters(!showFilters)}
        >
          {showFilters ? "Hide Categories" : "Show Categories"}
        </button>

        {/* Left Side - Filters */}
        <div className={`filters ${showFilters ? "active" : ""}`}>
          <h3>Tile Categories</h3>
          <div className="category-tabs">
            {Object.keys(categories).map((cat) => (
              <button
                key={cat}
                className={selectedCategory === cat ? "active" : ""}
                onClick={() => {
                  setSelectedCategory(cat);
                  setActiveFAQ(null);
                  setShowFilters(false); // auto-close on mobile
                }}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)} Tiles
              </button>
            ))}
          </div>
        </div>

        {/* Right Side - FAQ */}
        <div className="content">
          <div className="faq-section">
            <h2>
              FAQs -{" "}
              {selectedCategory.charAt(0).toUpperCase() +
                selectedCategory.slice(1)}{" "}
              Tiles
            </h2>
            <div className="faq-list">
              {categories[selectedCategory].faqs.map((faq, i) => (
                <div
                  key={i}
                  className={`faq-item ${activeFAQ === i ? "active" : ""}`}
                >
                  <div
                    className="faq-question"
                    onClick={() => toggleFAQ(i)}
                  >
                    <span>{faq.q}</span>
                    <span>{activeFAQ === i ? "−" : "+"}</span>
                  </div>
                  {activeFAQ === i && (
                    <div className="faq-answer">{faq.a}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DynamicTilesPage;
