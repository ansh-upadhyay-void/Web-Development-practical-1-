// Feature 1: show a greeting based on the time of day
document.getElementById("helloBtn").addEventListener("click", function () {
  const hour = new Date().getHours();
  let greeting = "Good evening";
  if (hour < 12) greeting = "Good morning";
  else if (hour < 17) greeting = "Good afternoon";
  document.getElementById("message").textContent = greeting + "! Thanks for visiting my portfolio.";
});

// Feature 2: dark mode on and off
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", function () {
  const isDark = document.body.classList.toggle("dark");
  themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
});
