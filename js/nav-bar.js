const menuButton = document.querySelector(".nav-toggle");
const nav = document.querySelector("header nav");

menuButton.addEventListener("click", () => {
    nav.classList.toggle("open");
});
