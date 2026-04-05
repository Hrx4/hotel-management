const errorMsg = document.getElementById("errorMsg");
const invoiceBox = document.getElementById("invoiceBox");

let currentInvoice = null;

// Fetch invoice details
function fetchInvoice() {
  const userId = document.getElementById("userIdInput").value.trim();

  errorMsg.textContent = "";
  invoiceBox.classList.add("hidden");

  if (userId.length < 5) {
    errorMsg.textContent = "Invalid User ID";
    return;
  }

  // Dummy data (replace with real later)
  const reservation = {
    reservationId: "RES12345",
    userId: userId,
    name: "Kamal",
    room: "Deluxe",
    roomCharge: 3000,
    serviceCharge: 700,
  };

  currentInvoice = reservation;

  // Fill UI
  document.getElementById("resId").textContent = reservation.reservationId;
  document.getElementById("userName").textContent = reservation.name;
  document.getElementById("roomType").textContent = reservation.room;

  const table = document.getElementById("invoiceTable");
  table.innerHTML = "";

  const items = [
    { desc: "Room Charges", amount: reservation.roomCharge },
    { desc: "Service Charges", amount: reservation.serviceCharge },
  ];

  let total = 0;

  items.forEach((item) => {
    const row = document.createElement("tr");
    row.innerHTML = `<td>${item.desc}</td><td>${item.amount}</td>`;
    table.appendChild(row);
    total += item.amount;
  });

  document.getElementById("totalAmount").textContent = total;

  invoiceBox.classList.remove("hidden");
}

// Generate invoice
function generateInvoice() {
  if (!currentInvoice) return;

  document.getElementById("successMsg").textContent =
    "Invoice Generated Successfully!";
}

// Logout
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}
