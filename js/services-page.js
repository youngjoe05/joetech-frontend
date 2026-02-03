const servicesContainer = document.getElementById("servicesContainer");
const token = localStorage.getItem("token");

// Redirect to login if not logged in
if (!token) {
  window.location.href = "login.html";
}

// Render service cards
servicesContainer.innerHTML = "";

services.forEach(service => {
  const card = document.createElement("div");
  card.className = "service-card";

  card.innerHTML = `
    <h3>${service.category} - ${service.name}</h3>
    <p>Minimum: ${service.min}</p>
    <p>Price per 1000: ₦${service.pricePer1000}</p>
    <input type="number" placeholder="Quantity" class="qty-input" data-id="${service.id}">
    <input type="text" placeholder="Paste service link" class="link-input" data-id="${service.id}">
    <p class="price-display" data-id="${service.id}">Price: ₦0</p>
    <button class="order-btn" data-id="${service.id}">Place Order</button>
  `;

  servicesContainer.appendChild(card);
});

// Add interactivity for each card
services.forEach(service => {
  const qtyInput = document.querySelector(`.qty-input[data-id='${service.id}']`);
  const linkInput = document.querySelector(`.link-input[data-id='${service.id}']`);
  const priceDisplay = document.querySelector(`.price-display[data-id='${service.id}']`);
  const orderBtn = document.querySelector(`.order-btn[data-id='${service.id}']`);

  // Calculate price live
  qtyInput.addEventListener("input", () => {
    const qty = Number(qtyInput.value);
    const price = qty >= service.min ? (qty / 1000) * service.pricePer1000 : 0;
    priceDisplay.textContent = qty >= service.min ? `Price: ₦${price.toFixed(2)}` : `Minimum: ${service.min}`;
  });

  // Place order
  orderBtn.addEventListener("click", async () => {
    const qty = Number(qtyInput.value);
    const link = linkInput.value.trim();

    if (qty < service.min) return alert(`Minimum quantity is ${service.min}`);
    if (!link) return alert("Please paste the service link.");

    const price = (qty / 1000) * service.pricePer1000;

    try {
      const res = await fetch("https://joetech-backend.onrender.com/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": token
        },
        body: JSON.stringify({
          service: service.name,
          quantity: qty,
          link,
          price
        })
      });

      const data = await res.json();

      if (res.ok) {
        alert("Order placed successfully!");
        qtyInput.value = "";
        linkInput.value = "";
        priceDisplay.textContent = `Price: ₦0`;
      } else {
        alert(`Order failed: ${data.error}`);
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred. Try again.");
    }
  });
});
