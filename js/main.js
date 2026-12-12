/**
 * Portfolio Interactions & Dynamic Rendering
 */
(function () {
  "use strict";

  var data = window.PORTFOLIO_DATA || {};
  var profile = data.profile || {};
  var links = profile.links || {};
  var activeCategory = "All";
  var toastTimer = null;

  /**
   * Show a non-intrusive toast message for unconfigured placeholder links or feedback.
   */
  function showToast(message) {
    var toast = document.getElementById("site-toast");
    if (!toast) return;

    toast.textContent = "";
    var parts = message.split("`");
    parts.forEach(function (part, idx) {
      if (idx % 2 === 1) {
        var code = document.createElement("code");
        code.textContent = part;
        toast.appendChild(code);
      } else {
        toast.appendChild(document.createTextNode(part));
      }
    });

    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("visible");
    }, 4200);
  }

  /**
   * Hydrate external profile links (GitHub, LinkedIn, Resume) across the page.
   */
  function initProfileLinks() {
    var linkEls = document.querySelectorAll("[data-profile-link]");
    linkEls.forEach(function (el) {
      var key = el.getAttribute("data-profile-link");
      var url = links[key];

      if (url && typeof url === "string" && url.trim() !== "") {
        var cleanUrl = url.trim();
        el.setAttribute("href", cleanUrl);
        if (key === "resume" && /\.pdf($|\?)/i.test(cleanUrl)) {
          el.setAttribute("download", "");
        }
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      } else {
        el.setAttribute("href", "#");
        el.addEventListener("click", function (event) {
          event.preventDefault();
          var labelMap = {
            github: "GitHub URL",
            linkedin: "LinkedIn URL",
            resume: "Resume PDF path or URL"
          };
          var label = labelMap[key] || "link URL";
          showToast("Add your " + label + " in `js/data.js` to enable this link.");
        });
      }
    });
  }

  /**
   * Return bespoke editorial SVG artwork for a project visual card when no screenshot is set.
   */
  function createProjectVisualSvg(visualType) {
    var svgNS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 480 360");
    svg.setAttribute("aria-hidden", "true");

    function el(tag, attrs, parent) {
      var node = document.createElementNS(svgNS, tag);
      Object.keys(attrs || {}).forEach(function (k) {
        node.setAttribute(k, String(attrs[k]));
      });
      if (parent) parent.appendChild(node);
      return node;
    }

    // Shared soft editorial canvas
    el("rect", { x: 0, y: 0, width: 480, height: 360, fill: "#F2F0EA" }, svg);
    // Subtle grid lines
    for (var gx = 48; gx < 480; gx += 48) {
      el("line", { x1: gx, y1: 0, x2: gx, y2: 360, stroke: "#E2E3DC", "stroke-width": 1 }, svg);
    }
    for (var gy = 48; gy < 360; gy += 48) {
      el("line", { x1: 0, y1: gy, x2: 480, y2: gy, stroke: "#E2E3DC", "stroke-width": 1 }, svg);
    }

    // Window frame
    el("rect", { x: 34, y: 30, width: 412, height: 300, rx: 14, fill: "#FFFFFF", stroke: "#D8DDD7", "stroke-width": 1.5 }, svg);
    el("line", { x1: 34, y1: 66, x2: 446, y2: 66, stroke: "#E2E3DC", "stroke-width": 1 }, svg);
    el("circle", { cx: 56, cy: 48, r: 4.5, fill: "#B54732", opacity: "0.75" }, svg);
    el("circle", { cx: 71, cy: 48, r: 4.5, fill: "#D97706", opacity: "0.8" }, svg);
    el("circle", { cx: 86, cy: 48, r: 4.5, fill: "#1B4332", opacity: "0.8" }, svg);

    if (visualType === "forecast") {
      // Groundwater trend chart + risk bands
      el("rect", { x: 58, y: 90, width: 364, height: 148, rx: 8, fill: "#FAF9F6", stroke: "#E2E3DC" }, svg);
      el("rect", { x: 58, y: 185, width: 364, height: 53, rx: 0, fill: "#F7EBDD", opacity: "0.65" }, svg);
      el("path", {
        d: "M74 148 C118 142, 140 124, 188 134 C232 144, 256 170, 304 178 C344 185, 376 196, 408 210",
        fill: "none",
        stroke: "#1B4332",
        "stroke-width": 3.2,
        "stroke-linecap": "round"
      }, svg);
      el("path", {
        d: "M304 178 C344 185, 376 196, 408 210",
        fill: "none",
        stroke: "#D97706",
        "stroke-width": 3.2,
        "stroke-dasharray": "6 5",
        "stroke-linecap": "round"
      }, svg);
      el("circle", { cx: 304, cy: 178, r: 5.5, fill: "#1B4332" }, svg);
      el("circle", { cx: 408, cy: 210, r: 5.5, fill: "#D97706" }, svg);
      // Bottom stat bars
      el("rect", { x: 58, y: 256, width: 112, height: 52, rx: 8, fill: "#FAF9F6", stroke: "#E2E3DC" }, svg);
      el("rect", { x: 74, y: 272, width: 58, height: 7, rx: 3.5, fill: "#1B4332" }, svg);
      el("rect", { x: 74, y: 287, width: 80, height: 6, rx: 3, fill: "#D8DDD7" }, svg);

      el("rect", { x: 184, y: 256, width: 112, height: 52, rx: 8, fill: "#FAF9F6", stroke: "#E2E3DC" }, svg);
      el("rect", { x: 200, y: 272, width: 64, height: 7, rx: 3.5, fill: "#D97706" }, svg);
      el("rect", { x: 200, y: 287, width: 76, height: 6, rx: 3, fill: "#D8DDD7" }, svg);

      el("rect", { x: 310, y: 256, width: 112, height: 52, rx: 8, fill: "#FAF9F6", stroke: "#E2E3DC" }, svg);
      el("rect", { x: 326, y: 272, width: 52, height: 7, rx: 3.5, fill: "#52796F" }, svg);
      el("rect", { x: 326, y: 287, width: 78, height: 6, rx: 3, fill: "#D8DDD7" }, svg);
    } else if (visualType === "forensics") {
      // Split ELA inspection view
      el("rect", { x: 58, y: 90, width: 170, height: 175, rx: 10, fill: "#FAF9F6", stroke: "#E2E3DC" }, svg);
      el("rect", { x: 252, y: 90, width: 170, height: 175, rx: 10, fill: "#111413" }, svg);
      // Left original frame shapes
      el("circle", { cx: 143, cy: 158, r: 36, fill: "#E2E3DC" }, svg);
      el("rect", { x: 96, y: 206, width: 94, height: 28, rx: 6, fill: "#D8DDD7" }, svg);
      // Right ELA heatmap residual highlight
      el("circle", { cx: 337, cy: 158, r: 36, fill: "none", stroke: "#52796F", "stroke-width": 1.5, "stroke-dasharray": "4 4" }, svg);
      el("rect", { x: 306, y: 132, width: 62, height: 50, rx: 6, fill: "#D97706", opacity: "0.28", stroke: "#D97706", "stroke-width": 2 }, svg);
      el("circle", { cx: 337, cy: 157, r: 9, fill: "#D97706", opacity: "0.85" }, svg);
      el("rect", { x: 286, y: 210, width: 102, height: 8, rx: 4, fill: "#52796F", opacity: "0.65" }, svg);
      // Footer progress bar
      el("rect", { x: 58, y: 282, width: 364, height: 24, rx: 8, fill: "#FAF9F6", stroke: "#E2E3DC" }, svg);
      el("rect", { x: 66, y: 290, width: 240, height: 8, rx: 4, fill: "#1B4332" }, svg);
    } else if (visualType === "vision") {
      // Live Webcam bounding box + facial landmark grid
      el("rect", { x: 58, y: 88, width: 236, height: 218, rx: 12, fill: "#111413" }, svg);
      // Corner reticles
      el("path", { d: "M108 134 L108 118 L124 118 M228 118 L244 118 L244 134 M108 242 L108 258 L124 258 M228 258 L244 258 L244 242", fill: "none", stroke: "#D97706", "stroke-width": 2.5, "stroke-linecap": "round" }, svg);
      // Face silhouette & landmarks
      el("ellipse", { cx: 176, cy: 186, rx: 42, ry: 52, fill: "none", stroke: "#8EAA9D", "stroke-width": 1.6 }, svg);
      el("circle", { cx: 160, cy: 174, r: 3.5, fill: "#A9C5B3" }, svg);
      el("circle", { cx: 192, cy: 174, r: 3.5, fill: "#A9C5B3" }, svg);
      el("circle", { cx: 176, cy: 192, r: 3, fill: "#D97706" }, svg);
      el("path", { d: "M162 210 Q176 220 190 210", fill: "none", stroke: "#A9C5B3", "stroke-width": 2, "stroke-linecap": "round" }, svg);
      // Right telemetry cards
      el("rect", { x: 310, y: 88, width: 112, height: 64, rx: 10, fill: "#FAF9F6", stroke: "#E2E3DC" }, svg);
      el("circle", { cx: 328, cy: 110, r: 5, fill: "#1B4332" }, svg);
      el("rect", { x: 342, y: 106, width: 62, height: 8, rx: 4, fill: "#17211C" }, svg);
      el("rect", { x: 324, y: 126, width: 80, height: 7, rx: 3.5, fill: "#D8DDD7" }, svg);

      el("rect", { x: 310, y: 165, width: 112, height: 64, rx: 10, fill: "#FAF9F6", stroke: "#E2E3DC" }, svg);
      el("rect", { x: 324, y: 184, width: 70, height: 8, rx: 4, fill: "#D97706" }, svg);
      el("rect", { x: 324, y: 202, width: 84, height: 7, rx: 3.5, fill: "#D8DDD7" }, svg);

      el("rect", { x: 310, y: 242, width: 112, height: 64, rx: 10, fill: "#F7EBDD", stroke: "#E2E3DC" }, svg);
      el("rect", { x: 324, y: 262, width: 82, height: 8, rx: 4, fill: "#1B4332" }, svg);
      el("rect", { x: 324, y: 278, width: 60, height: 7, rx: 3.5, fill: "#68756E", opacity: "0.45" }, svg);
    } else if (visualType === "screening") {
      // Parsed resume document + candidate ranking score panel
      el("rect", { x: 56, y: 88, width: 178, height: 218, rx: 10, fill: "#FAF9F6", stroke: "#E2E3DC" }, svg);
      el("circle", { cx: 84, cy: 118, r: 14, fill: "#1B4332", opacity: "0.18" }, svg);
      el("rect", { x: 106, y: 110, width: 98, height: 8, rx: 4, fill: "#17211C" }, svg);
      el("rect", { x: 106, y: 124, width: 72, height: 6, rx: 3, fill: "#D8DDD7" }, svg);
      el("rect", { x: 72, y: 152, width: 144, height: 7, rx: 3.5, fill: "#52796F", opacity: "0.65" }, svg);
      el("rect", { x: 72, y: 168, width: 128, height: 6, rx: 3, fill: "#D8DDD7" }, svg);
      el("rect", { x: 72, y: 183, width: 138, height: 6, rx: 3, fill: "#D8DDD7" }, svg);
      // Extracted skill chips
      el("rect", { x: 72, y: 208, width: 48, height: 20, rx: 10, fill: "#F7EBDD", stroke: "#D97706", "stroke-width": 1 }, svg);
      el("rect", { x: 126, y: 208, width: 54, height: 20, rx: 10, fill: "#F7EBDD", stroke: "#D97706", "stroke-width": 1 }, svg);
      el("rect", { x: 72, y: 236, width: 62, height: 20, rx: 10, fill: "#E2E3DC" }, svg);
      el("rect", { x: 140, y: 236, width: 46, height: 20, rx: 10, fill: "#E2E3DC" }, svg);

      // Right candidate ranking & match score bars
      el("rect", { x: 252, y: 88, width: 172, height: 64, rx: 10, fill: "#1B4332" }, svg);
      el("rect", { x: 268, y: 106, width: 88, height: 8, rx: 4, fill: "#FAF9F6" }, svg);
      el("rect", { x: 268, y: 124, width: 140, height: 10, rx: 5, fill: "#35423B" }, svg);
      el("rect", { x: 268, y: 124, width: 118, height: 10, rx: 5, fill: "#D97706" }, svg);

      el("rect", { x: 252, y: 165, width: 172, height: 64, rx: 10, fill: "#FAF9F6", stroke: "#E2E3DC" }, svg);
      el("rect", { x: 268, y: 183, width: 76, height: 8, rx: 4, fill: "#17211C" }, svg);
      el("rect", { x: 268, y: 201, width: 140, height: 10, rx: 5, fill: "#E2E3DC" }, svg);
      el("rect", { x: 268, y: 201, width: 102, height: 10, rx: 5, fill: "#52796F" }, svg);

      el("rect", { x: 252, y: 242, width: 172, height: 64, rx: 10, fill: "#FAF9F6", stroke: "#E2E3DC" }, svg);
      el("rect", { x: 268, y: 260, width: 84, height: 8, rx: 4, fill: "#17211C" }, svg);
      el("rect", { x: 268, y: 278, width: 140, height: 10, rx: 5, fill: "#E2E3DC" }, svg);
      el("rect", { x: 268, y: 278, width: 82, height: 10, rx: 5, fill: "#8EAA9D" }, svg);
    } else {
      // Spark & ETL Pipeline DAG nodes
      el("path", { d: "M128 145 L196 145 M128 245 L196 175 M284 160 L346 160 M284 185 L346 245", fill: "none", stroke: "#52796F", "stroke-width": 2.4 }, svg);
      // Source nodes
      el("rect", { x: 56, y: 116, width: 76, height: 58, rx: 10, fill: "#FAF9F6", stroke: "#D8DDD7", "stroke-width": 1.5 }, svg);
      el("rect", { x: 70, y: 134, width: 48, height: 7, rx: 3.5, fill: "#1B4332" }, svg);
      el("rect", { x: 70, y: 149, width: 36, height: 6, rx: 3, fill: "#D8DDD7" }, svg);

      el("rect", { x: 56, y: 214, width: 76, height: 58, rx: 10, fill: "#FAF9F6", stroke: "#D8DDD7", "stroke-width": 1.5 }, svg);
      el("rect", { x: 70, y: 232, width: 48, height: 7, rx: 3.5, fill: "#D97706" }, svg);
      el("rect", { x: 70, y: 247, width: 36, height: 6, rx: 3, fill: "#D8DDD7" }, svg);

      // Center Spark ETL node
      el("rect", { x: 192, y: 128, width: 96, height: 92, rx: 12, fill: "#1B4332" }, svg);
      el("rect", { x: 210, y: 152, width: 60, height: 8, rx: 4, fill: "#FAF9F6" }, svg);
      el("rect", { x: 210, y: 170, width: 44, height: 7, rx: 3.5, fill: "#A9C5B3" }, svg);
      el("rect", { x: 210, y: 187, width: 52, height: 7, rx: 3.5, fill: "#D97706" }, svg);

      // Sink nodes
      el("rect", { x: 344, y: 126, width: 80, height: 62, rx: 10, fill: "#F7EBDD", stroke: "#D97706", "stroke-width": 1.4 }, svg);
      el("rect", { x: 360, y: 146, width: 48, height: 7, rx: 3.5, fill: "#17211C" }, svg);
      el("rect", { x: 360, y: 161, width: 38, height: 6, rx: 3, fill: "#68756E", opacity: "0.5" }, svg);

      el("rect", { x: 344, y: 214, width: 80, height: 62, rx: 10, fill: "#FAF9F6", stroke: "#D8DDD7", "stroke-width": 1.5 }, svg);
      el("rect", { x: 360, y: 234, width: 48, height: 7, rx: 3.5, fill: "#52796F" }, svg);
      el("rect", { x: 360, y: 249, width: 40, height: 6, rx: 3, fill: "#D8DDD7" }, svg);
    }

    return svg;
  }

  /**
   * Render filter buttons for the Featured Projects section.
   */
  function renderProjectFilters() {
    var container = document.getElementById("project-filters");
    if (!container) return;

    var categories = data.projectCategories || ["All"];
    container.textContent = "";

    categories.forEach(function (category) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn w-chip" + (category === activeCategory ? " selected" : "");
      btn.textContent = category;
      btn.setAttribute("aria-pressed", category === activeCategory ? "true" : "false");

      btn.addEventListener("click", function () {
        activeCategory = category;
        renderProjectFilters();
        renderProjects();
      });

      container.appendChild(btn);
    });
  }

  /**
   * Render project cards from PORTFOLIO_DATA.projects.
   */
  function renderProjects() {
    var grid = document.getElementById("project-grid");
    if (!grid) return;

    var projects = data.projects || [];
    var filtered =
      activeCategory === "All"
        ? projects
        : projects.filter(function (p) {
            return p.category === activeCategory;
          });

    grid.textContent = "";

    if (filtered.length === 0) {
      var empty = document.createElement("p");
      empty.className = "w-muted";
      empty.textContent = "No projects match this category yet.";
      grid.appendChild(empty);
      return;
    }

    filtered.forEach(function (proj) {
      var card = document.createElement("article");
      card.className = "project-card w-card";

      // Visual column
      var visual = document.createElement("div");
      visual.className = "project-visual";
      if (proj.image && proj.image.trim() !== "") {
        var img = document.createElement("img");
        img.src = proj.image;
        img.alt = proj.title + " preview";
        img.loading = "lazy";
        visual.appendChild(img);
      } else {
        visual.appendChild(createProjectVisualSvg(proj.visualType));
      }

      // Copy column
      var copy = document.createElement("div");
      copy.className = "project-copy";

      if (proj.badge) {
        var badge = document.createElement("span");
        badge.className = "project-badge w-badge";
        badge.textContent = proj.badge;
        copy.appendChild(badge);
      }

      var title = document.createElement("h3");
      title.className = "project-title";
      title.textContent = proj.title;
      copy.appendChild(title);

      if (proj.meta) {
        var meta = document.createElement("p");
        meta.className = "project-meta";
        meta.textContent = proj.meta;
        copy.appendChild(meta);
      }

      if (proj.description) {
        var desc = document.createElement("p");
        desc.className = "project-desc";
        desc.textContent = proj.description;
        copy.appendChild(desc);
      }

      if (Array.isArray(proj.highlights) && proj.highlights.length > 0) {
        var highlightsWrap = document.createElement("div");
        highlightsWrap.className = "project-highlights";
        proj.highlights.forEach(function (item) {
          var box = document.createElement("div");
          box.className = "highlight-box";
          var lbl = document.createElement("span");
          lbl.className = "highlight-label";
          lbl.textContent = item.label;
          var val = document.createElement("span");
          val.className = "highlight-value";
          val.textContent = item.value;
          box.appendChild(lbl);
          box.appendChild(val);
          highlightsWrap.appendChild(box);
        });
        copy.appendChild(highlightsWrap);
      }

      if (Array.isArray(proj.tech) && proj.tech.length > 0) {
        var chipsWrap = document.createElement("div");
        chipsWrap.className = "project-tech-chips";
        proj.tech.forEach(function (tag) {
          var chip = document.createElement("span");
          chip.className = "project-chip";
          chip.textContent = tag;
          chipsWrap.appendChild(chip);
        });
        copy.appendChild(chipsWrap);
      }

      var linksWrap = document.createElement("div");
      linksWrap.className = "project-links";
      if (proj.githubUrl && proj.githubUrl.trim() !== "") {
        var ghLink = document.createElement("a");
        ghLink.className = "project-link";
        ghLink.href = proj.githubUrl;
        ghLink.target = "_blank";
        ghLink.rel = "noopener noreferrer";
        ghLink.textContent = "Source code ↗";
        linksWrap.appendChild(ghLink);
      }
      if (proj.demoUrl && proj.demoUrl.trim() !== "") {
        var demoLink = document.createElement("a");
        demoLink.className = "project-link";
        demoLink.href = proj.demoUrl;
        demoLink.target = "_blank";
        demoLink.rel = "noopener noreferrer";
        demoLink.textContent = "Live preview ↗";
        linksWrap.appendChild(demoLink);
      }
      if (!proj.githubUrl && !proj.demoUrl) {
        var askLink = document.createElement("a");
        askLink.className = "project-link";
        askLink.href = "#contact";
        askLink.textContent = "Request architecture walkthrough ↗";
        linksWrap.appendChild(askLink);
      }
      copy.appendChild(linksWrap);

      card.appendChild(visual);
      card.appendChild(copy);
      grid.appendChild(card);
    });
  }

  /**
   * Toggle scrolled state on the floating navbar using rAF-throttled passive scroll.
   */
  function initNavbarScroll() {
    var navOuter = document.querySelector ? document.querySelector(".site-nav-outer") : null;
    if (!navOuter || typeof window.addEventListener !== "function") return;

    var ticking = false;
    function updateScrolled() {
      ticking = false;
      var y = window.scrollY || window.pageYOffset || 0;
      if (y > 24) {
        navOuter.classList.add("is-scrolled");
      } else {
        navOuter.classList.remove("is-scrolled");
      }
    }

    updateScrolled();
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          if (typeof window.requestAnimationFrame === "function") {
            window.requestAnimationFrame(updateScrolled);
          } else {
            updateScrolled();
          }
        }
      },
      { passive: true }
    );
  }

  /**
   * Highlight the active navigation item and glide the shared underline indicator.
   */
  function initScrollSpy() {
    var navLinksContainer = document.querySelector ? document.querySelector(".nav-links") : null;
    var indicator = document.querySelector ? document.querySelector(".nav-active-indicator") : null;
    var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-links a[href^='#']"));
    if (!navLinks.length) return;

    var activeLink = null;
    var scrollLockUntil = 0;

    function positionIndicator(link) {
      if (!indicator) return;
      if (!link) {
        indicator.classList.remove("is-visible");
        return;
      }

      var x = link.offsetLeft || 0;
      var w = link.offsetWidth || 0;
      var targetTransform = "translate3d(" + x + "px, 0, 0) scaleX(" + w / 100 + ")";

      if (!indicator.classList.contains("is-visible")) {
        indicator.style.transition = "opacity 0.2s ease";
        indicator.style.transform = targetTransform;
        void indicator.offsetWidth;
        indicator.style.transition = "";
        indicator.classList.add("is-visible");
      } else {
        indicator.style.transform = targetTransform;
      }
    }

    function setActiveLink(link) {
      if (activeLink === link) {
        if (link) positionIndicator(link);
        return;
      }
      activeLink = link;
      navLinks.forEach(function (l) {
        l.classList.remove("is-active");
      });
      if (link) {
        link.classList.add("is-active");
      }
      positionIndicator(link);
    }

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        scrollLockUntil = Date.now() + 700;
        setActiveLink(link);
      });
    });

    if (typeof window.addEventListener === "function") {
      var unlockScrollSpy = function () {
        scrollLockUntil = 0;
      };
      window.addEventListener("wheel", unlockScrollSpy, { passive: true });
      window.addEventListener("touchstart", unlockScrollSpy, { passive: true });
      window.addEventListener("resize", function () {
        if (activeLink) positionIndicator(activeLink);
      });
    }

    if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === "function") {
      document.fonts.ready.then(function () {
        if (activeLink) positionIndicator(activeLink);
      });
    }

    if (navLinksContainer && typeof ResizeObserver === "function") {
      var ro = new ResizeObserver(function () {
        if (activeLink) positionIndicator(activeLink);
      });
      ro.observe(navLinksContainer);
    }

    if (!("IntersectionObserver" in window)) return;

    var sectionMap = new Map();
    navLinks.forEach(function (link) {
      var id = link.getAttribute("href").slice(1);
      var target = document.getElementById(id);
      if (target) sectionMap.set(target, link);
    });

    var heroEl = document.getElementById("hero");

    var observer = new IntersectionObserver(
      function (entries) {
        if (Date.now() < scrollLockUntil) return;
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          if (entry.target === heroEl) {
            setActiveLink(null);
            return;
          }
          var link = sectionMap.get(entry.target);
          if (link) setActiveLink(link);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    if (heroEl) observer.observe(heroEl);
    sectionMap.forEach(function (_link, section) {
      observer.observe(section);
    });
  }

  /**
   * Contact form submission handler via Web3Forms POST API.
   */
  function initContactForm() {
    var form = document.getElementById("contact-form");
    var feedback = document.getElementById("contact-feedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", async function (event) {
      event.preventDefault();

      var nameInput = document.getElementById("contact-name");
      var emailInput = document.getElementById("contact-email");
      var msgInput = document.getElementById("contact-message");
      var submitBtn = form.querySelector("button[type='submit']");

      var name = nameInput.value.trim();
      var email = emailInput.value.trim();
      var message = msgInput.value.trim();

      if (!name || !email || !message) {
        feedback.className = "form-feedback w-status-error";
        feedback.textContent = "Please complete your name, email, and message before sending.";
        feedback.hidden = false;
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedback.className = "form-feedback w-status-error";
        feedback.textContent = "Please enter a valid email address.";
        feedback.hidden = false;
        return;
      }

      var endpoint = (profile.formEndpoint && profile.formEndpoint.trim()) || "https://api.web3forms.com/submit";
      var accessKey = (profile.access_key && profile.access_key.trim()) || "ad6ad9ce-fdde-4edf-b7fd-0c8031b5e595";
      var originalBtnText = submitBtn ? submitBtn.textContent : "Send message ↗";

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }
      feedback.hidden = true;

      try {
        var res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            access_key: accessKey,
            subject: "New Portfolio Enquiry from " + name,
            name: name,
            email: email,
            message: message
          })
        });

        var result = null;
        if (typeof res.json === "function") {
          try {
            result = await res.json();
          } catch (_parseErr) {
            result = null;
          }
        }

        if (!res.ok || (result && result.success === false)) {
          throw new Error((result && result.message) || "Request failed");
        }

        feedback.className = "form-feedback w-status-success";
        feedback.textContent = "Thanks! Your message has been sent directly to Krishna.";
        feedback.hidden = false;
        form.reset();
      } catch (_err) {
        showContactErrorFallback(feedback);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  }

  function showContactErrorFallback(feedback) {
    var targetEmail = profile.email || "krishnasahu9446@gmail.com";

    feedback.className = "form-feedback w-status-error";
    feedback.textContent = "";

    var msgPara = document.createElement("p");
    msgPara.appendChild(
      document.createTextNode("Unable to send your message right now. Please try again or reach out directly at ")
    );
    var emailLink = document.createElement("a");
    emailLink.href = "mailto:" + targetEmail;
    emailLink.className = "w-link";
    emailLink.textContent = targetEmail;
    msgPara.appendChild(emailLink);
    msgPara.appendChild(document.createTextNode("."));
    feedback.appendChild(msgPara);

    feedback.hidden = false;
  }

  document.addEventListener("DOMContentLoaded", function () {
    initNavbarScroll();
    initProfileLinks();
    renderProjectFilters();
    renderProjects();
    initScrollSpy();
    initContactForm();
  });
})();
