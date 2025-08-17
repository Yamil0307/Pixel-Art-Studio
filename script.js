// Toggle mobile menu open/close and manage accessibility attributes
document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("primary-menu");
  if (!toggle || !menu) return; // nothing to do

  function openMenu() {
    menu.classList.add("open");
    menu.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    // focus the first link
    const firstLink = menu.querySelector("a");
    if (firstLink) firstLink.focus();
  }

  function closeMenu() {
    menu.classList.remove("open");
    menu.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
    toggle.focus();
  }

  toggle.addEventListener("click", function () {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    if (expanded) closeMenu();
    else openMenu();
  });

  // Close menu when any menu link is clicked (good for single-page anchors)
  const menuLinks = menu.querySelectorAll(".menu a");
  menuLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      // small delay to allow anchor jump, then close
      setTimeout(closeMenu, 50);
    });
  });

  // Close on Escape
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      closeMenu();
    }
  });

  // Close when clicking outside the menu panel (on the overlay)
  menu.addEventListener("click", function (e) {
    if (e.target === menu) closeMenu();
  });

  // On larger screens, ensure menu is visible by default: keep aria in sync
  function syncDesktopState() {
    if (window.matchMedia("(min-width:900px)").matches) {
      menu.classList.add("open");
      menu.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-expanded", "true");
    } else {
      // start closed on small screens
      if (!menu.classList.contains("open")) {
        menu.setAttribute("aria-hidden", "true");
        toggle.setAttribute("aria-expanded", "false");
      }
    }
  }

  // sync on load and on resize
  syncDesktopState();
  window.addEventListener("resize", syncDesktopState);
});
