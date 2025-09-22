// Sample product data
const products = [
  { id: 1, name: "Blue Hoodie", price: 35, img: "https://picsum.photos/200?1" },
  { id: 2, name: "Running Shoes", price: 80, img: "https://picsum.photos/200?2" },
  { id: 3, name: "Headphones", price: 120, img: "https://picsum.photos/200?3" },
  { id: 4, name: "Backpack", price: 50, img: "https://picsum.photos/200?4" },
];

let cart = [];

// Show sections
function showSection(id) {
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  if (id === "cart") renderCart();
}

// Render products
const productList = document.getElementById("product-list");
products.forEach(p => {
  const card = document.createElement("div");
  card.className = "product-card";
  card.innerHTML = `
    <img src="${p.img}" alt="${p.name}">
    <h3>${p.name}</h3>
    <p>$${p.price}</p>
    <button onclick="addToCart(${p.id})">Add to Cart</button>
  `;
  productList.appendChild(card);
});

// Add to cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartCount();
  alert(`${product.name} added to cart!`);
}

// Update cart count
function updateCartCount() {
  document.getElementById("cart-count").textContent = cart.reduce((sum, i) => sum + i.qty, 0);
}

// Render cart
function renderCart() {
  const cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    cartItems.innerHTML += `
      <div class="cart-item">
        <span>${item.name} (x${item.qty})</span>
        <span>$${(item.price * item.qty).toFixed(2)}</span>
      </div>
    `;
  });
  document.getElementById("cart-total").textContent = "Total: $" + total.toFixed(2);
}

// Checkout
function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert("Checkout successful!");
  cart = [];
  updateCartCount();
  renderCart();
}

// Login
function login(e) {
  e.preventDefault();
  const username = document.getElementById("username").value;
  const msg = document.getElementById("login-msg");
  msg.textContent = `Welcome, ${username}!`;
  document.getElementById("login-btn").textContent = "Logout";
  document.getElementById("login-btn").onclick = () => {
    msg.textContent = "";
    document.getElementById("login-btn").textContent = "Login";
    document.getElementById("login-btn").onclick = () => showSection('login');
  };
  showSection("home");
}
