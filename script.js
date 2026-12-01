'use strict';

const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#nav-links');
const mobile = window.matchMedia('(max-width: 600px)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.querySelector('.menu-label').textContent = open ? 'Menyuni yopish' : 'Menyuni ochish';
  menuButton.querySelector('[aria-hidden]').textContent = open ? '×' : '☰';
  menu.hidden = mobile.matches && !open;
}

function updateMenuLayout() {
  menuButton.hidden = !mobile.matches;
  setMenu(false);
}

menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});
mobile.addEventListener('change', updateMenuLayout);
updateMenuLayout();

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobile.matches && !menu.hidden) {
    setMenu(false);
    menuButton.focus();
  }
});

// Preserve standard links, hashes and browser Back behavior.
// CSS scroll-behavior supplies smooth scrolling without manual offsets.
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    if (mobile.matches) setMenu(false);
    document.documentElement.style.scrollBehavior = reducedMotion.matches ? 'auto' : 'smooth';
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });
});

const form = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
form.querySelector('button[type="submit"]').disabled = false;

form.addEventListener('input', (event) => {
  event.target.setCustomValidity?.('');
  formStatus.textContent = '';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  for (const field of form.querySelectorAll('input, textarea')) {
    field.setCustomValidity(field.value.trim() ? '' : 'Iltimos, bu maydonni to‘ldiring.');
  }
  if (!form.reportValidity()) return;
  formStatus.textContent = 'Rahmat! Bu demo: xabaringiz hech qayerga yuborilmadi.';
  form.reset();
});
