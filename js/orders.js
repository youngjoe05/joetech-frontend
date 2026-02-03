const API_URL = "https://joetech-backend.onrender.com";
const token = localStorage.getItem("token");

if (!token) {
  alert("Please login first");
  window.location.href = "login.html";
}

async function loadOrders() {
  try {
    const res = await fetch(`${API_URL}/my-orders`, {
      headers: {
        Authorization: token
      }
    });

    const data = await res.json();
    const table = document.getElementById("ordersTable");
    table.innerHTML = "";

    data.forEach(order => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${order.service}</td>
        <td>${order.quantity}</td>
        <td>${order.link}</td>
        <td>${order.price}</td>
        <td>${order.status}</td>
      `;

      table.appendChild(row);
    });

  } catch (err) {
    alert("Failed to load orders");
  }
}

function logout() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}

loadOrders();
