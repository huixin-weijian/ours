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

  // Letters — Wax-Sealed Envelope Mailbox
  const STORAGE_LETTERS_KEY = 'hw_ours_custom_letters';
  const envelopeGrid = document.getElementById('envelope-grid');
  const letterFilters = document.getElementById('letter-filters');
  const lettersCountEl = document.getElementById('letters-count');

  const letterModal = document.getElementById('letter-modal');
  const modalRoute = document.getElementById('modal-letter-route');
  const modalNo = document.getElementById('modal-letter-no');
  const modalTitle = document.getElementById('modal-letter-title');
  const modalMeta = document.getElementById('modal-letter-meta');
  const modalSalutation = document.getElementById('modal-letter-salutation');
  const modalBody = document.getElementById('modal-letter-body');
  const modalPs = document.getElementById('modal-letter-ps');
  const modalSignature = document.getElementById('modal-letter-signature');

  let activeLetterFilter = 'all';
  let openedLetterIdx = 0;

  let customLetters = [];
  try {
    customLetters = JSON.parse(localStorage.getItem(STORAGE_LETTERS_KEY) || '[]');
    if (!Array.isArray(customLetters)) customLetters = [];
  } catch (_) {
    customLetters = [];
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getAllLetters() {
    return [...data.letters, ...customLetters];
  }

  function getFilteredLetters() {
    const all = getAllLetters();
    if (activeLetterFilter === 'all') return all;
    return all.filter((l) => l.direction === activeLetterFilter);
  }

  function sealClass(letter) {
    if (letter.direction === 'huixin-to-weijian') return 'seal-huixin';
    if (letter.direction === 'weijian-to-huixin') return 'seal-weijian';
    return 'seal-together';
  }

  function directionClass(letter) {
    if (letter.direction === 'huixin-to-weijian') return 'dir-huixin';
    if (letter.direction === 'weijian-to-huixin') return 'dir-weijian';
    return 'dir-together';
  }

  function renderEnvelopes() {
    if (!envelopeGrid) return;
    const all = getAllLetters();
    const visible = getFilteredLetters();

    if (lettersCountEl) {
      lettersCountEl.textContent = `共 ${all.length} 封来信`;
    }

    if (!visible.length) {
      envelopeGrid.innerHTML = `<div class="envelope-empty">这个分类下还没有信件，点击右上角「+ 写一封新信」封存第一封吧。</div>`;
      return;
    }

    envelopeGrid.innerHTML = visible
      .map((letter) => {
        const routeText = `${escapeHtml(letter.fromCn)} → ${escapeHtml(letter.toCn)}`;
        return `
        <button type="button" class="envelope-card ${directionClass(letter)}" data-letter-id="${escapeHtml(letter.id)}" aria-label="拆开信件：${escapeHtml(letter.title)}">
          <div class="envelope-stage">
            <div class="envelope-body">
              <div class="envelope-slip" aria-hidden="true">
                <span class="envelope-slip-salutation">${escapeHtml(letter.salutation)}</span>
                <div class="envelope-slip-lines">
                  <span></span><span></span><span></span>
                </div>
              </div>
              <div class="envelope-pocket" aria-hidden="true"></div>
              <span class="envelope-postmark" aria-hidden="true">POST · ${escapeHtml(letter.date)}</span>
              <span class="envelope-stamp" aria-hidden="true">№ ${escapeHtml(letter.number)}</span>
              <div class="envelope-flap" aria-hidden="true">
                <div class="envelope-flap-shape"></div>
                <span class="wax-seal ${sealClass(letter)}">${escapeHtml(letter.seal)}</span>
              </div>
            </div>
          </div>

          <div class="envelope-meta-bar">
            <span class="envelope-route">${routeText}</span>
            <span>№ ${escapeHtml(letter.number)}</span>
          </div>
          <h3 class="envelope-title">${escapeHtml(letter.title)}</h3>
          <div class="envelope-footer">
            <span>${escapeHtml(letter.date)}${letter.location ? ` · ${escapeHtml(letter.location)}` : ''}</span>
            <span class="envelope-cta">点击拆封 &rarr;</span>
          </div>
        </button>`;
      })
      .join('');
  }

  function showLetterByIndex(idx) {
    const list = getFilteredLetters();
    if (!list.length || !letterModal) return;
    openedLetterIdx = (idx + list.length) % list.length;
    const item = list[openedLetterIdx];

    modalRoute.textContent = `FROM ${item.from.toUpperCase()}  →  TO ${item.to.toUpperCase()}`;
    modalNo.textContent = `№ ${item.number}`;
    modalTitle.textContent = item.title;
    modalMeta.textContent = `${item.date}${item.location ? ` · ${item.location}` : ''}`;
    modalSalutation.textContent = item.salutation;
    modalBody.innerHTML = item.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');

    if (item.ps && item.ps.trim()) {
      modalPs.textContent = item.ps;
      modalPs.removeAttribute('hidden');
    } else {
      modalPs.setAttribute('hidden', '');
    }

    modalSignature.textContent = item.signature;
    letterModal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeLetterModal() {
    if (!letterModal) return;
    letterModal.setAttribute('hidden', '');
    document.body.style.overflow = '';
    envelopeGrid?.querySelectorAll('.envelope-card.is-opening').forEach((el) => el.classList.remove('is-opening'));
  }

  envelopeGrid?.addEventListener('click', (e) => {
    const card = e.target.closest('.envelope-card[data-letter-id]');
    if (!card) return;
    const list = getFilteredLetters();
    const idx = list.findIndex((l) => l.id === card.dataset.letterId);
    if (idx === -1) return;

    card.classList.add('is-opening');
    setTimeout(() => {
      showLetterByIndex(idx);
    }, 320);
  });

  letterFilters?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-letter-filter]');
    if (!btn) return;
    activeLetterFilter = btn.dataset.letterFilter;
    letterFilters.querySelectorAll('button').forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderEnvelopes();
  });

  document.getElementById('letter-modal-close')?.addEventListener('click', closeLetterModal);
  document.getElementById('letter-fold-btn')?.addEventListener('click', closeLetterModal);
  document.getElementById('letter-prev-btn')?.addEventListener('click', () => showLetterByIndex(openedLetterIdx - 1));
  document.getElementById('letter-next-btn')?.addEventListener('click', () => showLetterByIndex(openedLetterIdx + 1));

  letterModal?.addEventListener('click', (e) => {
    if (e.target === letterModal) closeLetterModal();
  });

  // Compose New Letter Modal
  const composeModal = document.getElementById('compose-modal');
  const composeForm = document.getElementById('compose-form');
  const openComposeBtn = document.getElementById('open-compose-btn');
  const composeDate = document.getElementById('compose-date');
  const composeFeedback = document.getElementById('compose-feedback');

  function openComposeModal() {
    if (!composeModal) return;
    if (composeDate && !composeDate.value) {
      composeDate.value = new Date().toISOString().slice(0, 10);
    }
    if (composeFeedback) composeFeedback.textContent = '';
    composeModal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeComposeModal() {
    if (!composeModal) return;
    composeModal.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  function buildLetterFromForm() {
    const direction = document.getElementById('compose-direction')?.value || 'weijian-to-huixin';
    const rawDate = document.getElementById('compose-date')?.value || new Date().toISOString().slice(0, 10);
    const title = (document.getElementById('compose-subject')?.value || '').trim();
    const location = (document.getElementById('compose-location')?.value || '').trim();
    const rawContent = (document.getElementById('compose-content')?.value || '').trim();
    const ps = (document.getElementById('compose-ps')?.value || '').trim();

    const presets = {
      'weijian-to-huixin': {
        from: 'Weijian',
        fromCn: '伟健',
        to: 'Huixin',
        toCn: '慧欣',
        seal: 'W',
        salutation: 'Dear Huixin,',
        signature: '—— Weijian'
      },
      'huixin-to-weijian': {
        from: 'Huixin',
        fromCn: '慧欣',
        to: 'Weijian',
        toCn: '伟健',
        seal: 'H',
        salutation: 'Dear Weijian,',
        signature: '—— Huixin'
      },
      together: {
        from: 'Huixin & Weijian',
        fromCn: '我们',
        to: 'Future Us',
        toCn: '未来的我们',
        seal: 'H&W',
        salutation: 'To Our Future Selves,',
        signature: '—— Huixin & Weijian'
      }
    };

    const meta = presets[direction] || presets['weijian-to-huixin'];
    const nextNum = String(getAllLetters().length + 1).padStart(2, '0');
    const paragraphs = rawContent
      .split(/\n+/)
      .map((s) => s.trim())
      .filter(Boolean);

    return {
      id: `letter-custom-${Date.now()}`,
      number: nextNum,
      direction,
      ...meta,
      title,
      date: rawDate.replace(/-/g, '.'),
      location,
      paragraphs,
      ps
    };
  }

  openComposeBtn?.addEventListener('click', openComposeModal);
  document.getElementById('compose-close')?.addEventListener('click', closeComposeModal);
  composeModal?.addEventListener('click', (e) => {
    if (e.target === composeModal) closeComposeModal();
  });

  composeForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const newLetter = buildLetterFromForm();
    if (!newLetter.title || !newLetter.paragraphs.length) return;
    customLetters.push(newLetter);
    localStorage.setItem(STORAGE_LETTERS_KEY, JSON.stringify(customLetters));
    activeLetterFilter = 'all';
    letterFilters?.querySelectorAll('button').forEach((b) => {
      const active = b.dataset.letterFilter === 'all';
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderEnvelopes();
    composeForm.reset();
    closeComposeModal();
  });

  document.getElementById('compose-copy-btn')?.addEventListener('click', async () => {
    const newLetter = buildLetterFromForm();
    if (!newLetter.title || !newLetter.paragraphs.length) {
      if (composeFeedback) composeFeedback.textContent = '请先填写标题和正文';
      return;
    }
    const snippet = JSON.stringify(newLetter, null, 2);
    try {
      await navigator.clipboard.writeText(snippet);
      if (composeFeedback) composeFeedback.textContent = '已复制配置代码，可粘贴到 data.js 或发给助手';
    } catch (_) {
      if (composeFeedback) composeFeedback.textContent = '复制失败，请手动复制或直接投入信箱';
    }
  });

  document.addEventListener('keydown', (e) => {
    if (letterModal && !letterModal.hasAttribute('hidden')) {
      if (e.key === 'Escape') closeLetterModal();
      if (e.key === 'ArrowLeft') showLetterByIndex(openedLetterIdx - 1);
      if (e.key === 'ArrowRight') showLetterByIndex(openedLetterIdx + 1);
    } else if (composeModal && !composeModal.hasAttribute('hidden')) {
      if (e.key === 'Escape') closeComposeModal();
    }
  });

  renderEnvelopes();
})();
