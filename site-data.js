/* ==========================================================================
   CHIKHI Ramzi — Données partagées & stockage local (index.html + admin.html)
   v40 : Coordonnées, Passages TV, Galeries Photos, Skills, Langues & Autres
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'chikhi_ramzi_cv_studio_v1';
  const LEGACY_STORAGE_KEY = 'chikhi_ramzi_cv3d_contacts_v3';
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

  function compressImageFile(file, maxSide = 960, quality = 0.78) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type || !file.type.startsWith('image/')) {
        reject(new Error('Veuillez sélectionner une image valide.'));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Lecture du fichier impossible.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Format d’image non reconnu.'));
        img.onload = () => {
          const ratio = Math.min(1, maxSide / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * ratio));
          const h = Math.max(1, Math.round(img.height * ratio));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          try {
            let dataUrl = canvas.toDataURL('image/webp', quality);
            if (!dataUrl.startsWith('data:image/webp')) {
              dataUrl = canvas.toDataURL('image/jpeg', quality);
            }
            resolve(dataUrl);
          } catch (e) {
            reject(e);
          }
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function sanitizeUrl(url) {
    const s = String(url || '').trim();
    if (!s) return '';
    if (s.startsWith('data:image/')) return s;
    if (/^(https?:\/\/|mailto:|tel:|assets\/|\.\/)/i.test(s)) return s;
    return `https://${s}`;
  }

  window.CV_SITE_DATA = {
    STORAGE_KEY,
    LEGACY_STORAGE_KEY,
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
    clone
  };
})();
