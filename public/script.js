/* Margot Butik — interactions
 * Editorial / Swiss style site. Vanilla JS, no framework, no dependency.
 */

// Mark JS-active immediately so reveal styles take effect before paint.
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  // Critical: nav, reveal, hero must be ready immediately
  initNavScroll();
  initBurger();
  initReveal();
  initMonolith();
  initParallax();

  // Non-critical: defer to idle time so first paint isn't blocked
  const deferred = () => {
    initToday();
    initProductFilter();
  };
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(deferred, { timeout: 1500 });
  } else {
    setTimeout(deferred, 0);
  }
});

/* Sticky nav: add scrolled style after 24px */
function initNavScroll() {
  const nav = document.querySelector(".nav");
  if (!nav) return;
  const onScroll = () => {
    const scrolled = window.scrollY > 24;
    nav.classList.toggle("nav--scrolled", scrolled);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* Mobile menu */
function initBurger() {
  const burger = document.querySelector(".nav__burger");
  const overlay = document.querySelector(".nav__overlay");
  if (!burger || !overlay) return;

  // start closed: keep overlay inert so its links aren't tabbable
  overlay.inert = true;

  const close = () => {
    burger.setAttribute("aria-expanded", "false");
    overlay.classList.remove("nav__overlay--open");
    overlay.inert = true;
    document.body.style.overflow = "";
    burger.focus();
  };

  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") === "true";
    if (open) {
      close();
    } else {
      burger.setAttribute("aria-expanded", "true");
      overlay.classList.add("nav__overlay--open");
      overlay.inert = false;
      document.body.style.overflow = "hidden";
      const firstLink = overlay.querySelector("a");
      if (firstLink) firstLink.focus();
    }
  });

  overlay.addEventListener("click", (e) => {
    if (e.target instanceof HTMLAnchorElement) close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

/* IntersectionObserver reveal */
function initReveal() {
  const targets = document.querySelectorAll("[data-reveal], [data-reveal-stagger]");
  if (!targets.length) return;
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-revealed"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
  );
  targets.forEach((el) => io.observe(el));
}

/* Monolith — wrap each letter in span and observe */
function initMonolith() {
  const word = document.querySelector(".monolith__word");
  const monolith = document.querySelector(".monolith");
  if (!word || !monolith) return;

  if (!word.querySelector("span")) {
    const text = word.textContent ?? "";
    word.textContent = "";
    for (const char of text) {
      const span = document.createElement("span");
      span.textContent = char;
      word.appendChild(span);
    }
  }

  if (!("IntersectionObserver" in window)) {
    monolith.classList.add("is-revealed");
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          monolith.classList.add("is-revealed");
          io.unobserve(monolith);
        }
      });
    },
    { threshold: 0.4 },
  );
  io.observe(monolith);
}

/* Subtle parallax on hero background */
function initParallax() {
  const bg = document.querySelector(".hero__bg img");
  if (!bg) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let ticking = false;
  const update = () => {
    const y = window.scrollY;
    const offset = Math.min(y * 0.18, 120);
    bg.style.transform = `translate3d(0, ${offset}px, 0) scale(1.04)`;
    ticking = false;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true },
  );
  update();
}

/* Highlight today's row in hours table */
function initToday() {
  const table = document.querySelector(".hours");
  if (!table) return;
  // 0=Sun, 1=Mon, ..., 6=Sat. Order of rows: Pzt..Pazar.
  const tdyJs = new Date().getDay(); // 0..6
  const order = [1, 2, 3, 4, 5, 6, 0]; // Pzt..Pazar
  const rowIndex = order.indexOf(tdyJs);
  const rows = table.querySelectorAll("tbody tr");
  if (rows[rowIndex]) rows[rowIndex].classList.add("is-today");
}

/* Product filter on urunler.html */
function initProductFilter() {
  const bar = document.querySelector("[data-filter-bar]");
  const grid = document.querySelector("[data-filter-grid]");
  if (!bar || !grid) return;

  const buttons = bar.querySelectorAll(".filter-bar__btn");
  const cards = grid.querySelectorAll("[data-cat]");

  const apply = (key) => {
    cards.forEach((card) => {
      const cats = (card.getAttribute("data-cat") || "").split(" ");
      const show = key === "all" || cats.includes(key);
      card.style.display = show ? "" : "none";
    });
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.setAttribute("aria-pressed", "false"));
      btn.setAttribute("aria-pressed", "true");
      apply(btn.dataset.filter || "all");
    });
  });
}
