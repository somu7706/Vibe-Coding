// 3D mouse interaction
const card = document.querySelector(".contact-form");

document.addEventListener("mousemove", (e) => {
  const x = (window.innerWidth / 2 - e.pageX) / 30;
  const y = (window.innerHeight / 2 - e.pageY) / 30;
  card.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});

document.addEventListener("mouseleave", () => {
  card.style.transform = "rotateY(0) rotateX(0)";
});

// Submit handler (demo)
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Message sent successfully 🚀");
});
const form = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Hide form smoothly
  form.style.opacity = "0";
  form.style.transform = "scale(0.95)";
  form.style.transition = "0.4s ease";

  setTimeout(() => {
    form.style.display = "none";
    successMessage.style.display = "block";
  }, 400);
});
