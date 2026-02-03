const API = "https://joetech-backend.onrender.com";
const token = localStorage.getItem("token");

if (!token) {
  alert("Please login first");
  window.location.href = "login.html";
}

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("token");
  window.location.href = "login.html";
});

// Show/hide sections
function showSection(sectionId) {
  document.querySelectorAll(".section").forEach(s => s.style.display = "none");
  document.getElementById(sectionId).style.display = "block";
}

// Fetch wallet balance
fetch(API + "/balance", {
  headers: { Authorization: token }
})
  .then(res => res.json())
  .then(data => {
    document.getElementById("balance").innerText = data.balance;
  });

// Fetch user orders
fetch(API + "/my-orders", {
  headers: { Authorization: token }
})
  .then(res => res.json())
  .then(orders => {
    const tbody = document.querySelector("#ordersTable tbody");
    tbody.innerHTML = "";
    orders.forEach(o => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${o.id}</td>
        <td>${o.service}</td>
        <td>${o.quantity}</td>
        <td>${o.link}</td>
        <td>₦${o.price}</td>
        <td>${o.status}</td>
      `;
      tbody.appendChild(tr);
    });
  });

// Display username
const decodedToken = JSON.parse(atob(token.split(".")[1]));
document.getElementById("usernameDisplay").innerText = decodedToken.username;
