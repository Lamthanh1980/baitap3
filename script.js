// script.js
document.addEventListener('DOMContentLoaded', function () {
  // Year footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Modal elements
  const modal = document.getElementById('productModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalPrice = document.getElementById('modalPrice');
  const modalDesc = document.getElementById('modalDesc');
  const modalImg = document.getElementById('modalImg');

  // Open modal with product data
  function openModalWithData(data) {
    modalTitle.textContent = data.name || 'Sản phẩm';
    modalPrice.textContent = data.price || '';
    modalDesc.textContent = data.desc || '';
    // If you have image url, set background or <img>, here we just show name placeholder
    modalImg.textContent = data.name || 'Ảnh sản phẩm';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    // trap focus (basic)
    document.body.style.overflow = 'hidden';
  }

  // Close modal
  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Attach click handlers to product cards & buttons
  const productCards = document.querySelectorAll('.product-card');
  productCards.forEach(card => {
    card.addEventListener('click', function (e) {
      // if clicked the 'Thêm vào giỏ' in modal later, ignore; here handle card click to open modal
      const data = {
        id: card.dataset.id,
        name: card.dataset.name,
        price: card.dataset.price,
        desc: card.dataset.desc,
        img: card.dataset.img
      };
      openModalWithData(data);
    });
  });

  // Close when overlay or close button clicked
  modal.addEventListener('click', function (e) {
    const target = e.target;
    if (target.dataset && target.dataset.close === "true") closeModal();
  });

  // ESC key closes modal
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  // Simple subscribe form handling
  const subscribeForm = document.getElementById('subscribeForm');
  if (subscribeForm) {
    subscribeForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = subscribeForm.querySelector('input[name="email"]').value;
      // normally send to server via fetch; here just show a quick message
      alert(`Cảm ơn! Email ${email} đã được đăng ký.`);
      subscribeForm.reset();
    });
  }

  // Example add to cart action in modal (placeholder)
  const addToCartBtn = document.getElementById('addToCart');
  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', function () {
      const productName = modalTitle.textContent;
      alert(`Đã thêm "${productName}" vào giỏ hàng (demo).`);
      closeModal();
    });
  }

  // Progressive enhancement: keyboard navigation for product cards
  productCards.forEach(card => {
    card.setAttribute('tabindex', '0');
    card.addEventListener('keypress', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        card.click();
      }
    });
  });

});
