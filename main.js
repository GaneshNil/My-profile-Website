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
})();
