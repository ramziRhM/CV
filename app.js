/* ==========================================================================
   CHIKHI Ramzi — Moteur Vidéo HD 720p (Sans effet bleu WebGL)
   - Écran de chargement studio (assets/loading-studio.jpg) — zéro "240 images"
   - 3 balises <video> HTML5 pilotées au scroll (GSAP ScrollTrigger scrub: 0.5)
     & suivi de la tête à la souris en haut de page (scrollY <= 20)
   - Icônes contacts éparpillées AUTOUR du téléphone UNIQUEMENT quand il est
     entièrement levé (1.15s -> 3.35s de gestes-bureau), puis rétractées !
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'chikhi_ramzi_cv3d_contacts_v3';

  /* Chronologie exacte alignée sur les gestes des 2 vidéos (10s chacune) :
     - scrollY <= 20 : video-head (head-tracking) pilotée par mouseX lerp
     - 0.00 .. 0.50  : video-bureau (0.0s -> 10.0s)
         0.00 .. 0.20 (0.0s -> 4.0s)  : Téléphone levé -> contacts éparpillés autour du téléphone (1.15s -> 3.35s)
         0.20 .. 0.50 (4.0s -> 10.0s) : Canon 600D + flash (6.5s) -> @art__stronomie
     - 0.50 .. 1.00  : video-portemanteau (0.0s -> 10.0s)
         0.50 .. 0.64 (0.0s -> 2.8s)  : Casquette militaire
         0.64 .. 0.765 (2.8s -> 5.3s) : Combinaison bleue d'électromécanicien
         0.765 .. 0.94 (5.3s -> 8.8s) : Blouse blanche de formateur
         0.94 .. 1.00 (8.8s -> 10.0s) : Profil, compétences, langues & QR vCard */
  const T = {
    CONTACTS_END: 0.20,
    HALF: 0.50,
    MILITARY_END: 0.64,
    ELECTRO_END: 0.765,
    TRAINER_END: 0.94,
    CLOSING_START: 0.94
  };

  /* Coordonnées par défaut (EXACTES, inchangées) */
  const DEFAULT_CONTACTS = {
    fullName: 'CHIKHI Ramzi',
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
    press3: 'https://lwastj15.vercel.app/'
  };

  /* Cartes compactes par section (bord gauche, sans masquer le personnage ni les objets) */
  const CV_GROUPS = [
    {
      id: 'group-astro',
      start: 0.23,
      peakStart: 0.26,
      peakEnd: 0.44,
      end: 0.49,
      eyebrow: 'Canon 600D',
      title: 'Photos de Lune & Belles prises',
      desc: 'Cliquez sur la Lune ou sur l’objectif pour ouvrir @art__stronomie.',
      cards: [
        {
          id: 'exp-astro',
          eyebrow: '2018 – Actuel · LWASTJ',
          title: 'Animateur Scientifique & Astronomie',
          text: '1er Festival africain d’astronomie 2022, observations & astrophotographie.',
          award: '🏆 3ème Prix Olympiade 2024',
          more: 'Voir + article →',
          links: [
            { label: '@art__stronomie ↗', url: 'https://www.instagram.com/art__stronomie/' },
            { label: 'El Moudjahid ↗', url: 'https://www.elmoudjahid.dz/fr/societe/1er-festival-de-l-astronomie-tizi-ouzou-voyage-intergalactique-pour-des-enfants-sahraouis-186562' }
          ],
          detail: {
            eyebrow: 'Animateur · 2018 – Actuel',
            title: 'Animateur Scientifique & Astronomie',
            sub: 'LWASTJ Tizi-Ouzou',
            desc: 'Animation de Nuits des étoiles, observations planétaires et événements nationaux & africains.',
            bullets: [
              'Organisation du 1er Festival Africain d’Astronomie (Août 2022)',
              'Participation au « First National Meeting of Young Amateur Astronomers »',
              '3ème Prix « Olympiade Nationale d’Astronomie » 2024 à Mostaganem',
              'Observations planétaires, carte du ciel & astrophotographie'
            ],
            link: {
              label: 'Lire l’article El Moudjahid (2022) →',
              url: 'https://www.elmoudjahid.dz/fr/societe/1er-festival-de-l-astronomie-tizi-ouzou-voyage-intergalactique-pour-des-enfants-sahraouis-186562'
            }
          }
        }
      ]
    },
    {
      id: 'group-military',
      start: 0.51,
      peakStart: 0.53,
      peakEnd: 0.615,
      end: 0.64,
      eyebrow: 'Casquette militaire',
      title: 'Expérience Militaire',
      desc: 'Discipline, rigueur opérationnelle & sens du devoir.',
      cards: [
        {
          id: 'exp-military',
          eyebrow: 'Rigueur & Engagement',
          title: 'Discipline & Responsabilités',
          text: 'Gestion de situations exigeantes, coordination d’équipe & méthodologie.',
          tags: ['Discipline', 'Leadership', 'Rigueur', 'Esprit d’équipe']
        }
      ]
    },
    {
      id: 'group-electro',
      start: 0.64,
      peakStart: 0.66,
      peakEnd: 0.745,
      end: 0.765,
      eyebrow: 'Combinaison bleue',
      title: 'Électromécanicien',
      desc: 'Maintenance industrielle, drones & automatismes.',
      cards: [
        {
          id: 'edu-master',
          eyebrow: '09/2022 – 11/2024 · UMMTO',
          title: 'Master 2 Maintenance industrielle',
          text: 'Drones à voilure fixe, fiabilité & acoustique.',
          more: 'Détail →',
          detail: {
            eyebrow: 'Formation · 09/2022 – 11/2024',
            title: 'Master 2 Maintenance Industrielle',
            sub: 'Université de Mouloud Mammeri de Tizi-Ouzou (UMMTO)',
            desc: 'Spécialisation en systèmes électromécaniques, fiabilité et conception aéronautique appliquée.',
            bullets: [
              'Conception & réalisation de drones à voilure fixe',
              'Fiabilité des systèmes',
              'Stratégie de maintenance',
              'Acoustique appliquée'
            ]
          }
        },
        {
          id: 'exp-seaal',
          eyebrow: 'Mars – Avril 2022',
          title: 'Stage SEAAL · Taksebt',
          text: 'Moteurs asynchrones, armoires & automates.',
          more: 'Détail →',
          detail: {
            eyebrow: 'Stage industriel · Mars – Avril 2022',
            title: 'Stage Électromécanicien — SEAAL',
            sub: 'Centre de production de Taksebt',
            desc: 'Immersion en maintenance industrielle lourde et automatismes.',
            bullets: [
              'Branchement des moteurs asynchrones',
              'Fonctionnement des armoires électriques',
              'Automates programmables industriels',
              'Maintenance des moteurs de pompage à haut débit'
            ]
          }
        },
        {
          id: 'edu-licence',
          eyebrow: '09/2018 – 07/2022 · UMMTO',
          title: 'Licence Maintenance industrielle',
          text: 'CAO, électronique, électrotechnique & RDM.',
          more: 'Détail →',
          detail: {
            eyebrow: 'Formation · 09/2018 – 07/2022',
            title: 'Licence Maintenance Industrielle',
            sub: 'Université de Mouloud Mammeri de Tizi-Ouzou (UMMTO)',
            desc: 'Socle solide en mécanique, conception assistée par ordinateur et génie électrique.',
            bullets: [
              'Conception assistée par ordinateur (CAO)',
              'Électronique fondamentale',
              'Électrotechnique fondamentale',
              'Ondes & Vibration',
              'Résistance des matériaux'
            ]
          }
        },
        {
          id: 'edu-bac',
          eyebrow: 'Juillet 2018',
          title: 'Baccalauréat Scientifique',
          text: 'Lycée IBN MAATI · Boukhalfa, Tizi-Ouzou.'
        }
      ]
    },
    {
      id: 'group-trainer',
      start: 0.765,
      peakStart: 0.79,
      peakEnd: 0.915,
      end: 0.94,
      eyebrow: 'Blouse blanche',
      title: 'Formateur & Sciences',
      desc: 'Soroban, Robotique, Scratch & Astronomie.',
      cards: [
        {
          id: 'exp-soroban',
          eyebrow: 'Déc 2023 – Actuel',
          title: 'Formateur Soroban',
          meta: 'EcoProgress · IDL · Eco’Phenix',
          more: 'Missions →',
          detail: {
            eyebrow: 'Formateur · Déc 2023 – Actuel',
            title: 'Formateur Soroban & Calcul Mental',
            sub: 'EcoProgress · IDL · Eco’Phenix (Tizi-Ouzou)',
            desc: 'Accompagnement pédagogique d’enfants (6–13 ans) et d’adultes (22–34 ans) vers l’excellence.',
            bullets: [
              'EcoProgress : groupes de 8 enfants (6–8 ans) & 4 enfants (10–13 ans)',
              'IDL : préparation aux concours, compétitions & olympiades de calcul mental et Rubik’s',
              'Eco’Phenix : formation d’adultes (22–34 ans) & conception de programmes sur mesure'
            ]
          }
        },
        {
          id: 'edu-soroban',
          eyebrow: '02/2023 – 06/2024',
          title: 'Formateur des formateurs, SOROBAN',
          meta: 'International Academy',
          more: 'Détail →',
          detail: {
            eyebrow: 'Certification · 02/2023 – 06/2024',
            title: 'Formateur des formateurs, SOROBAN',
            sub: 'International Academy for Training & Human Capacity Development',
            desc: 'Formation avancée en pédagogie active, calcul mental japonais et puzzles logiques.',
            bullets: [
              'Techniques d’animation',
              'Résolution Rubik’s : 3×3, 4×4, 2×2×3, 2×2, pyramidal, cylindre',
              'Calcul mental',
              'Préparation de cours et fiches techniques'
            ]
          }
        },
        {
          id: 'exp-robotique',
          eyebrow: 'Sep 2023 – Actuel',
          title: 'Formateur Robotique · LWASTJ',
          text: 'Ados, animateurs juniors & électronique.',
          more: 'Missions →',
          detail: {
            eyebrow: 'Formateur · Sep 2023 – Actuel',
            title: 'Formateur Robotique & Électronique',
            sub: 'LWASTJ — Tizi-Ouzou',
            desc: 'Encadrement de groupes d’adolescents et d’animateurs juniors à la programmation électronique.',
            bullets: [
              'Prise en charge de groupes d’adolescents',
              'Encadrement d’un groupe d’animateurs juniors',
              'Conception de programmes pratiques robotique & électronique'
            ]
          }
        },
        {
          id: 'exp-scratch',
          eyebrow: 'Oct 2024 – Jan 2025',
          title: 'Formateur Scratch · ODEJ',
          text: '48 formateurs · Wilaya de Tizi-Ouzou.',
          more: 'Missions →',
          detail: {
            eyebrow: 'Formateur des formateurs · Oct 2024 – Jan 2025',
            title: 'Formation Scratch à Grande Échelle',
            sub: 'ODEJ — Office des établissements de jeunes de Tizi-Ouzou',
            desc: 'Coordination et formation d’un collectif régional réparti sur toute la wilaya.',
            bullets: [
              'Prise en charge de 48 animateurs/formateurs (maisons de jeunes & centres scientifiques)',
              'Sessions interactives sur le logiciel Scratch',
              'Encadrement des TP, évaluation & collaboration inter-formateurs'
            ]
          }
        },
        {
          id: 'exp-assoc',
          eyebrow: '2020 – Actuel',
          title: 'Associatif & Leadership',
          text: 'Fondateur GeekTronic & FASTJ.',
          more: 'Voir tout →',
          detail: {
            eyebrow: 'Engagement · 2020 – Actuel',
            title: 'Mouvement Associatif & Leadership',
            sub: 'Clubs & Fédérations Scientifiques',
            desc: 'Engagement actif dans la vulgarisation scientifique et technologique en Algérie.',
            bullets: [
              'Président & membre fondateur — Club universitaire GeekTronic (2020–2023)',
              'Membre fondateur — Fédération Algérienne des Activités Scientifiques (2024)',
              'Membre — Association Algérienne des Jeunes Astronomes Amateurs (2023–Actuel)',
              'Membre — LWASTJ (2021–Actuel) & Les Petits Débrouillards (2020–Actuel)'
            ]
          }
        }
      ]
    },
    {
      id: 'group-skills',
      start: 0.94,
      peakStart: 0.96,
      peakEnd: 1.0,
      end: 1.05,
      eyebrow: 'Profil complet',
      title: 'Compétences & Langues',
      desc: 'Savoir-faire, atouts humains & passions.',
      cards: [
        {
          id: 'skills-tech',
          eyebrow: 'Technique',
          title: 'Ingénierie & Prototypage',
          tags: ['SolidWorks 3D', 'Arduino', 'Simulation élec.', 'Outillage élec.', 'Prototypage rapide', 'Éco-conception', 'Bureautique', 'Optimisation coûts']
        },
        {
          id: 'skills-langs',
          eyebrow: 'Langues',
          title: '4 Langues',
          langs: [
            { name: 'Kabyle', level: 'Maternelle', pct: 100 },
            { name: 'Français', level: 'Avancé', pct: 88 },
            { name: 'Arabe', level: 'Avancée', pct: 88 },
            { name: 'Anglais', level: 'Intermédiaire', pct: 74 }
          ]
        },
        {
          id: 'skills-soft',
          eyebrow: 'Savoir-être & Passions',
          title: 'Atouts & Intérêts',
          tags: ['Travail d’équipe', 'Créativité', 'Pédagogie', 'Aéromodélisme', 'Astronomie', 'Robotique', 'Randonnées', 'Football']
        }
      ]
    }
  ];

  const ICONS = {
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
    snapchat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c-2.6 0-4.6 2-4.6 4.7 0 1.1.2 2.2.2 2.9-.5.2-1.1.1-1.5-.1-.4-.2-.9 0-1 .4-.1.5.2.9.8 1.2.4.2.9.3 1 .6 0 .5-.7 1.7-2 2.5-.6.4-.8.9-.6 1.3.2.4.8.6 1.8.8.4.1.6.5.7.9.1.4.5.7 1 .6.8-.1 1.5-.4 2.3-.4.9 0 1.4.6 1.9.9.4.2 1.1.2 1.5 0 .5-.3 1-.9 1.9-.9.8 0 1.5.3 2.3.4.5.1.9-.2 1-.6.1-.4.3-.8.7-.9 1-.2 1.6-.4 1.8-.8.2-.4 0-.9-.6-1.3-1.3-.8-2-2-2-2.5.1-.3.6-.4 1-.6.6-.3.9-.7.8-1.2-.1-.4-.6-.6-1-.4-.4.2-1 .3-1.5.1 0-.7.2-1.8.2-2.9C16.6 5 14.6 3 12 3Z"/></svg>`,
    email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
    telegram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
    press: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>`,
    website: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`
  };

  /* ==================== ÉCRAN DE CHARGEMENT ==================== */
  const studioLoader = document.getElementById('studioLoader');
  const loaderFill = document.getElementById('loaderFill');
  const loaderStatus = document.getElementById('loaderStatus');
  let loaderHidden = false;

  function setLoaderProgress(pct, text) {
    if (loaderHidden) return;
    if (loaderFill) loaderFill.style.width = `${Math.max(8, Math.min(100, pct))}%`;
    if (loaderStatus && text) loaderStatus.textContent = text;
  }

  function hideLoader() {
    if (loaderHidden) return;
    loaderHidden = true;
    setLoaderProgress(100, 'Prêt !');
    setTimeout(() => {
      if (studioLoader) studioLoader.classList.add('hidden');
    }, 220);
  }

  /* ==================== 3 BALISES <video> HD ==================== */
  const videoHead = document.getElementById('video-head');
  const videoBureau = document.getElementById('video-bureau');
  const videoPorte = document.getElementById('video-portemanteau');
  const allVideos = [videoHead, videoBureau, videoPorte].filter(Boolean);

  allVideos.forEach((v) => { try { v.pause(); } catch (_) {} });

  let headReady = false;
  let headMissing = false;
  let bureauReady = false;
  let porteReady = false;

  const pendingTime = new WeakMap();
  function primeVideo(v) {
    if (!v) return;
    try { v.pause(); } catch (_) {}
    if (v.readyState >= 1 && v.videoWidth > 0 && v.currentTime === 0) {
      try { v.currentTime = 0.001; } catch (_) {}
    }
  }

  function updateLoaderState() {
    let pct = 15;
    if (bureauReady) pct += 45;
    if (porteReady) pct += 35;
    if (headReady || headMissing) pct += 5;
    setLoaderProgress(pct, bureauReady && porteReady ? 'Studio prêt !' : 'Chargement des vidéos HD…');
    if (bureauReady) hideLoader();
  }

  // Sécurité : ne bloque jamais l'utilisateur plus de 2,8 s
  setTimeout(hideLoader, 2800);

  function setupVideo(video, onReady, onError) {
    if (!video) return;
    const ready = () => {
      try { video.pause(); } catch (_) {}
      if (video.duration && Number.isFinite(video.duration) && video.duration > 0 && video.videoWidth > 0) {
        onReady(video.duration);
        primeVideo(video);
        updateLoaderState();
      }
    };
    video.addEventListener('loadedmetadata', ready);
    video.addEventListener('canplay', ready);
    video.addEventListener('loadeddata', ready);
    video.addEventListener('error', () => { if (onError) onError(); updateLoaderState(); });
    const sources = Array.from(video.querySelectorAll('source'));
    if (sources.length) {
      let failed = 0;
      sources.forEach((s) => s.addEventListener('error', () => {
        failed++;
        if (failed >= sources.length && onError) onError();
        updateLoaderState();
      }));
    }
    video.addEventListener('seeked', () => {
      const target = pendingTime.get(video);
      if (target !== undefined && Math.abs(video.currentTime - target) > 0.015) {
        pendingTime.delete(video);
        try { video.currentTime = target; } catch (_) {}
      } else {
        pendingTime.delete(video);
      }
    });
    if (video.readyState >= 1) ready();
  }

  setupVideo(videoHead, () => { headReady = true; headMissing = false; }, () => { headReady = false; headMissing = true; });
  setupVideo(videoBureau, () => { bureauReady = true; });
  setupVideo(videoPorte, () => { porteReady = true; });

  // Bascule auto vers WebM 720p si le navigateur (ex: VS Code Live Preview) ne décode pas H.264
  setTimeout(() => {
    [[videoBureau, './assets/gestes-bureau.webm'], [videoPorte, './assets/gestes-portemanteau.webm']].forEach(([v, webm]) => {
      if (v && v.videoWidth === 0 && !String(v.currentSrc || '').endsWith('.webm')) {
        v.src = webm;
        try { v.load(); v.pause(); } catch (_) {}
      }
    });
  }, 1400);

  function setVideoTime(video, isReady, targetSec) {
    if (!video || !isReady || !Number.isFinite(video.duration) || video.duration <= 0) return;
    const clamped = Math.max(0, Math.min(video.duration - 0.01, targetSec));
    if (Math.abs(video.currentTime - clamped) < 0.012) return;
    if (video.seeking) {
      pendingTime.set(video, clamped);
      return;
    }
    try { video.currentTime = clamped; } catch (_) {}
  }

  /* DOM UI */
  const heroOverlay = document.getElementById('heroOverlay');
  const heroInner = heroOverlay.querySelector('.hero-inner');
  const moonPortal = document.getElementById('moonPortal');
  const cameraHotspot = document.getElementById('cameraHotspot');
  const shutterFlash = document.getElementById('shutterFlash');
  const cvSpace = document.getElementById('cvSpace');
  const holoContainer = document.getElementById('holoContacts');
  const phaseLabel = document.getElementById('phaseLabel');
  const scrollHint = document.getElementById('scrollHint');
  const scrollMeterFill = document.getElementById('scrollMeterFill');
  const closingCard = document.getElementById('closingCard');
  const toastEl = document.getElementById('toast');
  const brandName = document.getElementById('brandName');
  const detailBackdrop = document.getElementById('detailBackdrop');
  const editBackdrop = document.getElementById('editBackdrop');
  const contactsForm = document.getElementById('contactsForm');
  const navPills = Array.from(document.querySelectorAll('.nav-pill'));
  const cDots = Array.from(document.querySelectorAll('.c-dot'));

  let contacts = loadContacts();
  let groupNodes = [];
  let chipNodes = [];

  /* États animés (lerp ultra-fluide souris + vidéo) */
  let targetMouseX = 0.5;
  let smoothMouseX = 0.5;
  let mouseYNorm = 0.5;
  let targetProgress = 0;
  let smoothProgress = 0;
  let smoothPhoneShow = 0;
  let lastBureauTime = 0;
  let flashCooldown = 0;
  let lastTime = performance.now();

  /* ==================== HELPERS ==================== */
  function loadContacts() {
    try { const r = localStorage.getItem(STORAGE_KEY); if (r) return { ...DEFAULT_CONTACTS, ...JSON.parse(r) }; } catch (_) {}
    return { ...DEFAULT_CONTACTS };
  }
  function saveContacts() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts)); } catch (_) {} }
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }
  function copyText(val, label) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(val).then(() => showToast(`✓ ${label} copié`)).catch(() => {});
    } else {
      const ta = document.createElement('textarea');
      ta.value = val;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (_) {}
      ta.remove();
      showToast(`✓ ${label} copié`);
    }
  }
  function esc(s) { return String(s || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])); }
  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function smoothstep(t) { const x = clamp01(t); return x * x * (3 - 2 * x); }

  function triggerShutterFlash() {
    if (!shutterFlash) return;
    shutterFlash.classList.remove('fire');
    void shutterFlash.offsetWidth;
    shutterFlash.classList.add('fire');
  }

  /* Projection précise d'un point (vx, vy) de la vidéo 16:9 en object-fit: cover */
  function videoPointToViewport(vx, vy) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const videoAspect = 16 / 9;
    const screenAspect = vw / Math.max(1, vh);
    const isMobile = vw <= 820;
    const objPosX = 0.54;
    const objPosY = isMobile ? 0.22 : 0.44;
    let renderW, renderH;
    if (screenAspect > videoAspect) { renderW = vw; renderH = vw / videoAspect; }
    else { renderH = vh; renderW = vh * videoAspect; }
    const offsetX = (vw - renderW) * objPosX;
    const offsetY = (vh - renderH) * objPosY;
    return { px: offsetX + vx * renderW, py: offsetY + vy * renderH };
  }

  /* ==================== CARTES COMPACTES ==================== */
  function renderCardHtml(card) {
    const tags = card.tags ? `<div class="cv-tags">${card.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>` : '';
    const langs = card.langs
      ? card.langs.map((l) => `<div class="lang-row"><div class="lang-top"><span>${esc(l.name)}</span><span>${esc(l.level)}</span></div><div class="lang-bar"><div class="lang-fill" style="width:${l.pct}%"></div></div></div>`).join('')
      : '';
    const award = card.award ? `<span class="award-badge">${esc(card.award)}</span>` : '';
    const links = card.links
      ? `<div class="card-link-row">${card.links.map((lk) => `<a class="card-link-btn" href="${esc(lk.url)}" target="_blank" rel="noopener noreferrer">${esc(lk.label)}</a>`).join('')}</div>`
      : '';
    const more = card.more ? `<span class="cv-more">${esc(card.more)}</span>` : '';
    return `
      ${card.eyebrow ? `<span class="eyebrow">${esc(card.eyebrow)}</span>` : ''}
      <h3>${esc(card.title)}</h3>
      ${card.meta ? `<div class="cv-meta">${esc(card.meta)}</div>` : ''}
      ${card.text ? `<p>${esc(card.text)}</p>` : ''}
      ${award}${tags}${langs}${links}${more}
    `;
  }

  function buildCVGroups() {
    cvSpace.innerHTML = '';
    groupNodes = CV_GROUPS.map((grp) => {
      const wrap = document.createElement('section');
      wrap.className = 'cv-group';
      wrap.id = grp.id;
      const head = document.createElement('div');
      head.className = 'cv-group-head';
      head.innerHTML = `<span class="eyebrow">${esc(grp.eyebrow)}</span><h2>${esc(grp.title)}</h2><p>${esc(grp.desc)}</p>`;
      wrap.appendChild(head);
      const list = document.createElement('div');
      list.className = 'cv-grid-2';
      grp.cards.forEach((c) => {
        const el = document.createElement('article');
        el.className = `cv-card${c.detail ? ' clickable' : ''}`;
        el.innerHTML = renderCardHtml(c);
        if (c.detail) el.addEventListener('click', (e) => { if (!e.target.closest('a')) openDetail(c.detail); });
        list.appendChild(el);
      });
      wrap.appendChild(list);
      cvSpace.appendChild(wrap);
      return { el: wrap, cfg: grp };
    });
  }

  function updateCVGroups(p, atTop) {
    const isMobile = window.innerWidth <= 820;
    groupNodes.forEach(({ el, cfg }) => {
      if (atTop) {
        if (el.style.opacity !== '0') { el.style.opacity = '0'; el.classList.remove('interactive'); }
        return;
      }
      let vis = 0;
      const effEnd = (isMobile && cfg.id === 'group-skills') ? 0.96 : cfg.end;
      const effPeakEnd = (isMobile && cfg.id === 'group-skills') ? 0.95 : cfg.peakEnd;
      if (p >= cfg.start && p <= effEnd) {
        if (p < cfg.peakStart) vis = smoothstep((p - cfg.start) / Math.max(0.001, cfg.peakStart - cfg.start));
        else if (p <= effPeakEnd) vis = 1;
        else vis = 1 - smoothstep((p - effPeakEnd) / Math.max(0.001, effEnd - effPeakEnd));
      }
      if (vis <= 0.01) {
        if (el.style.opacity !== '0') { el.style.opacity = '0'; el.classList.remove('interactive'); }
        return;
      }
      el.style.opacity = vis.toFixed(3);
      el.style.transform = isMobile
        ? `translate3d(0, ${((1 - vis) * 18).toFixed(1)}px, 0)`
        : `translate3d(${((vis - 1) * 20).toFixed(1)}px, -50%, 0)`;
      el.classList.toggle('interactive', vis > 0.35);
    });
  }

  /* ==================== CONSTELLATION DE CONTACTS AUTOUR DU TÉLÉPHONE ==================== */
  function getContactItems() {
    const num1Digits = (contacts.phone || '').replace(/\D/g, '');
    const tel1 = (contacts.phone || '').replace(/[^\d+]/g, '');
    const tel2 = (contacts.phone2 || '').replace(/[^\d+]/g, '');

    // Positions normalisées (dx, dy autour du centre du téléphone levé ou zones propres autour)
    // Angles soigneusement choisis pour laisser le visage & le téléphone 100% visibles !
    return [
      // Arc orbital DROIT / HAUT / BAS autour du téléphone (vx=0.64, vy=0.37)
      { key: 'instagram', label: 'Instagram', value: '@art__stronomie', href: contacts.instagram, color: 'linear-gradient(135deg,#f58529,#dd2a7b,#8134af)', angle: -62, r: 1.02 },
      { key: 'linkedin',  label: 'LinkedIn',  value: 'ramzi-chikhi',    href: contacts.linkedin,  color: 'linear-gradient(135deg,#0A66C2,#004182)', angle: -30, r: 1.15 },
      { key: 'whatsapp',  label: 'WhatsApp',  value: contacts.phone,    href: `https://wa.me/${num1Digits}`, color: 'linear-gradient(135deg,#25D366,#128C7E)', angle: 0, r: 1.08 },
      { key: 'telegram',  label: 'Telegram',  value: contacts.phone,    href: `https://t.me/+${num1Digits}`, color: 'linear-gradient(135deg,#229ED9,#0088cc)', angle: 30, r: 1.15 },
      { key: 'facebook',  label: 'Facebook',  value: 'Ramzi Chikhi',    href: contacts.facebook,  color: 'linear-gradient(135deg,#1877F2,#0d4ea6)', angle: 60, r: 1.05 },
      { key: 'snapchat',  label: 'Snapchat',  value: 'Ramsey Rhm',      href: contacts.snapchat,  color: 'linear-gradient(135deg,#FFFC00,#e6c800); color:#1a1a1a', angle: 92, r: 1.02 },
      // Arc GAUCHE dégagé (au-dessus/à côté du laptop, sans toucher le visage !)
      { key: 'email',     label: 'Email',     value: contacts.email,    href: `mailto:${contacts.email}`, color: 'linear-gradient(135deg,#ea580c,#c2410c)', angle: 168, r: 1.35 },
      { key: 'phone',     label: 'Tél 1',     value: contacts.phone,    href: `tel:${tel1}`,      color: 'linear-gradient(135deg,#16a34a,#059669)', angle: 190, r: 1.38 },
      { key: 'phone',     label: 'Tél 2',     value: contacts.phone2,   href: `tel:${tel2}`,      color: 'linear-gradient(135deg,#0d9488,#0f766e)', angle: 212, r: 1.32 },
      { key: 'press',     label: 'El Moudjahid', value: 'Article 2022', href: contacts.press1,    color: 'linear-gradient(135deg,#c6913d,#754d16)', angle: 146, r: 1.32 },
      { key: 'website',   label: 'UMMTO',     value: 'ummto.dz',        href: contacts.press2,    color: 'linear-gradient(135deg,#475569,#1e293b)', angle: 128, r: 1.24 },
      { key: 'press',     label: 'LWASTJ 15', value: 'lwastj15.vercel', href: contacts.press3,    color: 'linear-gradient(135deg,#0284c7,#1e3a8a)', angle: 232, r: 1.18 }
    ].filter((c) => c.value && c.href && c.href.trim().length > 0);
  }

  function buildVCard() {
    const clean1 = (contacts.phone || '').replace(/[^\d+]/g, '');
    const clean2 = (contacts.phone2 || '').replace(/[^\d+]/g, '');
    return [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${contacts.fullName || 'CHIKHI Ramzi'}`,
      'TITLE:Electromecanicien & Formateur Soroban, Robotique & Astronomie',
      clean1 ? `TEL;TYPE=CELL:${clean1}` : '',
      clean2 ? `TEL;TYPE=CELL:${clean2}` : '',
      contacts.email ? `EMAIL:${contacts.email}` : '',
      contacts.linkedin ? `URL:${contacts.linkedin}` : '',
      'ADR;TYPE=HOME:;;Boukhalfa, Tizi-Ouzou;;;Algerie',
      `NOTE:Instagram: ${contacts.instagram || ''} | Facebook: ${contacts.facebook || ''} | Snapchat: ${contacts.snapchat || ''} | LWASTJ: ${contacts.press3 || ''}`,
      'END:VCARD'
    ].filter(Boolean).join('\r\n');
  }

  function renderClosingQR() {
    const qrCanvas = document.getElementById('closingQrCanvas');
    if (qrCanvas && window.QRCodeLib && typeof window.QRCodeLib.toCanvas === 'function') {
      window.QRCodeLib.toCanvas(
        qrCanvas,
        buildVCard(),
        { width: 200, margin: 1, errorCorrectionLevel: 'M', color: { dark: '#111827', light: '#fffdf7' } },
        () => {}
      );
    }
  }

  function downloadVCard() {
    const blob = new Blob([buildVCard()], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'CHIKHI-Ramzi.vcf';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('✓ Contact (.vcf) téléchargé !');
  }

  function downloadQRPng() {
    const qrCanvas = document.getElementById('closingQrCanvas');
    if (!qrCanvas) return;
    const a = document.createElement('a');
    a.href = qrCanvas.toDataURL('image/png');
    a.download = 'QR-CHIKHI-Ramzi.png';
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast('✓ QR Code (.png) téléchargé !');
  }

  ['btnDownloadVcf', 'btnHeroVcf'].forEach((id) => {
    const b = document.getElementById(id);
    if (b) b.addEventListener('click', downloadVCard);
  });
  const btnDownloadQr = document.getElementById('btnDownloadQr');
  if (btnDownloadQr) btnDownloadQr.addEventListener('click', downloadQRPng);

  function renderHoloContacts() {
    brandName.textContent = contacts.fullName || 'CHIKHI Ramzi';
    if (cameraHotspot) cameraHotspot.href = contacts.gallery || contacts.instagram || 'https://www.instagram.com/art__stronomie/';
    if (moonPortal) moonPortal.href = contacts.instagram || 'https://www.instagram.com/art__stronomie/';
    renderClosingQR();

    holoContainer.innerHTML = '';
    chipNodes = getContactItems().map((item, idx) => {
      const a = document.createElement('a');
      a.className = 'holo-chip';
      a.href = item.href;
      if (item.href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      a.innerHTML = `
        <span class="holo-icon" style="background:${item.color}">${ICONS[item.key]}</span>
        <span class="holo-meta"><strong>${esc(item.label)}</strong><small>${esc(item.value.replace(/^https?:\/\/(www\.)?/, ''))}</small></span>
        <button type="button" class="holo-copy" title="Copier ${esc(item.label)}">⧉</button>
      `;
      a.querySelector('.holo-copy').addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        copyText(item.href.startsWith('http') ? item.href : item.value, item.label);
      });
      holoContainer.appendChild(a);
      return { el: a, item, idx };
    });
  }

  /* Éparpille les icônes AUTOUR du téléphone levé (vx=0.64, vy=0.37) */
  function updateScatteredContacts(showAmount, timeSec) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const isMobile = w <= 820;
    const phone = videoPointToViewport(0.64, 0.37);

    // Rayon orbital adaptatif
    const baseRx = Math.min(w * 0.22, 260);
    const baseRy = Math.min(h * 0.26, 195);

    chipNodes.forEach(({ el, item, idx }) => {
      if (showAmount <= 0.01) {
        if (el.style.opacity !== '0') {
          el.style.opacity = '0';
          el.classList.remove('interactive');
        }
        return;
      }

      // Déploiement en éventail échelonné : sort du téléphone puis revient dedans !
      const delay = idx * 0.032;
      const local = smoothstep((showAmount - delay) / Math.max(0.32, 1 - chipNodes.length * 0.032));

      let tx, ty;
      if (isMobile) {
        // Sur mobile : grille propre en bas d'écran autour du bas de la scène
        const col = idx % 3;
        const row = Math.floor(idx / 3);
        tx = w * (0.19 + col * 0.31);
        ty = h - 78 - (3 - row) * 44;
      } else {
        const rad = (item.angle * Math.PI) / 180;
        const rawX = phone.px + Math.cos(rad) * baseRx * item.r;
        const rawY = phone.py + Math.sin(rad) * baseRy * item.r;
        // Clamp propre dans la fenêtre pour ne rien couper sur les bords
        tx = Math.max(96, Math.min(w - 96, rawX));
        ty = Math.max(76, Math.min(h - 76, rawY));
      }

      const floatX = Math.sin(timeSec * 1.4 + idx * 0.9) * 5 * local;
      const floatY = Math.cos(timeSec * 1.7 + idx * 1.1) * 6 * local;
      const parX = (smoothMouseX - 0.5) * -18 * local;
      const parY = (mouseYNorm - 0.5) * -12 * local;

      const x = phone.px + (tx - phone.px) * local + floatX + parX;
      const y = phone.py + (ty - phone.py) * local + floatY + parY;
      const scale = 0.25 + 0.75 * local;

      el.style.opacity = local.toFixed(3);
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      el.classList.toggle('interactive', local > 0.55);
    });
  }

  /* ==================== MODALES (DÉTAIL & ADMIN "MES COORDONNÉES WEBGL") ==================== */
  function openDetail(d) {
    document.getElementById('detailEyebrow').textContent = d.eyebrow || '';
    document.getElementById('detailTitle').textContent = d.title || '';
    document.getElementById('detailSub').textContent = d.sub || '';
    document.getElementById('detailDesc').textContent = d.desc || '';
    document.getElementById('detailList').innerHTML = (d.bullets || []).map((b) => `<li>${esc(b)}</li>`).join('');
    document.getElementById('detailLinks').innerHTML = d.link
      ? `<a href="${esc(d.link.url)}" target="_blank" rel="noopener noreferrer">${esc(d.link.label)}</a>`
      : '';
    detailBackdrop.classList.add('open');
  }
  document.getElementById('btnCloseDetail').addEventListener('click', () => detailBackdrop.classList.remove('open'));
  detailBackdrop.addEventListener('click', (e) => { if (e.target === detailBackdrop) detailBackdrop.classList.remove('open'); });

  const ADMIN_PIN_HASH = '85d6385b945c0d602103db39b0b654b2af93b5127938e26a959c123f0789b948';
  let adminUnlocked = false;
  async function sha256Hex(text) {
    if (window.crypto && window.crypto.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    return '';
  }
  async function requestAdminEdit() {
    if (!adminUnlocked) {
      const entered = window.prompt('Accès propriétaire — Entrez votre code PIN :');
      if (entered === null) return;
      const h = await sha256Hex(entered.trim());
      if (h !== ADMIN_PIN_HASH) { showToast('⛔ Accès refusé — réservé au propriétaire'); return; }
      adminUnlocked = true;
    }
    openEdit();
  }
  function openEdit() {
    Object.keys(DEFAULT_CONTACTS).forEach((k) => { if (contactsForm.elements[k]) contactsForm.elements[k].value = contacts[k] || ''; });
    editBackdrop.classList.add('open');
  }
  document.getElementById('btnCloseEdit').addEventListener('click', () => editBackdrop.classList.remove('open'));
  editBackdrop.addEventListener('click', (e) => { if (e.target === editBackdrop) editBackdrop.classList.remove('open'); });

  const btnCopyConfig = document.getElementById('btnCopyConfig');
  if (btnCopyConfig) {
    btnCopyConfig.addEventListener('click', () => copyText(`const DEFAULT_CONTACTS = ${JSON.stringify(contacts, null, 2)};`, 'Config GitHub copiée'));
  }

  let brandClicks = 0, brandClickTimer = null;
  document.querySelector('.hud-brand').addEventListener('click', (e) => {
    brandClicks++;
    clearTimeout(brandClickTimer);
    brandClickTimer = setTimeout(() => { brandClicks = 0; }, 650);
    if (brandClicks >= 3) { e.stopPropagation(); brandClicks = 0; requestAdminEdit(); }
  });

  if (cameraHotspot) {
    cameraHotspot.addEventListener('click', () => {
      triggerShutterFlash();
      showToast('📸 Ouverture de @art__stronomie…');
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'e') { e.preventDefault(); requestAdminEdit(); }
    if (e.key === 'Escape') { detailBackdrop.classList.remove('open'); editBackdrop.classList.remove('open'); }
  });
  if (new URLSearchParams(window.location.search).get('admin') === '1') setTimeout(requestAdminEdit, 450);

  contactsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    for (const [k, v] of new FormData(e.target).entries()) contacts[k] = String(v).trim();
    saveContacts();
    renderHoloContacts();
    editBackdrop.classList.remove('open');
    showToast('✓ Coordonnées mises à jour !');
  });
  document.getElementById('btnResetContacts').addEventListener('click', () => {
    contacts = { ...DEFAULT_CONTACTS };
    saveContacts();
    renderHoloContacts();
    openEdit();
    showToast('Coordonnées réinitialisées');
  });

  document.addEventListener('click', (e) => {
    const jump = e.target.closest('[data-jump]');
    if (!jump) return;
    const ratio = parseFloat(jump.dataset.jump);
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({ top: maxScroll * ratio, behavior: 'smooth' });
  });

  /* ==================== SOURIS & GSAP ScrollTrigger (scrub: 0.5) ==================== */
  window.addEventListener('mousemove', (e) => {
    targetMouseX = clamp01(e.clientX / Math.max(1, window.innerWidth));
    mouseYNorm = clamp01(e.clientY / Math.max(1, window.innerHeight));
  }, { passive: true });
  window.addEventListener('touchmove', (e) => {
    if (e.touches[0]) {
      targetMouseX = clamp01(e.touches[0].clientX / Math.max(1, window.innerWidth));
      mouseYNorm = clamp01(e.touches[0].clientY / Math.max(1, window.innerHeight));
    }
  }, { passive: true });

  let gsapActive = false;
  function readNativeProgress() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    return clamp01(window.scrollY / maxScroll);
  }
  function initScrollTrigger() {
    if (window.gsap && window.ScrollTrigger) {
      gsapActive = true;
      window.gsap.registerPlugin(window.ScrollTrigger);
      window.ScrollTrigger.create({
        trigger: '#scrollTrack',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
        onUpdate: (self) => { targetProgress = clamp01(self.progress); }
      });
    } else {
      window.addEventListener('scroll', () => { targetProgress = readNativeProgress(); }, { passive: true });
    }
    targetProgress = readNativeProgress();
    smoothProgress = targetProgress;
  }

  /* ==================== HUD ==================== */
  function updateHUD(p, atTop) {
    scrollMeterFill.style.width = `${(p * 100).toFixed(1)}%`;
    scrollHint.classList.toggle('fade', !atTop);
    let ch = 0, label = 'Accueil';
    if (atTop)                   { ch = 0; label = headReady ? 'Regard · Souris' : 'Accueil'; }
    else if (p < T.CONTACTS_END) { ch = 1; label = 'Contacts'; }
    else if (p < T.HALF)         { ch = 2; label = 'Canon 600D · Lune'; }
    else if (p < T.MILITARY_END) { ch = 3; label = 'Militaire'; }
    else if (p < T.ELECTRO_END)  { ch = 4; label = 'Électroméca'; }
    else if (p < T.TRAINER_END)  { ch = 5; label = 'Formateur'; }
    else                         { ch = 6; label = 'Profil & QR'; }

    const isMobile = window.innerWidth <= 820;
    phaseLabel.textContent = label;
    navPills.forEach((b, i) => b.classList.toggle('active', i === ch));
    cDots.forEach((d, i) => d.classList.toggle('active', i === ch));
    closingCard.classList.toggle('visible', !atTop && p >= (isMobile ? 0.96 : T.CLOSING_START));
  }

  /* ==================== BOUCLE rAF ULTRA-FLUIDE ==================== */
  function tick(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    const timeSec = now * 0.001;
    lastTime = now;
    if (flashCooldown > 0) flashCooldown -= dt;

    if (!gsapActive) targetProgress = readNativeProgress();

    // Lissage fluide de la souris et du scroll
    smoothMouseX += (targetMouseX - smoothMouseX) * (1 - Math.exp(-9 * dt));
    smoothProgress += (targetProgress - smoothProgress) * (1 - Math.exp(-10 * dt));
    if (Math.abs(targetProgress - smoothProgress) < 0.00015) smoothProgress = targetProgress;

    const atTop = window.scrollY <= 20;
    const p = smoothProgress;

    // 1) Pilotage des 3 <video>
    if (atTop) {
      if (headReady && !headMissing && videoHead.readyState >= 2) {
        videoHead.style.opacity = '1';
        videoBureau.style.opacity = '0';
        videoPorte.style.opacity = '0';
        setVideoTime(videoHead, headReady, smoothMouseX * videoHead.duration);
      } else {
        videoHead.style.opacity = '0';
        videoBureau.style.opacity = '1';
        videoPorte.style.opacity = '0';
        setVideoTime(videoBureau, bureauReady, 0);
      }
    } else if (p < T.HALF) {
      videoHead.style.opacity = '0';
      videoBureau.style.opacity = '1';
      videoPorte.style.opacity = '0';
      const pBureau = clamp01(p / T.HALF);
      setVideoTime(videoBureau, bureauReady, pBureau * (videoBureau.duration || 10));
      if (porteReady && videoPorte.currentTime > 0.05) setVideoTime(videoPorte, porteReady, 0);

      if (bureauReady) {
        if (lastBureauTime < 6.45 && videoBureau.currentTime >= 6.45 && flashCooldown <= 0) {
          triggerShutterFlash();
          flashCooldown = 1.6;
        }
        lastBureauTime = videoBureau.currentTime;
      }
    } else {
      videoHead.style.opacity = '0';
      videoBureau.style.opacity = '0';
      videoPorte.style.opacity = '1';
      const pPorte = clamp01((p - T.HALF) / T.HALF);
      setVideoTime(videoPorte, porteReady, pPorte * (videoPorte.duration || 10));
      if (bureauReady && videoBureau.duration && Math.abs(videoBureau.currentTime - videoBureau.duration) > 0.15) {
        setVideoTime(videoBureau, bureauReady, videoBureau.duration - 0.02);
      }
    }

    // 2) Hero compact uniquement en haut de page
    heroOverlay.style.opacity = atTop ? '1' : '0';
    heroOverlay.style.transform = atTop ? 'translate3d(0,0,0)' : 'translate3d(0,14px,0)';
    heroOverlay.style.visibility = atTop ? 'visible' : 'hidden';
    if (heroInner) heroInner.style.pointerEvents = atTop ? 'auto' : 'none';

    // 3) CONTACTS ÉPARPILLÉS STRICTEMENT SYNCHRONISÉS SUR LE TÉLÉPHONE LEVÉ (1.15s -> 3.35s)
    //    - < 1.15s : téléphone sur le bureau -> 0 icône
    //    - 1.15s -> 1.65s : téléphone monte -> icônes surgissent du téléphone
    //    - 1.65s -> 2.90s : téléphone totalement levé -> constellation active autour !
    //    - 2.90s -> 3.35s : téléphone redescend -> icônes retournent dedans et disparaissent
    const bt = bureauReady ? videoBureau.currentTime : 0;
    let phoneTarget = 0;
    if (!atTop && p < T.HALF && bt >= 1.15 && bt <= 3.35) {
      if (bt < 1.65) phoneTarget = smoothstep((bt - 1.15) / 0.50);
      else if (bt <= 2.90) phoneTarget = 1;
      else phoneTarget = 1 - smoothstep((bt - 2.90) / 0.45);
    }
    smoothPhoneShow += (phoneTarget - smoothPhoneShow) * (1 - Math.exp(-12 * dt));
    if (smoothPhoneShow < 0.004) smoothPhoneShow = 0;
    updateScatteredContacts(smoothPhoneShow, timeSec);

    // 4) Hotspot Canon 600D STRICTEMENT quand l'appareil est levé (5.8s -> 7.4s)
    if (cameraHotspot) {
      const showCam = !atTop && p < T.HALF && bt >= 5.8 && bt <= 7.4;
      cameraHotspot.classList.toggle('is-hidden', !showCam);
      const camPt = videoPointToViewport(0.43, 0.435);
      cameraHotspot.style.left = `${camPt.px.toFixed(1)}px`;
      cameraHotspot.style.top = `${camPt.py.toFixed(1)}px`;
    }

    if (moonPortal) {
      const inAstro = !atTop && p >= T.CONTACTS_END && p < T.HALF;
      moonPortal.classList.toggle('is-highlighted', inAstro);
      const mx = (smoothMouseX - 0.5) * -10;
      const my = (mouseYNorm - 0.5) * -6 + Math.sin(timeSec * 0.9) * 3;
      moonPortal.style.transform = `translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0)`;
    }

    updateHUD(p, atTop);
    updateCVGroups(p, atTop);

    requestAnimationFrame(tick);
  }

  /* ==================== INIT ==================== */
  buildCVGroups();
  renderHoloContacts();
  initScrollTrigger();
  requestAnimationFrame(tick);
})();
