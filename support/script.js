// Auth protection
if (localStorage.getItem("isLoggedIn") !== "true") {
  window.location.href = "login.html";
}

// Username
const username = localStorage.getItem("username") || "Customer";
document.getElementById("welcomeText").textContent = "Welcome " + username;

// Submit feedback
function submitFeedback() {
  const name = document.getElementById("name").value.trim();
  const feedback = document.getElementById("feedback").value.trim();

  if (!name || !feedback) {
    alert("Please fill all fields");
    return;
  }

  // Store feedback (localStorage for now)
  let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

  feedbacks.push({
    name,
    feedback,
    date: new Date().toISOString().split("T")[0],
  });

  localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

  document.getElementById("successMsg").textContent =
    "Thank you! Your feedback has been submitted.";

  // Clear form
  document.getElementById("name").value = "";
  document.getElementById("feedback").value = "";
}

// Logout
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}
