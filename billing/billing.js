// Auth
if (localStorage.getItem("isLoggedIn") !== "true") {
  window.location.href = "login.html";
}

const username = localStorage.getItem("username") || "Customer";
document.getElementById("welcomeText").textContent = "Welcome " + username;

const billTable = document.getElementById("billTable");
const totalAmountEl = document.getElementById("totalAmount");

// Dummy data (simulate booking)
const roomCharges = 2000;
const serviceCharges = 500;

const billItems = [
  { desc: "Room Charges", amount: roomCharges },
  { desc: "Service Charges", amount: serviceCharges },
];

let total = 0;

// Render bill
billItems.forEach((item) => {
  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${item.desc}</td>
    <td>${item.amount}</td>
  `;

  total += item.amount;
  billTable.appendChild(row);
});

totalAmountEl.textContent = total;

// Go to payment
function goToPayment() {
  localStorage.setItem("billAmount", total);
  window.location.href = "payment.html";
}

// Logout
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}
