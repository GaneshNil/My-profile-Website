/* Progressive enhancement: all content and project details work without JS. */
(() => {
  "use strict";
  const nav = Array.from(document.querySelectorAll(".navigation a"));
  const sections = nav.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  let pending = false;
  function updateNavigation() {
    const header = document.querySelector(".sidebar");
    const offset = window.matchMedia("(max-width: 850px)").matches ? header.getBoundingClientRect().bottom + 30 : 120;
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= offset) current = section;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1];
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
  updateNavigation();

  const copyButton = document.getElementById("copy-email");
  const status = document.getElementById("copy-status");
  if (copyButton && navigator.clipboard && window.isSecureContext) {
    copyButton.hidden = false;
    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("ganeshneel278@gmail.com");
        status.textContent = "Email copied.";
      } catch {
        status.textContent = "Couldn't copy automatically. You can select the email address above.";
      }
    });
  }
})();
