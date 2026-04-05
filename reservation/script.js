// Protect route
if (localStorage.getItem("isLoggedIn") !== "true") {
  window.location.href = "login.html";
}

// Set username
const username = localStorage.getItem("username") || "Customer";
document.getElementById("welcomeText").textContent = "Welcome " + username;

const form = document.getElementById("reservationForm");
const errorMsg = document.getElementById("errorMsg");
const successBox = document.getElementById("successBox");
const bookingIdSpan = document.getElementById("bookingId");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const checkin = document.getElementById("checkin").value;
  const checkout = document.getElementById("checkout").value;
  const contact = document.getElementById("contact").value;

  errorMsg.textContent = "";

  // Validate dates
  if (new Date(checkin) >= new Date(checkout)) {
    errorMsg.textContent = "Check-out must be after check-in.";
    return;
  }

  // Contact validation (integer, 10 digits)
  const contactRegex = /^[0-9]{10}$/;
  if (!contactRegex.test(contact)) {
    errorMsg.textContent = "Contact must be a valid 10-digit number.";
    return;
  }

  // Generate Booking ID
  const bookingId = "BOOK" + Math.floor(Math.random() * 1000000);

  // Show success
  form.style.display = "none";
  successBox.classList.remove("hidden");
  bookingIdSpan.textContent = bookingId;
});

// Logout
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}
