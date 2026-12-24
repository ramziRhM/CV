/* ==========================================================================
   CHIKHI Ramzi — Données partagées & stockage local (index.html + admin.html)
   v40 : Coordonnées, Passages TV, Galeries Photos, Skills, Langues & Autres
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'chikhi_ramzi_cv_studio_v1';
  const LEGACY_STORAGE_KEY = 'chikhi_ramzi_cv3d_contacts_v3';
  const GH_TOKEN_KEY = 'chikhi_ramzi_gh_token_v1';
  const GH_AUTO_KEY = 'chikhi_ramzi_gh_auto_v1';
  const GH_REPO = 'ramziRhM/CV';
  const GH_BRANCH = 'main';
  const GH_DATA_PATH = 'data/site-data.json';
  const ADMIN_PIN_HASH = 'f0d588a225e6e6ba0501a3f787230abf579f6db2dd55be0fa3450f8acd54e6f3';

  const GALLERY_CATEGORIES = {
    tv:        { label: 'Passages TV (600D)',   short: 'TV & Médias' },
    moon:      { label: 'Photos de Lune',       short: 'Lune' },
    landscape: { label: 'Belles prises',        short: 'Paysages' },
    studio:    { label: 'Studio & Portrait',    short: 'Studio' },
    military:  { label: 'Expérience Militaire', short: 'Militaire' },
    electro:   { label: 'Électromécanique',     short: 'Électroméca' },
    trainer:   { label: 'Formateur',            short: 'Formateur' },
    award:     { label: '3ème Prix 2024',       short: 'Distinction' }
  };

  const DEFAULT_CONTACTS = {
    fullName: 'CHIKHI Ramzi',
    title: 'Électromécanicien · Formateur Soroban, Robotique & Astronomie — Tizi-Ouzou, Algérie',
    phone: '+213 797 73 60 54',
    phone2: '+213 669 95 52 42',
    email: 'chikhiramzi1@gmail.com',
    linkedin: 'https://www.linkedin.com/in/ramzi-chikhi-6a1316318',
    instagram: 'https://www.instagram.com/art__stronomie/',
    gallery: 'https://www.instagram.com/art__stronomie/',
    facebook: 'https://www.facebook.com/profile.php?id=100033254078865&sk=about',
    snapchat: 'https://www.snapchat.com/add/ramseyrhm?share_id=n0-gm0tEVW0&locale=fr-DZ',
    press1: 'https://www.elmoudjahid.dz/fr/societe/1er-festival-de-l-astronomie-tizi-ouzou-voyage-intergalactique-pour-des-enfants-sahraouis-186562',
    press2: 'https://www.ummto.dz/',
    press3: 'https://lwastj15.vercel.app/',
    apexShop: 'https://www.apex3d.shop/',
    apex3d: 'https://www.instagram.com/apex_3d.dz/'
  };

  const DEFAULT_SITE_DATA = {
    contacts: { ...DEFAULT_CONTACTS },
    tvPassages: [
      {
        id: 'tv-elmoudjahid-2022',
        title: '1er Festival Africain d’Astronomie — Tizi-Ouzou',
        media: 'El Moudjahid (Presse)',
        date: 'Août 2022',
        url: 'https://www.elmoudjahid.dz/fr/societe/1er-festival-de-l-astronomie-tizi-ouzou-voyage-intergalactique-pour-des-enfants-sahraouis-186562',
        desc: 'Couverture médiatique du voyage intergalactique organisé pour des enfants sahraouis lors du 1er Festival d’Astronomie à Tizi-Ouzou.'
      }
    ],
    galleries: {
      tv: [],
      moon: [],
      landscape: [],
      studio: [],
      military: [],
      electro: [],
      trainer: [],
      award: []
    },
    skills: [
      { id: 'sk-1', name: 'SolidWorks 3D & CAO', category: 'Technique', level: 88 },
      { id: 'sk-2', name: 'Arduino & Électronique', category: 'Technique', level: 85 },
      { id: 'sk-3', name: 'Simulation électrique', category: 'Technique', level: 82 },
      { id: 'sk-4', name: 'Outillage électrique & Maintenance', category: 'Technique', level: 90 },
      { id: 'sk-5', name: 'Prototypage rapide & Impression 3D', category: 'Technique', level: 86 },
      { id: 'sk-6', name: 'Éco-conception & Optimisation coûts', category: 'Technique', level: 78 },
      { id: 'sk-7', name: 'Bureautique', category: 'Outils', level: 84 },
      { id: 'sk-8', name: 'Formateur Soroban & Rubik’s', category: 'Formation', level: 95 },
      { id: 'sk-9', name: 'Robotique & Scratch (ODEJ)', category: 'Formation', level: 90 },
      { id: 'sk-10', name: 'Astrophotographie (Canon 600D)', category: 'Photo / Astro', level: 85 }
    ],
    languages: [
      { id: 'lg-1', name: 'Kabyle', level: 'Maternelle' },
      { id: 'lg-2', name: 'Français', level: 'Avancé' },
      { id: 'lg-3', name: 'Arabe', level: 'Avancée' },
      { id: 'lg-4', name: 'Anglais', level: 'Intermédiaire' }
    ],
    extras: []
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function normalizeSiteData(raw) {
    const base = clone(DEFAULT_SITE_DATA);
    if (!raw || typeof raw !== 'object') return base;
    if (raw.contacts && typeof raw.contacts === 'object') {
      base.contacts = { ...DEFAULT_CONTACTS, ...raw.contacts };
    }
    if (Array.isArray(raw.tvPassages)) base.tvPassages = raw.tvPassages;
    if (raw.galleries && typeof raw.galleries === 'object') {
      Object.keys(GALLERY_CATEGORIES).forEach((k) => {
        if (Array.isArray(raw.galleries[k])) base.galleries[k] = raw.galleries[k];
      });
    }
    if (Array.isArray(raw.skills)) base.skills = raw.skills;
    if (Array.isArray(raw.languages)) base.languages = raw.languages;
    if (Array.isArray(raw.extras)) base.extras = raw.extras;
    return base;
  }

  function loadSiteData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return normalizeSiteData(JSON.parse(saved));
      // Migration douce depuis l'ancienne clé v3 (contacts seuls)
      const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacy) {
        const merged = clone(DEFAULT_SITE_DATA);
        merged.contacts = { ...DEFAULT_CONTACTS, ...JSON.parse(legacy) };
        return merged;
      }
    } catch (_) {}
    return clone(DEFAULT_SITE_DATA);
  }

  function saveSiteData(data) {
    const normalized = normalizeSiteData(data);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
      // Maintient aussi l'ancienne clé pour compatibilité
      localStorage.setItem(LEGACY_STORAGE_KEY, JSON.stringify(normalized.contacts));
      return { ok: true, data: normalized };
    } catch (err) {
      return { ok: false, error: err && err.message ? err.message : 'Espace localStorage insuffisant.' };
    }
  }

  function resetSiteData() {
    const fresh = clone(DEFAULT_SITE_DATA);
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch (_) {}
    return fresh;
  }

  function getStorageBytes() {
    try {
      const s = localStorage.getItem(STORAGE_KEY) || '';
      return new Blob([s]).size;
    } catch (_) {
      return 0;
    }
  }

  function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  }

  async function sha256Hex(text) {
    if (window.crypto && window.crypto.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    return '';
  }

  const RAW_EXT_RE = /\.(cr2|cr3|dng|nef|nrw|arw|srf|sr2|orf|rw2|pef|raf|raw|srw|rwl|erf|3fr)$/i;

  function isRawFile(file) {
    if (!file) return false;
    if (RAW_EXT_RE.test(file.name || '')) return true;
    const t = String(file.type || '').toLowerCase();
    return t.includes('raw') || t.includes('cr2') || t.includes('cr3') || t.includes('dng') || t.includes('nef') || t.includes('arw');
  }

  function decodeBlobToCanvas(blob, maxSide, quality) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        try {
          const ratio = Math.min(1, maxSide / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * ratio));
          const h = Math.max(1, Math.round(img.height * ratio));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          canvas.getContext('2d').drawImage(img, 0, 0, w, h);
          let dataUrl = canvas.toDataURL('image/webp', quality);
          if (!dataUrl.startsWith('data:image/webp')) {
            dataUrl = canvas.toDataURL('image/jpeg', quality);
          }
          resolve({ dataUrl, width: img.width, height: img.height });
        } catch (err) {
          reject(err);
        } finally {
          URL.revokeObjectURL(url);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Format d’image non reconnu.'));
      };
      img.src = url;
    });
  }

  /* Extrait les aperçus JPEG intégrés dans les fichiers RAW (Canon 600D .CR2, .DNG, .NEF, .ARW…) */
  function extractEmbeddedJpegs(arrayBuffer) {
    const bytes = new Uint8Array(arrayBuffer);
    const len = bytes.length;
    const candidates = [];
    let i = 0;

    while (i < len - 4) {
      // Marqueur SOI JPEG (FF D8 FF) suivi d'un marqueur JPEG valide (E0/E1/E2/DB/C0/C4/FE)
      if (bytes[i] === 0xFF && bytes[i + 1] === 0xD8 && bytes[i + 2] === 0xFF) {
        const m = bytes[i + 3];
        if (m === 0xE0 || m === 0xE1 || m === 0xE2 || m === 0xDB || m === 0xC0 || m === 0xC4 || m === 0xFE) {
          // Cherche la fin du JPEG (EOI : FF D9) en sautant intelligemment les segments structurés
          let j = i + 4;
          let foundEnd = -1;
          let inEntropy = false;
          while (j < len - 1) {
            if (!inEntropy) {
              if (bytes[j] !== 0xFF) { j++; continue; }
              while (j < len - 1 && bytes[j + 1] === 0xFF) j++;
              if (j >= len - 1) break;
              const marker = bytes[j + 1];
              if (marker === 0xD9) { foundEnd = j + 2; break; }
              if (marker === 0xD8) { break; }
              if (marker === 0xDA) { // SOS -> début des données compressées
                if (j + 3 >= len) break;
                const segLen = (bytes[j + 2] << 8) | bytes[j + 3];
                j += 2 + segLen;
                inEntropy = true;
                continue;
              }
              if (marker === 0x00 || (marker >= 0xD0 && marker <= 0xD7) || marker === 0x01) {
                j += 2;
                continue;
              }
              if (j + 3 >= len) break;
              const segLen = (bytes[j + 2] << 8) | bytes[j + 3];
              if (segLen < 2) break;
              j += 2 + segLen;
            } else {
              if (bytes[j] === 0xFF) {
                const next = bytes[j + 1];
                if (next === 0xD9) { foundEnd = j + 2; break; }
                if (next === 0x00 || (next >= 0xD0 && next <= 0xD7)) {
                  j += 2;
                  continue;
                }
                if (next === 0xFF) { j++; continue; }
              }
              j++;
            }
          }
          if (foundEnd > i + 10000) { // ignore les minuscules miniatures < 10 Ko sauf si rien d'autre
            candidates.push({ start: i, end: foundEnd, size: foundEnd - i });
          } else if (foundEnd > i + 2048) {
            candidates.push({ start: i, end: foundEnd, size: foundEnd - i });
          }
          i = foundEnd > i ? foundEnd : i + 3;
          continue;
        }
      }
      i++;
    }
    return candidates.sort((a, b) => b.size - a.size);
  }

  async function compressImageFile(file, maxSide = 960, quality = 0.78) {
    if (!file) throw new Error('Aucun fichier sélectionné.');
    const raw = isRawFile(file);
    const isStandardImg = file.type && file.type.startsWith('image/') && !raw;

    if (isStandardImg) {
      try {
        const res = await decodeBlobToCanvas(file, maxSide, quality);
        return res.dataUrl;
      } catch (_) {
        // Certains navigateurs taggent .CR2/.DNG comme image/x-canon-cr2 -> on tente l'extraction RAW ci-dessous
      }
    }

    if (raw || (file.type && file.type.startsWith('image/'))) {
      const buf = await file.arrayBuffer();
      const jpegs = extractEmbeddedJpegs(buf);
      for (const cand of jpegs.slice(0, 4)) {
        try {
          const slice = new Blob([buf.slice(cand.start, cand.end)], { type: 'image/jpeg' });
          const res = await decodeBlobToCanvas(slice, maxSide, quality);
          if (res && res.width >= 300) return res.dataUrl;
        } catch (_) {}
      }
      throw new Error('Aucun aperçu JPEG exploitable dans ce fichier RAW. Exportez-le en JPG ou WebP (Lightroom, Canon DPP ou Snapseed) puis réimportez-le.');
    }

    throw new Error('Veuillez sélectionner une image (JPG, PNG, WebP) ou un fichier RAW compatible (.CR2, .DNG, .NEF, .ARW).');
  }

  function sanitizeUrl(url) {
    const s = String(url || '').trim();
    if (!s) return '';
    if (s.startsWith('data:image/')) return s;
    if (/^(https?:\/\/|mailto:|tel:|assets\/|\.\/)/i.test(s)) return s;
    return `https://${s}`;
  }

  /* ==================== SYNCHRO CLOUD GITHUB (PC ⇄ Téléphone ⇄ Visiteurs) ==================== */
  function getGitHubToken() {
    try { return String(localStorage.getItem(GH_TOKEN_KEY) || '').trim(); } catch (_) { return ''; }
  }
  function setGitHubToken(token) {
    try {
      const clean = String(token || '').trim();
      if (clean) localStorage.setItem(GH_TOKEN_KEY, clean);
      else localStorage.removeItem(GH_TOKEN_KEY);
    } catch (_) {}
  }
  function clearGitHubToken() {
    try { localStorage.removeItem(GH_TOKEN_KEY); } catch (_) {}
  }
  function isAutoPublishEnabled() {
    try { return localStorage.getItem(GH_AUTO_KEY) !== '0'; } catch (_) { return true; }
  }
  function setAutoPublishEnabled(flag) {
    try { localStorage.setItem(GH_AUTO_KEY, flag ? '1' : '0'); } catch (_) {}
  }

  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function base64ToUtf8(b64) {
    const bin = atob(String(b64 || '').replace(/\s+/g, ''));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  async function fetchRemoteSiteData() {
    // 1. Charge la source officielle publiée sur GitHub/Vercel (avec cache-buster)
    const urls = [
      `./${GH_DATA_PATH}?t=${Date.now()}`,
      `https://raw.githubusercontent.com/${GH_REPO}/${GH_BRANCH}/${GH_DATA_PATH}?t=${Date.now()}`
    ];
    for (const u of urls) {
      try {
        const res = await fetch(u, { cache: 'no-store' });
        if (!res.ok) continue;
        const json = await res.json();
        const normalized = normalizeSiteData(json);
        saveSiteData(normalized);
        return { ok: true, data: normalized, source: u };
      } catch (_) {}
    }
    return { ok: false, data: loadSiteData(), source: 'local' };
  }

  async function ghApiFetch(path, options, token) {
    const headers = Object.assign(
      { Accept: 'application/vnd.github+json' },
      options && options.headers ? options.headers : {}
    );
    if (token) headers.Authorization = `Bearer ${token}`;
    if (options && options.body && !headers['Content-Type']) {
      headers['Content-Type'] = 'application/json';
    }
    const res = await fetch(`https://api.github.com${path}`, Object.assign({}, options, { headers, cache: 'no-store' }));
    if (!res.ok) {
      let msg = `GitHub HTTP ${res.status}`;
      try {
        const err = await res.json();
        if (err && err.message) msg = err.message;
      } catch (_) {}
      throw new Error(msg);
    }
    return res.json();
  }

  async function pullFromGitHub(token) {
    const tok = token || getGitHubToken();
    if (tok) {
      const file = await ghApiFetch(`/repos/${GH_REPO}/contents/${GH_DATA_PATH}?ref=${GH_BRANCH}`, { method: 'GET' }, tok);
      const parsed = JSON.parse(base64ToUtf8(file.content));
      const normalized = normalizeSiteData(parsed);
      saveSiteData(normalized);
      return { ok: true, data: normalized, sha: file.sha, source: 'github-api' };
    }
    return fetchRemoteSiteData();
  }

  async function publishToGitHub(siteData, onProgress) {
    const token = getGitHubToken();
    if (!token) throw new Error('Aucun token GitHub configuré (onglet « GitHub / Sauvegarde »).');

    const progress = (m) => { if (typeof onProgress === 'function') onProgress(m); };
    const working = normalizeSiteData(siteData);

    // 1. Upload chaque nouvelle photo base64 (data:image/...) vers assets/photos/<id>.<ext>
    let uploadedPhotos = 0;
    const cats = Object.keys(GALLERY_CATEGORIES);
    for (const cat of cats) {
      const list = working.galleries[cat] || [];
      for (let i = 0; i < list.length; i++) {
        const item = list[i];
        if (!item || typeof item.src !== 'string' || !item.src.startsWith('data:image/')) continue;
        const m = item.src.match(/^data:image\/([a-zA-Z0-9+]+);base64,(.+)$/);
        if (!m) continue;
        const rawExt = m[1].toLowerCase().replace('jpeg', 'jpg');
        const ext = rawExt === 'webp' || rawExt === 'png' || rawExt === 'jpg' ? rawExt : 'jpg';
        const safeId = String(item.id || uid('ph')).replace(/[^a-zA-Z0-9_-]/g, '');
        const relPath = `assets/photos/${cat}-${safeId}.${ext}`;
        progress(`Envoi photo ${cat} (${safeId})…`);

        let existingSha;
        try {
          const ex = await ghApiFetch(`/repos/${GH_REPO}/contents/${relPath}?ref=${GH_BRANCH}`, { method: 'GET' }, token);
          existingSha = ex && ex.sha;
        } catch (_) {}

        const body = {
          message: `Add gallery photo ${relPath}`,
          content: m[2],
          branch: GH_BRANCH
        };
        if (existingSha) body.sha = existingSha;

        await ghApiFetch(`/repos/${GH_REPO}/contents/${relPath}`, { method: 'PUT', body: JSON.stringify(body) }, token);
        // Utilise l'URL relative propre (et garde un aperçu immédiat via raw GitHub en fallback côté admin)
        item.src = `./${relPath}`;
        uploadedPhotos++;
      }
    }

    // 2. Récupère le SHA actuel de data/site-data.json puis publie la version fusionnée
    progress('Mise à jour de data/site-data.json…');
    let jsonSha;
    try {
      const cur = await ghApiFetch(`/repos/${GH_REPO}/contents/${GH_DATA_PATH}?ref=${GH_BRANCH}`, { method: 'GET' }, token);
      jsonSha = cur && cur.sha;
    } catch (_) {}

    const jsonText = JSON.stringify(working, null, 2);
    const putBody = {
      message: `Studio Admin sync: ${uploadedPhotos ? uploadedPhotos + ' photo(s) + ' : ''}data/site-data.json`,
      content: utf8ToBase64(jsonText),
      branch: GH_BRANCH
    };
    if (jsonSha) putBody.sha = jsonSha;

    const committed = await ghApiFetch(`/repos/${GH_REPO}/contents/${GH_DATA_PATH}`, { method: 'PUT', body: JSON.stringify(putBody) }, token);
    saveSiteData(working);
    return {
      ok: true,
      data: working,
      uploadedPhotos,
      commitSha: committed && committed.commit ? committed.commit.sha : ''
    };
  }

  window.CV_SITE_DATA = {
    STORAGE_KEY,
    LEGACY_STORAGE_KEY,
    GH_REPO,
    GH_BRANCH,
    GH_DATA_PATH,
    ADMIN_PIN_HASH,
    GALLERY_CATEGORIES,
    DEFAULT_CONTACTS,
    DEFAULT_SITE_DATA,
    loadSiteData,
    saveSiteData,
    resetSiteData,
    normalizeSiteData,
    getStorageBytes,
    uid,
    sha256Hex,
    compressImageFile,
    sanitizeUrl,
    getGitHubToken,
    setGitHubToken,
    clearGitHubToken,
    isAutoPublishEnabled,
    setAutoPublishEnabled,
    fetchRemoteSiteData,
    pullFromGitHub,
    publishToGitHub,
    clone
  };
})();
