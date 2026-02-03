// wallet.js
const token = localStorage.getItem("token");

fetch("https://joetech-backend.onrender.com/balance", {
  headers: { Authorization: token }
})
.then(res => res.json())
.then(data => {
  document.getElementById("balance").innerText = `₦${data.balance}`;
});

document.getElementById("fundForm").addEventListener("submit", async e => {
  e.preventDefault();

  const amount = document.getElementById("amount").value;
  const reference = document.getElementById("reference").value;

  const res = await fetch("https://joetech-backend.onrender.com/fund-request", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token
    },
    body: JSON.stringify({
      amount,
      method: "Palmpay",
      reference
    })
  });

  const data = await res.json();
  alert(data.message);

  const msg = encodeURIComponent(
    `Hello, I just made a wallet funding transfer.\n\nAmount: ₦${amount}\nReference: ${reference}`
  );

  window.open(`https://wa.me/2348167114310?text=${msg}`, "_blank");
});
