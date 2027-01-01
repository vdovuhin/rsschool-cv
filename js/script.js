// Ініціалізація всіх модулів при завантаженні сторінки
document.addEventListener('DOMContentLoaded', () => {
  initBurgerMenu();
  initSlider();
	initThemeSwitcher();
});

// --- Бургер-меню ---
function initBurgerMenu() {
  const documentActions = (e) => {
    const targetElement = e.target;
    if (targetElement.closest(".icon-menu")) {
      document.documentElement.classList.toggle("open-menu");
      document.body.classList.toggle("lock");
    }
  };
  document.addEventListener("click", documentActions);
}

// --- Слайдер ---
function initSlider() {
  let currentSlideIndex = 0;

  const slides = document.querySelectorAll('.swiper__slide');
  const prevButton = document.querySelector('.swiper-button-prev');
  const nextButton = document.querySelector('.swiper-button-next');
  const paginationSpans = document.querySelectorAll('.swiper-span');

  if (!slides.length) return;

  function showSlide(index) {
    if (index >= slides.length) {
      currentSlideIndex = 0;
    } else if (index < 0) {
      currentSlideIndex = slides.length - 1;
    } else {
      currentSlideIndex = index;
    }

    const wrapper = document.querySelector('.swiper__wrapper');
    if (wrapper) {
      wrapper.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
      wrapper.style.transition = 'transform 0.3s ease';
    }

    paginationSpans.forEach((span, i) => {
      span.classList.toggle('swiper-activ', i === currentSlideIndex);
    });
  }

  if (nextButton) {
    nextButton.addEventListener('click', () => showSlide(currentSlideIndex + 1));
  }

  if (prevButton) {
    prevButton.addEventListener('click', () => showSlide(currentSlideIndex - 1));
  }

  paginationSpans.forEach((span, index) => {
    span.addEventListener('click', () => showSlide(index));
  });
}


// --- Перемикач тем (Світла / Темна) ---
function initThemeSwitcher() {
  const switchLinks = document.querySelectorAll('.switch__link');
  if (!switchLinks.length) return;

  switchLinks.forEach((link, index) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();

      switchLinks.forEach(l => l.classList.remove('switch__link--active'));
      link.classList.add('switch__link--active');

      if (index === 1) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
    });
  });

  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.documentElement.classList.add('dark');
    if (switchLinks[1]) {
      switchLinks[0].classList.remove('switch__link--active');
      switchLinks[1].classList.add('switch__link--active');
    }
  }
}



	