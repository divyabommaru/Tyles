import React from "react";
import "../Style/Gallery.css";

// Import images
import gallery1 from "../assets/gallery/gallery1.jpg";
import gallery2 from "../assets/gallery/gallery2.jpg";
import gallery3 from "../assets/gallery/gallery3.jpg";
import gallery4 from "../assets/gallery/gallery4.jpg";
import gallery5 from "../assets/gallery/gallery5.jpg";
import gallery6 from "../assets/gallery/gallery6.jpg";

const images = [gallery1, gallery2, gallery3, gallery4, gallery5, gallery6];

const Gallery = () => {
  return (
    <section className="gallery-section">
      <div className="container">
        {/* Title with horizontal lines */}
        <div className="section-header">
          <span className="line"></span>
          <h2 className="section-title">BROWSE OUR GALLERY</h2>
          <span className="line"></span>
        </div>

        <p className="section-description">
          Every space has a story!! Get inspired from thousands of Designs...
        </p>

        {/* Gallery grid */}
        <div className="gallery-grid">
          {images.map((img, index) => (
            <div className={`gallery-item item-${index + 1}`} key={index}>
  <img src={img} alt={`Gallery ${index + 1}`} />
</div>

          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;