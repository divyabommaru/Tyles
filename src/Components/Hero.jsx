import React, { useState, useEffect } from "react";
import "../Style/Hero.css";

const images = [
  "https://picsum.photos/id/1018/1200/500",
  "https://picsum.photos/id/1015/1200/500",
  "https://picsum.photos/id/1016/1200/500"
];

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="slider">
      <img src={images[index]} alt="slide" />
      <div className="overlay">
        <h1>
          TONES OF <span className="highlight">SHOP S</span> DESIGNED
        </h1>
        <p>Lorem ipsum dolor sit amet consectetur diam adipiscing elit euismod ut laoreet dolore.</p>
        <button className="btn">Shop Now</button>
      </div>
    </div>
  );
};

export default Hero;