const errorMsg = document.getElementById("errorMsg");
const table = document.getElementById("roomTable");
const roomBody = document.getElementById("roomBody");

// Load room data
function loadRooms() {
  const customerId = document.getElementById("customerId").value.trim();

  errorMsg.textContent = "";
  table.classList.add("hidden");
  roomBody.innerHTML = "";

  // Validate 13-digit ID
//   const idRegex = /^[0-9]{13}$/;
//   if (!idRegex.test(customerId)) {
//     errorMsg.textContent = "Customer ID must be a 13-digit number.";
//     return;
//   }

  // Dummy room data (can later link to bookings)
  const rooms = [
    { floor: 1, room: 101, status: "Vacant", price: 2000 },
    { floor: 1, room: 102, status: "Booked", price: 2500 },
    { floor: 2, room: 201, status: "Vacant", price: 3000 },
    { floor: 2, room: 202, status: "Booked", price: 3500 },
    { floor: 3, room: 301, status: "Vacant", price: 4000 },
  ];

  // Render table
  rooms.forEach((r) => {
    const row = document.createElement("tr");

    const statusClass = r.status === "Vacant" ? "vacant" : "booked";

    row.innerHTML = `
      <td>${r.floor}</td>
      <td>${r.room}</td>
      <td class="${statusClass}">${r.status}</td>
      <td>${r.price}</td>
    `;

    roomBody.appendChild(row);
  });

  table.classList.remove("hidden");
}

// Logout
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}
