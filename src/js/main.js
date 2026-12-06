const header = document.querySelector(".header");
const burger = header.querySelector(".header__burger");
const navigation = header.querySelector(".navigation");

function setMenuOpen(isOpen) {
  header.classList.toggle("is-open", isOpen);
  burger.setAttribute("aria-expanded", String(isOpen));
  burger.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
}

burger.addEventListener("click", () => {
  setMenuOpen(burger.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("click", (event) => {
  if (
    event.target instanceof Node &&
    !navigation.contains(event.target) &&
    !burger.contains(event.target)
  ) {
    setMenuOpen(false);
  }
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && header.classList.contains("is-open")) {
    setMenuOpen(false);
    burger.focus();
  }
});
