if (RSVP_FORM_URL) {
  const button = document.getElementById("rsvp-button");
  button.href = RSVP_FORM_URL;
  button.hidden = false;
  document.getElementById("rsvp-note").textContent = "Please let us know if you can come.";
}

// The invitation starts closed; tapping its cover swings it open.
// Until then the page cannot be scrolled.
function lockScrolling(locked) {
  document.documentElement.classList.toggle("locked", locked);
  if (locked) window.scrollTo({ top: 0, behavior: "instant" });
}
const isLocked = () => document.documentElement.classList.contains("locked");

history.scrollRestoration = "manual";
// A link ending in #events or #rsvp would jump past the closed card, so drop that part.
if (location.hash) history.replaceState(null, "", location.pathname + location.search);
lockScrolling(true);
// Catch any other jump (late anchor scrolling, keyboard focus) while still closed.
function holdAtTop() {
  if (isLocked() && window.scrollY > 0) window.scrollTo({ top: 0, behavior: "instant" });
}
window.addEventListener("scroll", holdAtTop, { passive: true });
window.addEventListener("load", holdAtTop);

document.querySelectorAll(".cover").forEach((cover) => {
  cover.addEventListener("click", () => {
    cover.parentElement.classList.add("open");
    lockScrolling(false);
    dropPetals();
  });
});
// A short shower of lotus petals, removed once they have fallen.
function dropPetals() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const layer = document.createElement("div");
  layer.className = "petals";
  layer.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 28; i++) {
    const petal = document.createElement("i");
    petal.style.left = Math.random() * 100 + "%";
    petal.style.scale = 0.6 + Math.random() * 0.7;
    petal.style.animationDuration = 4 + Math.random() * 3 + "s";
    petal.style.animationDelay = 0.4 + Math.random() * 2 + "s";
    petal.style.setProperty("--drift", Math.random() * 160 - 80 + "px");
    petal.style.setProperty("--spin", Math.random() * 720 - 360 + "deg");
    layer.append(petal);
  }
  document.body.append(layer);
  setTimeout(() => layer.remove(), 10000);
}
// The menu links and one-finger swipes must not move a locked page either.
document.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", (event) => { if (isLocked()) event.preventDefault(); });
});
document.addEventListener("touchmove", (event) => {
  if (isLocked() && event.touches.length === 1) event.preventDefault();
}, { passive: false });

// Countdown to the muhurtham: February 11, 2027, 11:10 AM Central Standard Time
const muhurtham = new Date("2027-02-11T11:10:00-06:00");

function updateCountdown() {
  const left = muhurtham - Date.now();
  if (left <= 0) {
    document.getElementById("countdown").hidden = true;
    return;
  }
  const secs = Math.floor(left / 1000);
  document.getElementById("cd-days").textContent = Math.floor(secs / 86400);
  document.getElementById("cd-hours").textContent = Math.floor(secs / 3600) % 24;
  document.getElementById("cd-mins").textContent = Math.floor(secs / 60) % 60;
  document.getElementById("cd-secs").textContent = secs % 60;
}
updateCountdown();
setInterval(updateCountdown, 1000);
