const nav = document.querySelector("nav");
const hamburger = document.querySelector(".hamburger");

if (nav && hamburger) {
  hamburger.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}