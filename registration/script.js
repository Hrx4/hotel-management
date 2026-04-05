const form = document.getElementById("registrationForm");
const successScreen = document.getElementById("successScreen");
const userIdSpan = document.getElementById("userId");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const mobile = document.getElementById("mobile").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  // Mobile validation (10 digits)
  const mobileRegex = /^[0-9]{10}$/;
  if (!mobileRegex.test(mobile)) {
    alert("Mobile number must be 10 digits");
    return;
  }

  // Password validation
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{1,30}$/;
  if (!passwordRegex.test(password)) {
    alert(
      "Password must have at least one uppercase, one lowercase, and one special character",
    );
    return;
  }

  // Confirm password
  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  // Generate random User ID
  const userId = "USER" + Math.floor(Math.random() * 1000000);

  // Hide form & show success
  form.style.display = "none";
  successScreen.classList.remove("hidden");
  userIdSpan.textContent = userId;
});
