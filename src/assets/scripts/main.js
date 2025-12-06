import lightGallery from "lightgallery";
import simpleParallax from "simple-parallax-js";

/* ============================
   Header: link activo
   ============================ */
function initHeaderNav() {
  const navItems = document.querySelectorAll(".uoc-header__item");
  const navLinks = document.querySelectorAll(".uoc-header__link");
  if (!navLinks.length) return;

  function getCurrentTarget() {
    const hash = window.location.hash;
    if (hash && hash !== "#") return hash;

    const file = window.location.pathname.split("/").pop() || "index.html";
    return "/" + file;
  }

  function getLinkTargets(link) {
    const many = link.getAttribute("data-targets");
    if (many) return many.split(" ").filter(Boolean);

    const single = link.getAttribute("data-target");
    return single ? [single] : [];
  }

  function syncActiveNav() {
    const current = getCurrentTarget();

    navItems.forEach((item) =>
      item.classList.remove("uoc-header__item--active")
    );
    navLinks.forEach((link) => link.removeAttribute("aria-current"));

    const activeLink = Array.from(navLinks).find((link) => {
      const targets = getLinkTargets(link);
      return targets.includes(current);
    });

    if (activeLink) {
      activeLink.setAttribute("aria-current", "page");
      const parentItem = activeLink.closest(".uoc-header__item");
      if (parentItem) {
        parentItem.classList.add("uoc-header__item--active");
      }
    }
  }

  syncActiveNav();
  window.addEventListener("hashchange", syncActiveNav);
  document.addEventListener("click", (event) => {
    const link = event.target.closest(".uoc-header__link");
    if (!link) return;
    requestAnimationFrame(syncActiveNav);
  });
}

/* ============================
   Galerías (lightGallery)
   ============================ */
function initGalleries() {
  const galleries = document.querySelectorAll("[data-lg-gallery]");
  if (!galleries.length) return;

  galleries.forEach((gallery) => {
    lightGallery(gallery, {
      selector: ".uoc-editions__thumb",
      speed: 400,
    });
  });
}

/* ============================
   Parallax (simple-parallax-js)
   ============================ */
function initParallax() {
  const images = document.querySelectorAll("[data-parallax='edition']");
  if (!images.length || typeof simpleParallax !== "function") return;

  simpleParallax(images, {
    scale: 1.15,
    delay: 0.2,
    transition: "cubic-bezier(0,0,0,1)",
  });
}

/* ============================
   Init global
   ============================ */
function initPageScripts() {
  initHeaderNav();
  initGalleries();
  initParallax();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPageScripts);
} else {
  initPageScripts();
}
