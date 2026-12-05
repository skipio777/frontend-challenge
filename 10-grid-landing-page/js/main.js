const body = document.querySelector("body");
const header = document.querySelector("header");
const navbarButton = document.querySelector(".navbar-button");

function setMenu(isOpen) {
  navbarButton.setAttribute("aria-expanded", isOpen);
  const ariaLabel = isOpen ? "Close menu" : "Open menu";
  navbarButton.setAttribute("aria-label", ariaLabel);
  body.classList.toggle("scroll-lock", isOpen);
  header.classList.toggle("is-open", isOpen);
}

navbarButton.addEventListener("click", () => {
  const isOpen = !header.classList.contains("is-open");
  setMenu(isOpen);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    setMenu(false);
  }
});
