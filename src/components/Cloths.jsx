import React, { use, useEffect, useState } from "react";
import Cloth from "./Cloth";
import {
  addToStoredCart,
  getStoreCart,
  removeFromCart,
} from "../utilities/localstorage";
import Cart from "./Cart/Cart";

const Cloths = ({ clothsPromise }) => {
  // 🔹 STEP 1: Declare state for cart items
  const [cartItems, setCartItems] = useState([]);
  // data loading
  const cloths = use(clothsPromise);

  //useEffect
  useEffect(() => {
    const storedCartIds = getStoreCart();
    // console.log(storedCartIds, cloths);

    const storedCart = [];
    for (const id of storedCartIds) {
      //   console.log(id);
      const cartCloths = cloths.find((cloth) => cloth.id === id);
      if (cartCloths) {
        storedCart.push(cartCloths);
      }
    }
    // console.log("stored cart", storedCart);
    setCartItems(storedCart);
  }, [cloths]);

  // 🔹 STEP 2: Create event handler for adding items to cart
  const handleAddToCart = (newItem) => {
    // console.log("Cloth will be added to the cart", cloth);
    // 🔹 STEP 6: Create new cart array
    const updatedCart = [...cartItems, newItem];
    // 🔹 STEP 7: Set updated cart to state
    setCartItems(updatedCart);
    // Save the cloth id in the storage
    addToStoredCart(newItem.id);
  };

  // Remove item from cart
  const handleRemoveFromCart = (id) => {
    console.log("remove item from the cart", id);
    const remainingCart = cartItems.filter((cartItem) => cartItem.id !== id);
    setCartItems(remainingCart);
    removeFromCart(id);
  };

  const clothsStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "30px",
  };
  return (
    <div>
      <h3>Total Cloths: {cloths.length}</h3>
      {/* 🔹 STEP 8: Display number of cart elements */}
      <h3>Added to Cart: {cartItems.length}</h3>
      <Cart
        cartItems={cartItems}
        handleRemoveFromCart={handleRemoveFromCart}
      ></Cart>
      <div style={clothsStyle}>
        {cloths.map((cloth) => (
          // 🔹 STEP 3: Pass event handler to child component
          <Cloth cloth={cloth} handleAddToCart={handleAddToCart}></Cloth>
        ))}
      </div>
    </div>
  );
};

export default Cloths;
