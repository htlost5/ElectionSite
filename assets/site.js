const toggles = document.querySelectorAll(".nav-toggle[aria-controls]");

for (const toggle of toggles) {
  const navigation = document.getElementById(toggle.getAttribute("aria-controls"));
  if (!navigation) continue;

  const mobileMenu = window.matchMedia("(max-width: 760px)");
  const closeMenu = (returnFocus = false) => {
    toggle.setAttribute("aria-expanded", "false");
    navigation.hidden = true;
    if (returnFocus) toggle.focus();
  };

  const syncMenu = () => {
    const isMobile = mobileMenu.matches;
    toggle.hidden = !isMobile;
    toggle.setAttribute("aria-expanded", "false");
    navigation.hidden = isMobile;
  };

  syncMenu();
  mobileMenu.addEventListener("change", syncMenu);

  toggle.addEventListener("click", () => {
    const isOpening = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(isOpening));
    navigation.hidden = !isOpening;
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      closeMenu(true);
    }
  });
}
