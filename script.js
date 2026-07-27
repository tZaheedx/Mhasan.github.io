// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Signature "status line" — rotates through a few lines you customize below.
// Edit STATUSES to reflect what you're actually doing.
const STATUSES = [
  "building this site",
  "reading about distributed systems",
  "open to interesting problems",
];

let statusIndex = 0;
const statusEl = document.getElementById("statusValue");

if (statusEl && STATUSES.length > 1) {
  setInterval(() => {
    statusIndex = (statusIndex + 1) % STATUSES.length;
    statusEl.style.opacity = 0;
    setTimeout(() => {
      statusEl.textContent = STATUSES[statusIndex];
      statusEl.style.opacity = 1;
    }, 250);
  }, 4000);
  statusEl.style.transition = "opacity 0.25s ease";
}
