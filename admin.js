/* ==========================================================================
   CHIKHI Ramzi — Logique du Studio Admin (admin.html)
   Partage exactement les données et le code PIN avec index.html via site-data.js
   ========================================================================== */

(() => {
  'use strict';

  const SD = window.CV_SITE_DATA;
  if (!SD) return;

  let data = SD.loadSiteData();
  let pendingImageDataUrl = '';
  let activeGalleryFilter = 'tv';

  const lockScreen = document.getElementById('lockScreen');
  const lockForm = document.getElementById('lockForm');
  const pinInput = document.getElementById('pinInput');
  const lockErr = document.getElementById('lockErr');
  const adminShell = document.getElementById('adminShell');
  const toastEl = document.getElementById('toast');

  const storageText = document.getElementById('storageText');
  const storageFill = document.getElementById('storageFill');
  const configPreview = document.getElementById('configPreview');
  const cloudBadge = document.getElementById('cloudStatusBadge');
  const cloudHint = document.getElementById('cloudHintText');
  const cloudLog = document.getElementById('cloudLog');
  const ghTokenInput = document.getElementById('ghTokenInput');
  const chkAutoPublish = document.getElementById('chkAutoPublish');
  let isSyncing = false;
  let hasUnpublishedChanges = false;

  function setCloudStatus(mode, text, detail) {
    if (cloudBadge) {
      cloudBadge.className = `cloud-badge ${mode}`;
      cloudBadge.textContent = text;
    }
    if (detail && cloudHint) cloudHint.textContent = detail;
    if (detail && cloudLog) cloudLog.textContent = detail;
  }

  function refreshCloudUI() {
    const hasTok = Boolean(SD.getGitHubToken());
    if (ghTokenInput) ghTokenInput.value = SD.getGitHubToken();
    if (chkAutoPublish) chkAutoPublish.checked = SD.isAutoPublishEnabled();
    if (isSyncing) return;
    if (hasTok) {
      setCloudStatus(
        hasUnpublishedChanges ? 'busy' : 'ok',
        hasUnpublishedChanges ? '● Modifications à publier' : '● Synchro cloud active (GitHub)',
        hasUnpublishedChanges
          ? 'Cliquez sur « ☁ Publier en ligne » pour envoyer vos changements sur PC, téléphone et visiteurs.'
          : 'Connecté à ramziRhM/CV — PC, téléphone et visiteurs restent synchronisés automatiquement.'
      );
    } else {
      setCloudStatus(
        'off',
        '● Mode local (non synchronisé)',
        'Ajoutez votre token GitHub dans « GitHub / Sauvegarde » pour synchroniser automatiquement PC, téléphone et visiteurs.'
      );
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }
  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function copyText(text, okMsg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => showToast(okMsg)).catch(() => fallbackCopy(text, okMsg));
    } else {
      fallbackCopy(text, okMsg);
    }
  }
  function fallbackCopy(text, okMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (_) {}
    ta.remove();
    showToast(okMsg);
  }

  function persist(msg, skipAutoPublish) {
    const res = SD.saveSiteData(data);
    if (!res.ok) {
      showToast(`⚠ Sauvegarde échouée : ${res.error}`);
      return false;
    }
    data = res.data;
    hasUnpublishedChanges = true;
    updateStorageUI();
    updateConfigPreview();
    refreshCloudUI();
    if (msg) showToast(msg);
    if (!skipAutoPublish && SD.getGitHubToken() && SD.isAutoPublishEnabled()) {
      publishCloud(true);
    }
    return true;
  }

  async function pullCloud(silent) {
    if (isSyncing) return;
    isSyncing = true;
    setCloudStatus('busy', '● Chargement depuis GitHub…', 'Récupération de la dernière version en ligne…');
    try {
      const res = await SD.pullFromGitHub();
      if (res && res.ok) {
        data = res.data;
        hasUnpublishedChanges = false;
        renderAll();
        if (!silent) showToast('✓ Version en ligne chargée !');
        setCloudStatus('ok', '● Synchronisé avec GitHub', `Dernière version en ligne chargée (${res.source}).`);
      } else {
        setCloudStatus('off', '● Hors ligne (cache local)', 'Impossible de joindre GitHub — données locales affichées.');
      }
    } catch (err) {
      setCloudStatus('off', '● Erreur de lecture GitHub', `Erreur : ${err.message}`);
      if (!silent) showToast(`⚠ ${err.message}`);
    } finally {
      isSyncing = false;
      refreshCloudUI();
    }
  }

  async function publishCloud(silent) {
    if (isSyncing) return;
    if (!SD.getGitHubToken()) {
      switchTab('sync');
      showToast('⚠ Collez d’abord votre token GitHub.');
      return;
    }
    isSyncing = true;
    setCloudStatus('busy', '● Publication en cours…', 'Envoi vers GitHub (ramziRhM/CV)…');
    try {
      const res = await SD.publishToGitHub(data, (stepMsg) => {
        setCloudStatus('busy', '● Publication…', stepMsg);
      });
      data = res.data;
      hasUnpublishedChanges = false;
      renderAll();
      const shortSha = res.commitSha ? res.commitSha.slice(0, 7) : '';
      const info = `✓ Publié sur GitHub${shortSha ? ` (${shortSha})` : ''} — ${res.uploadedPhotos} nouvelle(s) photo(s). Visible partout sous ~15 s !`;
      setCloudStatus('ok', '● Publié en ligne !', info);
      showToast(res.uploadedPhotos ? `✓ ${res.uploadedPhotos} photo(s) + données publiées !` : '✓ Publié en ligne sur GitHub !');
    } catch (err) {
      setCloudStatus('off', '● Échec de publication', `Erreur : ${err.message}`);
      if (!silent) showToast(`⚠ ${err.message}`);
      else showToast('⚠ Publication auto échouée — vérifiez l’onglet GitHub.');
    } finally {
      isSyncing = false;
    }
  }

  function updateStorageUI() {
    const bytes = SD.getStorageBytes();
    const maxBytes = 4.5 * 1024 * 1024;
    const pct = Math.min(100, (bytes / maxBytes) * 100);
    const label = bytes < 1024 * 1024
      ? `${(bytes / 1024).toFixed(1)} Ko`
      : `${(bytes / (1024 * 1024)).toFixed(2)} Mo`;
    storageText.textContent = `Stockage local : ${label} / 4,5 Mo`;
    storageFill.style.width = `${Math.max(2, pct).toFixed(1)}%`;
  }

  function updateConfigPreview() {
    const slim = SD.clone(data);
    // Remplace les très longues dataURLs base64 uniquement dans l'aperçu lisible si besoin
    configPreview.textContent = `const DEFAULT_SITE_DATA = ${JSON.stringify(slim, null, 2)};`;
  }

  /* ==================== LOCK PIN ==================== */
  function unlock() {
    lockScreen.classList.add('hidden');
    adminShell.classList.remove('hidden');
    sessionStorage.setItem('cv_admin_unlocked', '1');
    refreshCloudUI();
    renderAll();
    const params = new URLSearchParams(window.location.search);
    const tab = params.get('tab');
    const cat = params.get('cat');
    if (cat && SD.GALLERY_CATEGORIES[cat]) {
      activeGalleryFilter = cat;
      document.getElementById('galleryCategorySelect').value = cat;
      document.getElementById('galleryFilterSelect').value = cat;
      renderGalleryList();
    }
    if (tab) switchTab(tab);
    // Charge automatiquement la dernière version en ligne à l'ouverture
    pullCloud(true);
  }

  lockForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    lockErr.textContent = '';
    const hash = await SD.sha256Hex(pinInput.value.trim());
    if (hash !== SD.ADMIN_PIN_HASH) {
      lockErr.textContent = 'Code PIN incorrect.';
      pinInput.select();
      return;
    }
    unlock();
  });

  if (sessionStorage.getItem('cv_admin_unlocked') === '1') {
    unlock();
  }

  /* ==================== NAVIGATION TABS ==================== */
  function switchTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tabName));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${tabName}`));
  }
  document.querySelectorAll('.tab-btn').forEach((b) => {
    b.addEventListener('click', () => switchTab(b.dataset.tab));
  });

  /* ==================== COORDONNÉES ==================== */
  function fillContactsForm() {
    const wrap = document.getElementById('contactsFields');
    Object.keys(SD.DEFAULT_CONTACTS).forEach((k) => {
      const inp = wrap.querySelector(`[name="${k}"]`);
      if (inp) inp.value = data.contacts[k] || '';
    });
  }
  function readContactsForm() {
    const wrap = document.getElementById('contactsFields');
    Object.keys(SD.DEFAULT_CONTACTS).forEach((k) => {
      const inp = wrap.querySelector(`[name="${k}"]`);
      if (inp) data.contacts[k] = inp.value.trim();
    });
  }
  document.getElementById('btnSaveAll').addEventListener('click', () => {
    readContactsForm();
    persist('✓ Coordonnées enregistrées !');
  });
  document.getElementById('btnPublishCloud').addEventListener('click', () => {
    readContactsForm();
    SD.saveSiteData(data);
    publishCloud(false);
  });
  document.getElementById('btnPullCloud').addEventListener('click', () => pullCloud(false));
  document.getElementById('btnPublishNow').addEventListener('click', () => {
    readContactsForm();
    SD.saveSiteData(data);
    publishCloud(false);
  });
  document.getElementById('btnPullNow').addEventListener('click', () => pullCloud(false));
  document.getElementById('btnSaveGhToken').addEventListener('click', async () => {
    const val = (ghTokenInput.value || '').trim();
    if (!val) { showToast('⚠ Collez votre token GitHub.'); return; }
    SD.setGitHubToken(val);
    SD.setAutoPublishEnabled(Boolean(chkAutoPublish.checked));
    refreshCloudUI();
    await pullCloud(false);
  });
  chkAutoPublish.addEventListener('change', () => {
    SD.setAutoPublishEnabled(Boolean(chkAutoPublish.checked));
    showToast(chkAutoPublish.checked ? 'Publication auto activée' : 'Publication manuelle activée');
  });
  document.getElementById('btnClearGhToken').addEventListener('click', () => {
    SD.clearGitHubToken();
    ghTokenInput.value = '';
    refreshCloudUI();
    showToast('Token effacé de cet appareil');
  });

  /* ==================== PASSAGES TV ==================== */
  function renderTvList() {
    const box = document.getElementById('tvList');
    if (!data.tvPassages.length) {
      box.innerHTML = `<div class="empty-msg">Aucun passage TV enregistré pour le moment.</div>`;
      return;
    }
    box.innerHTML = data.tvPassages.map((t) => `
      <div class="item-row">
        <div class="item-main">
          <strong>${esc(t.title)}</strong>
          <span class="item-meta">${esc(t.media)}${t.date ? ` · ${esc(t.date)}` : ''}</span>
          ${t.desc ? `<span class="item-desc">${esc(t.desc)}</span>` : ''}
          ${t.url ? `<span class="item-meta"><a href="${esc(SD.sanitizeUrl(t.url))}" target="_blank" rel="noopener" style="color:var(--amber-bright)">Ouvrir le lien ↗</a></span>` : ''}
        </div>
        <div class="item-actions">
          <button type="button" class="btn danger sm" data-del-tv="${esc(t.id)}">Supprimer</button>
        </div>
      </div>
    `).join('');
    box.querySelectorAll('[data-del-tv]').forEach((b) => {
      b.addEventListener('click', () => {
        data.tvPassages = data.tvPassages.filter((x) => x.id !== b.dataset.delTv);
        persist('Passage TV supprimé');
        renderTvList();
      });
    });
  }
  document.getElementById('tvForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    data.tvPassages.unshift({
      id: SD.uid('tv'),
      title: String(fd.get('title') || '').trim(),
      media: String(fd.get('media') || '').trim(),
      date: String(fd.get('date') || '').trim(),
      url: SD.sanitizeUrl(fd.get('url')),
      desc: String(fd.get('desc') || '').trim()
    });
    e.target.reset();
    persist('✓ Passage TV ajouté !');
    renderTvList();
  });

  /* ==================== GALERIES PHOTOS ==================== */
  function refreshGallerySelectCounts() {
    const catSel = document.getElementById('galleryCategorySelect');
    const fltSel = document.getElementById('galleryFilterSelect');
    const prevCat = catSel.value || activeGalleryFilter;
    const prevFlt = fltSel.value || activeGalleryFilter;
    const opts = Object.entries(SD.GALLERY_CATEGORIES)
      .map(([k, v]) => {
        const cnt = (data.galleries[k] || []).length;
        return `<option value="${k}">${esc(v.label)}${cnt ? ` (${cnt})` : ''}</option>`;
      })
      .join('');
    catSel.innerHTML = opts;
    fltSel.innerHTML = opts;
    catSel.value = SD.GALLERY_CATEGORIES[prevCat] ? prevCat : 'tv';
    fltSel.value = SD.GALLERY_CATEGORIES[prevFlt] ? prevFlt : 'tv';
  }

  function initGallerySelects() {
    refreshGallerySelectCounts();
    const fltSel = document.getElementById('galleryFilterSelect');
    fltSel.addEventListener('change', () => {
      activeGalleryFilter = fltSel.value;
      renderGalleryList();
    });
  }

  document.getElementById('galleryFileInput').addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    const wrap = document.getElementById('uploadPreviewWrap');
    const img = document.getElementById('uploadPreviewImg');
    const info = document.getElementById('uploadPreviewInfo');
    pendingImageDataUrl = '';
    if (!file) { wrap.classList.add('hidden'); return; }
    try {
      const isRaw = /\.(cr2|cr3|dng|nef|nrw|arw|orf|rw2|pef|raf|raw)$/i.test(file.name || '');
      info.textContent = isRaw ? 'Extraction de l’aperçu JPEG du RAW & compression…' : 'Compression en cours…';
      wrap.classList.remove('hidden');
      const dataUrl = await SD.compressImageFile(file, 960, 0.78);
      pendingImageDataUrl = dataUrl;
      img.src = dataUrl;
      const kb = Math.round((dataUrl.length * 0.75) / 1024);
      info.textContent = isRaw
        ? `RAW converti depuis l’aperçu HD ! Taille optimisée : ~${kb} Ko`
        : `Prête ! Taille optimisée : ~${kb} Ko`;
    } catch (err) {
      wrap.classList.add('hidden');
      showToast(`⚠ ${err.message}`);
    }
  });

  function renderGalleryList() {
    refreshGallerySelectCounts();
    const totalAll = Object.keys(SD.GALLERY_CATEGORIES).reduce((acc, k) => acc + ((data.galleries[k] || []).length), 0);
    const list = data.galleries[activeGalleryFilter] || [];
    const catInfo = SD.GALLERY_CATEGORIES[activeGalleryFilter];
    document.getElementById('galleryListTitle').textContent = `${catInfo ? catInfo.label : ''} (${list.length}) — Total : ${totalAll}`;
    const grid = document.getElementById('galleryAdminGrid');
    if (!list.length) {
      grid.innerHTML = `<div class="empty-msg" style="grid-column:1/-1">Aucune photo dans « ${esc(catInfo ? catInfo.label : '')} ». ${totalAll ? 'Vérifiez les autres catégories dans le menu ci-dessus.' : 'Ajoutez-en ci-dessus !'}</div>`;
      return;
    }
    const moveOpts = Object.entries(SD.GALLERY_CATEGORIES)
      .map(([k, v]) => `<option value="${k}"${k === activeGalleryFilter ? ' selected' : ''}>${esc(v.short)}</option>`)
      .join('');
    grid.innerHTML = list.map((p) => {
      const rawFallback = String(p.src || '').startsWith('./assets/photos/')
        ? `https://raw.githubusercontent.com/${SD.GH_REPO}/${SD.GH_BRANCH}/${p.src.slice(2)}`
        : '';
      return `
      <div class="g-card">
        <img src="${esc(p.src)}"${rawFallback ? ` onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${esc(rawFallback)}';}"` : ''} alt="${esc(p.title)}" loading="lazy" />
        <div class="g-card-body">
          <strong>${esc(p.title)}</strong>
          ${p.date ? `<small>${esc(p.date)}</small>` : ''}
          ${p.caption ? `<small>${esc(p.caption)}</small>` : ''}
          <select class="compact-select" style="margin-top:6px;min-width:0;width:100%;padding:5px 8px;font-size:0.66rem" data-move-photo="${esc(p.id)}" aria-label="Déplacer vers une autre catégorie">${moveOpts}</select>
          <button type="button" class="btn danger sm" data-del-photo="${esc(p.id)}">Supprimer</button>
        </div>
      </div>`;
    }).join('');
    grid.querySelectorAll('[data-move-photo]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const dest = sel.value;
        if (!dest || dest === activeGalleryFilter) return;
        const idx = (data.galleries[activeGalleryFilter] || []).findIndex((x) => x.id === sel.dataset.movePhoto);
        if (idx === -1) return;
        const [item] = data.galleries[activeGalleryFilter].splice(idx, 1);
        if (!Array.isArray(data.galleries[dest])) data.galleries[dest] = [];
        data.galleries[dest].unshift(item);
        activeGalleryFilter = dest;
        persist(`✓ Déplacée vers « ${SD.GALLERY_CATEGORIES[dest].label} » !`);
        renderGalleryList();
      });
    });
    grid.querySelectorAll('[data-del-photo]').forEach((b) => {
      b.addEventListener('click', () => {
        data.galleries[activeGalleryFilter] = (data.galleries[activeGalleryFilter] || []).filter((x) => x.id !== b.dataset.delPhoto);
        persist('Photo supprimée');
        renderGalleryList();
      });
    });
  }

  document.getElementById('galleryForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const cat = String(fd.get('category') || 'moon');
    const url = SD.sanitizeUrl(fd.get('url'));
    const src = pendingImageDataUrl || url;
    if (!src) {
      showToast('⚠ Importez une photo ou collez une URL d’image.');
      return;
    }
    if (!Array.isArray(data.galleries[cat])) data.galleries[cat] = [];
    data.galleries[cat].unshift({
      id: SD.uid('ph'),
      title: String(fd.get('title') || 'Photo').trim(),
      caption: String(fd.get('caption') || '').trim(),
      date: String(fd.get('date') || '').trim(),
      src
    });
    activeGalleryFilter = cat;
    const catLabel = SD.GALLERY_CATEGORIES[cat] ? SD.GALLERY_CATEGORIES[cat].label : cat;
    const saved = persist(`✓ Ajoutée dans « ${catLabel} » (ce navigateur uniquement)`);
    if (saved) {
      e.target.reset();
      pendingImageDataUrl = '';
      document.getElementById('uploadPreviewWrap').classList.add('hidden');
      renderGalleryList();
      document.getElementById('galleryCategorySelect').value = cat;
      const gGrid = document.getElementById('galleryAdminGrid');
      if (gGrid && gGrid.scrollIntoView) gGrid.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
      data.galleries[cat].shift();
    }
  });

  /* ==================== SKILLS ==================== */
  const skillRange = document.getElementById('skillLevelRange');
  const skillVal = document.getElementById('skillLevelVal');
  skillRange.addEventListener('input', () => { skillVal.textContent = `${skillRange.value}%`; });

  function renderSkillsList() {
    const box = document.getElementById('skillsList');
    if (!data.skills.length) {
      box.innerHTML = `<div class="empty-msg">Aucune compétence ajoutée.</div>`;
      return;
    }
    box.innerHTML = data.skills.map((s) => `
      <div class="item-row">
        <div class="item-main">
          <strong>${esc(s.name)}</strong>
          <span class="item-meta">${esc(s.category)} · ${Number(s.level) || 80}%</span>
          <div class="item-bar"><span style="width:${Math.max(10, Math.min(100, Number(s.level) || 80))}%"></span></div>
        </div>
        <div class="item-actions">
          <button type="button" class="btn danger sm" data-del-skill="${esc(s.id)}">Supprimer</button>
        </div>
      </div>
    `).join('');
    box.querySelectorAll('[data-del-skill]').forEach((b) => {
      b.addEventListener('click', () => {
        data.skills = data.skills.filter((x) => x.id !== b.dataset.delSkill);
        persist('Compétence supprimée');
        renderSkillsList();
      });
    });
  }
  document.getElementById('skillForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    data.skills.unshift({
      id: SD.uid('sk'),
      name: String(fd.get('name') || '').trim(),
      category: String(fd.get('category') || 'Technique'),
      level: Number(fd.get('level') || 85)
    });
    e.target.reset();
    skillRange.value = 85;
    skillVal.textContent = '85%';
    persist('✓ Compétence ajoutée !');
    renderSkillsList();
  });

  /* ==================== LANGUES ==================== */
  function renderLangsList() {
    const box = document.getElementById('langsList');
    if (!data.languages.length) {
      box.innerHTML = `<div class="empty-msg">Aucune langue enregistrée.</div>`;
      return;
    }
    box.innerHTML = data.languages.map((l) => `
      <div class="item-row">
        <div class="item-main">
          <strong>${esc(l.name)}</strong>
          <span class="item-meta">${esc(l.level)}</span>
        </div>
        <div class="item-actions">
          <button type="button" class="btn danger sm" data-del-lang="${esc(l.id)}">Supprimer</button>
        </div>
      </div>
    `).join('');
    box.querySelectorAll('[data-del-lang]').forEach((b) => {
      b.addEventListener('click', () => {
        data.languages = data.languages.filter((x) => x.id !== b.dataset.delLang);
        persist('Langue supprimée');
        renderLangsList();
      });
    });
  }
  document.getElementById('langForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    data.languages.push({
      id: SD.uid('lg'),
      name: String(fd.get('name') || '').trim(),
      level: String(fd.get('level') || '').trim()
    });
    e.target.reset();
    persist('✓ Langue ajoutée !');
    renderLangsList();
  });

  /* ==================== AUTRES ==================== */
  function renderExtrasList() {
    const box = document.getElementById('extrasList');
    if (!data.extras.length) {
      box.innerHTML = `<div class="empty-msg">Aucun élément supplémentaire pour le moment.</div>`;
      return;
    }
    box.innerHTML = data.extras.map((ex) => `
      <div class="item-row">
        <div class="item-main">
          <strong>${esc(ex.title)}</strong>
          ${ex.sub ? `<span class="item-meta">${esc(ex.sub)}</span>` : ''}
          ${ex.desc ? `<span class="item-desc">${esc(ex.desc)}</span>` : ''}
          ${ex.url ? `<span class="item-meta"><a href="${esc(SD.sanitizeUrl(ex.url))}" target="_blank" rel="noopener" style="color:var(--amber-bright)">Ouvrir ↗</a></span>` : ''}
        </div>
        <div class="item-actions">
          <button type="button" class="btn danger sm" data-del-extra="${esc(ex.id)}">Supprimer</button>
        </div>
      </div>
    `).join('');
    box.querySelectorAll('[data-del-extra]').forEach((b) => {
      b.addEventListener('click', () => {
        data.extras = data.extras.filter((x) => x.id !== b.dataset.delExtra);
        persist('Élément supprimé');
        renderExtrasList();
      });
    });
  }
  document.getElementById('extraForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    data.extras.unshift({
      id: SD.uid('ex'),
      title: String(fd.get('title') || '').trim(),
      sub: String(fd.get('sub') || '').trim(),
      desc: String(fd.get('desc') || '').trim(),
      url: SD.sanitizeUrl(fd.get('url'))
    });
    e.target.reset();
    persist('✓ Élément ajouté !');
    renderExtrasList();
  });

  /* ==================== SYNC / EXPORT / IMPORT ==================== */
  document.getElementById('btnCopyFullConfig').addEventListener('click', () => {
    readContactsForm();
    persist();
    copyText(`const DEFAULT_SITE_DATA = ${JSON.stringify(data, null, 2)};`, '✓ Configuration GitHub copiée !');
  });

  document.getElementById('btnExportJson').addEventListener('click', () => {
    readContactsForm();
    persist();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'chikhi-ramzi-cv-config.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('✓ Sauvegarde JSON téléchargée !');
  });

  document.getElementById('importJsonInput').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        data = SD.normalizeSiteData(parsed);
        persist('✓ Sauvegarde importée !');
        renderAll();
      } catch (_) {
        showToast('⚠ Fichier JSON invalide.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  document.getElementById('btnResetAll').addEventListener('click', () => {
    if (!window.confirm('Réinitialiser toutes les données locales aux valeurs par défaut ?')) return;
    data = SD.resetSiteData();
    updateStorageUI();
    updateConfigPreview();
    renderAll();
    showToast('Données réinitialisées');
  });

  function renderAll() {
    fillContactsForm();
    renderTvList();
    renderGalleryList();
    renderSkillsList();
    renderLangsList();
    renderExtrasList();
    updateStorageUI();
    updateConfigPreview();
  }

  initGallerySelects();
})();
