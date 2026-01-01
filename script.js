/* DIGITAL CLOCK */
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2,'0');
  const m = String(now.getMinutes()).padStart(2,'0');
  const s = String(now.getSeconds()).padStart(2,'0');
  document.getElementById("clock").textContent = `${h}:${m}:${s}`;
}
setInterval(updateClock, 1000);
updateClock();

/* COUNTDOWN TIMER */
let totalSeconds = 4*86400 + 8*3600 + 14*60 + 5;

setInterval(() => {
  if (totalSeconds <= 0) return;
  totalSeconds--;

  document.getElementById("d").textContent =
    String(Math.floor(totalSeconds / 86400)).padStart(2,'0');
  document.getElementById("h").textContent =
    String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2,'0');
  document.getElementById("m").textContent =
    String(Math.floor((totalSeconds % 3600) / 60)).padStart(2,'0');
  document.getElementById("s").textContent =
    String(totalSeconds % 60).padStart(2,'0');
}, 1000);
// Example toggle (future use)
const isLoggedIn = true; // replace with real auth

if (!isLoggedIn) {
  document.querySelector(".dashboard-btn").style.display = "none";
}
const toggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("light");

  toggle.textContent =
    document.body.classList.contains("light") ? "☀️" : "🌙";
});
["d","h","m","s"].forEach(id => {
  const el = document.getElementById(id);
  let prev = el.textContent;

  setInterval(() => {
    if (el.textContent !== prev) {
      el.parentElement.classList.add("pulse");
      setTimeout(() => el.parentElement.classList.remove("pulse"), 400);
      prev = el.textContent;
    }
  }, 500);
});

