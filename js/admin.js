const API = "https://joetech-backend.onrender.com";
const token = localStorage.getItem("token");

// Only admin allowed
const decodedToken = JSON.parse(atob(token.split(".")[1]));
if (!token || decodedToken.username !== "youngjoe05") {
  alert("Access denied");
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

// Fetch funding requests
function loadFundingRequests() {
  fetch(API + "/admin/approve-funding", {
    headers: { Authorization: token }
  })
    .then(res => res.json())
    .then(data => {
      const tbody = document.querySelector("#fundTable tbody");
      tbody.innerHTML = "";
      const requests = readJSONSafe("requests.json", []);
      requests.forEach(r => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${r.id}</td>
          <td>${r.username}</td>
          <td>₦${r.amount}</td>
          <td>${r.method}</td>
          <td>${r.reference}</td>
          <td>${r.status}</td>
          <td>
            ${r.status === "pending" ? `<button onclick="approveFunding('${r.id}')">Approve</button>` : ""}
          </td>
        `;
        tbody.appendChild(tr);
      });
    });
}

// Fetch all orders
function loadOrders() {
  fetch(API + "/admin/orders", {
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
          <td>${o.username}</td>
          <td>${o.service}</td>
          <td>${o.quantity}</td>
          <td>${o.link}</td>
          <td>₦${o.price}</td>
          <td>${o.status}</td>
        `;
        tbody.appendChild(tr);
      });
    });
}

// Approve funding
function approveFunding(requestId) {
  fetch(API + "/admin/approve-funding", {
    method: "POST",
    headers: { 
      "Content-Type": "application/json",
      Authorization: token
    },
    body: JSON.stringify({ requestId })
  })
  .then(res => res.json())
  .then(data => {
    alert(data.message);
    loadFundingRequests(); // reload table
  });
}

// Initial load
loadFundingRequests();
loadOrders();
