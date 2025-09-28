// CART FUNCTIONALITY
const cart = document.getElementById("cart");
const cartDropdown = document.getElementById("cartDropdown");
const cartCount = document.getElementById("cartCount");
const cartItemsList = document.getElementById("cartItems");
const checkoutBtn = document.getElementById("checkoutBtn");

let cartItems = [];

// Toggle cart dropdown
cartIcon.addEventListener("click", (e) => {
  cart.classList.toggle("active");
  e.stopPropagation();
});

// Close cart if click happens outside the dropdown
document.addEventListener("click", (e) => {
  if (!cart.contains(e.target)) {
    cart.classList.remove("active");
  }
});

// Add to cart (header + overlay)
document.querySelectorAll(".add-cart, .add-to-cart-overlay, .header-cart-overlay").forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.name;
    const price = parseFloat(btn.dataset.price).toFixed(2);

    cartItems.push({ name, price });
    updateCartUI();
  });
});

// Update cart UI
function updateCartUI() {
  cartItemsList.innerHTML = "";

  if (cartItems.length === 0) {
    cartCount.style.display = "none";
    cartItemsList.innerHTML = "<li>Your cart is empty.</li>";
    return;
  }

  cartCount.style.display = "inline-block";
  cartCount.textContent = cartItems.length;

  cartItems.forEach((item, index) => {
    const li = document.createElement("li");
    li.classList.add("cart-item");

    li.innerHTML = `
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">$${item.price}</div>
      </div>
      <button class="remove-btn" data-index="${index}">×</button>
    `;

    cartItemsList.appendChild(li);
  });

  document.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = btn.dataset.index;
      cartItems.splice(index, 1);
      updateCartUI();
    });
  });
}

// Checkout demo
checkoutBtn.addEventListener("click", () => {
  if (cartItems.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert("Proceeding to checkout with " + cartItems.length + " items.");

 // Close the cart dropdown after checkout
  cart.classList.remove("active");
});

// ============================
// MOBILE FILTER OVERLAY
// ============================
const filterToggle = document.getElementById("filterToggle");
const mobileFilterOverlay = document.getElementById("mobileFilterOverlay");
const closeFilter = document.getElementById("closeFilter");
const clearFilters = document.getElementById("clearFilters");
const saveFilters = document.getElementById("saveFilters");

filterToggle.addEventListener("click", () => {
  mobileFilterOverlay.style.display = "block";
});

closeFilter.addEventListener("click", () => {
  mobileFilterOverlay.style.display = "none";
});

clearFilters.addEventListener("click", () => {
  document.querySelectorAll(".mobile-filter-content input[type='checkbox']").forEach((input) => input.checked = false);
});

saveFilters.addEventListener("click", () => {
  alert("Filters saved! (demo only)");
  mobileFilterOverlay.style.display = "none";
});

// ============================
// SORT FUNCTIONALITY
// ============================
const sortDropdown = document.querySelector(".sort-dropdown");
const productsGrid = document.querySelector(".products-grid");
const sortBy = document.querySelector(".sort-by");

let sortAsc = true;

sortDropdown.addEventListener("change", () => {
  sortProducts(sortDropdown.value);
});

sortBy.addEventListener("click", () => {
  sortAsc = !sortAsc;
  sortProducts(sortDropdown.value);
  updateSortIcon();
});

function sortProducts(criteria) {
  const products = Array.from(productsGrid.querySelectorAll(".product-card"));

  products.sort((a, b) => {
    let valA, valB;
    if (criteria === "Price") {
      valA = parseFloat(a.querySelector(".product-price").textContent.replace("$", ""));
      valB = parseFloat(b.querySelector(".product-price").textContent.replace("$", ""));
    } else if (criteria === "Name") {
      valA = a.querySelector(".product-name").textContent.toLowerCase();
      valB = b.querySelector(".product-name").textContent.toLowerCase();
    } else {
      valA = Math.random(); // Popularity demo
      valB = Math.random();
    }

    if (valA < valB) return sortAsc ? -1 : 1;
    if (valA > valB) return sortAsc ? 1 : -1;
    return 0;
  });

  products.forEach(p => productsGrid.appendChild(p));
}

// Update sort arrow
function updateSortIcon() {
  const icon = document.querySelector(".sort-icon");
  icon.style.transform = sortAsc ? "rotate(0deg)" : "rotate(180deg)";
}
updateSortIcon();


