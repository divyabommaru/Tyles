import React from "react";
import "../Style/CartPage.css";

const CartPage = () => {
  // For now, use dummy data instead of context
  const cart = [
    { id: 1, name: "CREAM STONART NATURAL STONE WALL CLADDING CODE34189 (4X6 FEET, MATT) Tile", price: 190, image: "../assets/pages/products/model1.jpg" },
    { id: 2, name: "Wooden Tile", price: 592, image: "https://via.placeholder.com/80" }
  ];

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty!</p>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div>
                <h4>{item.name}</h4>
                <p>₹{item.price}</p>
              </div>
              <button>Remove</button>
            </div>
          ))}
          <div className="cart-summary">Total: ₹{total}</div>
        </>
      )}
    </div>
  );
};

export default CartPage;
