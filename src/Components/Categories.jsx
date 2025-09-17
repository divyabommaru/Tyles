import React from "react";
import { Link } from "react-router-dom";
import "../Style/categories.css";
import vitrifiedImg from "../assets/pages/products/living-room-tiles.jpg";
import kitchenImg from "../assets/pages/products/kitchen.jpg";
import bathroomImg from "../assets/pages/products/brick.jpg";
import stoneImg from "../assets/pages/products/stone.jpg";
import brickImg from "../assets/pages/products/brick.jpg";

const categories = [
  { id: 1, name: "Vitrified Tiles", image: vitrifiedImg, path: "vitrified" },
  { id: 2, name: "Kitchen Tiles", image: kitchenImg, path: "kitchen" },
  { id: 3, name: "Bathroom Tiles", image: bathroomImg, path: "bathroom" },
  { id: 4, name: "Stone Cladding", image: stoneImg, path: "stone" },
  { id: 5, name: "Brick Cladding", image: brickImg, path: "brick" },
];

const Categories = () => {
  return (
    <section className="categories">
      <h2 className="main-heading">
        BUY TILES ONLINE: <span>TRANSFORM YOUR SPACE WITH STYLE</span>
      </h2>
      <h3 className="sub-heading">CATEGORIES TO BAG</h3>

      <div className="info-box">
        <p>
          We have what you are looking for!! Offering the largest tile
          collection in all the categories, colours, textures, finish and sizes.
        </p>
        <p>
          Tons of designs and styles sourced across globe to give your wall and
          floor a modern touch. We just don’t sell tiles, we sell experience.
        </p>
      </div>

      <div className="categories-grid">
        {categories.map((cat) => (
          <Link key={cat.id} to={`/tiles/${cat.path}`} className="category-card">
            <img src={cat.image} alt={cat.name} />
            <div className="category-name">{cat.name}</div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Categories;
