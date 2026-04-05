// Auth protection
if (localStorage.getItem("isLoggedIn") !== "true") {
  window.location.href = "login.html";
}

// Username
const username = localStorage.getItem("username") || "Customer";
document.getElementById("welcomeText").textContent = "Welcome " + username;

const table = document.getElementById("bookingTable");
const noData = document.getElementById("noData");

// Get reservations
let reservations = JSON.parse(localStorage.getItem("reservations")) || [];

// Get today's date
const today = new Date().toISOString().split("T")[0];

// Filter upcoming bookings (check-in >= today AND approved)
let upcoming = reservations.filter(
  (r) => r.status === "Approved" && r.checkin >= today,
);

// If empty
if (upcoming.length === 0) {
  noData.classList.remove("hidden");
}

// Render table
upcoming.forEach((res, index) => {
  const row = document.createElement("tr");

  const reservationId = res.reservationId || "RES" + (2000 + index);
  const roomNo = res.roomNo || Math.floor(Math.random() * 100) + 1;

  row.innerHTML = `
    <td>${reservationId}</td>
    <td>${res.checkin}</td>
    <td>${res.checkout}</td>
    <td>${roomNo}</td>
  `;

  table.appendChild(row);
});

// Logout
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}
