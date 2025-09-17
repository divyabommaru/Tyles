import React from "react";
import "../Style/NewArrivals.css";
import image1 from "../assets/pages/products/images1.jpg";
import image2 from "../assets/pages/products/images2.jpg";
import image3 from "../assets/pages/products/images3.jpg";
import image4 from "../assets/pages/products/images4.jpg";
import image5 from "../assets/pages/products/image5.jpg";

const products = [
  { id: 1, name: "Matte Grey Porcelain", size: "600x600 mm", image: image1 },
  { id: 2, name: "Marble White Glazed", size: "800x800 mm", image: image2 },
  { id: 3, name: "Natural Stone Beige", size: "300x600 mm", image: image3 },
  { id: 4, name: "Black Slate Finish", size: "600x1200 mm", image: image4 },
  { id: 5, name: "Black Slate Finish", size: "600x1200 mm", image: image5 },
];

const NewArrivals = () => {
  return (
    <section className="new-arrivals">
      <div className="container">
        <h2 className="section-title">NEW ARRIVALS</h2>
        <p className="section-description">
          Discover the latest additions to our collection – handpicked for
          quality and style. Shop our new arrivals and stay ahead of the trends.
        </p>

        <div className="product-list">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <h4 className="product-name">{product.name}</h4>
              <p className="product-size">{product.size}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;