import React from "react";

const Cart = ({ cartItems, handleRemoveFromCart }) => {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr" }}>
      {cartItems.map((item) => (
        <div key={item.id}>
          <img src={item.images[1]} width="100px" alt="" />
          <button onClick={() => handleRemoveFromCart(item.id)}>X</button>
        </div>
      ))}
    </div>
  );
};

export default Cart;
