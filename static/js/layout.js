document.addEventListener('DOMContentLoaded', () => {
  // ✅ Hamburger toggle
  document.querySelector('.nav-toggle')?.addEventListener('click', () => {
    document.querySelector('.nav-menu')
      .classList.toggle('mobile-active');
  });

  // ✅ Size buttons
  document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.getElementById('selectedSize').value = this.dataset.size;
      document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // ✅ Change quantity
  window.changeQty = function (delta) {
    let input = document.querySelector('.qty-input');
    let val = parseInt(input.value);
    if (val + delta >= 1) input.value = val + delta;
  };

  // ✅ Change image
  window.changeMainImage = function (src, el) {
    const mainImg = document.getElementById("mainImage");
    mainImg.src = src;

    document.querySelectorAll(".thumb").forEach(t => t.classList.remove("active"));
    el.classList.add("active");
  };

  // ✅ Toggle dropdown
  window.toggleDropdown = function (event) {
    event.preventDefault();
    const menu = document.getElementById("userDropdown");
    menu.style.display = (menu.style.display === "block") ? "none" : "block";
  };

  // ✅ Close dropdown when clicked outside
  window.addEventListener("click", function (event) {
    if (!event.target.closest('.dropdown')) {
      const dropdowns = document.getElementsByClassName("dropdown-menu");
      for (let i = 0; i < dropdowns.length; i++) {
        dropdowns[i].style.display = "none";
      }
    }
  });

  // ✅ Sticky nav subtle state on scroll
  const nav = document.querySelector('.main-nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ✅ Newsletter interactive feedback
  const promoForm = document.getElementById('newsletterPromoForm');
  const promoFeedback = document.getElementById('newsletterFeedback');
  if (promoForm && promoFeedback) {
    promoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = promoForm.querySelector('.promo-input');
      if (input && input.value.trim()) {
        promoFeedback.textContent = `Welcome to Verzelo — ${input.value.trim()} is on the list.`;
        input.value = '';
      }
    });
  }

});
