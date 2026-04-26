let cart = [];

// Add item to cart
function addToCart(item) {
  if (!item) return;
  cart.push(item);
  renderCart();
}

// Render cart items
function renderCart() {
  const list = document.getElementById("cartList");
  if (!list) return;

  list.innerHTML = "";

  if (cart.length === 0) {
    list.innerHTML = "<li>Your cart is empty</li>";
    return;
  }

  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = item;

    // Optional: Remove button
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.style.marginLeft = "10px";

    removeBtn.onclick = () => {
      cart.splice(index, 1);
      renderCart();
    };

    li.appendChild(removeBtn);
    list.appendChild(li);
  });
}

// Checkout function
function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  alert("Stripe Checkout Coming Soon (ready to integrate API)");
}

// Email subscription
function subscribe() {
  const emailInput = document.getElementById("email");
  const msg = document.getElementById("msg");

  if (!emailInput || !msg) return;

  const email = emailInput.value.trim();

  // Better email validation
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (isValidEmail) {
    msg.textContent = "Subscribed successfully!";
    msg.style.color = "lightgreen";
    emailInput.value = "";
  } else {
    msg.textContent = "Please enter a valid email address";
    msg.style.color = "red";
  }
}