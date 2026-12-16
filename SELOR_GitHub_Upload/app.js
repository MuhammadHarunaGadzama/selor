document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const tabs = document.querySelectorAll("[data-tab]");
  const password = document.getElementById("password");
  tabs.forEach((tab) => tab.addEventListener("click", () => {
    tabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle("active", active);
      item.setAttribute("aria-selected", String(active));
    });
    if (password) {
      password.autocomplete = tab.dataset.tab === "signup" ? "new-password" : "current-password";
    }
  }));

  const form = document.getElementById("account-form");
  if (form) form.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = document.getElementById("form-note");
    if (note) note.textContent = "Account services are not active yet. Your details have not been sent or stored.";
  });
});
