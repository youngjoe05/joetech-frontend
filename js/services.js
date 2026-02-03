const API = "https://joetech-backend.onrender.com";

let services = [];
let selectedService = null;

// Load services
fetch(API + "/services")
  .then(res => res.json())
  .then(data => {
    services = data;
    const select = document.getElementById("serviceSelect");

    data.forEach((s, index) => {
      const option = document.createElement("option");
      option.value = index;
      option.textContent = `${s.name} - ₦${s.price}/1000`;
      select.appendChild(option);
    });

    selectedService = services[0];
  });

// When service changes
document.getElementById("serviceSelect").addEventListener("change", e => {
  selectedService = services[e.target.value];
  calculatePrice();
});

// When quantity changes
document.getElementById("quantity").addEventListener("input", calculatePrice);

function calculatePrice() {
  const qty = Number(document.getElementById("quantity").value);
  if (!selectedService || !qty) return;

  if (qty < selectedService.min) {
    document.getElementById("price").innerText =
      `Min: ${selectedService.min}`;
    return;
  }

  const total = (selectedService.price / 1000) * qty;
  document.getElementById("price").innerText = "₦" + total.toFixed(2);
}

function placeOrder() {
  const qty = Number(document.getElementById("quantity").value);
  const link = document.getElementById("link").value;
  const token = localStorage.getItem("token");

  if (!token) return alert("Please login first");
  if (!selectedService) return alert("Select a service");
  if (qty < selectedService.min)
    return alert("Quantity below minimum");

  const price = (selectedService.price / 1000) * qty;

  fetch(API + "/order", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": token
    },
    body: JSON.stringify({
      service: selectedService.name,
      quantity: qty,
      link,
      price
    })
  })
    .then(res => res.json())
    .then(data => {
      if (data.error) alert(data.error);
      else alert("Order placed successfully");
    });
}
