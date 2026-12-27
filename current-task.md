# Current Task & Project Analysis: Coffee House / Поточне завдання та аналіз проєкту Coffee House

## Overview of the Layout & Figma Context / Огляд макета та контексту Figma
*Note: Direct access to the Figma link was not provided or accessible in this environment. Therefore, this analysis is derived strictly from the existing codebase structure, HTML pages, SCSS/CSS styles, and assets found within the `coffee-house` project folder.*
*Пр. / Примітка: Прямий доступ до посилання Figma не був наданим або доступним у цьому середовищі. Тому цей аналіз виконано виключно на основі структури існуючої кодової бази, HTML-сторінок, стилів SCSS/CSS та ресурсів у папці проєкту `coffee-house`.*

### Main Sections & UI Elements (from Codebase) / Основні секції та елементи інтерфейсу (з кодової бази)

1. **Header (`_header.scss`) / Шапка**:
   - Logo (`logo.svg` & `logo-dark.svg`) linking to home / Логотип з посиланням на головну.
   - Navigation (`nav__list`) with links: Favorite coffee, About, Mobile app, Contact us / Навігація з посиланнями.
   - Menu button (`menu-header`) / Кнопка меню.
   - Theme switcher (`switch`): Light (sun) and Dark modes / Перемикач тем (світлий/темний режим).
   - Burger menu icon for mobile (`icon-menu`) / Іконка бургер-меню для мобільних.

2. **Index Page (`index.html`) / Головна сторінка**:
   - **Hero Section (`hero`)**: Title ("Enjoy premium coffee at our charming cafe"), description text, Menu CTA button, background hero image (`hero.webp`) / Заголовок, опис, CTA кнопка, фонове зображення.
   - **Favorite Coffee Section (`favorit`)**: Title ("Choose your favorite coffee"), Custom slider (`swiper`) with slides containing coffee items, descriptions, prices, pagination dots, and navigation arrows / Заголовок, кастомний слайдер з кавовими товарами, цінами, пагінацією та стрілками.
   - **About Section (`about`)**: Descriptive text ("Resource is the perfect and cozy place...") and a grid of 4 cozy interior/beverage photos (`01.webp`, `02.webp`, `03.webp`, `04.webp`) / Текст опису та сітка з 4 фото інтер'єру.
   - **Mobile App Section (`mobile`)**: Title ("Download our app to start ordering"), description, and App Store / Google Play download buttons with SVG icons / Заголовок, опис та кнопки завантаження додатка.
   - **Footer (`_footer.scss`)**: Contact information, operating hours, social media links, location/map, phone, etc. / Контакти, години роботи, соцмережі, мапа тощо.

3. **Menu Page (`menu.html`) / Сторінка меню**:
   - **Hero Menu Section (`hero-menu`)**: Page header/hero banner / Банер сторінки.
   - **Coffee Menu / Catalog Section (`coffe-menu`)**: Title ("Behind each of our cups hides an amazing surprise") / Заголовок каталогу.
   - **Tabs Navigation (`tabs`)**: Category tabs for Coffee, Tea, and Dessert with icons / Таби категорій для кави, чаю та десертів.
   - **Holder / Product Grid (`holder`)**: Cards containing product images (`01.webp` through `08.webp` for coffee, tea, desserts), titles, descriptions, and prices / Картки товарів із зображеннями, описами та цінами.

### Colors & Typography / Кольори та типографіка
- **Font Families / Шрифти**:
  - Primary font / Основний шрифт: `"Inter"`, sans-serif
  - Secondary font / Другорядний шрифт: `"Manrope"`, sans-serif
- **Color Palette (CSS Variables in `variables.css`) / Колірна палитра (CSS-змінні)**:
  - Light Theme / Світла тема:
    - Primary text / Основний текст: `#403f3d` (`--text-primary`)
    - Inverse text / background page / Інверсний текст / фон сторінки: `#e1d4c9` (`--text-inverse`, `--background-page`)
    - Accent text / Акцентний текст: `#b0907a` (`--text-accent`)
    - Container background / Фон контейнера: `#665f55` (`--background-container`)
    - Overlay / Затемнення: `rgba(64, 63, 61, 0.8)`
    - Borders / Рамки: `#c1b6ad`, `#665f55`
  - Dark Theme / Темна тема:
    - Primary text / inverse / Основний текст / інверсний: `#e1d4c9` (`--dark-text-primary`, `--dark-text-inverse`)
    - Accent / Акцент: `#b0907a` (`--dark-text-accent`)
    - Background page / Фон сторінки: `#292826` (`--dark-bg-page`)
    - Container background / Фон контейнера: `#403f3d` (`--dark-bg-container`)
    - Overlay / Затемнення: `rgba(41, 40, 38, 0.8)`

### Animations & Transitions / Анімації та переходи
- **Current state / Поточний стан**: Basic CSS transitions implemented on interactive elements (burger menu transform, button hover states, theme switcher transitions). / Базові переходи для бургер-меню та ховер-ефектів.
- **Required / Очікується за макетом**: Smooth transitions for modal popups, tab switching animations, slider slide transitions, hover/active effects on buttons, cards, and navigation links. / Плавні переходи для модальних вікон, перемикання табів, слайдера та інтерактивних елементів.


### Current Project Layout State / Поточний стан верстки в проєкті
- **Structure / Структура**: Modular SCSS setup (`style.scss` importing `_header`, `_main`, `_footer`, `_common`, `variables.css`, `reset.css`, `iconfont.scss`).
- **Pages / Сторінки**: `index.html` (Main landing page / Головна лендинг сторінка) and `menu.html` (Catalog / Menu page / Сторінка каталогу/меню).
- **JavaScript (`script.js`)**:
  - Mobile menu toggle (`icon-menu`, `open-menu`, body lock) / Перемикання мобільного меню та блокування body.
  - Custom image slider implementation (`Slider()`) / Реалізація кастомного слайдера.
  - Theme switcher supporting light/dark modes with `localStorage` persistence / Перемикач тем із збереженням в `localStorage`.
- **Assets / Ресурси**: Well-organized images (`about/`, `coffee/`, `dessert/`, `tea/`, `slider/`, `icons/`, `svgicons/`).

