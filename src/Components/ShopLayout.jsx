import React, { useRef } from "react";
import "../Style/ShopLayout.css";
import { Link } from "react-router-dom";
const ShopLayout = () => {
  const products = [
    { id: 1, img: "/assets/pages/products/model1.jpg", title: "600x1200mm | CREAM STONART NATURAL STONE WALL CLADDING", price: "₹109", unit: "/Sq.Ft", sticker: "new" },
    { id: 2, img: "/assets/pages/products/model2.jpg", title: "600x1200mm | Sugar", price: "₹109", unit: "/Sq.Ft" },
    { id: 3, img: "/assets/pages/products/model3.jpg", title: "600x1200mm | Sugar", price: "₹109", unit: "/Sq.Ft", sticker: "sale" },
    { id: 4, img: "/assets/pages/products/model4.jpg", title: "600x1200mm | Sugar", price: "₹109", unit: "/Sq.Ft" },
    { id: 5, img: "/assets/pages/products/model5.jpeg", title: "600x1200mm | Sugar", price: "₹109", unit: "/Sq.Ft" },
  ];
  

  const carouselRef = useRef(null);

  const scrollLeft = () => {
    carouselRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    carouselRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div className="shop-layout">
      {/* Sidebar */}
      <aside className="sidebar">
  <ul className="sidebar-menu">
    <li><a href="#">View All Tiles</a></li>

    <li>
      <details>
        <summary>Tiles By Space</summary>
        <ul>
          <li><a href="#">Floor Tiles</a></li>
          <li><a href="#">Wall Tiles</a></li>
        </ul>
      </details>
    </li>

    <li>
      <details>
        <summary>Tiles By Area</summary>
        <ul>
          <li><a href="#">Bathroom Tiles</a></li>
          <li><a href="#">Kitchen Tiles</a></li>
          <li><a href="#">Living Room Tiles</a></li>
          <li><a href="#">Outdoor Tiles</a></li>
          <li><a href="#">Parking Tiles</a></li>
          <li><a href="#">Bedroom Tiles</a></li>
          <li><a href="#">Elevation Tiles</a></li>
          <li><a href="#">Balcony Tiles</a></li>
          <li><a href="#">Pool Room Tiles</a></li>
        </ul>
      </details>
    </li>

    <li>
      <details>
        <summary>Tiles By Size</summary>
        <ul>
          <li><a href="#">1x1 Tiles</a></li>
          <li><a href="#">2x2 Tiles</a></li>
          <li><a href="#">4x4 Tiles</a></li>
          <li><a href="#">300x450 mm Tiles</a></li>
          <li><a href="#">600x600 mm Tiles</a></li>
          <li><a href="#">1200x600 mm Tiles</a></li>
          <li><a href="#">300x900 mm Tiles</a></li>
          <li><a href="#">300x1200 mm Tiles</a></li>
          <li><a href="#">400x400 mm Tiles</a></li>
          <li><a href="#">600x1200 mm Tiles</a></li>
          <li><a href="#">800x1600 mm Tiles</a></li>
          <li><a href="#">800x3000 mm Tiles</a></li>
        </ul>
      </details>
    </li>

    <li>
      <details>
        <summary>Tiles By Design</summary>
        <ul>
          <li><a href="#">3D Tiles</a></li>
          <li><a href="#">Wooden Tiles</a></li>
          <li><a href="#">Marble Tiles</a></li>
          <li><a href="#">Mosaic Tiles</a></li>
          <li><a href="#">Granite Tiles</a></li>
          <li><a href="#">Stone Tiles</a></li>
          <li><a href="#">Pattern Tiles</a></li>
        </ul>
      </details>
    </li>

    <li>
      <details>
        <summary>Tiles By Type</summary>
        <ul>
          <li><a href="#">Vitrified Tiles</a></li>
          <li><a href="#">Ceramic Tiles</a></li>
          <li><a href="#">Porcelain Tiles</a></li>
          <li><a href="#">Designer Tiles</a></li>
          <li><a href="#">Digital Tiles</a></li>
          <li><a href="#">Double Charge Vitrified Tiles</a></li>
          <li><a href="#">Glazed Tiles</a></li>
        </ul>
      </details>
    </li>

    <li>
      <details>
        <summary>Tiles By Color</summary>
        <ul>
          <li><a href="#">White Tiles</a></li>
          <li><a href="#">Black Tiles</a></li>
          <li><a href="#">Brown Tiles</a></li>
          <li><a href="#">Beige Tiles</a></li>
          <li><a href="#">Blue Tiles</a></li>
          <li><a href="#">Red Tiles</a></li>
          <li><a href="#">Grey Tiles</a></li>
        </ul>
      </details>
    </li>

    <li>
      <details>
        <summary>Tiles By Finish</summary>
        <ul>
          <li><a href="#">Glossy Tiles</a></li>
          <li><a href="#">Polished Tiles</a></li>
          <li><a href="#">Matt Tiles</a></li>
          <li><a href="#">Carving Tiles</a></li>
          <li><a href="#">Satin Tiles</a></li>
          <li><a href="#">Hi-Gloss Tiles</a></li>
        </ul>
      </details>
    </li>

    <li>
      <details>
        <summary>Imported Tile Collection</summary>
        <ul>
          <li><a href="#">Imported Tiles</a></li>
          <li><a href="#">Italian Tiles</a></li>
          <li><a href="#">Spanish Tiles</a></li>
        </ul>
      </details>
    </li>
  </ul>
</aside>

      {/* Content */}
      <main className="content">
        <h2>Trending Choices</h2>

        {/* Carousel with arrows */}
        <div className="carousel-wrapper">
          <button className="scroll-btn left" onClick={scrollLeft}>
            &#8592;
          </button>

          <div className="product-carousel scrollable" ref={carouselRef}>
            {products.map((p) => (
              <div className="product-item" key={p.id}>
                <div className="pi-img-wrapper">
                  <img src={p.img} alt={p.title} />
                  <div className="pi-actions">
                    <button>Zoom</button>
                    <Link to={`/product/${p.id}`}>
                <button>View</button>
              </Link>
                  </div>
                </div>
                <h3>{p.title}</h3>
                <div className="price">
                  {p.price} <span>{p.unit}</span>
                </div>
                <button className="btn-cart">Add to cart</button>
                {p.sticker && <div className={`sticker sticker-${p.sticker}`}>{p.sticker}</div>}
              </div>
            ))}
          </div>

          <button className="scroll-btn right" onClick={scrollRight}>
            &#8594;
          </button>
        </div>
      </main>
    </div>
  );
};

export default ShopLayout;
