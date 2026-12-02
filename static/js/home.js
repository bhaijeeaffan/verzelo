document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------------------------
     1. LIVING EDITORIAL HERO SWITCHER
     ------------------------------------------------------------------ */
  const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
  const heroTabs = Array.from(document.querySelectorAll(".hero-tab"));
  const heroCaption = document.getElementById("heroSlideCaption");
  const heroSection = document.getElementById("editorialHero");
  let heroIndex = 0;
  let heroTimer = null;

  function setHeroSlide(idx) {
    if (!heroSlides.length) return;
    heroIndex = (idx + heroSlides.length) % heroSlides.length;

    heroSlides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === heroIndex);
    });

    heroTabs.forEach((tab, i) => {
      tab.classList.remove("is-active");
      // Force reflow so the 6s progress bar restarts cleanly
      void tab.offsetWidth;
      if (i === heroIndex) {
        tab.classList.add("is-active");
        if (heroCaption && tab.dataset.caption) {
          heroCaption.textContent = tab.dataset.caption;
        }
      }
    });
  }

  function startHeroAuto() {
    stopHeroAuto();
    heroTimer = window.setInterval(() => setHeroSlide(heroIndex + 1), 6000);
  }
  function stopHeroAuto() {
    if (heroTimer) {
      window.clearInterval(heroTimer);
      heroTimer = null;
    }
  }

  if (heroTabs.length) {
    heroTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        setHeroSlide(Number(tab.dataset.target || 0));
        startHeroAuto();
      });
    });
    heroSection?.addEventListener("mouseenter", stopHeroAuto);
    heroSection?.addEventListener("mouseleave", startHeroAuto);
    startHeroAuto();
  }

  /* ------------------------------------------------------------------
     2. CURATED EDIT LIVE FILTER TABS
     ------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll(".filter-pill");
  const productItems = document.querySelectorAll("#curatedProductGrid .editorial-item");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });

      productItems.forEach((item) => {
        const tags = (item.dataset.tags || "").split(/\s+/);
        const match = filter === "all" || tags.includes(filter);
        item.classList.toggle("is-hidden", !match);
        if (match) {
          item.classList.add("is-visible");
        }
      });
    });
  });

  /* ------------------------------------------------------------------
     3. INTERACTIVE "HOW TO STYLE IT" LOOKBOOK CHAPTERS
     ------------------------------------------------------------------ */
  const chapterRows = document.querySelectorAll(".chapter-row");
  const lookPhotos = document.querySelectorAll(".styling-photo");
  const lookIndexDisplay = document.getElementById("lookIndexDisplay");
  const lookFabricNote = document.getElementById("lookFabricNote");
  const stylingCta = document.getElementById("stylingCta");

  chapterRows.forEach((row, idx) => {
    row.addEventListener("click", () => {
      const lookId = row.dataset.look;
      chapterRows.forEach((r) => r.classList.toggle("is-active", r === row));
      lookPhotos.forEach((img) => img.classList.toggle("is-active", img.dataset.look === lookId));
      if (lookIndexDisplay) {
        lookIndexDisplay.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(chapterRows.length).padStart(2, "0")}`;
      }
      if (lookFabricNote && row.dataset.note) {
        lookFabricNote.textContent = row.dataset.note;
      }
      if (stylingCta && row.dataset.href) {
        stylingCta.href = row.dataset.href;
      }
    });
  });

  /* ------------------------------------------------------------------
     4. INTERACTIVE MATERIAL & CRAFTSMANSHIP ATELIER
     ------------------------------------------------------------------ */
  const craftItems = document.querySelectorAll(".craft-item");
  const craftImg = document.getElementById("craftPreviewImg");
  const craftFeel = document.getElementById("craftFeelText");
  const craftCare = document.getElementById("craftCareText");

  function activateCraft(item) {
    craftItems.forEach((el) => el.classList.toggle("is-active", el === item));
    if (craftFeel && item.dataset.craftFeel) craftFeel.textContent = item.dataset.craftFeel;
    if (craftCare && item.dataset.craftCare) craftCare.textContent = item.dataset.craftCare;

    if (craftImg && item.dataset.craftImg && craftImg.src !== item.dataset.craftImg) {
      craftImg.classList.add("is-swapping");
      window.setTimeout(() => {
        craftImg.src = item.dataset.craftImg;
        craftImg.onload = () => craftImg.classList.remove("is-swapping");
        window.setTimeout(() => craftImg.classList.remove("is-swapping"), 260);
      }, 140);
    }
  }

  craftItems.forEach((item) => {
    item.addEventListener("mouseenter", () => activateCraft(item));
    item.addEventListener("click", () => activateCraft(item));
  });

  /* ------------------------------------------------------------------
     5. INTERACTIVE PERSONAL STYLE FINDER
     ------------------------------------------------------------------ */
  const finderState = { mood: "minimal", occasion: "everyday" };
  const finderRecs = {
    "minimal-everyday": {
      title: "The Monochrome Scarf & Cotton Capsule",
      desc: "Crisp neutral essentials and fluid silk layers designed for effortless daily repetition.",
      href: "/products/?category=Everyday%20Essentials"
    },
    "minimal-work": {
      title: "Sculptural Tailoring & Silk Twill",
      desc: "Refined low-contrast pieces that elevate blazers, shirts, and studio uniforms.",
      href: "/products/?category=Tailored%20Outerwear"
    },
    "minimal-gift": {
      title: "Signature Neutral Silk Gift Edit",
      desc: "Timeless ivory and charcoal weaves that pair effortlessly with any wardrobe.",
      href: "/products/?category=Silk%20Scarves"
    },
    "expressive-everyday": {
      title: "Printed Scarves & Color Accents",
      desc: "Botanical prints and luminous palettes that turn simple denim into a look.",
      href: "/products/?category=Silk%20Scarves"
    },
    "expressive-work": {
      title: "Gallery-Ready Statement Layers",
      desc: "Artful patterns woven in lightweight silk to bring quiet character to weekday tailoring.",
      href: "/products/?category=Silk%20Scarves"
    },
    "expressive-gift": {
      title: "The Collector's Print Selection",
      desc: "Vibrant, conversation-starting silk scarves wrapped and ready to delight.",
      href: "/products/?category=Silk%20Scarves"
    },
    "cozy-everyday": {
      title: "Soft Cashmere & Relaxed Essentials",
      desc: "Brushed, cloud-soft knits and breathable cottons built for unhurried weekends.",
      href: "/products/?category=Cashmere%20%26%20Wraps"
    },
    "cozy-work": {
      title: "Warm Commute Layering Edit",
      desc: "Feather-light cashmere blends that keep their shape from chilly mornings to evening.",
      href: "/products/?category=Cashmere%20%26%20Wraps"
    },
    "cozy-gift": {
      title: "Winter Warmth & Soft Knit Bundle",
      desc: "Tactile, enveloping pieces chosen for comfort that lasts season after season.",
      href: "/products/?category=Cashmere%20%26%20Wraps"
    }
  };

  const finderTitle = document.getElementById("finderRecTitle");
  const finderDesc = document.getElementById("finderRecDesc");
  const finderLink = document.getElementById("finderRecLink");

  document.querySelectorAll(".finder-options").forEach((group) => {
    const key = group.dataset.finderGroup;
    group.querySelectorAll(".finder-choice").forEach((btn) => {
      btn.addEventListener("click", () => {
        group.querySelectorAll(".finder-choice").forEach((b) => b.classList.toggle("is-active", b === btn));
        finderState[key] = btn.dataset.value;
        const rec = finderRecs[`${finderState.mood}-${finderState.occasion}`] || finderRecs["minimal-everyday"];
        if (finderTitle) finderTitle.textContent = rec.title;
        if (finderDesc) finderDesc.textContent = rec.desc;
        if (finderLink) finderLink.href = rec.href;
      });
    });
  });

  /* ------------------------------------------------------------------
     6. EDITORIAL COMMUNITY VOICES SWITCHER
     ------------------------------------------------------------------ */
  const voiceSlides = Array.from(document.querySelectorAll(".voice-slide"));
  const voicesCounter = document.getElementById("voicesCounter");
  let voiceIdx = 0;

  function showVoice(next) {
    if (!voiceSlides.length) return;
    voiceIdx = (next + voiceSlides.length) % voiceSlides.length;
    voiceSlides.forEach((s, i) => s.classList.toggle("is-active", i === voiceIdx));
    if (voicesCounter) {
      voicesCounter.textContent = `${String(voiceIdx + 1).padStart(2, "0")} / ${String(voiceSlides.length).padStart(2, "0")}`;
    }
  }

  document.querySelector(".voice-nav-btn.prev")?.addEventListener("click", () => showVoice(voiceIdx - 1));
  document.querySelector(".voice-nav-btn.next")?.addEventListener("click", () => showVoice(voiceIdx + 1));

  /* ------------------------------------------------------------------
     7. QUICK-VIEW SLIDE-OVER DRAWER
     ------------------------------------------------------------------ */
  const qvBackdrop = document.getElementById("qvBackdrop");
  const qvDrawer = document.getElementById("qvDrawer");
  const qvClose = document.getElementById("qvClose");

  function openQuickView(btn) {
    if (!qvDrawer || !qvBackdrop) return;
    const price = btn.dataset.price || "0";
    const original = btn.dataset.original || "";

    document.getElementById("qvImage").src = btn.dataset.image || "";
    document.getElementById("qvImage").alt = btn.dataset.name || "";
    document.getElementById("qvCategory").textContent = btn.dataset.category || "Collection";
    document.getElementById("qvTitle").textContent = btn.dataset.name || "";
    document.getElementById("qvPrice").textContent = `$${price}`;
    document.getElementById("qvOriginal").textContent = original ? `$${original}` : "";
    document.getElementById("qvDesc").textContent = btn.dataset.description || "";
    document.getElementById("qvFullLink").href = btn.dataset.url || "#";

    document.getElementById("qvInputId").value = btn.dataset.id || "";
    document.getElementById("qvInputName").value = btn.dataset.name || "";
    document.getElementById("qvInputPrice").value = price;
    document.getElementById("qvInputImage").value = btn.dataset.rawImage || "";

    qvBackdrop.classList.add("is-open");
    qvDrawer.classList.add("is-open");
    qvDrawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeQuickView() {
    qvBackdrop?.classList.remove("is-open");
    qvDrawer?.classList.remove("is-open");
    qvDrawer?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".quick-view-trigger").forEach((btn) => {
    btn.addEventListener("click", () => openQuickView(btn));
  });
  qvClose?.addEventListener("click", closeQuickView);
  qvBackdrop?.addEventListener("click", closeQuickView);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && qvDrawer?.classList.contains("is-open")) {
      closeQuickView();
    }
  });

  /* ------------------------------------------------------------------
     8. SCROLL REVEAL MOTION
     ------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  document.body.classList.add("motion-ready");
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );
  revealItems.forEach((item) => observer.observe(item));
});
