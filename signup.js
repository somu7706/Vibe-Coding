document.querySelectorAll(".eye").forEach((eye) => {
  eye.addEventListener("click", () => {
    const input = eye.previousElementSibling;
    input.type = input.type === "password" ? "text" : "password";
    eye.textContent = input.type === "password" ? "👁" : "🙈";
  });
});
