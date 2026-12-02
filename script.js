// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Light/dark toggle. Starts from the OS setting; a click saves the choice.
const root = document.documentElement;
const dark = window.matchMedia("(prefers-color-scheme: dark)");
const current = () => root.dataset.theme || (dark.matches ? "dark" : "light");

document.getElementById("theme-toggle").addEventListener("click", () => {
  const next = current() === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch {}
});

// Email button: copy the address. Without JS (or clipboard access) it is a normal mailto: link.
const emailBtn = document.getElementById("email-btn");
const label = emailBtn.querySelector(".pill-label");
const status = document.getElementById("copy-status");

emailBtn.addEventListener("click", async (e) => {
  if (!navigator.clipboard) return;
  e.preventDefault();
  const email = emailBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
  } catch {
    window.location.href = emailBtn.href;
    return;
  }
  label.textContent = "Copied!";
  status.textContent = "Email address copied to clipboard";
  setTimeout(() => {
    label.textContent = email;
    status.textContent = "";
  }, 1800);
});
