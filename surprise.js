'use strict';

const wishes = [
  { icon: '☀', title: 'Untuk hari yang berat', text: 'Semoga bisa selalu menemukan satu alasan kecil untuk bertahan, dan mencoba lagi. Kamu gak harus kuat disetiap saat, karna kamu ada ALLAH...', color: '#ffe8a3' },
  { icon: '♡', title: 'Untuk saat ragu', text: 'banyak hal yang dulu kamu kira tidak bisa. Jangan mengecilkan keberanian yang sudah membawamu sejauh ini.', color: '#ffc8da' },
  { icon: '✦', title: 'Untuk mimpi besarmu', text: 'Semoga mimpi-mimpimu menemukan jalan pulang kepadamu. Bergeraklah pelan, tetapi jangan berhenti percaya.', color: '#dcd4ff' },
  { icon: '☁', title: 'Untuk istirahatmu', text: 'Kamu boleh beristirahat tanpa merasa bersalah. Nilaimu tidak ditentukan oleh seberapa sibuk atau produktif dirimu hari ini.', color: '#cdeee3' },
  { icon: '☺', title: 'Untuk hari paling bahagia', text: 'Semoga kamu menikmati kebahagiaan tanpa takut akan kehilangannya. Simpan momennya, tertawalah lebih keras, dan rayakan dirimu.', color: '#ffe8a3' },
  { icon: '⌂', title: 'Untuk saat rindu rumah', text: 'Sejauh apa pun kamu melangkah, selalu ada tempat yang menyayangimu tanpa syarat dan menunggu semua ceritamu.', color: '#ffc8da' }
];

const bucketItems = [
  'Mencoba satu hal baru',
  'Pergi ke tempat yang belum pernah dikunjungi',
  'Membeli hadiah kecil untuk diri sendiri',
  'Membuat satu hari tanpa overthinking',
  'Mengabadikan lebih banyak momen',
  'Menyelesaikan satu target pribadi',
  'Belajar bilang “tidak” saat perlu',
  'Merayakan kemajuan sekecil apa pun',
  'beliin iphone 17 pro max buat adeknya AHAHAH',
];

const giftTriggers = document.querySelectorAll('[data-open-gift]');
const giftStage = document.querySelector('.gift-stage');
const modal = document.querySelector('#message-modal');
const messageIcon = document.querySelector('#message-icon');
const messageKicker = document.querySelector('#message-kicker');
const messageTitle = document.querySelector('#message-title');
const messageCopy = document.querySelector('#message-copy');
const wishButtons = document.querySelector('#wish-buttons');
const bucketList = document.querySelector('#bucket-list');
const confettiLayer = document.querySelector('.confetti-layer');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

function toggleMenu(forceState) {
  const open = typeof forceState === 'boolean' ? forceState : !navMenu.classList.contains('open');
  navMenu.classList.toggle('open', open);
  navToggle.classList.toggle('active', open);
  navToggle.setAttribute('aria-expanded', String(open));
}

navToggle?.addEventListener('click', () => toggleMenu());
navMenu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => toggleMenu(false)));
document.addEventListener('click', (event) => {
  if (!event.target.closest('.navbar')) toggleMenu(false);
});

function showMessage({ icon, kicker, title, text }) {
  messageIcon.textContent = icon;
  messageKicker.textContent = kicker;
  messageTitle.textContent = title;
  messageCopy.textContent = text;
  modal.hidden = false;
  document.body.classList.add('modal-open');
  modal.querySelector('.modal-close')?.focus();
}

function closeMessage() {
  modal.hidden = true;
  document.body.classList.remove('modal-open');
}

document.querySelectorAll('[data-close-message]').forEach((element) => element.addEventListener('click', closeMessage));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !modal.hidden) closeMessage();
});

function launchConfetti(total = 85) {
  const colors = ['#f45f91', '#ffe8a3', '#dcd4ff', '#cdeee3', '#ff9cb9'];

  for (let i = 0; i < total; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.setProperty('--duration', `${2.4 + Math.random() * 2.6}s`);
    piece.style.setProperty('--drift', `${-130 + Math.random() * 260}px`);
    piece.style.setProperty('--rotation', `${360 + Math.random() * 900}deg`);
    piece.style.animationDelay = `${Math.random() * .45}s`;
    confettiLayer.appendChild(piece);
    piece.addEventListener('animationend', () => piece.remove(), { once: true });
  }
}

function openGift() {
  if (giftStage.classList.contains('opened')) {
    showMessage({
      icon: '🎁',
      kicker: 'Your gift here',
      title: 'Happy Sweet 19 my favorite kesukaan sister kakak gw!',
      text: 'Semoga diumur 19 ini menjadi awal dari banyak versi terbaikmu slebew. Tetap tulus, tetap berani, dan jangan pernah lupa bahwa kamu sangat disayang ya....'
    });
    return;
  }

  giftStage.classList.add('opened');
  launchConfetti();

  window.setTimeout(() => {
    showMessage({
      icon: '🎂',
      kicker: 'The secret message',
      title: 'Happy Sweet 19, my best sister!',
      text: 'Ini bukan sekadar ucapan ulang tahun. Ini pengingat bahwa keberadaanmu punya tempat besar di hati orang-orang yang menyayangimu. Semoga tahun ini lembut kepadamu, tetapi juga cukup berani untuk membawamu menuju mimpi-mimpi baru aminn, slebew.'
    });
  }, 650);
}

giftTriggers.forEach((button) => button.addEventListener('click', openGift));

function renderWishes() {
  wishes.forEach((wish, index) => {
    const button = document.createElement('button');
    button.className = 'wish-button';
    button.type = 'button';
    button.style.setProperty('--wish-color', wish.color);
    button.innerHTML = `
      <span class="wish-icon" aria-hidden="true">${wish.icon}</span>
      <span><strong>Pesan ${String(index + 1).padStart(2, '0')}</strong><small>Ketuk untuk membuka</small></span>`;
    button.addEventListener('click', () => {
      showMessage({ icon: wish.icon, kicker: 'From your wish jar', title: wish.title, text: wish.text });
    });
    wishButtons.appendChild(button);
  });
}

const STORAGE_KEY = 'sweet19-bucket-list';

function getSavedChecklist() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveChecklist() {
  const values = [...bucketList.querySelectorAll('input')].map((input) => input.checked);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
}

function renderBucketList() {
  const saved = getSavedChecklist();
  bucketList.innerHTML = '';

  bucketItems.forEach((item, index) => {
    const label = document.createElement('label');
    label.className = 'bucket-item';
    label.innerHTML = `
      <input type="checkbox" ${saved[index] ? 'checked' : ''} />
      <span class="custom-check" aria-hidden="true"></span>
      <span>${item}</span>`;
    label.querySelector('input').addEventListener('change', saveChecklist);
    bucketList.appendChild(label);
  });
}

document.querySelector('[data-reset-list]')?.addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  renderBucketList();
});

renderWishes();
renderBucketList();
