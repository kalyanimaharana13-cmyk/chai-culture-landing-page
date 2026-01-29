const notifyBtn = document.getElementById("notifyBtn");
const emailInput = document.getElementById("email");

notifyBtn.addEventListener("click", function () {
  const email = emailInput.value.trim();

 
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === "") {
    alert("☕ Please enter your email address to stay updated with Chai Culture.");
  } 
  else if (!emailPattern.test(email)) {
    alert("⚠️ Please enter a valid email address.");
  } 
  else {
    alert("✨ Thank you! You’ll be notified when Chai Culture launches.");
    emailInput.value = "";
  }
});
