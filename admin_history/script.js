const errorMsg = document.getElementById("errorMsg");
const table = document.getElementById("historyTable");
const section = document.getElementById("historySection");

// Fetch history by UserID
function fetchHistory() {
  const userId = document.getElementById("userIdInput").value.trim();

  errorMsg.textContent = "";
  table.innerHTML = "";
  section.classList.add("hidden");

  if (userId.length < 5) {
    errorMsg.textContent = "Invalid User ID";
    return;
  }

  // Get all reservations
  const reservations = JSON.parse(localStorage.getItem("reservations")) || [];

  // Filter by userId (IMPORTANT: store userId in reservation earlier)
  const userHistory = reservations.filter((r) => r.userId === userId);

  if (userHistory.length === 0) {
    errorMsg.textContent = "No booking history found for this user.";
    return;
  }

  // Render table
  userHistory.forEach((res, index) => {
    const row = document.createElement("tr");

    const reservationId = res.reservationId || "RES" + (1000 + index);
    const roomNo = res.roomNo || Math.floor(Math.random() * 100) + 1;
    const billAmount =
      res.billAmount || 2500 + Math.floor(Math.random() * 1000);
    const bookingDate =
      res.bookingDate || new Date().toISOString().split("T")[0];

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

  section.classList.remove("hidden");
}

// Logout
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}
