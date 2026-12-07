const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");

menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  const link = event.target instanceof Element ? event.target.closest("a") : null;
  if (link) {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }
});

document.querySelectorAll("[data-scroll]").forEach((button) => {
  button.addEventListener("click", () => {
    const direction = button.dataset.scroll === "right" ? 1 : -1;
    const track = document.querySelector("#work-track");
    track.scrollBy({ left: direction * track.clientWidth * 0.72, behavior: "smooth" });
  });
});

document.querySelectorAll(".home-faq-item").forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    document.querySelectorAll(".home-faq-item").forEach((otherItem) => {
      if (otherItem !== item) otherItem.open = false;
    });
  });
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
