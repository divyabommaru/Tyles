import React from "react";
import "../Style/FeaturedProducts.css";

// Import product images
import prod1 from "../assets/pages/products/prod1.jpg";
import prod2 from "../assets/pages/products/prod2.jpg";
import prod3 from "../assets/pages/products/prod3.jpg";
import prod4 from "../assets/pages/products/prod4.jpg";

const products = [
  { id: 1, image: prod1, title: "600x1200mm | Rustic", price: "₹109 / Sq.Ft", tag: "SALE" },
  { id: 2, image: prod2, title: "600x1200mm | Glossy", price: "₹109 / Sq.Ft", tag: "" },
  { id: 3, image: prod3, title: "600x1200mm | Sugar", price: "₹109 / Sq.Ft", tag: "NEW" },
  { id: 4, image: prod4, title: "600x1200mm | Glossy", price: "₹109 / Sq.Ft", tag: "" },
  { id: 5, image: prod1, title: "600x1200mm | Sugar", price: "₹109 / Sq.Ft", tag: "SALE" },
  { id: 6, image: prod2, title: "600x1200mm | Glossy", price: "₹109 / Sq.Ft", tag: "" },
  { id: 7, image: prod3, title: "600x1200mm | Sugar", price: "₹109 / Sq.Ft", tag: "NEW" },
  { id: 8, image: prod4, title: "600x1200mm | Rustic", price: "₹109 / Sq.Ft", tag: "" },
];

const FeaturedProducts = () => {
  return (
    <section className="featured-products">
      <div className="container">
        <h2 className="section-title">Featured Products</h2>
        <div className="products-grid">
          {products.map((item) => (
            <div key={item.id} className="product-card">
{item.tag && <span className={`tag ${item.tag.toLowerCase()}`}>{item.tag}</span>}
              <img src={item.image} alt={item.title} className="product-img" />
              <div className="product-info">
                <h4>{item.title}</h4>
                <p className="price">{item.price}</p>
                <button className="add-btn">ADD TO CART</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;