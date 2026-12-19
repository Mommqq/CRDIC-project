document.addEventListener("DOMContentLoaded", () => {
  // 1. Generic accessible tab groups
  document.querySelectorAll("[data-tabs]").forEach((group) => {
    const buttons = group.querySelectorAll(".tab-btn");
    const panelsContainer = group.dataset.panels
      ? document.getElementById(group.dataset.panels)
      : group.parentElement;
    if (!panelsContainer) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.target;
        buttons.forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");

        panelsContainer.querySelectorAll(":scope > .tab-panel").forEach((panel) => {
          panel.classList.toggle("is-active", panel.id === targetId);
        });
      });
    });
  });

  // 2. Click-to-zoom lightbox for figures and qualitative crops
  const lightbox = document.getElementById("lightbox");
  if (lightbox) {
    const lbImg = lightbox.querySelector(".lightbox__img");
    const lbCap = lightbox.querySelector(".lightbox__caption");
    const lbClose = lightbox.querySelector(".lightbox__close");

    const openLightbox = (src, alt, caption) => {
      lbImg.src = src;
      lbImg.alt = alt || "";
      lbCap.textContent = caption || alt || "";
      lightbox.classList.add("is-open");
      document.body.style.overflow = "hidden";
    };

    const closeLightbox = () => {
      lightbox.classList.remove("is-open");
      lbImg.src = "";
      document.body.style.overflow = "";
    };

    document.querySelectorAll("[data-zoom]").forEach((el) => {
      el.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        const img = el.tagName === "IMG" ? el : el.querySelector("img");
        if (!img) return;
        const cap = el.dataset.caption || img.alt || "";
        openLightbox(img.src, img.alt, cap);
      });
    });

    lbClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
        closeLightbox();
      }
    });
  }

  // 3. One-click BibTeX copy
  const copyBtn = document.getElementById("copy-bibtex");
  const bibCode = document.getElementById("bibtex-code");
  if (copyBtn && bibCode) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(bibCode.textContent.trim());
        const prev = copyBtn.textContent;
        copyBtn.textContent = "Copied";
        setTimeout(() => { copyBtn.textContent = prev; }, 1600);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(bibCode);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    });
  }
});
