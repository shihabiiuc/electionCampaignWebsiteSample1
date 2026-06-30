(function () {
  "use strict";

  const header = document.querySelector("header");
  const menuBtn = document.querySelector(".menu-btn");
  const nav = document.querySelector("header nav");

  if (!header || !menuBtn || !nav) return;

  const OPEN_ICON = "&#10005;"; // ✕
  const CLOSED_ICON = "&#9776;"; // ☰
  const DESKTOP_BREAKPOINT = 880;

  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.setAttribute("aria-controls", "primary-nav");

  function setMenu(open) {
    header.classList.toggle("nav-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.innerHTML = open ? OPEN_ICON : CLOSED_ICON;
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  menuBtn.addEventListener("click", function () {
    const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
    setMenu(!isOpen);
  });

  // Close the menu after a nav link is clicked (mobile)
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenu(false);
    });
  });

  // Close the menu on Escape
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  // Close the menu on outside click (mobile)
  document.addEventListener("click", function (e) {
    const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
    if (!isOpen) return;
    if (!header.contains(e.target)) setMenu(false);
  });

  // Always reset to closed state when crossing into desktop layout
  let wasDesktop = window.innerWidth > DESKTOP_BREAKPOINT;
  window.addEventListener("resize", function () {
    const isDesktop = window.innerWidth > DESKTOP_BREAKPOINT;
    if (isDesktop && !wasDesktop) setMenu(false);
    wasDesktop = isDesktop;
  });
})();
