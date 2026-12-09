(function () {
  const data = window.OURS_DATA;
  if (!data) return;

  const STORAGE_DATE_KEY = 'hw_ours_custom_date';
  const STORAGE_WISH_KEY = 'hw_ours_wish_state';
  const STORAGE_LETTERS_KEY = 'hw_ours_custom_letters';
  const STORAGE_GACHA_KEY = 'hw_ours_custom_gacha';
  const STORAGE_WHISPERS_KEY = 'hw_ours_custom_whispers';
  const STORAGE_UNLOCKED_KEY = 'hw_ours_unlocked_letters';

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // =========================================================================
  // 0. Pastel Confetti & Anniversary Celebration Engine
  // =========================================================================
  const confettiCanvas = document.getElementById('confetti-canvas');
  const confettiCtx = confettiCanvas ? confettiCanvas.getContext('2d') : null;
  let confettiPieces = [];
  let confettiAnimId = null;

  function resizeConfetti() {
    if (!confettiCanvas) return;
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  resizeConfetti();
  window.addEventListener('resize', resizeConfetti);

  function launchConfetti(count = 75) {
    if (!confettiCtx || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const palette = ['#F06449', '#1F9AD6', '#E85278', '#F9BE3E', '#18A97C', '#8ECAE6'];
    const w = confettiCanvas.width;
    for (let i = 0; i < count; i++) {
      confettiPieces.push({
        x: Math.random() * w,
        y: -20 - Math.random() * 140,
        size: 6 + Math.random() * 6,
        vx: (Math.random() - 0.5) * 2.4,
        vy: 2 + Math.random() * 3.2,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.14,
        color: palette[i % palette.length],
        shape: i % 3 === 0 ? 'circle' : 'rect',
        alpha: 1
      });
    }
    if (!confettiAnimId) animateConfetti();
  }

  function animateConfetti() {
    if (!confettiCtx) return;
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    const h = confettiCanvas.height;
    confettiPieces = confettiPieces.filter((p) => p.y < h + 30 && p.alpha > 0.02);

    confettiPieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      if (p.y > h * 0.72) p.alpha *= 0.96;

      confettiCtx.save();
      confettiCtx.globalAlpha = p.alpha;
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rot);
      confettiCtx.fillStyle = p.color;
      if (p.shape === 'circle') {
        confettiCtx.beginPath();
        confettiCtx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
        confettiCtx.fill();
      } else {
        confettiCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.6);
      }
      confettiCtx.restore();
    });

    if (confettiPieces.length) {
      confettiAnimId = requestAnimationFrame(animateConfetti);
    } else {
      confettiAnimId = null;
    }
  }

  const celebrationBanner = document.getElementById('celebration-banner');
  const celebrationTitle = document.getElementById('celebration-title');
  const celebrationMsg = document.getElementById('celebration-msg');

  function showCelebration(title, msg) {
    if (celebrationBanner && celebrationTitle && celebrationMsg) {
      celebrationTitle.textContent = title;
      celebrationMsg.textContent = msg;
      celebrationBanner.removeAttribute('hidden');
    }
    launchConfetti(90);
  }

  document.getElementById('celebration-close')?.addEventListener('click', () => {
    celebrationBanner?.setAttribute('hidden', '');
  });

  // Check if today matches a special date
  (function checkTodaySpecialDate() {
    const now = new Date();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const key = `${mm}-${dd}`;
    const match = (data.specialDates || []).find((d) => d.monthDay === key);
    if (match) {
      setTimeout(() => showCelebration(match.title, match.message), 600);
    }
  })();

  document.getElementById('celebrate-preview-btn')?.addEventListener('click', () => {
    const sample = (data.specialDates && data.specialDates[0]) || {
      title: '纪念日彩蛋预演 ✨',
      message: '每年到了纪念日或彼此生日，打开网页都会自动为你飘落晴朗彩带！'
    };
    showCelebration(sample.title, sample.message);
  });

  // =========================================================================
  // 1. Hero & Live Together Counter
  // =========================================================================
  const subCn = document.getElementById('hero-subtitle-cn');
  const subEn = document.getElementById('hero-subtitle-en');
  const sinceEl = document.getElementById('hero-since');
  const yearEl = document.getElementById('year-now');
  if (subCn) subCn.textContent = data.subtitleCn;
  if (subEn) subEn.textContent = data.subtitleEn;
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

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

  const editDateBtn = document.getElementById('edit-date-btn');
  const dateForm = document.getElementById('date-editor-form');
  const dateInput = document.getElementById('date-input');
  const resetDateBtn = document.getElementById('reset-date-btn');

  if (editDateBtn && dateForm && dateInput) {
    editDateBtn.addEventListener('click', () => {
      if (dateForm.hasAttribute('hidden')) {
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

    resetDateBtn?.addEventListener('click', () => {
      localStorage.removeItem(STORAGE_DATE_KEY);
      startDate = new Date(data.anniversaryDate);
      updateCounter();
      dateForm.setAttribute('hidden', '');
    });
  }

  // =========================================================================
  // 2. Timeline
  // =========================================================================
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
          <span class="timeline-date">${escapeHtml(item.date)}</span>
          <span class="timeline-loc">${escapeHtml(item.location)}</span>
          <span class="timeline-tag">${escapeHtml(item.categoryLabel)}</span>
        </div>
        <div class="timeline-content">
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.story)}</p>
        </div>
      </li>`
      )
      .join('');
  }

  timelineFilters?.addEventListener('click', (e) => {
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
  renderTimeline();

  // =========================================================================
  // 3. Interactive Travel Footprint Map
  // =========================================================================
  const mapRoutesEl = document.getElementById('map-routes');
  const mapPinsEl = document.getElementById('map-pins');
  const mapStatsEl = document.getElementById('map-stats');
  const cityPhotoEl = document.getElementById('city-photo');
  const cityStatusTag = document.getElementById('city-status-tag');
  const cityNameEl = document.getElementById('city-name');
  const cityEnEl = document.getElementById('city-en');
  const cityDateEl = document.getElementById('city-date');
  const cityNoteEl = document.getElementById('city-note');
  const cityChipsEl = document.getElementById('city-chips');

  const footprints = data.footprints || [];
  let activeCityId = footprints[0]?.id;

  function renderMap() {
    if (!mapRoutesEl || !mapPinsEl || !footprints.length) return;
    const visited = footprints.filter((f) => f.status === 'visited');
    const planned = footprints.filter((f) => f.status === 'planned');

    if (mapStatsEl) {
      mapStatsEl.innerHTML = `
        <span class="map-stat-pill">已点亮 <strong>${visited.length}</strong> 座城市</span>
        <span class="map-stat-pill is-sky">想去 <strong>${planned.length}</strong> 个地方</span>
      `;
    }

    // Curved arcs connecting visited cities in order, and last visited -> planned
    let routeSvg = '';
    for (let i = 0; i < visited.length - 1; i++) {
      const a = visited[i];
      const b = visited[i + 1];
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2 - 26;
      routeSvg += `<path class="map-route-arc" d="M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}" />`;
    }
    if (visited.length) {
      const origin = visited[0];
      planned.forEach((p) => {
        const mx = (origin.x + p.x) / 2;
        const my = (origin.y + p.y) / 2 - 32;
        routeSvg += `<path class="map-route-arc is-planned" d="M ${origin.x} ${origin.y} Q ${mx} ${my} ${p.x} ${p.y}" />`;
      });
    }
    mapRoutesEl.innerHTML = routeSvg;

    // Pins
    mapPinsEl.innerHTML = footprints
      .map((city) => {
        const active = city.id === activeCityId;
        const isPlanned = city.status === 'planned';
        const r = active ? 8 : 6;
        return `
        <g class="map-pin ${isPlanned ? 'is-planned' : ''} ${active ? 'is-active' : ''}" data-city-id="${escapeHtml(city.id)}" tabindex="0" role="button" aria-label="查看足迹：${escapeHtml(city.name)}">
          <circle class="map-pin-pulse" cx="${city.x}" cy="${city.y}" r="11" />
          <circle class="map-pin-dot" cx="${city.x}" cy="${city.y}" r="${r}" />
          <text class="map-pin-label" x="${city.x}" y="${city.y - 14}" text-anchor="middle">${escapeHtml(city.name)}</text>
        </g>`;
      })
      .join('');

    const current = footprints.find((f) => f.id === activeCityId) || footprints[0];
    if (current) {
      if (cityPhotoEl) {
        cityPhotoEl.src = current.photo;
        cityPhotoEl.alt = current.name;
      }
      if (cityStatusTag) {
        const isPlanned = current.status === 'planned';
        cityStatusTag.textContent = isPlanned ? '计划出发 ✈️' : '已点亮 ✨';
        cityStatusTag.classList.toggle('is-planned', isPlanned);
      }
      if (cityNameEl) cityNameEl.textContent = current.name;
      if (cityEnEl) cityEnEl.textContent = current.en;
      if (cityDateEl) cityDateEl.textContent = current.date;
      if (cityNoteEl) cityNoteEl.textContent = current.note;
    }

    if (cityChipsEl) {
      cityChipsEl.innerHTML = footprints
        .map(
          (c) => `
        <button type="button" class="city-chip ${c.id === activeCityId ? 'is-active' : ''}" data-city-id="${escapeHtml(c.id)}">${escapeHtml(c.name)}</button>`
        )
        .join('');
    }
  }

  function selectCity(id) {
    if (!id) return;
    activeCityId = id;
    renderMap();
  }

  mapPinsEl?.addEventListener('click', (e) => {
    const pin = e.target.closest('[data-city-id]');
    if (pin) selectCity(pin.dataset.cityId);
  });
  mapPinsEl?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const pin = e.target.closest('[data-city-id]');
      if (pin) {
        e.preventDefault();
        selectCity(pin.dataset.cityId);
      }
    }
  });
  cityChipsEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-city-id]');
    if (btn) selectCity(btn.dataset.cityId);
  });
  renderMap();

  // =========================================================================
  // 4. Gallery + Lightbox
  // =========================================================================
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
      <figure class="photo-card tilt-card ${photo.wide ? 'is-wide' : ''}" data-photo-idx="${idx}" tabindex="0" role="button" aria-label="查看照片：${escapeHtml(photo.title)}">
        <div class="photo-wrap">
          <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.title)}" loading="lazy" />
        </div>
        <figcaption>
          <div class="photo-caption-head">
            <span class="photo-title">${escapeHtml(photo.title)}</span>
            <span class="photo-meta">${escapeHtml(photo.date)} · ${escapeHtml(photo.location)}</span>
          </div>
          <p class="photo-desc">${escapeHtml(photo.caption)}</p>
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

  // =========================================================================
  // 5. Bucket List
  // =========================================================================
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
        <li class="wish-item ${done ? 'is-done' : ''}" data-wish-id="${escapeHtml(item.id)}" tabindex="0" role="checkbox" aria-checked="${done}">
          <span class="wish-check" aria-hidden="true">${done ? '✓' : ''}</span>
          <div class="wish-body">
            <div class="wish-top">
              <span class="wish-title">${escapeHtml(item.title)}</span>
              <span class="wish-tag">${escapeHtml(item.tag)}</span>
            </div>
            <p class="wish-note">${escapeHtml(item.note)}</p>
          </div>
        </li>`;
      })
      .join('');
  }

  function toggleWish(id) {
    const item = data.bucketList.find((w) => w.id === id);
    if (!item) return;
    const nextState = !isWishDone(item);
    savedWishState[id] = nextState;
    localStorage.setItem(STORAGE_WISH_KEY, JSON.stringify(savedWishState));
    if (nextState) launchConfetti(35);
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

  // =========================================================================
  // 6. Weekend Date Gacha (3D Flip Card)
  // =========================================================================
  const gachaCard = document.getElementById('gacha-card');
  const gachaFilters = document.getElementById('gacha-filters');
  const gachaDrawBtn = document.getElementById('gacha-draw-btn');
  const gachaResultCat = document.getElementById('gacha-result-cat');
  const gachaResultTitle = document.getElementById('gacha-result-title');
  const gachaResultTip = document.getElementById('gacha-result-tip');
  const gachaAddToggle = document.getElementById('gacha-add-toggle');
  const gachaAddForm = document.getElementById('gacha-add-form');

  let activeGachaCat = 'all';
  let lastGachaTitle = '';
  let customGacha = [];
  try {
    customGacha = JSON.parse(localStorage.getItem(STORAGE_GACHA_KEY) || '[]');
    if (!Array.isArray(customGacha)) customGacha = [];
  } catch (_) {
    customGacha = [];
  }

  function drawDateCard() {
    const poolAll = [...(data.dateIdeas || []), ...customGacha];
    const pool = activeGachaCat === 'all' ? poolAll : poolAll.filter((d) => d.category === activeGachaCat);
    if (!pool.length || !gachaCard) return;

    let pick = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1 && pick.title === lastGachaTitle) {
      pick = pool[(pool.indexOf(pick) + 1) % pool.length];
    }
    lastGachaTitle = pick.title;

    const alreadyFlipped = gachaCard.classList.contains('is-flipped');
    if (alreadyFlipped) {
      gachaCard.classList.remove('is-flipped');
      setTimeout(() => {
        gachaResultCat.textContent = pick.categoryLabel;
        gachaResultTitle.textContent = pick.title;
        gachaResultTip.textContent = pick.tip || '就决定是这个啦，快出发吧！';
        gachaCard.classList.add('is-flipped');
        launchConfetti(32);
      }, 280);
    } else {
      gachaResultCat.textContent = pick.categoryLabel;
      gachaResultTitle.textContent = pick.title;
      gachaResultTip.textContent = pick.tip || '就决定是这个啦，快出发吧！';
      gachaCard.classList.add('is-flipped');
      launchConfetti(32);
    }
  }

  gachaDrawBtn?.addEventListener('click', drawDateCard);
  gachaCard?.addEventListener('click', drawDateCard);
  gachaFilters?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-gacha-cat]');
    if (!btn) return;
    activeGachaCat = btn.dataset.gachaCat;
    gachaFilters.querySelectorAll('button').forEach((b) => b.classList.toggle('is-active', b === btn));
  });

  gachaAddToggle?.addEventListener('click', () => {
    if (!gachaAddForm) return;
    if (gachaAddForm.hasAttribute('hidden')) gachaAddForm.removeAttribute('hidden');
    else gachaAddForm.setAttribute('hidden', '');
  });

  gachaAddForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const cat = document.getElementById('gacha-new-cat')?.value || 'food';
    const title = (document.getElementById('gacha-new-title')?.value || '').trim();
    const tip = (document.getElementById('gacha-new-tip')?.value || '').trim();
    if (!title) return;
    const labels = { food: '今天吃什么', outing: '周末去哪玩', cozy: '宅家小确幸' };
    customGacha.push({ category: cat, categoryLabel: labels[cat] || '约会灵感', title, tip });
    localStorage.setItem(STORAGE_GACHA_KEY, JSON.stringify(customGacha));
    gachaAddForm.reset();
    gachaAddForm.setAttribute('hidden', '');
    drawDateCard();
  });

  // =========================================================================
  // 7. Wax-Sealed Envelopes (Normal + Secret Passcode + Time Capsule)
  // =========================================================================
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

  const passcodeModal = document.getElementById('passcode-modal');
  const passcodeHint = document.getElementById('passcode-hint');
  const passcodeInput = document.getElementById('passcode-input');
  const passcodeError = document.getElementById('passcode-error');
  const passcodeForm = document.getElementById('passcode-form');

  const capsuleModal = document.getElementById('capsule-modal');
  const capsuleDateLabel = document.getElementById('capsule-date-label');
  const capsuleCountdownEl = document.getElementById('capsule-countdown');

  let activeLetterFilter = 'all';
  let openedLetterIdx = 0;
  let pendingSecretIdx = -1;
  let pendingCapsuleIdx = -1;
  let capsuleTimerId = null;

  let customLetters = [];
  try {
    customLetters = JSON.parse(localStorage.getItem(STORAGE_LETTERS_KEY) || '[]');
    if (!Array.isArray(customLetters)) customLetters = [];
  } catch (_) {
    customLetters = [];
  }

  let unlockedIds = {};
  try {
    unlockedIds = JSON.parse(localStorage.getItem(STORAGE_UNLOCKED_KEY) || '{}');
  } catch (_) {
    unlockedIds = {};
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

  function isCapsuleLocked(letter) {
    if (!letter.unlockDate) return false;
    return Date.now() < new Date(letter.unlockDate).getTime();
  }

  function isSecretLocked(letter) {
    if (!letter.passcode) return false;
    return !unlockedIds[letter.id];
  }

  function daysUntil(dateStr) {
    const diff = new Date(dateStr).getTime() - Date.now();
    return Math.max(0, Math.ceil(diff / 86400000));
  }

  function renderEnvelopes() {
    if (!envelopeGrid) return;
    const all = getAllLetters();
    const visible = getFilteredLetters();

    if (lettersCountEl) lettersCountEl.textContent = `共 ${all.length} 封来信`;

    if (!visible.length) {
      envelopeGrid.innerHTML = `<div class="envelope-empty">这个分类下还没有信件，点击右上角「+ 写一封新信」封存第一封吧。</div>`;
      return;
    }

    envelopeGrid.innerHTML = visible
      .map((letter) => {
        const routeText = `${escapeHtml(letter.fromCn)} → ${escapeHtml(letter.toCn)}`;
        const capsuleLocked = isCapsuleLocked(letter);
        const secretLocked = isSecretLocked(letter);

        let badgeHtml = '';
        let ctaText = '点击拆封 &rarr;';
        if (capsuleLocked) {
          badgeHtml = `<span class="envelope-lock-badge is-capsule">⏳ 距解锁 ${daysUntil(letter.unlockDate)} 天</span>`;
          ctaText = '查看时光胶囊 &rarr;';
        } else if (secretLocked) {
          badgeHtml = `<span class="envelope-lock-badge">🔐 暗号封印</span>`;
          ctaText = '输入暗号拆封 &rarr;';
        }

        return `
        <button type="button" class="envelope-card ${directionClass(letter)}" data-letter-id="${escapeHtml(letter.id)}" aria-label="拆开信件：${escapeHtml(letter.title)}">
          <div class="envelope-stage">
            <div class="envelope-body">
              ${badgeHtml}
              <div class="envelope-slip" aria-hidden="true">
                <span class="envelope-slip-salutation">${secretLocked || capsuleLocked ? 'Sealed Correspondence' : escapeHtml(letter.salutation)}</span>
                <div class="envelope-slip-lines">
                  <span></span><span></span><span></span>
                </div>
              </div>
              <div class="envelope-pocket" aria-hidden="true"></div>
              <span class="envelope-postmark" aria-hidden="true">POST · ${escapeHtml(letter.date)}</span>
              <span class="envelope-stamp" aria-hidden="true">№ ${escapeHtml(letter.number)}</span>
              <div class="envelope-flap" aria-hidden="true">
                <div class="envelope-flap-shape"></div>
                <span class="wax-seal ${sealClass(letter)}">${capsuleLocked ? '⏳' : secretLocked ? '🔐' : escapeHtml(letter.seal)}</span>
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
            <span class="envelope-cta">${ctaText}</span>
          </div>
        </button>`;
      })
      .join('');
  }

  function showLetterByIndex(idx, bypassLocks = false) {
    const list = getFilteredLetters();
    if (!list.length || !letterModal) return;
    openedLetterIdx = (idx + list.length) % list.length;
    const item = list[openedLetterIdx];

    if (!bypassLocks && isCapsuleLocked(item)) {
      openCapsuleModal(openedLetterIdx);
      return;
    }
    if (!bypassLocks && isSecretLocked(item)) {
      openPasscodeModal(openedLetterIdx);
      return;
    }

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

  function openPasscodeModal(idx) {
    const list = getFilteredLetters();
    const item = list[idx];
    if (!passcodeModal || !item) return;
    pendingSecretIdx = idx;
    if (passcodeHint) passcodeHint.textContent = item.passcodeHint || '请输入你们约定的专属暗号解开火漆印';
    if (passcodeInput) passcodeInput.value = '';
    passcodeError?.setAttribute('hidden', '');
    passcodeModal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    setTimeout(() => passcodeInput?.focus(), 60);
  }

  function closePasscodeModal() {
    passcodeModal?.setAttribute('hidden', '');
    document.body.style.overflow = '';
    envelopeGrid?.querySelectorAll('.envelope-card.is-opening').forEach((el) => el.classList.remove('is-opening'));
  }

  function openCapsuleModal(idx) {
    const list = getFilteredLetters();
    const item = list[idx];
    if (!capsuleModal || !item) return;
    pendingCapsuleIdx = idx;
    const unlock = new Date(item.unlockDate);
    if (capsuleDateLabel) {
      capsuleDateLabel.textContent = `将于 ${unlock.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })} 自动拆封`;
    }

    function tickCapsule() {
      const diff = Math.max(0, unlock.getTime() - Date.now());
      const sec = Math.floor(diff / 1000);
      const d = Math.floor(sec / 86400);
      const h = Math.floor((sec % 86400) / 3600);
      const m = Math.floor((sec % 3600) / 60);
      const s = sec % 60;
      if (capsuleCountdownEl) {
        capsuleCountdownEl.innerHTML = `
          <div class="capsule-unit"><strong>${d}</strong><span>天</span></div>
          <div class="capsule-unit"><strong>${String(h).padStart(2, '0')}</strong><span>时</span></div>
          <div class="capsule-unit"><strong>${String(m).padStart(2, '0')}</strong><span>分</span></div>
          <div class="capsule-unit"><strong>${String(s).padStart(2, '0')}</strong><span>秒</span></div>
        `;
      }
    }

    tickCapsule();
    clearInterval(capsuleTimerId);
    capsuleTimerId = setInterval(tickCapsule, 1000);
    capsuleModal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeCapsuleModal() {
    clearInterval(capsuleTimerId);
    capsuleModal?.setAttribute('hidden', '');
    document.body.style.overflow = '';
    envelopeGrid?.querySelectorAll('.envelope-card.is-opening').forEach((el) => el.classList.remove('is-opening'));
  }

  passcodeForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const list = getFilteredLetters();
    const item = list[pendingSecretIdx];
    if (!item) return;
    const val = (passcodeInput?.value || '').trim();
    if (val.toLowerCase() === String(item.passcode).trim().toLowerCase()) {
      unlockedIds[item.id] = true;
      localStorage.setItem(STORAGE_UNLOCKED_KEY, JSON.stringify(unlockedIds));
      closePasscodeModal();
      renderEnvelopes();
      launchConfetti(45);
      showLetterByIndex(pendingSecretIdx, true);
    } else {
      passcodeError?.removeAttribute('hidden');
    }
  });

  document.getElementById('passcode-close')?.addEventListener('click', closePasscodeModal);
  passcodeModal?.addEventListener('click', (e) => {
    if (e.target === passcodeModal) closePasscodeModal();
  });

  document.getElementById('capsule-close')?.addEventListener('click', closeCapsuleModal);
  document.getElementById('capsule-ok-btn')?.addEventListener('click', closeCapsuleModal);
  document.getElementById('capsule-peek-btn')?.addEventListener('click', () => {
    const idx = pendingCapsuleIdx;
    closeCapsuleModal();
    showLetterByIndex(idx, true);
  });
  capsuleModal?.addEventListener('click', (e) => {
    if (e.target === capsuleModal) closeCapsuleModal();
  });

  envelopeGrid?.addEventListener('click', (e) => {
    const card = e.target.closest('.envelope-card[data-letter-id]');
    if (!card) return;
    const list = getFilteredLetters();
    const idx = list.findIndex((l) => l.id === card.dataset.letterId);
    if (idx === -1) return;
    const item = list[idx];

    if (isCapsuleLocked(item)) {
      openCapsuleModal(idx);
      return;
    }
    if (isSecretLocked(item)) {
      openPasscodeModal(idx);
      return;
    }

    card.classList.add('is-opening');
    setTimeout(() => showLetterByIndex(idx), 320);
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
    if (composeDate && !composeDate.value) composeDate.value = new Date().toISOString().slice(0, 10);
    if (composeFeedback) composeFeedback.textContent = '';
    composeModal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeComposeModal() {
    composeModal?.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  function buildLetterFromForm() {
    const direction = document.getElementById('compose-direction')?.value || 'weijian-to-huixin';
    const rawDate = document.getElementById('compose-date')?.value || new Date().toISOString().slice(0, 10);
    const title = (document.getElementById('compose-subject')?.value || '').trim();
    const location = (document.getElementById('compose-location')?.value || '').trim();
    const passcode = (document.getElementById('compose-passcode')?.value || '').trim();
    const rawUnlock = (document.getElementById('compose-unlock')?.value || '').trim();
    const rawContent = (document.getElementById('compose-content')?.value || '').trim();
    const ps = (document.getElementById('compose-ps')?.value || '').trim();

    const presets = {
      'weijian-to-huixin': {
        from: 'Weijian', fromCn: '伟健', to: 'Huixin', toCn: '慧欣',
        seal: 'W', salutation: 'Dear Huixin,', signature: '—— Weijian'
      },
      'huixin-to-weijian': {
        from: 'Huixin', fromCn: '慧欣', to: 'Weijian', toCn: '伟健',
        seal: 'H', salutation: 'Dear Weijian,', signature: '—— Huixin'
      },
      together: {
        from: 'Huixin & Weijian', fromCn: '我们', to: 'Future Us', toCn: '未来的我们',
        seal: 'H&W', salutation: 'To Our Future Selves,', signature: '—— Huixin & Weijian'
      }
    };

    const meta = presets[direction] || presets['weijian-to-huixin'];
    const nextNum = String(getAllLetters().length + 1).padStart(2, '0');
    const paragraphs = rawContent.split(/\n+/).map((s) => s.trim()).filter(Boolean);

    const obj = {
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
    if (passcode) {
      obj.passcode = passcode;
      obj.passcodeHint = '请输入你们约定的专属暗号';
    }
    if (rawUnlock) {
      obj.unlockDate = `${rawUnlock}T00:00:00`;
    }
    return obj;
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
    launchConfetti(40);
  });

  document.getElementById('compose-copy-btn')?.addEventListener('click', async () => {
    const newLetter = buildLetterFromForm();
    if (!newLetter.title || !newLetter.paragraphs.length) {
      if (composeFeedback) composeFeedback.textContent = '请先填写标题和正文';
      return;
    }
    try {
      await navigator.clipboard.writeText(JSON.stringify(newLetter, null, 2));
      if (composeFeedback) composeFeedback.textContent = '已复制配置代码，可粘贴到 data.js 或发给助手';
    } catch (_) {
      if (composeFeedback) composeFeedback.textContent = '复制失败，请直接点「盖上火漆」预览';
    }
  });

  renderEnvelopes();

  // =========================================================================
  // 8. Whisper Wall (悄悄话便签墙)
  // =========================================================================
  const whisperGrid = document.getElementById('whisper-grid');
  const whisperForm = document.getElementById('whisper-form');
  const whisperAuthorSwitch = document.getElementById('whisper-author-switch');
  const whisperInput = document.getElementById('whisper-input');
  const whisperMood = document.getElementById('whisper-mood');
  let selectedAuthor = 'weijian';

  let customWhispers = [];
  try {
    customWhispers = JSON.parse(localStorage.getItem(STORAGE_WHISPERS_KEY) || '[]');
    if (!Array.isArray(customWhispers)) customWhispers = [];
  } catch (_) {
    customWhispers = [];
  }

  function renderWhispers() {
    if (!whisperGrid) return;
    const all = [...customWhispers, ...(data.whispers || [])];
    whisperGrid.innerHTML = all
      .map(
        (w) => `
      <article class="whisper-note is-${escapeHtml(w.author)}">
        <div class="whisper-head">
          <span class="whisper-author">${escapeHtml(w.authorCn)}</span>
          <span class="whisper-mood">${escapeHtml(w.mood)}</span>
        </div>
        <p class="whisper-text">${escapeHtml(w.text)}</p>
        <span class="whisper-date">${escapeHtml(w.date)}</span>
      </article>`
      )
      .join('');
  }

  whisperAuthorSwitch?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-author]');
    if (!btn) return;
    selectedAuthor = btn.dataset.author;
    whisperAuthorSwitch.querySelectorAll('button').forEach((b) => b.classList.toggle('is-active', b === btn));
  });

  whisperForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = (whisperInput?.value || '').trim();
    if (!text) return;
    const now = new Date();
    const dateStr = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}`;
    customWhispers.unshift({
      id: `w-custom-${Date.now()}`,
      author: selectedAuthor,
      authorCn: selectedAuthor === 'huixin' ? '慧欣' : '伟健',
      mood: whisperMood?.value || '☀️ 晴朗',
      date: dateStr,
      text
    });
    localStorage.setItem(STORAGE_WHISPERS_KEY, JSON.stringify(customWhispers));
    if (whisperInput) whisperInput.value = '';
    renderWhispers();
    launchConfetti(25);
  });

  renderWhispers();

  // =========================================================================
  // 9. Floating Mini Vinyl Music Player (Real Audio + Gentle Web Audio Synth)
  // =========================================================================
  const vinylPlayer = document.getElementById('vinyl-player');
  const vinylTitle = document.getElementById('vinyl-title');
  const vinylArtist = document.getElementById('vinyl-artist');
  const vinylPlayBtn = document.getElementById('vinyl-play-btn');
  const vinylCollapseBtn = document.getElementById('vinyl-collapse-btn');

  const playlist = data.playlist || [];
  let trackIdx = 0;
  let isPlaying = false;
  let htmlAudio = null;
  let audioCtx = null;
  let synthTimer = null;
  let synthStep = 0;

  // Pleasant major-7th & pentatonic chord arpeggio themes for built-in synth
  const SYNTH_THEMES = {
    breeze: [261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 293.66, 349.23, 440.0, 523.25, 440.0, 349.23],
    terrace: [329.63, 392.0, 493.88, 587.33, 523.25, 440.0, 392.0, 329.63],
    harbor: [293.66, 369.99, 440.0, 554.37, 493.88, 440.0, 369.99, 329.63]
  };

  function playSynthNote(freq) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 1.4);
  }

  function stopPlayback() {
    isPlaying = false;
    if (htmlAudio) {
      htmlAudio.pause();
      htmlAudio = null;
    }
    if (synthTimer) {
      clearInterval(synthTimer);
      synthTimer = null;
    }
    vinylPlayer?.classList.remove('is-playing');
    if (vinylPlayBtn) vinylPlayBtn.innerHTML = '&#9654;';
  }

  function updateVinylMeta() {
    const track = playlist[trackIdx];
    if (!track) return;
    if (vinylTitle) vinylTitle.textContent = track.title;
    if (vinylArtist) vinylArtist.textContent = isPlaying ? track.artist : '点击黑胶播放';
  }

  function startPlayback() {
    const track = playlist[trackIdx];
    if (!track) return;
    stopPlayback();
    isPlaying = true;
    vinylPlayer?.classList.add('is-playing');
    if (vinylPlayBtn) vinylPlayBtn.innerHTML = '&#10074;&#10074;';
    updateVinylMeta();

    if (track.src) {
      htmlAudio = new Audio(track.src);
      htmlAudio.loop = true;
      htmlAudio.volume = 0.55;
      htmlAudio.play().catch(() => stopPlayback());
    } else {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const notes = SYNTH_THEMES[track.synthTheme] || SYNTH_THEMES.breeze;
      synthStep = 0;
      playSynthNote(notes[0]);
      synthStep = 1;
      synthTimer = setInterval(() => {
        playSynthNote(notes[synthStep % notes.length]);
        synthStep++;
      }, 680);
    }
  }

  function togglePlayback() {
    if (vinylPlayer?.classList.contains('is-collapsed')) {
      vinylPlayer.classList.remove('is-collapsed');
      if (vinylCollapseBtn) vinylCollapseBtn.textContent = '−';
      if (!isPlaying) startPlayback();
      return;
    }
    if (isPlaying) {
      stopPlayback();
      updateVinylMeta();
    } else {
      startPlayback();
    }
  }

  document.getElementById('vinyl-toggle-btn')?.addEventListener('click', togglePlayback);
  vinylPlayBtn?.addEventListener('click', togglePlayback);
  document.getElementById('vinyl-prev-btn')?.addEventListener('click', () => {
    trackIdx = (trackIdx - 1 + playlist.length) % playlist.length;
    if (isPlaying) startPlayback();
    else updateVinylMeta();
  });
  document.getElementById('vinyl-next-btn')?.addEventListener('click', () => {
    trackIdx = (trackIdx + 1) % playlist.length;
    if (isPlaying) startPlayback();
    else updateVinylMeta();
  });
  vinylCollapseBtn?.addEventListener('click', () => {
    vinylPlayer?.classList.toggle('is-collapsed');
  });
  updateVinylMeta();

  // =========================================================================
  // 10. Scroll Reveal & Subtle 3D Pointer Tilt + Global Keyboard Shortcuts
  // =========================================================================
  if ('IntersectionObserver' in window) {
    const targets = document.querySelectorAll(
      '.section-head, .timeline-item, .map-board, .city-card, .photo-card, .gacha-panel, .whisper-composer'
    );
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    targets.forEach((el) => {
      el.classList.add('reveal-item');
      io.observe(el);
    });
  }

  // Subtle 3D tilt on desktop pointer devices
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  document.addEventListener('keydown', (e) => {
    if (lightbox && !lightbox.hasAttribute('hidden')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') openLightbox(currentPhotoIdx - 1);
      if (e.key === 'ArrowRight') openLightbox(currentPhotoIdx + 1);
    } else if (letterModal && !letterModal.hasAttribute('hidden')) {
      if (e.key === 'Escape') closeLetterModal();
      if (e.key === 'ArrowLeft') showLetterByIndex(openedLetterIdx - 1);
      if (e.key === 'ArrowRight') showLetterByIndex(openedLetterIdx + 1);
    } else if (passcodeModal && !passcodeModal.hasAttribute('hidden')) {
      if (e.key === 'Escape') closePasscodeModal();
    } else if (capsuleModal && !capsuleModal.hasAttribute('hidden')) {
      if (e.key === 'Escape') closeCapsuleModal();
    } else if (composeModal && !composeModal.hasAttribute('hidden')) {
      if (e.key === 'Escape') closeComposeModal();
    }
  });
})();
