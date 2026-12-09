(function () {
  const data = window.OURS_DATA;
  if (!data) return;

  const STORAGE_DATE_KEY = 'hw_ours_custom_date';
  const STORAGE_WISH_KEY = 'hw_ours_wish_state';

  // Hero text
  const subCn = document.getElementById('hero-subtitle-cn');
  const subEn = document.getElementById('hero-subtitle-en');
  const sinceEl = document.getElementById('hero-since');
  const yearEl = document.getElementById('year-now');
  if (subCn) subCn.textContent = data.subtitleCn;
  if (subEn) subEn.textContent = data.subtitleEn;
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Live Together Counter
  let startDate = new Date(localStorage.getItem(STORAGE_DATE_KEY) || data.anniversaryDate);
  const daysEl = document.getElementById('cnt-days');
  const hoursEl = document.getElementById('cnt-hours');
  const minsEl = document.getElementById('cnt-minutes');
  const secsEl = document.getElementById('cnt-seconds');

  function formatSinceLabel(d) {
    const label = d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    return `Since ${label}`;
  }

  function updateCounter() {
    const now = Date.now();
    const diff = Math.max(0, now - startDate.getTime());
    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (daysEl) daysEl.textContent = String(days);
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minsEl) minsEl.textContent = String(minutes).padStart(2, '0');
    if (secsEl) secsEl.textContent = String(seconds).padStart(2, '0');
    if (sinceEl) sinceEl.textContent = formatSinceLabel(startDate);
  }

  updateCounter();
  setInterval(updateCounter, 1000);

  // Custom date preview editor
  const editDateBtn = document.getElementById('edit-date-btn');
  const dateForm = document.getElementById('date-editor-form');
  const dateInput = document.getElementById('date-input');
  const resetDateBtn = document.getElementById('reset-date-btn');

  if (editDateBtn && dateForm && dateInput) {
    editDateBtn.addEventListener('click', () => {
      const opening = dateForm.hasAttribute('hidden');
      if (opening) {
        dateInput.value = startDate.toISOString().slice(0, 10);
        dateForm.removeAttribute('hidden');
      } else {
        dateForm.setAttribute('hidden', '');
      }
    });

    dateForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!dateInput.value) return;
      const iso = `${dateInput.value}T00:00:00`;
      localStorage.setItem(STORAGE_DATE_KEY, iso);
      startDate = new Date(iso);
      updateCounter();
      dateForm.setAttribute('hidden', '');
    });

    if (resetDateBtn) {
      resetDateBtn.addEventListener('click', () => {
        localStorage.removeItem(STORAGE_DATE_KEY);
        startDate = new Date(data.anniversaryDate);
        updateCounter();
        dateForm.setAttribute('hidden', '');
      });
    }
  }

  // Timeline
  const timelineList = document.getElementById('timeline-list');
  const timelineFilters = document.getElementById('timeline-filters');
  let activeCategory = 'all';

  function renderTimeline() {
    if (!timelineList) return;
    const items = activeCategory === 'all'
      ? data.chapters
      : data.chapters.filter((c) => c.category === activeCategory);

    timelineList.innerHTML = items
      .map(
        (item) => `
      <li class="timeline-item">
        <div class="timeline-meta">
          <span class="timeline-date">${item.date}</span>
          <span class="timeline-loc">${item.location}</span>
          <span class="timeline-tag">${item.categoryLabel}</span>
        </div>
        <div class="timeline-content">
          <h3>${item.title}</h3>
          <p>${item.story}</p>
        </div>
      </li>`
      )
      .join('');
  }

  if (timelineFilters) {
    timelineFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-filter]');
      if (!btn) return;
      activeCategory = btn.dataset.filter;
      timelineFilters.querySelectorAll('button').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderTimeline();
    });
  }
  renderTimeline();

  // Gallery + Lightbox
  const galleryGrid = document.getElementById('gallery-grid');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbInfo = document.getElementById('lightbox-info');
  const lbDesc = document.getElementById('lightbox-desc');
  let currentPhotoIdx = 0;

  function openLightbox(idx) {
    currentPhotoIdx = (idx + data.gallery.length) % data.gallery.length;
    const item = data.gallery[currentPhotoIdx];
    if (!lightbox || !item) return;
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbTitle.textContent = item.title;
    lbInfo.textContent = `${item.date} · ${item.location}`;
    lbDesc.textContent = item.caption;
    lightbox.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  if (galleryGrid) {
    galleryGrid.innerHTML = data.gallery
      .map(
        (photo, idx) => `
      <figure class="photo-card ${photo.wide ? 'is-wide' : ''}" data-photo-idx="${idx}" tabindex="0" role="button" aria-label="查看照片：${photo.title}">
        <div class="photo-wrap">
          <img src="${photo.src}" alt="${photo.title}" loading="lazy" />
        </div>
        <figcaption>
          <div class="photo-caption-head">
            <span class="photo-title">${photo.title}</span>
            <span class="photo-meta">${photo.date} · ${photo.location}</span>
          </div>
          <p class="photo-desc">${photo.caption}</p>
        </figcaption>
      </figure>`
      )
      .join('');

    galleryGrid.addEventListener('click', (e) => {
      const card = e.target.closest('[data-photo-idx]');
      if (card) openLightbox(Number(card.dataset.photoIdx));
    });

    galleryGrid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('[data-photo-idx]');
        if (card) {
          e.preventDefault();
          openLightbox(Number(card.dataset.photoIdx));
        }
      }
    });
  }

  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev')?.addEventListener('click', () => openLightbox(currentPhotoIdx - 1));
  document.getElementById('lightbox-next')?.addEventListener('click', () => openLightbox(currentPhotoIdx + 1));

  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hasAttribute('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(currentPhotoIdx - 1);
    if (e.key === 'ArrowRight') openLightbox(currentPhotoIdx + 1);
  });

  // Bucket List
  const wishListEl = document.getElementById('wish-list');
  const wishFilters = document.getElementById('wish-filters');
  const wishProgressText = document.getElementById('wish-progress-text');
  const wishProgressFill = document.getElementById('wish-progress-fill');
  let activeWishFilter = 'all';

  let savedWishState = {};
  try {
    savedWishState = JSON.parse(localStorage.getItem(STORAGE_WISH_KEY) || '{}');
  } catch (_) {
    savedWishState = {};
  }

  function isWishDone(item) {
    return item.id in savedWishState ? Boolean(savedWishState[item.id]) : Boolean(item.done);
  }

  function renderWishlist() {
    if (!wishListEl) return;
    const total = data.bucketList.length;
    const doneCount = data.bucketList.filter(isWishDone).length;

    if (wishProgressText) wishProgressText.textContent = `${doneCount} / ${total} 已实现`;
    if (wishProgressFill) wishProgressFill.style.width = `${total ? Math.round((doneCount / total) * 100) : 0}%`;

    const visible = data.bucketList.filter((item) => {
      const done = isWishDone(item);
      if (activeWishFilter === 'done') return done;
      if (activeWishFilter === 'todo') return !done;
      return true;
    });

    wishListEl.innerHTML = visible
      .map((item) => {
        const done = isWishDone(item);
        return `
        <li class="wish-item ${done ? 'is-done' : ''}" data-wish-id="${item.id}" tabindex="0" role="checkbox" aria-checked="${done}">
          <span class="wish-check" aria-hidden="true">${done ? '✓' : ''}</span>
          <div class="wish-body">
            <div class="wish-top">
              <span class="wish-title">${item.title}</span>
              <span class="wish-tag">${item.tag}</span>
            </div>
            <p class="wish-note">${item.note}</p>
          </div>
        </li>`;
      })
      .join('');
  }

  function toggleWish(id) {
    const item = data.bucketList.find((w) => w.id === id);
    if (!item) return;
    savedWishState[id] = !isWishDone(item);
    localStorage.setItem(STORAGE_WISH_KEY, JSON.stringify(savedWishState));
    renderWishlist();
  }

  wishListEl?.addEventListener('click', (e) => {
    const li = e.target.closest('[data-wish-id]');
    if (li) toggleWish(li.dataset.wishId);
  });

  wishListEl?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const li = e.target.closest('[data-wish-id]');
      if (li) {
        e.preventDefault();
        toggleWish(li.dataset.wishId);
      }
    }
  });

  wishFilters?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-wish-filter]');
    if (!btn) return;
    activeWishFilter = btn.dataset.wishFilter;
    wishFilters.querySelectorAll('button').forEach((b) => b.classList.toggle('is-active', b === btn));
    renderWishlist();
  });

  renderWishlist();

  // Letters
  const letterTabs = document.getElementById('letter-tabs');
  const letterSheet = document.getElementById('letter-sheet');
  let activeLetterId = data.letters[0]?.id;

  function renderLetters() {
    if (!letterTabs || !letterSheet) return;
    letterTabs.innerHTML = data.letters
      .map(
        (l) => `
      <button type="button" class="filter-btn ${l.id === activeLetterId ? 'is-active' : ''}" data-letter-id="${l.id}" role="tab" aria-selected="${l.id === activeLetterId}">
        ${l.tab}
      </button>`
      )
      .join('');

    const current = data.letters.find((l) => l.id === activeLetterId) || data.letters[0];
    if (!current) return;
    letterSheet.innerHTML = `
      <div class="letter-header">
        <span class="letter-salutation">${current.salutation}</span>
        <span class="letter-date">${current.date}</span>
      </div>
      <div class="letter-body">
        ${current.paragraphs.map((p) => `<p>${p}</p>`).join('')}
      </div>
      <p class="letter-signature">${current.signature}</p>
    `;
  }

  letterTabs?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-letter-id]');
    if (!btn) return;
    activeLetterId = btn.dataset.letterId;
    renderLetters();
  });

  renderLetters();
})();
