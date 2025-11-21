// Loader hide after page load
window.addEventListener("load", () => {
  document.getElementById("loader").style.display = "none";
});

// Contact form
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("✅ Message sent successfully!");
  e.target.reset();
});
