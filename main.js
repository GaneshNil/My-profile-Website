/* Progressive enhancement: all content and project details work without JS. */
(() => {
  "use strict";
  const header = document.querySelector(".bar");
  const toggle = header.querySelector(".toggle");
  const nav = Array.from(header.querySelectorAll(".navigation a, .primary"));
  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
  const setOpen = open => toggle.setAttribute("aria-expanded", String(open));
  toggle.hidden = false;
  toggle.addEventListener("click", () => setOpen(!isOpen()));
  document.addEventListener("click", event => {
    if (!toggle.contains(event.target)) setOpen(false);
  });
  header.addEventListener("keydown", event => {
    if (isOpen() && event.key === "Escape") {
      setOpen(false);
      toggle.focus();
    }
  });
  header.addEventListener("focusout", event => {
    if (!header.contains(event.relatedTarget)) setOpen(false);
  });
  window.matchMedia("(max-width: 880px)").addEventListener("change", () => setOpen(false));

  const sections = nav.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  let pending = false;
  function updateNavigation() {
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 12;
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= offset) current = section;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
      // On tall displays the last two anchors may land at the same scroll position.
      const target = sections.find(section => "#" + section.id === location.hash);
      current = target && target.getBoundingClientRect().top >= offset - 12
        ? target : sections[sections.length - 1];
    }
    nav.forEach(link => {
      const active = link.hash === "#" + current.id;
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    pending = false;
  }
  function queueUpdate() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(updateNavigation);
  }
  window.addEventListener("scroll", queueUpdate, {passive: true});
  window.addEventListener("resize", queueUpdate);
  window.addEventListener("hashchange", queueUpdate);
  new ResizeObserver(queueUpdate).observe(document.querySelector("main"));
  updateNavigation();

  const copyButton = document.getElementById("copy-email");
  const status = document.getElementById("copy-status");
  if (copyButton && navigator.clipboard && window.isSecureContext) {
    copyButton.hidden = false;
    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(document.querySelector(".email-address").textContent);
        status.textContent = "Email copied.";
      } catch {
        status.textContent = "Couldn't copy automatically. You can select the email address above.";
      }
    });
  }

  // Use one-time reveals only where native scroll timelines are unavailable.
  const scrollTimelines = CSS.supports("animation-timeline: view()") &&
    CSS.supports("animation-range: cover 0px cover 20vh");
  if (!scrollTimelines && "IntersectionObserver" in window) {
    const reveal = new IntersectionObserver(entries => {
      let index = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        reveal.unobserve(target);
        target.style.setProperty("--delay", Math.min(index++, 2) * 75 + "ms");
        target.classList.add("arrived");
      }
    });
    document.querySelectorAll("section:not(#education) :is(.section-heading, .glass)")
      .forEach(item => reveal.observe(item));
  }

  const pipeline = document.getElementById("pipeline");
  const preview = document.getElementById("show-python");
  if (pipeline.showModal) {
    const code = document.querySelector(".screen code");
    pipeline.querySelector("form").after(code.cloneNode(true));
    code.setAttribute("aria-hidden", "true");
    preview.hidden = false;
    preview.addEventListener("click", () => {
      resetPointer();
      pipeline.showModal();
    });
  }

  const mouseMotion = matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
  const root = document.documentElement;
  const dot = document.getElementById("custom-cursor");
  const ring = document.getElementById("custom-cursor-follower");
  let surface;
  let frame;

  function resetSurface() {
    if (!surface) return;
    surface.style.removeProperty("--mx");
    surface.style.removeProperty("--my");
    surface = null;
  }

  function resetPointer() {
    cancelAnimationFrame(frame);
    root.classList.remove("custom-pointer");
    resetSurface();
  }

  function trackSurface(x, y) {
    // Measure the stationary container so the transformed child cannot feed back.
    const rect = surface.getBoundingClientRect();
    surface.style.setProperty("--mx", ((x - rect.left) / rect.width - .5).toFixed(3));
    surface.style.setProperty("--my", ((y - rect.top) / rect.height - .5).toFixed(3));
  }

  document.addEventListener("pointermove", event => {
    if (pipeline.open || !mouseMotion.matches || event.pointerType !== "mouse") {
      resetPointer();
      return;
    }
    const {clientX: x, clientY: y, target} = event;
    const position = `translate3d(${x}px, ${y}px, 0)`;
    dot.style.transform = ring.style.transform = position;
    root.classList.add("custom-pointer");
    const next = target.closest("#home, .project-card, .skill");
    if (next !== surface) resetSurface();
    surface = next;
    cancelAnimationFrame(frame);
    if (surface) frame = requestAnimationFrame(() => trackSurface(x, y));
  }, {passive: true});

  mouseMotion.addEventListener("change", () => {
    if (!mouseMotion.matches) resetPointer();
  });
  window.addEventListener("scroll", () => {
    if (surface && !surface.matches(":hover")) {
      cancelAnimationFrame(frame);
      resetSurface();
    }
  }, {passive: true});
  document.addEventListener("pointerleave", resetPointer);
  document.addEventListener("pointercancel", resetPointer);
  document.addEventListener("keydown", resetPointer);
  document.addEventListener("visibilitychange", resetPointer);
  window.addEventListener("blur", resetPointer);
})();
