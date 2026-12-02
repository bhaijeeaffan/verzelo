document.addEventListener("DOMContentLoaded", () => {
  /* Filter Slide-Over Drawer */
  const openFilterBtn = document.getElementById("openFilterDrawer");
  const filterDrawer = document.getElementById("filterDrawer");
  const filterBackdrop = document.getElementById("filterBackdrop");
  const closeFilterBtn = document.getElementById("drawerCloseBtn");

  function openFilters() {
    filterDrawer?.classList.add("is-open");
    filterBackdrop?.classList.add("is-open");
    filterDrawer?.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeFilters() {
    filterDrawer?.classList.remove("is-open");
    filterBackdrop?.classList.remove("is-open");
    filterDrawer?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  openFilterBtn?.addEventListener("click", openFilters);
  closeFilterBtn?.addEventListener("click", closeFilters);
  filterBackdrop?.addEventListener("click", closeFilters);

  /* Grid Density Switcher (3 vs 4 columns) */
  const shopGrid = document.getElementById("shopProductGrid");
  document.querySelectorAll(".density-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cols = btn.dataset.cols || "3";
      document.querySelectorAll(".density-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      shopGrid?.classList.toggle("cols-3", cols === "3");
      shopGrid?.classList.toggle("cols-4", cols === "4");
    });
  });

  /* Quick-View Drawer */
  const qvDrawer = document.getElementById("qvDrawer");
  const qvBackdrop = document.getElementById("qvBackdrop");
  const qvClose = document.getElementById("qvClose");

  function openQv(btn) {
    if (!qvDrawer) return;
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

    qvDrawer.classList.add("is-open");
    qvBackdrop?.classList.add("is-open");
    qvDrawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeQv() {
    qvDrawer?.classList.remove("is-open");
    qvBackdrop?.classList.remove("is-open");
    qvDrawer?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".shop-qv-btn").forEach((btn) => {
    btn.addEventListener("click", () => openQv(btn));
  });
  qvClose?.addEventListener("click", closeQv);
  qvBackdrop?.addEventListener("click", closeQv);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeFilters();
      closeQv();
    }
  });
});
