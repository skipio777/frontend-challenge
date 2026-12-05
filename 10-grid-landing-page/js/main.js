const body = document.querySelector("body");

const header = document.querySelector("header"); // ① 전등 찾기
const navbarButton = document.querySelector(".navbar-button");
navbarButton.addEventListener("click", () => {
  const isOpen = header.classList.toggle("is-open");
  navbarButton.setAttribute("aria-expanded", isOpen);
  const ariaLabel = isOpen ? "Close menu" : "Open menu";
  navbarButton.setAttribute("aria-label", ariaLabel);
  body.classList.toggle("scroll-lock", isOpen);
});
