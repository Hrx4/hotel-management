const amount = localStorage.getItem("billAmount") || 0;
document.getElementById("amount").textContent = amount;

function payNow() {
  const card = document.getElementById("card").value;

  if (card.length < 12) {
    alert("Enter valid card number");
    return;
  }

  document.getElementById("successMsg").textContent =
    "Payment Successful! Checkout Complete.";

  // Optional: clear bill
  localStorage.removeItem("billAmount");
}
