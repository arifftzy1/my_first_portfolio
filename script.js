// Responsive nav toggle
const menuToggle = document.getElementById('menu-toggle');
const navbar = document.querySelector('.navbar');

menuToggle.addEventListener('click', () => {
  navbar.classList.toggle('active');
  if (navbar.style.display === "flex") {
    navbar.style.display = "none";
  } else {
    navbar.style.display = "flex";
    navbar.style.flexDirection = "column";
    navbar.style.background = "#000";
    navbar.style.position = "absolute";
    navbar.style.top = "70px";
    navbar.style.right = "20px";
    navbar.style.padding = "20px";
    navbar.style.border = "1px solid #ff4d05";
    navbar.style.borderRadius = "10px";
  }
});
