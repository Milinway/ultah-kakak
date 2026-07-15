'use strict';

/*
  Semua isi galeri berada di array `albums`.
  Untuk mengganti foto, cukup ubah path pada cover dan images.
  Kamu bebas menambah/menghapus album tanpa perlu mengubah HTML.
*/
const albums = [
  {
    id: 1,
    title: 'tom and jerry',
    label: 'Masa itu',
    cover: 'assets/photos/img18.webp',
    caption: 'gw masih gak percaya aja si dulu kita gak semirip itu woi bahkan aja orang kira kita ini temenan ato gak sepupuan sangking gak miripnya woi, ditambah lagi kita juga dulu gak akur akur banget jadi kakak adik, dan juga gak banyak memori gw di masa kecil ini karna gw dulu gila game lah sampe hal kecil yang seharusnya berarti di gw, gw aja sampe lupain tapi ini aja si beberapa foto yang bikin gw keinget lagi sama masa itulah, oh ya gw juga gak bakal lupa bekas kita kelahi dulu ato ribut cuman gara-gara suatu hal itu juga AHAHAHAH GAK GW LUPAIN.',
    images: [
      'assets/photos/img18.webp',
      'assets/photos/img2.webp',
      'assets/photos/img19.webp',
      'assets/photos/img21.webp',
      'assets/photos/img22.webp',
      'assets/photos/img23.webp',
    ]
  },
  {
    id: 2,
    title: 'Sister Date',
    label: 'udah gede aja gw AHAHA',
    cover: 'assets/photos/img4.webp',
    caption: 'ya disini aja si pas kita udah saling paham satu sama lain (asikkkkkkkkkkkk) gak maksudnya ya kita intinya udah mulai akur aja, gak banyak si kata-kata yg bisa gw sampain intinya yaudah makin ngerti aja, razak ni bos',
    images: [
      'assets/photos/img4.webp',
      'assets/photos/img5.webp',
      'assets/photos/img6.webp',
      'assets/photos/img7.webp',
      'assets/photos/img8.webp',
      'assets/photos/img9.webp',
      'assets/photos/img10.webp',
      'assets/photos/img11.webp',
      'assets/photos/img12.webp',
      'assets/photos/img13.webp',
      'assets/photos/img14.webp',
      'assets/photos/img15.webp',
    ]
  },
];

const galleryGrid = document.querySelector('#gallery-grid');
const viewButtons = document.querySelectorAll('[data-view]');
const modal = document.querySelector('#album-modal');
const mainImage = document.querySelector('#album-main-image');
const albumTitle = document.querySelector('#album-title');
const albumCaption = document.querySelector('#album-caption');
const albumKicker = document.querySelector('#album-kicker');
const imageCounter = document.querySelector('#image-counter');
const thumbnailList = document.querySelector('#thumbnail-list');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

let activeView = 'image';
let activeAlbum = null;
let activeImageIndex = 0;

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

function createAlbumCard(album, index) {
  const card = document.createElement('article');
  card.className = activeView === 'image' ? 'album-card' : 'album-card caption-card';
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', `Buka album ${album.title}`);
  card.style.animationDelay = `${index * 55}ms`;

  if (activeView === 'image') {
    card.innerHTML = `
      <div class="album-cover">
        <img src="${album.cover}" alt="Sampul album ${album.title}" />
        <span class="album-count">${album.images.length} foto</span>
      </div>
      <div class="album-body">
        <span class="album-tag">${album.label}</span>
        <h3>${album.title}</h3>
        <p>${album.caption}</p>
        <span class="album-action">Buka album <span aria-hidden="true">→</span></span>
      </div>`;
  } else {
    card.innerHTML = `
      <span class="album-tag">${album.label}</span>
      <div class="album-body">
        <h3>${album.title}</h3>
        <p>${album.caption}</p>
        <span class="album-action">Lihat cerita & foto <span aria-hidden="true">→</span></span>
      </div>`;
  }

  const open = () => openAlbum(album);
  card.addEventListener('click', open);
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      open();
    }
  });

  return card;
}

function renderGallery() {
  galleryGrid.innerHTML = '';
  albums.forEach((album, index) => galleryGrid.appendChild(createAlbumCard(album, index)));
}

function setView(view) {
  activeView = view;
  viewButtons.forEach((button) => {
    const selected = button.dataset.view === view;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-selected', String(selected));
  });
  renderGallery();
}

viewButtons.forEach((button) => button.addEventListener('click', () => setView(button.dataset.view)));

function openAlbum(album) {
  activeAlbum = album;
  activeImageIndex = 0;
  albumTitle.textContent = album.title;
  albumCaption.textContent = album.caption;
  albumKicker.textContent = album.label;
  renderViewer();
  modal.hidden = false;
  document.body.classList.add('modal-open');
  modal.querySelector('.modal-close')?.focus();
}

function closeAlbum() {
  modal.hidden = true;
  document.body.classList.remove('modal-open');
}

function renderViewer() {
  if (!activeAlbum) return;
  const imagePath = activeAlbum.images[activeImageIndex];
  mainImage.src = imagePath;
  mainImage.alt = `${activeAlbum.title}, foto ${activeImageIndex + 1}`;
  imageCounter.textContent = `${activeImageIndex + 1} / ${activeAlbum.images.length}`;

  thumbnailList.innerHTML = '';
  activeAlbum.images.forEach((image, index) => {
    const button = document.createElement('button');
    button.className = `thumbnail${index === activeImageIndex ? ' active' : ''}`;
    button.type = 'button';
    button.setAttribute('aria-label', `Tampilkan foto ${index + 1}`);
    button.innerHTML = `<img src="${image}" alt="Thumbnail ${index + 1}" />`;
    button.addEventListener('click', () => {
      activeImageIndex = index;
      renderViewer();
    });
    thumbnailList.appendChild(button);
  });
}

function moveImage(direction) {
  if (!activeAlbum) return;
  activeImageIndex = (activeImageIndex + direction + activeAlbum.images.length) % activeAlbum.images.length;
  renderViewer();
}

document.querySelectorAll('[data-close-modal]').forEach((element) => element.addEventListener('click', closeAlbum));
document.querySelector('[data-prev]')?.addEventListener('click', () => moveImage(-1));
document.querySelector('[data-next]')?.addEventListener('click', () => moveImage(1));

document.addEventListener('keydown', (event) => {
  if (modal.hidden) return;
  if (event.key === 'Escape') closeAlbum();
  if (event.key === 'ArrowLeft') moveImage(-1);
  if (event.key === 'ArrowRight') moveImage(1);
});

renderGallery();
