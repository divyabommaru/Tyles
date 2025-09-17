import React, { useState } from "react";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import { Fancybox } from "@fancyapps/ui";
import { useEffect } from "react";
import "../Style/SingleProductPage.css";

// ✅ Import images
import model1 from "../assets/pages/products/model1.jpg";
import thumb1 from "../assets/pages/products/1.webp";
import thumb2 from "../assets/pages/products/2.webp";
import thumb3 from "../assets/pages/products/3.webp";
import thumb4 from "../assets/pages/products/4.webp";
import thumb5 from "../assets/pages/products/5.png";

// Similar products
import similar1 from "../assets/pages/products/similar1.png";
import similar2 from "../assets/pages/products/similar2.png";
import similar3 from "../assets/pages/products/similar3.webp";

const SingleProductPage = () => {
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [mainImage, setMainImage] = useState(model1);

  const unitPrice = 190;

  const handleIncrease = () => setQty((prev) => prev + 1);
  const handleDecrease = () => setQty((prev) => (prev > 1 ? prev - 1 : 1));
useEffect(() => {
  // ✅ Initialize Fancybox on elements with data-fancybox="gallery"
  Fancybox.bind("[data-fancybox='gallery']", {
    Thumbs: true,
    Toolbar: true,
  });

  // ✅ Cleanup when component unmounts
  return () => {
    Fancybox.destroy();
  };
}, []);

  return (
    <div className="single-product-wrapper">
      {/* Breadcrumb */}
      <ul className="breadcrumb">
        <li><a href="/">Home</a></li>
        <li><a href="/tiles">Tiles</a></li>
        <li className="active">Floor Tiles</li>
      </ul>

      {/* ✅ Product Section */}
      <div className="product-section">
        {/* LEFT SIDE */}
        <div className="product-left">
          <div className="main-image-wrapper">
  <a href={mainImage} data-fancybox="gallery">
    <img src={mainImage} alt="Main Product" className="main-image" />
  </a>
</div>

<div className="thumbnail-row">
  {[thumb1, thumb2, thumb3, thumb4, thumb5].map((thumb, idx) => (
    <a href={thumb} data-fancybox="gallery" key={idx}>
      <img
        src={thumb}
        alt={`Thumbnail ${idx + 1}`}
        className={`thumbnail ${mainImage === thumb ? "active" : ""}`}
        onClick={() => setMainImage(thumb)}
      />
    </a>
  ))}
</div>
          {/* Quantity Box */}
          <div className="quantity-box">
            <h4>Select quantity</h4>
            <p>Select number of set</p>

            <div className="quantity-selector">
              <button onClick={handleDecrease} disabled={qty <= 1}>-</button>
              <input type="number" readOnly value={qty} />
              <button onClick={handleIncrease}>+</button>
            </div>

            <h3 className="total-amount">
              ₹{(unitPrice * qty).toLocaleString("en-IN")}.00
            </h3>

            <div className="action-buttons">
              <button className="wishlist-btn">Add to Wishlist</button>
              <button className="cart-btn">Add to Cart</button>
            </div>
          </div>
        </div>
       {/* RIGHT SIDE */}
        <div className="product-right">
          <h1>CREAM STONART NATURAL STONE WALL CLADDING CODE34189 (4X6 FEET, MATT)</h1>
          <p className="sku">SKU: MYT-W-4x6ft-Code34189</p>
          <h2 className="price">₹109 / Set</h2>

          {/* Specs Table */}
          <div className="product-specs">
            <div><b>Tile Size:</b> 600x1200mm</div>
            <div><b>Thickness:</b> 25mm</div>
            <div><b>Coverage/Box:</b> 24 sq.ft</div>
            <div><b>Tile Use:</b> Wall</div>
            <div><b>No. of pcs/box:</b> 24</div>
            <div><b>Color:</b> Cream</div>
            <div><b>Availability:</b> In Stock</div>
            <div><b>UOM:</b> Set</div>
          </div>
          {/* Features */}
          <div className="product-features">
            <h3>PRODUCT FEATURES</h3>
            <ul>
              <li>Natural Stone Cladding</li>
              <li>24 Pcs in Set (12 Plain, 12 Decor)</li>
              <li>Loose pieces are Available</li>
              <li>For Plain - ₹600/Pc</li>
              <li>For Decor - ₹2800/Pc</li>
              <li>Thickness 25mm</li>
              <li>Stone Finish</li>
              <li>Wall Use Only</li>
              <li>Best for Interior Wall Use</li>
              <li>Best for Residential & Commercial Use</li>
              <li>Top Quality Workmanship</li>
              <li>Special Packaging</li>
              <li>Prices Inclusive of GST</li>
              <li>No Returns, No Exchange</li>
            </ul>
          </div>
        </div>
      </div>
      {/* ✅ Tabs Section */}
      <div className="product-tabs">
        <ul className="tabs">
          <li className={activeTab === "description" ? "active" : ""} onClick={() => setActiveTab("description")}>Description</li>
          <li className={activeTab === "applications" ? "active" : ""} onClick={() => setActiveTab("applications")}>Applications</li>
          <li className={activeTab === "maintenance" ? "active" : ""} onClick={() => setActiveTab("maintenance")}>Maintenance</li>
        </ul>

        <div className="tab-content">
          {activeTab === "description" && (
            <div className="tab-pane">
              <p>
                Natural Stone Cladding adds timeless beauty and durability to any surface. Made from authentic stone slabs, it enhances walls with rich textures and natural color variations.
              </p>
            </div>
          )}

          {activeTab === "applications" && (
            <div className="tab-pane">
              <table className="datasheet">
                <thead>
                  <tr><th colSpan="2">Applications</th></tr>
                </thead>
                <tbody>
                  <tr><td>Walls</td><td>Interior & Exterior</td></tr>
                  <tr><td>Facades</td><td>Residential & Commercial</td></tr>
                  <tr><td>Fireplaces</td><td>Living Rooms</td></tr>
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "maintenance" && (
            <div className="tab-pane">
              <p>
                1) Use vacuum/brush for cleaning.<br />
                2) Wet look and stain-proof sealer is recommended.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ✅ Similar Products */}
      <div className="similar-products">
        <h2>Similar Products</h2>
        <div className="similar-grid">
          {[{img: similar1, title: "Grey Stone Wall Cladding", price: "₹120 / Set"},
            {img: similar2, title: "Beige Marble Finish Tile", price: "₹150 / Set"},
            {img: similar3, title: "Natural Rock Cladding", price: "₹180 / Set"}]
            .map((item, i) => (
              <div className="similar-card" key={i}>
                <img src={item.img} alt={item.title} />
                <div className="info">
                  <h3>{item.title}</h3>
                  <p className="price">{item.price}</p>
                  <button>Add to Cart</button>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};


export default SingleProductPage;
