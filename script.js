const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle?.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("open", !open);
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.querySelectorAll("a").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
    menuToggle?.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  });
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    const target = href ? document.querySelector(href) : null;
    if (!href) return;
    event.preventDefault();
    const desktopPosition = {
      "#mock-about": 18.32,
      "#mock-artists": 38.32,
      "#mock-program": 44.97,
      "#mock-tickets": 59.40,
      "#mock-zones": 67.05,
      "#mock-faq": 75.00,
      "#mock-contacts": 88.52,
    }[href];
    if (window.innerWidth >= 901 && desktopPosition) {
      const pageHeight = document.querySelector(".desktop-mockup")?.offsetHeight || document.documentElement.scrollHeight;
      window.scrollTo({ top: pageHeight * desktopPosition / 100, behavior: "smooth" });
    } else if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (history.replaceState) history.replaceState(null, "", href);
    nav?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".faq details").forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    document.querySelectorAll(".faq details").forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});
