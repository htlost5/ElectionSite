const toggles = document.querySelectorAll(".nav-toggle[aria-controls]");

for (const toggle of toggles) {
  const navigation = document.getElementById(toggle.getAttribute("aria-controls"));
  if (!navigation) continue;

  const mobileMenu = window.matchMedia("(max-width: 43.75rem)");
  const syncMenu = () => {
    if (!mobileMenu.matches) {
      toggle.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      navigation.hidden = false;
      return;
    }
    toggle.hidden = false;
    if (toggle.getAttribute("aria-expanded") !== "true") navigation.hidden = true;
  };

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    navigation.hidden = true;
  };

  syncMenu();
  mobileMenu.addEventListener("change", syncMenu);

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    navigation.hidden = isOpen;
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
      toggle.focus();
    }
  });
}
