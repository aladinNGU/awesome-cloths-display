import React from "react";

// 🔹 STEP 4: Receive event handler as props
const Cloth = ({ cloth, handleAddToCart }) => {
  //   const randomImage =
  //     cloth.images[Math.floor(Math.random() * cloth.images.length)];

  return (
    <div
      style={{
        border: "2px solid orange",
        padding: "10px",
        borderRadius: "15px",
      }}
    >
      <h4>Cloth Name: {cloth.name}</h4>
      <img src={cloth.images[0]} width="250px" alt="" /> <br />
      {/* 🔹 STEP 5: Bind event handler to button with parameters */}
      <button onClick={() => handleAddToCart(cloth)}>Buy Now</button>
    </div>
  );
};

export default Cloth;
