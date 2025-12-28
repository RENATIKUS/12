document.addEventListener('DOMContentLoaded', function() {
    // Элементы меню
    const header = document.querySelector('.header');
    const burger = document.querySelector('.header__burger');
    const nav = document.querySelector('.header__nav');
    const menu = document.querySelector('.header__menu');
    const dropdowns = document.querySelectorAll('.header__menu-item--dropdown');

    // Закрытие мобильного меню при клике на пункт
    if (menu && nav && burger) {
      menu.addEventListener('click', (e) => {
        const link = e.target.closest('a');

        if (link && window.innerWidth < 1024) {
          nav.classList.remove('header__nav--mobile-open');
          burger.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        }
      });
    }
    
    // Открытие/закрытие мобильного меню
    if (burger && nav) {
      burger.addEventListener('click', function() {
        nav.classList.toggle('header__nav--mobile-open');
        const isOpen = nav.classList.contains('header__nav--mobile-open');
        burger.setAttribute('aria-expanded', isOpen);
        
        // Блокируем скролл страницы при открытом меню
        document.body.style.overflow = isOpen ? 'hidden' : '';
      });
    }
    
    // Открытие выпадающих меню на мобильных
    if (dropdowns.length > 0) {
      dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('.header__menu-link');
        const dropdownMenu = dropdown.querySelector('.header__dropdown');
        
        if (link && dropdownMenu) {
          link.addEventListener('click', function(e) {
            // Только на мобильных
            if (window.innerWidth < 1024) {
              e.preventDefault();
              e.stopPropagation();
              
              // Закрываем все остальные выпадающие меню
              document.querySelectorAll('.header__dropdown').forEach(item => {
                if (item !== dropdownMenu) {
                  item.classList.remove('header__dropdown--open');
                }
              });
              
              // Открываем текущее
              dropdownMenu.classList.toggle('header__dropdown--open');
            }
          });
        }
      });
    }
    
    // Закрытие меню при клике вне его области (только для мобильных)
    document.addEventListener('click', function(event) {
      if (window.innerWidth < 1024 && nav.classList.contains('header__nav--mobile-open')) {
        const isClickInsideMenu = menu?.contains(event.target);
        const isClickOnBurger = burger?.contains(event.target);
        
        if (!isClickInsideMenu && !isClickOnBurger) {
          nav.classList.remove('header__nav--mobile-open');
          burger.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        }
      }
    });
    
    // Закрытие меню при ресайзе окна на десктоп
    window.addEventListener('resize', function() {
      if (window.innerWidth >= 1024) {
        nav.classList.remove('header__nav--mobile-open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        
        // Закрываем все выпадающие меню
        document.querySelectorAll('.header__dropdown').forEach(item => {
          item.classList.remove('header__dropdown--open');
        });
      }
    });
  });

/*
  document.addEventListener('DOMContentLoaded', () => {
  const wrapper = document.querySelector('.reviews__cards');
  const cards = document.querySelectorAll('.review-card');

  if (!wrapper || cards.length === 0) return;

  let index = 0;

  function showSlide(i) {
    wrapper.style.transform = `translateX(-${i * 100}%)`;
  }

  setInterval(() => {
    index = (index + 1) % cards.length;
    showSlide(index);
  }, 4000);
});
*/

document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.review-card');
  const counter = document.querySelector('.reviews__counter');
  const reviews = document.querySelector('.reviews');

  if (!cards.length || !reviews) return;

  let index = 0;
  const total = cards.length;

  function update() {
    cards.forEach((card, i) => {
      card.classList.remove('is-active', 'is-next', 'is-prev');

      if (i === index) {
        card.classList.add('is-active');
      } else if (i === (index + 1) % total) {
        card.classList.add('is-next');
      } else if (i === (index - 1 + total) % total) {
        card.classList.add('is-prev');
      }
    });

    if (counter) {
      counter.textContent =
        `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    }
  }

  reviews.addEventListener('click', (e) => {
    if (e.target.closest('.reviews__arrow--next')) {
      index = (index + 1) % total;
      update();
    }

    if (e.target.closest('.reviews__arrow--prev')) {
      index = (index - 1 + total) % total;
      update();
    }
  });

  update();
});



document.querySelectorAll('.faq__question').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.closest('.faq__item');
    item.classList.toggle('active');
  });
});





