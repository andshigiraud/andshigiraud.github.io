// Nav: add .scrolled class once the user scrolls past the hero fold
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Scroll reveal via IntersectionObserver
const revealObserver = new IntersectionObserver(
  (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.1 }
);
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 75}ms`;
  revealObserver.observe(el);
});

// Card spotlight: tracks cursor position per card for the radial gradient
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const { left, top } = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${e.clientX - left}px`);
    card.style.setProperty('--mouse-y', `${e.clientY - top}px`);
  });
});
