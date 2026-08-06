// საიტის საერთო ნავიგაცია: ჰამბურგერ-მენიუ მობილურისთვის + "რევოლუციები" ქვემენიუს მართვა
(function () {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('site-nav');
  const overlay = document.getElementById('overlay');
  const dropdown = document.querySelector('.dropdown');
  const dropdownLink = dropdown ? dropdown.querySelector(':scope > a') : null;

  if (!toggle || !nav || !overlay) return;

  const MOBILE_BREAKPOINT = 860;

  function openMenu() {
    nav.classList.add('active');
    overlay.classList.add('active');
    toggle.classList.add('active');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    nav.classList.remove('active');
    overlay.classList.remove('active');
    toggle.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (dropdown) {
      dropdown.classList.remove('open');
      if (dropdownLink) dropdownLink.setAttribute('aria-expanded', 'false');
    }
  }

  toggle.addEventListener('click', function () {
    if (nav.classList.contains('active')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  overlay.addEventListener('click', closeMenu);

  // ბმულზე დაჭერისას მენიუ იხურება (გარდა "რევოლუციები" გადამრთველისა, რომელსაც ცალკე ლოგიკა აქვს)
  nav.querySelectorAll('.nav a').forEach(function (link) {
    if (link === dropdownLink) return;
    link.addEventListener('click', closeMenu);
  });

  // "რევოლუციები" ქვემენიუს გახსნა/დახურვა შეხებით მობილურზე
  if (dropdown && dropdownLink) {
    dropdownLink.addEventListener('click', function (e) {
      if (window.innerWidth <= MOBILE_BREAKPOINT) {
        e.preventDefault();
        const isOpen = dropdown.classList.toggle('open');
        dropdownLink.setAttribute('aria-expanded', String(isOpen));
      }
    });
  }

  // ეკრანის გაფართოებისას (მაგ. ტელეფონის შემობრუნებისას) მენიუს ავტომატური დახურვა
  window.addEventListener('resize', function () {
    if (window.innerWidth > MOBILE_BREAKPOINT && nav.classList.contains('active')) {
      closeMenu();
    }
  });

  // Escape ღილაკით მენიუს დახურვა
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });
})();
