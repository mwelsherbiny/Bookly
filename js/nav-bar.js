const header = document.querySelector(".header");
const nav = header.querySelector("nav");
const toggle = document.createElement("button");

toggle.type = "button";
toggle.className = "nav-toggle";
toggle.textContent = "☰";
toggle.setAttribute("aria-label", "Toggle navigation");
toggle.setAttribute("aria-expanded", "false");
header.classList.add("has-nav-toggle");
header.querySelector("h1").after(toggle);

toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", isOpen);
});