// Auth protection
if (localStorage.getItem("isLoggedIn") !== "true") {
  window.location.href = "login.html";
}

// Username
const username = localStorage.getItem("username") || "Customer";
document.getElementById("welcomeText").textContent = "Welcome " + username;

const table = document.getElementById("historyTable");
const noData = document.getElementById("noData");

// Fetch stored reservations
let reservations = JSON.parse(localStorage.getItem("reservations")) || [];

// Simulate completed bookings (only approved ones for history)
let historyData = reservations.filter((r) => r.status === "Approved");

// If no data
if (historyData.length === 0) {
  noData.classList.remove("hidden");
}

// Render table
historyData.forEach((res, index) => {
  const row = document.createElement("tr");

  // Generate dummy values
  const reservationId = "RES" + (1000 + index);
  const roomNo = Math.floor(Math.random() * 100) + 1;
  const billAmount = 2500 + Math.floor(Math.random() * 1000);
  const bookingDate = new Date().toISOString().split("T")[0];

  row.innerHTML = `
    <td>${reservationId}</td>
    <td>${res.checkin}</td>
    <td>${res.checkout}</td>
    <td>${roomNo}</td>
    <td>${billAmount}</td>
    <td>${bookingDate}</td>
  `;

  table.appendChild(row);
});

// Logout
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}
