const toggle = document.getElementById("togglePassword");
const password = document.querySelector('input[type="password"]');

toggle.addEventListener("click", () => {
  const isHidden = password.type === "password";
  password.type = isHidden ? "text" : "password";
  toggle.textContent = isHidden ? "🙈" : "👁";
});
