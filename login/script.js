const form = document.getElementById("loginForm");
const errorMsg = document.getElementById("errorMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const userId = document.getElementById("userId").value.trim();
  const password = document.getElementById("password").value.trim();

  errorMsg.textContent = "";

  // Validate User ID length
  if (userId.length < 5 || userId.length > 20) {
    errorMsg.textContent = "User ID must be between 5 and 20 characters.";
    return;
  }

  // Password validation
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{1,30}$/;
  if (!passwordRegex.test(password)) {
    errorMsg.textContent =
      "Password must contain uppercase, lowercase, and special character.";
    return;
  }

  // Dummy authentication (simulate backend)
  const validUser = "admin123";
  const validPassword = "Admin@123";

  if (userId !== validUser || password !== validPassword) {
    errorMsg.textContent = "Invalid User ID or Password.";
    return;
  }

  // Store login state
  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("role", "customer");

  // Redirect to dashboard
  window.location.href = "dashboard.html";
});
