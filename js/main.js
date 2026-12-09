/* ==========================================================================
   Site behaviour — vanilla JS, no dependencies.
   ========================================================================== */

/* --------------------------------------------------------------------------
   ✏️  EDIT YOUR LINKS HERE — one place updates every page.
   Leave a url as "" to hide that link on the live site
   (it shows as a dashed placeholder when previewing locally).
   -------------------------------------------------------------------------- */
const SITE_LINKS = [
  { label: "Email",          url: "mailto:fasikaye@upenn.edu" },
  { label: "Google Scholar", url: "" }, // e.g. https://scholar.google.com/citations?user=XXXX
  { label: "ORCID",          url: "" }, // e.g. https://orcid.org/0000-0000-0000-0000
  { label: "LinkedIn",       url: "" }, // e.g. https://www.linkedin.com/in/your-handle
  { label: "GitHub",         url: "" }, // e.g. https://github.com/your-handle
];

/* --------------------------------------------------------------------------
   ✏️  CONSULTATION BOOKING — paste your booking page link here.
   Works with Google Calendar appointment schedules, Calendly, Cal.com, etc.
     url:    your public booking link ("" = show the email request card)
     inline: true  → show the calendar right on the page
             false → show a "Choose a time" button that opens it in a new tab
   -------------------------------------------------------------------------- */
const SITE_BOOKING = {
  url: "https://calendly.com/fasikaye/30min",
  inline: true,
};

/* --------------------------------------------------------------------------
   ✏️  COURSE MATERIALS — syllabi and student evaluations (Teaching page).
   Put the PDFs in the materials/ folder and enter their paths below,
   e.g. syllabus: "materials/IDE552-syllabus-fall2025.pdf".
   Leave a path as "" to show "On request" (an email link) instead.
   -------------------------------------------------------------------------- */
const COURSE_DOCS = {
  "IDE 552": { syllabus: "", evaluation: "" },
  "IDE 401": { syllabus: "", evaluation: "" },
  "IDE 201": { syllabus: "", evaluation: "" },
  "CFE 200": { syllabus: "", evaluation: "" },
  "IDE 405": { syllabus: "", evaluation: "" },
  "IDE 611": { syllabus: "", evaluation: "" },
  "CFE 600": { syllabus: "", evaluation: "" },
  "SEM 100": { syllabus: "", evaluation: "" },
};

(function () {
  const root = document.documentElement;
  root.classList.remove("no-js");

  /* ---------- Theme toggle ---------- */
  const toggle = document.querySelector(".theme-toggle");
  const setTheme = (t) => {
    root.dataset.theme = t;
    try { localStorage.setItem("theme", t); } catch (e) {}
    if (toggle) {
      toggle.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
  };
  if (toggle) {
    setTheme(root.dataset.theme === "dark" ? "dark" : "light");
    toggle.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));
  }
  // Light mode is the default; dark only applies when the visitor picks it.

  /* ---------- Mobile nav ---------- */
  const navBtn = document.querySelector(".nav-toggle");
  const navList = document.getElementById("nav-list");
  if (navBtn && navList) {
    navBtn.addEventListener("click", () => {
      const open = navList.classList.toggle("open");
      navBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navList.classList.contains("open")) {
        navList.classList.remove("open");
        navBtn.setAttribute("aria-expanded", "false");
        navBtn.focus();
      }
    });
  }

  /* ---------- Social / contact links ---------- */
  const isPreview =
    location.protocol === "file:" ||
    ["localhost", "127.0.0.1", ""].includes(location.hostname);

  document.querySelectorAll("[data-links]").forEach((list) => {
    list.innerHTML = "";
    SITE_LINKS.forEach(({ label, url }) => {
      if (!url && !isPreview) return;
      const li = document.createElement("li");
      if (url) {
        const a = document.createElement("a");
        a.href = url;
        a.textContent = label;
        if (!url.startsWith("mailto:")) {
          a.target = "_blank";
          a.rel = "noopener";
        }
        li.appendChild(a);
      } else {
        const span = document.createElement("span");
        span.className = "placeholder";
        span.textContent = label;
        span.title = "Add this URL in js/main.js (hidden on the live site until set)";
        li.appendChild(span);
      }
      list.appendChild(li);
    });
  });

  /* ---------- Consultation booking ---------- */
  const bookingSlot = document.querySelector("[data-booking]");
  if (bookingSlot && SITE_BOOKING.url) {
    let url;
    try { url = new URL(SITE_BOOKING.url); } catch (e) { url = null; }
    if (url && url.protocol === "https:") {
      bookingSlot.innerHTML = "";
      if (SITE_BOOKING.inline) {
        // Google Calendar appointment pages need ?gv=true to render embedded
        if (url.hostname === "calendar.google.com" && !url.searchParams.has("gv")) {
          url.searchParams.set("gv", "true");
        }
        // Calendly inline embed: tell it where it's embedded and match site colors
        // (colour options apply on paid Calendly plans; ignored otherwise)
        if (url.hostname.endsWith("calendly.com")) {
          url.searchParams.set("embed_type", "Inline");
          if (location.hostname) url.searchParams.set("embed_domain", location.hostname);
          url.searchParams.set("hide_gdpr_banner", "1");
          url.searchParams.set("primary_color", "5b2655");
        }
        const frame = document.createElement("iframe");
        frame.src = url.href;
        frame.title = "Book a consultation";
        frame.loading = "lazy";
        frame.className = "booking-frame";
        bookingSlot.appendChild(frame);
        const alt = document.createElement("p");
        alt.className = "booking-alt";
        alt.innerHTML = 'Calendar not loading? <a target="_blank" rel="noopener">Open it in a new tab</a>.';
        alt.querySelector("a").href = url.href;
        bookingSlot.appendChild(alt);
      } else {
        const card = document.createElement("div");
        card.className = "booking-fallback";
        card.innerHTML = '<h3>Choose a time</h3><p>See my available consultation slots and book one in a couple of clicks.</p><a class="btn" target="_blank" rel="noopener">See available times</a>';
        card.querySelector("a").href = url.href;
        bookingSlot.appendChild(card);
      }
    }
  }

  /* ---------- Course materials ---------- */
  document.querySelectorAll(".course-table tr[data-course]").forEach((row) => {
    const docs = COURSE_DOCS[row.dataset.course] || {};
    row.querySelectorAll("td[data-doc]").forEach((cell) => {
      const path = docs[cell.dataset.doc];
      if (!path) return; // keep the "On request" link
      const a = document.createElement("a");
      a.className = "doc-link";
      a.href = path;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = cell.dataset.doc === "syllabus" ? "Syllabus" : "Evaluations";
      a.setAttribute("aria-label", `${row.dataset.course} ${a.textContent} (PDF, opens in new tab)`);
      cell.replaceChildren(a);
    });
  });

  /* ---------- Portrait fallback ---------- */
  document.querySelectorAll(".portrait img").forEach((img) => {
    const hide = () => { img.style.display = "none"; };
    if (img.complete && img.naturalWidth === 0) hide();
    img.addEventListener("error", hide);
  });

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Reveal on scroll ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  /* ---------- Publication filters ---------- */
  const filters = document.querySelectorAll(".filter");
  const groups = document.querySelectorAll(".pub-group");
  if (filters.length && groups.length) {
    // Fill in counts
    filters.forEach((btn) => {
      const type = btn.dataset.filter;
      const n = type === "all"
        ? document.querySelectorAll(".pub-group .pubs li").length
        : document.querySelectorAll(`.pub-group[data-type="${type}"] .pubs li`).length;
      const c = btn.querySelector(".count");
      if (c) c.textContent = n;
    });

    const apply = (type) => {
      filters.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === type)));
      groups.forEach((g) => { g.hidden = type !== "all" && g.dataset.type !== type; });
    };

    filters.forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.dataset.filter;
        apply(type);
        history.replaceState(null, "", type === "all" ? location.pathname : `#${type}`);
      });
    });

    const initial = location.hash.slice(1);
    if (initial && document.querySelector(`.filter[data-filter="${initial}"]`)) apply(initial);
  }
})();
