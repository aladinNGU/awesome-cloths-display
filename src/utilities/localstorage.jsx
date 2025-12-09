// 🎯 GET CART FROM LOCAL STORAGE
// This function retrieves the shopping cart data from browser's local storage
const getCartFromLocalStorage = () => {
  // Try to get the cart data from localStorage using the key "cart"
  const storedCartString = localStorage.getItem("cart");

  // Check if cart data actually exists in localStorage
  if (storedCartString) {
    // Convert the string back to JavaScript array/object (parse JSON)
    const storedCart = JSON.parse(storedCartString);
    return storedCart; // Return the actual cart data
  } else {
    // If no cart exists yet, return an empty array to start fresh
    return [];
  }
};

// 💾 SAVE CART TO LOCAL STORAGE
// This function saves the current cart to browser's local storage
const saveCartToLocalStorage = (cart) => {
  // Convert the cart array/object to a string (stringify) for storage
  const cartStringified = JSON.stringify(cart);

  // Save the stringified cart to localStorage with key "cart"
  localStorage.setItem("cart", cartStringified);
};

// 🛒 ADD ITEM TO CART IN LOCAL STORAGE
// This function adds a new product ID to the cart in localStorage
const addItemToCartLocalStorage = (id) => {
  // Step 1: Get current cart from localStorage
  const cart = getCartFromLocalStorage();

  // Step 2: Create new cart by spreading existing items and adding new ID
  const newCart = [...cart, id];

  // Step 3: Save the updated cart back to localStorage
  saveCartToLocalStorage(newCart);
};

const removingFromLocalStorage = (id) => {
  const storedCart = getCartFromLocalStorage();
  const remainingCart = storedCart.filter((storedId) => storedId !== id);
  saveCartToLocalStorage(remainingCart);
};

// 📤 EXPORT FUNCTIONS FOR USE IN OTHER FILES
export {
  getCartFromLocalStorage as getStoreCart,
  addItemToCartLocalStorage as addToStoredCart,
  removingFromLocalStorage as removeFromCart,
};
