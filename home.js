'use strict';

const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const noteModal = document.querySelector('#birthday-note');
const noteOpeners = document.querySelectorAll('[data-open-note]');
const noteClosers = document.querySelectorAll('[data-close-note]');
const sparkleLayer = document.querySelector('.sparkle-layer');

function toggleMenu(forceState) {
  const shouldOpen = typeof forceState === 'boolean'
    ? forceState
    : !navMenu.classList.contains('open');

  navMenu.classList.toggle('open', shouldOpen);
  navToggle.classList.toggle('active', shouldOpen);
  navToggle.setAttribute('aria-expanded', String(shouldOpen));
}

navToggle?.addEventListener('click', () => toggleMenu());
navMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => toggleMenu(false));
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.navbar')) toggleMenu(false);
});

function openNote() {
  if (!noteModal) return;
  noteModal.hidden = false;
  document.body.classList.add('modal-open');
  noteModal.querySelector('.modal-close')?.focus();
  createSparkles(window.innerWidth / 2, window.innerHeight / 2, 18);
}

function closeNote() {
  if (!noteModal) return;
  noteModal.hidden = true;
  document.body.classList.remove('modal-open');
}

noteOpeners.forEach((button) => button.addEventListener('click', openNote));
noteClosers.forEach((button) => button.addEventListener('click', closeNote));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && noteModal && !noteModal.hidden) closeNote();
});

function createSparkles(clientX, clientY, total = 8) {
  if (!sparkleLayer) return;
  const symbols = ['✦', '♡', '★', '•'];

  for (let i = 0; i < total; i += 1) {
    const sparkle = document.createElement('span');
    const angle = (Math.PI * 2 * i) / total;
    const distance = 45 + Math.random() * 85;

    sparkle.className = 'sparkle';
    sparkle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    sparkle.style.left = `${clientX}px`;
    sparkle.style.top = `${clientY}px`;
    sparkle.style.setProperty('--x', `${Math.cos(angle) * distance}px`);
    sparkle.style.setProperty('--y', `${Math.sin(angle) * distance}px`);
    sparkle.style.color = i % 2 === 0 ? '#f45f91' : '#ffbd4a';
    sparkle.style.fontSize = `${12 + Math.random() * 13}px`;

    sparkleLayer.appendChild(sparkle);
    sparkle.addEventListener('animationend', () => sparkle.remove(), { once: true });
  }
}

document.querySelectorAll('.button, .feature-card').forEach((element) => {
  element.addEventListener('pointerdown', (event) => {
    createSparkles(event.clientX, event.clientY, 6);
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal-on-scroll').forEach((element) => revealObserver.observe(element));

const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (supportsHover) {
  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const bounds = card.getBoundingClientRect();
      const rotateX = ((event.clientY - bounds.top) / bounds.height - 0.5) * -7;
      const rotateY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 7;
      const baseRotate = card.classList.contains('hero-photo-card') ? 'rotate(-3deg)' : '';
      card.style.transform = `${baseRotate} perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = card.classList.contains('hero-photo-card') ? 'rotate(-3deg)' : '';
    });
  });
}
