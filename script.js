// Mobile nav toggle
const nav = document.getElementById('nav');
const hamburger = document.getElementById('hamburger');
hamburger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      nav.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
});

// Reservation mock submit
const reserveForm = document.getElementById('reserveForm');
const reserveMsg = document.getElementById('reserveMsg');
reserveForm.addEventListener('submit', (e) => {
  e.preventDefault();
  reserveMsg.textContent = 'Thanks! Your table is tentatively booked. We will confirm via email.';
  reserveForm.reset();
});

// Newsletter mock submit
const newsForm = document.getElementById('newsletterForm');
const newsMsg = document.getElementById('newsMsg');
newsForm.addEventListener('submit', (e) => {
  e.preventDefault();
  newsMsg.textContent = 'Subscribed. Welcome to Fooday!';
  newsForm.reset();
});

// Carousel
(function () {
  const track = document.querySelector('#carousel .carousel__track');
  const slides = Array.from(track.children);
  const prev = document.querySelector('#carousel .prev');
  const next = document.querySelector('#carousel .next');
  const dotsWrap = document.getElementById('carouselDots');

  let index = 0;
  const update = () => {
    track.style.transform = `translateX(-${index * 100}%)`;
    dotsWrap.querySelectorAll('button').forEach((b, i) => b.classList.toggle('active', i === index));
  };

  // dots
  slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', `Go to slide ${i + 1}`);
    b.addEventListener('click', () => { index = i; update(); resetAuto(); });
    dotsWrap.appendChild(b);
  });

  // controls
  prev.addEventListener('click', () => { index = (index - 1 + slides.length) % slides.length; update(); resetAuto(); });
  next.addEventListener('click', () => { index = (index + 1) % slides.length; update(); resetAuto(); });

  // auto-play
  let t = null;
  const auto = () => { t = setInterval(() => { index = (index + 1) % slides.length; update(); }, 4000); };
  const resetAuto = () => { clearInterval(t); auto(); };

  // init
  update();
  auto();

  // pause on hover
  track.addEventListener('mouseenter', () => clearInterval(t));
  track.addEventListener('mouseleave', resetAuto);
})();

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
