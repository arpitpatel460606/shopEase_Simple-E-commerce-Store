
// =====================================
// ShopEase - Shopping Cart Functionality
// =====================================

// Cart stores products and their quantities
let cart = [];


// Load saved cart from localStorage
try {
  const savedCart = localStorage.getItem("shopease-cart");
  cart = savedCart ? JSON.parse(savedCart) : [];

  if (!Array.isArray(cart)) {
    cart = [];
  }
} catch (error) {
  cart = [];
}


// Get HTML elements
const cartBtn = document.getElementById("cartBtn");
const cartSection = document.getElementById("cartSection");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const closeCartBtn = document.getElementById("closeCartBtn");
const clearCartBtn = document.getElementById("clearCartBtn");


// Format price in Indian Rupees
function formatPrice(price) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(price);
}


// Save cart in browser storage
function saveCart() {
  localStorage.setItem("shopease-cart", JSON.stringify(cart));
}


// Update cart count and total
function updateCart() {

  // Calculate total number of products
  const totalItems = cart.reduce(
    (total, product) => total + product.quantity,
    0
  );

  // Calculate total price
  const totalPrice = cart.reduce(
    (total, product) => total + product.price * product.quantity,
    0
  );

  // Update navbar cart count
  cartBtn.innerText = `Cart (${totalItems})`;

  // Update total price
  cartTotal.innerText = formatPrice(totalPrice);

  // Display cart products
  displayCart();

  // Save cart
  saveCart();
}


// Add product to cart
function addToCart(name, price) {

  // Check whether product already exists
  const existingProduct = cart.find(
    product => product.name === name
  );

  if (existingProduct) {

    // Increase quantity
    existingProduct.quantity++;

  } else {

    // Add new product
    cart.push({
      name: name,
      price: price,
      quantity: 1
    });
  }

  updateCart();

  // Show confirmation
  alert(`${name} added to cart successfully!`);
}


// Display products inside cart
function displayCart() {

  // Clear previous content
  cartItems.innerHTML = "";

  // Check if cart is empty
  if (cart.length === 0) {

    const emptyMessage = document.createElement("p");
    emptyMessage.className = "text-center text-slate-500 py-6";
    emptyMessage.textContent = "Your cart is empty. Start shopping!";

    cartItems.appendChild(emptyMessage);
    return;
  }

  // Display every product
  cart.forEach(product => {

    const item = document.createElement("div");

    item.className =
      "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 pb-4";

    const details = document.createElement("div");

    const name = document.createElement("h3");
    name.className = "font-bold";
    name.textContent = product.name;

    const price = document.createElement("p");
    price.className = "text-sm text-slate-500";
    price.textContent =
      `${formatPrice(product.price)} × ${product.quantity}`;

    details.appendChild(name);
    details.appendChild(price);

    const controls = document.createElement("div");
    controls.className = "flex items-center gap-2";

    // Decrease quantity button
    const decreaseBtn = document.createElement("button");
    decreaseBtn.textContent = "−";
    decreaseBtn.className =
      "rounded bg-slate-200 px-3 py-1 hover:bg-slate-300";

    decreaseBtn.dataset.action = "decrease";
    decreaseBtn.dataset.name = product.name;

    // Quantity display
    const quantity = document.createElement("span");
    quantity.className = "font-semibold";
    quantity.textContent = product.quantity;

    // Increase quantity button
    const increaseBtn = document.createElement("button");
    increaseBtn.textContent = "+";
    increaseBtn.className =
      "rounded bg-slate-200 px-3 py-1 hover:bg-slate-300";

    increaseBtn.dataset.action = "increase";
    increaseBtn.dataset.name = product.name;

    // Remove product button
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.className =
      "rounded bg-red-100 px-3 py-1 text-sm text-red-600 hover:bg-red-200";

    removeBtn.dataset.action = "remove";
    removeBtn.dataset.name = product.name;

    controls.append(
      decreaseBtn,
      quantity,
      increaseBtn,
      removeBtn
    );

    item.append(details, controls);

    cartItems.appendChild(item);
  });
}


// Handle Buy Now button clicks
document.querySelectorAll("[data-add-to-cart]").forEach(button => {

  button.addEventListener("click", () => {

    const name = button.dataset.name;
    const price = Number(button.dataset.price);

    if (!name || !Number.isFinite(price) || price <= 0) {
      return;
    }

    addToCart(name, price);
  });

});


// Handle cart quantity and remove buttons
cartItems.addEventListener("click", event => {

  const button = event.target.closest("button[data-action]");

  if (!button) return;

  const name = button.dataset.name;
  const action = button.dataset.action;

  const product = cart.find(item => item.name === name);

  if (!product) return;

  if (action === "increase") {
    product.quantity++;
  }

  if (action === "decrease") {
    product.quantity--;

    if (product.quantity <= 0) {
      cart = cart.filter(item => item.name !== name);
    }
  }

  if (action === "remove") {
    cart = cart.filter(item => item.name !== name);
  }

  updateCart();
});


// Open cart
cartBtn.addEventListener("click", () => {

  cartSection.classList.remove("hidden");

  cartSection.scrollIntoView({
    behavior: "smooth"
  });

});


// Close cart
closeCartBtn.addEventListener("click", () => {
  cartSection.classList.add("hidden");
});


// Clear entire cart
clearCartBtn.addEventListener("click", () => {

  if (cart.length === 0) return;

  cart = [];

  updateCart();

});


// Display saved cart when page loads
updateCart();
