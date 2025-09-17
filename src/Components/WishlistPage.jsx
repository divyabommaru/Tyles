import React, { useState } from "react";
import "../Style/WishlistPage.css"; // optional css file

const WishlistPage = () => {
  // ✅ Use state so wishlist can be updated dynamically
  const [wishlist, setWishlist] = useState([
    {
      id: 1,
      title: "Grey Stone Wall Cladding",
      price: 120,
      image: "/assets/pages/products/similar1.png",
    },
    {
      id: 2,
      title: "Beige Marble Finish Tile",
      price: 150,
      image: "/assets/pages/products/similar2.png",
    },
  ]);

  // ✅ Remove item by id
  const removeFromWishlist = (id) => {
    setWishlist(wishlist.filter((item) => item.id !== id));
  };

  return (
    <div className="wishlist-page">
      <h2>Your Wishlist</h2>
      {wishlist.length === 0 ? (
        <p>No items in wishlist</p>
      ) : (
        <ul>
          {wishlist.map((item) => (
            <li key={item.id} className="wishlist-item">
              <img src={item.image} alt={item.title} width="80" />
              <span>{item.title}</span>
              <span>₹{item.price}</span>
              <button onClick={() => removeFromWishlist(item.id)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default WishlistPage;
