document.addEventListener('DOMContentLoaded', () => {

  const toggleBodyScroll = (isLocked) => {
    if (isLocked) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
  };

  // 1. FAQ 手風琴摺疊功能
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        faqItems.forEach(otherItem => {
          if (otherItem !== item && otherItem.classList.contains('active')) {
            otherItem.classList.remove('active');
          }
        });
        item.classList.toggle('active');
      });
    }
  });

  // 2. 手機版漢堡選單切換
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-menu a');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      hamburger.classList.toggle('active');
      toggleBodyScroll(isOpen);
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        hamburger.classList.remove('active');
        toggleBodyScroll(false);
      });
    });
  }

  // 3. 預訂生日蛋糕互動彈窗 (Modal)
  const orderModal = document.getElementById('orderModal');
  const closeModal = document.getElementById('closeModal');
  const orderBtns = document.querySelectorAll('.btn-order-trigger');

  orderBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (orderModal) {
        orderModal.classList.add('show');
        toggleBodyScroll(true);
      }
    });
  });

  if (closeModal) {
    closeModal.addEventListener('click', () => {
      if (orderModal) {
        orderModal.classList.remove('show');
        toggleBodyScroll(false);
      }
    });
  }

  window.addEventListener('click', (e) => {
    if (e.target === orderModal) {
      orderModal.classList.remove('show');
      toggleBodyScroll(false);
    }
  });

});
