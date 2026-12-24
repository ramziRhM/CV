/* ==========================================================================
   CHIKHI Ramzi — v40 :
   - Scroll mobile raccourci & ultra-fluide (420vh + lerp rapide + dots cliquables)
   - Bouton Canon 600D dédié aux Passages TV (+ petite galerie sur CHAQUE bouton)
   - Lightbox photo plein écran + données dynamiques depuis site-data.js / admin.html
   - 3ème Prix 2024 déplacé sur la dernière page (Profil & QR Code)
   - Correction shutterFlash & synchronisation temps réel avec admin.html
   ========================================================================== */

(() => {
  'use strict';

  const SD = window.CV_SITE_DATA;
  const DEFAULT_CONTACTS = SD.DEFAULT_CONTACTS;
  const ADMIN_PIN_HASH = SD.ADMIN_PIN_HASH;

  const T = {
    CONTACTS_END: 0.20,
    HALF: 0.50,
    MILITARY_END: 0.64,
    ELECTRO_END: 0.765,
    TRAINER_END: 0.93,
    CLOSING_START: 0.93
  };

  let siteData = SD.loadSiteData();
  let contacts = siteData.contacts;

  /* Toutes les icônes 3D or & obsidienne BIEN ÉPARPILLÉES autour de chaque objet tenu */
  const ORBIT_ICONS = [
    /* -------- 1. TÉLÉPHONE LEVÉ (video-bureau 1.15s -> 3.35s) -------- */
    {
      id: 'orb-phone-qr',
      video: 'bureau',
      tStart: 1.15, tPeakIn: 1.60, tPeakOut: 2.95, tEnd: 3.35,
      fixedSlot: [0.36, 0.78],
      mobileSlot: [0.50, 0.84],
      anchor: [0.64, 0.37],
      speed: 0.22, size: 98,
      img: 'assets/icons/contacts-qr.webp',
      label: 'Enregistrer Contact',
      sub: 'Télécharger .vcf',
      action: 'vcard'
    },

    /* -------- 2. APPAREIL PHOTO CANON 600D : PASSAGES TV & GALERIES (video-bureau 4.95s -> 8.25s) -------- */
    {
      id: 'orb-photo-cam',
      video: 'bureau',
      tStart: 4.95, tPeakIn: 5.55, tPeakOut: 7.65, tEnd: 8.25,
      fixedSlot: [0.14, 0.28],
      mobileSlot: [0.19, 0.18],
      anchor: [0.43, 0.43],
      speed: 0.16, size: 108,
      img: 'assets/icons/photo-camera.webp',
      label: 'Passages TV',
      sub: '600D · Médias & Galerie',
      detail: {
        eyebrow: 'Canon 600D · Médias & Télévision',
        title: 'Mes Passages TV & Presse',
        sub: 'Reportages · Interviews · Événements scientifiques',
        desc: 'Retrouvez mes passages médias, interviews et couvertures vidéo autour de l’astronomie, la robotique et la vulgarisation scientifique.',
        showTvPassages: true,
        galleryCat: 'tv',
        galleryLabel: 'Photos des tournages & passages TV',
        linkKey: 'instagram',
        linkLabel: 'Voir @art__stronomie ↗'
      }
    },
    {
      id: 'orb-photo-moon',
      video: 'bureau',
      tStart: 5.05, tPeakIn: 5.65, tPeakOut: 7.65, tEnd: 8.25,
      fixedSlot: [0.80, 0.28],
      mobileSlot: [0.81, 0.18],
      anchor: [0.43, 0.43],
      speed: 0.16, size: 106,
      img: 'assets/icons/astro-moon.webp',
      label: 'Photos de Lune',
      sub: 'Petite galerie',
      detail: {
        eyebrow: 'Astrophotographie · @art__stronomie',
        title: 'Photos de Lune & Ciel nocturne',
        sub: 'Canon 600D · Captures lunaires & observations',
        desc: 'Sélection de prises lunaires, phases et nuits des étoiles réalisées en Kabylie et lors des rencontres d’astronomes amateurs.',
        bullets: [
          'Captures lunaires & planétaires au Canon 600D',
          'Nuits des étoiles & sorties d’observation LWASTJ',
          'Galerie complète sur Instagram @art__stronomie'
        ],
        galleryCat: 'moon',
        galleryLabel: 'Petite galerie · Lune & Étoiles',
        linkKey: 'instagram',
        linkLabel: 'Ouvrir @art__stronomie ↗'
      }
    },
    {
      id: 'orb-photo-land',
      video: 'bureau',
      tStart: 5.10, tPeakIn: 5.70, tPeakOut: 7.65, tEnd: 8.25,
      fixedSlot: [0.14, 0.68],
      mobileSlot: [0.19, 0.76],
      anchor: [0.43, 0.43],
      speed: 0.16, size: 100,
      img: 'assets/icons/photo-landscape.webp',
      label: 'Belles prises',
      sub: 'Petite galerie',
      detail: {
        eyebrow: 'Paysages & Nature',
        title: 'Mes belles prises (@art__stronomie)',
        sub: 'Canon 600D · Kabylie & Sorties nature',
        desc: 'Paysages de montagne, bivouacs, lumières dorées et reportages scientifiques sur le terrain.',
        bullets: [
          'Randonnées, bivouacs & panoramas de Kabylie',
          'Cadrages naturels & lumière ambiante au Canon 600D',
          'Galerie complète sur Instagram @art__stronomie'
        ],
        galleryCat: 'landscape',
        galleryLabel: 'Petite galerie · Belles prises',
        linkKey: 'gallery',
        linkLabel: 'Ouvrir la galerie Instagram ↗'
      }
    },
    {
      id: 'orb-photo-studio',
      video: 'bureau',
      tStart: 5.15, tPeakIn: 5.75, tPeakOut: 7.65, tEnd: 8.25,
      fixedSlot: [0.82, 0.68],
      mobileSlot: [0.81, 0.76],
      anchor: [0.43, 0.43],
      speed: 0.16, size: 98,
      img: 'assets/icons/photo-studio.webp',
      label: 'Studio & Portrait',
      sub: 'Petite galerie',
      detail: {
        eyebrow: 'Photographie',
        title: 'Prise de vue Studio & Événements',
        sub: 'Canon 600D · Lumière & Cadrage',
        desc: 'Couverture photo d’ateliers scientifiques, compétitions, portraits et 1er Festival Africain d’Astronomie.',
        bullets: [
          'Prises de vue en studio & lumière contrôlée',
          'Couverture du 1er Festival Africain d’Astronomie (Août 2022)',
          'Montage et mise en valeur visuelle'
        ],
        galleryCat: 'studio',
        galleryLabel: 'Petite galerie · Studio & Événements',
        linkKey: 'instagram',
        linkLabel: 'Voir la galerie Instagram ↗'
      }
    },

    /* -------- 3. CASQUETTE MILITAIRE (video-portemanteau 0.55s -> 2.80s) -------- */
    {
      id: 'orb-mil-cap',
      video: 'porte',
      tStart: 0.55, tPeakIn: 1.05, tPeakOut: 2.35, tEnd: 2.80,
      fixedSlot: [0.16, 0.36],
      mobileSlot: [0.22, 0.70],
      anchor: [0.58, 0.34],
      speed: 0.18, size: 118,
      img: 'assets/icons/military-cap.webp',
      label: 'Expérience Militaire',
      sub: 'Discipline & Rigueur',
      detail: {
        eyebrow: 'Parcours · Casquette militaire',
        title: 'Expérience Militaire',
        sub: 'Discipline, Leadership & Responsabilités',
        desc: 'Expérience ayant renforcé la rigueur opérationnelle, l’esprit d’équipe, le sang-froid et l’organisation sur le terrain.',
        bullets: [
          'Discipline et respect strict des procédures',
          'Coordination et esprit d’équipe en situations exigeantes',
          'Sens des responsabilités et adaptabilité'
        ],
        galleryCat: 'military',
        galleryLabel: 'Photos · Parcours militaire'
      }
    },

    /* -------- 4. COMBINAISON BLEUE D'ÉLECTROMÉCANICIEN (video-portemanteau 2.95s -> 5.25s) -------- */
    {
      id: 'orb-el-motor',
      video: 'porte',
      tStart: 2.95, tPeakIn: 3.40, tPeakOut: 4.80, tEnd: 5.25,
      fixedSlot: [0.13, 0.24],
      mobileSlot: [0.18, 0.18],
      anchor: [0.64, 0.50],
      speed: 0.15, size: 98,
      img: 'assets/icons/electro-motor.webp',
      label: 'Master 2 UMMTO',
      sub: 'Maintenance industrielle',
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
        ],
        galleryCat: 'electro',
        galleryLabel: 'Photos · Projets & Maintenance'
      }
    },
    {
      id: 'orb-el-cabinet',
      video: 'porte',
      tStart: 3.00, tPeakIn: 3.45, tPeakOut: 4.80, tEnd: 5.25,
      fixedSlot: [0.89, 0.30],
      mobileSlot: [0.82, 0.22],
      anchor: [0.64, 0.50],
      speed: 0.15, size: 98,
      img: 'assets/icons/electro-cabinet.webp',
      label: 'Stage SEAAL',
      sub: 'Armoires & Automates',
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
        ],
        galleryCat: 'electro',
        galleryLabel: 'Photos · Terrain & Stage'
      }
    },
    {
      id: 'orb-el-factory',
      video: 'porte',
      tStart: 3.05, tPeakIn: 3.50, tPeakOut: 4.80, tEnd: 5.25,
      fixedSlot: [0.11, 0.57],
      mobileSlot: [0.17, 0.52],
      anchor: [0.64, 0.50],
      speed: 0.15, size: 96,
      img: 'assets/icons/electro-factory.webp',
      label: 'Maintenance',
      sub: 'Fiabilité & Terrain',
      detail: {
        eyebrow: 'Génie Industriel',
        title: 'Maintenance & Optimisation',
        sub: 'Diagnostic · Sécurité · Coûts',
        desc: 'Conception et mise en œuvre de stratégies de maintenance préventive et corrective.',
        bullets: [
          'Fiabilité et diagnostic des systèmes électromécaniques',
          'Prototypage rapide & éco-conception',
          'Optimisation des coûts et sécurité industrielle'
        ],
        galleryCat: 'electro',
        galleryLabel: 'Photos · Maintenance'
      }
    },
    {
      id: 'orb-el-oscillo',
      video: 'porte',
      tStart: 3.10, tPeakIn: 3.55, tPeakOut: 4.80, tEnd: 5.25,
      fixedSlot: [0.27, 0.80],
      mobileSlot: [0.22, 0.79],
      anchor: [0.64, 0.50],
      speed: 0.15, size: 94,
      img: 'assets/icons/skills-oscillo.webp',
      label: 'CAO & Arduino',
      sub: 'SolidWorks · Skills',
      detail: {
        eyebrow: 'Compétences Techniques',
        title: 'Ingénierie, CAO & Électronique',
        sub: 'Outils & Technologies maîtrisés (éditables dans Studio Admin)',
        desc: 'Maîtrise complète de la chaîne conception → simulation → prototypage.',
        showSkills: 'Technique',
        galleryCat: 'electro',
        galleryLabel: 'Photos · Prototypes & CAO'
      }
    },
    {
      id: 'orb-el-diploma',
      video: 'porte',
      tStart: 3.15, tPeakIn: 3.60, tPeakOut: 4.80, tEnd: 5.25,
      fixedSlot: [0.89, 0.70],
      mobileSlot: [0.81, 0.76],
      anchor: [0.64, 0.50],
      speed: 0.15, size: 94,
      img: 'assets/icons/edu-diploma.webp',
      label: 'Licence & Bac',
      sub: 'UMMTO · 2018–2022',
      detail: {
        eyebrow: 'Formation · 2018 – 2022',
        title: 'Licence Maintenance Industrielle & Bac',
        sub: 'UMMTO & Lycée IBN MAATI Boukhalfa',
        desc: 'Socle scientifique et technique complet en mécanique et génie électrique.',
        bullets: [
          'Licence Maintenance Industrielle (09/2018 – 07/2022) : CAO, électronique, électrotechnique, ondes & vibration, RDM',
          'Baccalauréat Scientifique (Juillet 2018) — Lycée IBN MAATI, Boukhalfa, Tizi-Ouzou'
        ]
      }
    },

    /* -------- 5. BLOUSE BLANCHE DE FORMATEUR (video-portemanteau 5.55s -> 8.65s) -------- */
    {
      id: 'orb-tr-soroban',
      video: 'porte',
      tStart: 5.55, tPeakIn: 6.05, tPeakOut: 8.15, tEnd: 8.65,
      fixedSlot: [0.13, 0.28],
      mobileSlot: [0.19, 0.20],
      anchor: [0.71, 0.49],
      speed: 0.15, size: 104,
      img: 'assets/icons/trainer-soroban.webp',
      label: 'Soroban',
      sub: 'Formateur & Rubik’s',
      detail: {
        eyebrow: 'Formateur · 2023 – Actuel',
        title: 'Formateur Soroban & Formateur des Formateurs',
        sub: 'EcoProgress · IDL · Eco’Phenix · International Academy',
        desc: 'Calcul mental japonais, pédagogie active et résolution Rubik’s pour enfants (6–13 ans) et adultes (22–34 ans).',
        bullets: [
          'Certification Formateur des formateurs SOROBAN (02/2023 – 06/2024)',
          'EcoProgress : groupes de 8 enfants (6–8 ans) & 4 enfants (10–13 ans)',
          'IDL : préparation aux concours & olympiades de calcul mental et Rubik’s (3×3, 4×4, pyramidal, cylindre)',
          'Eco’Phenix : formation d’adultes (22–34 ans) & fiches techniques sur mesure'
        ],
        galleryCat: 'trainer',
        galleryLabel: 'Photos · Ateliers & Formations'
      }
    },
    {
      id: 'orb-tr-robotics',
      video: 'porte',
      tStart: 5.65, tPeakIn: 6.15, tPeakOut: 8.15, tEnd: 8.65,
      fixedSlot: [0.14, 0.68],
      mobileSlot: [0.20, 0.75],
      anchor: [0.71, 0.49],
      speed: 0.15, size: 102,
      img: 'assets/icons/trainer-robotics.webp',
      label: 'Robotique & Scratch',
      sub: 'LWASTJ · 48 Formateurs',
      detail: {
        eyebrow: 'Formateur · 2023 – Actuel',
        title: 'Robotique, Électronique & Scratch (ODEJ)',
        sub: 'LWASTJ & ODEJ Tizi-Ouzou',
        desc: 'Transmission pratique de la robotique, de la programmation et de l’électronique.',
        bullets: [
          'Formateur Robotique & Électronique — LWASTJ (Sep 2023 – Actuel) : ados & animateurs juniors',
          'Formateur des formateurs Scratch — ODEJ (Oct 2024 – Jan 2025) : 48 animateurs/formateurs sur toute la wilaya de Tizi-Ouzou',
          'Encadrement de TP, évaluation & collaboration inter-formateurs'
        ],
        galleryCat: 'trainer',
        galleryLabel: 'Photos · Robotique & ODEJ'
      }
    },
    {
      id: 'orb-tr-astro',
      video: 'porte',
      tStart: 5.75, tPeakIn: 6.25, tPeakOut: 8.15, tEnd: 8.65,
      fixedSlot: [0.89, 0.46],
      mobileSlot: [0.81, 0.36],
      anchor: [0.71, 0.49],
      speed: 0.15, size: 102,
      img: 'assets/icons/trainer-astro.webp',
      label: 'Astronomie & Clubs',
      sub: 'LWASTJ · GeekTronic',
      detail: {
        eyebrow: 'Vulgarisation & Associatif · 2018 – Actuel',
        title: 'Animateur Astronomie & Mouvement Associatif',
        sub: 'LWASTJ · GeekTronic · FASTJ · AAA',
        desc: 'Animation de Nuits des étoiles et leadership dans la vulgarisation scientifique en Algérie.',
        bullets: [
          'Président & membre fondateur — Club universitaire GeekTronic (2020–2023)',
          'Membre fondateur — Fédération Algérienne des Activités Scientifiques (2024)',
          'Membre — Association Algérienne des Jeunes Astronomes Amateurs (2023–Actuel)',
          'Membre — LWASTJ (2021–Actuel) & Les Petits Débrouillards (2020–Actuel)'
        ],
        galleryCat: 'trainer',
        galleryLabel: 'Photos · Clubs & Nuits des étoiles',
        linkKey: 'press3',
        linkLabel: 'Portail LWASTJ 15 ↗'
      }
    },

    /* -------- 6. PROFIL, 3ÈME PRIX 2024 & QR CODE (dernier chapitre : 8.95s -> fin) -------- */
    {
      id: 'orb-end-trophy',
      video: 'porte',
      tStart: 8.95, tPeakIn: 9.30, tPeakOut: 11.0, tEnd: 11.5,
      fixedSlot: [0.14, 0.25],
      mobileSlot: [0.19, 0.14],
      anchor: [0.24, 0.46],
      speed: 0.12, size: 108,
      img: 'assets/icons/award-trophy.webp',
      label: '3ème Prix 2024',
      sub: 'Olympiade Astro',
      detail: {
        eyebrow: 'Distinction & Presse · Page finale',
        title: '3ème Prix Olympiade d’Astronomie 2024',
        sub: 'Mostaganem · LWASTJ Tizi-Ouzou',
        desc: 'Récompense nationale en astronomie et couverture presse lors du 1er Festival Africain d’Astronomie.',
        bullets: [
          '3ème Prix « Olympiade Nationale d’Astronomie » 2024 à Mostaganem',
          'Organisation du 1er Festival Africain d’Astronomie (Août 2022)',
          'First National Meeting of Young Amateur Astronomers'
        ],
        galleryCat: 'award',
        galleryLabel: 'Photos · Remise du 3ème Prix 2024',
        linkKey: 'press1',
        linkLabel: 'Lire l’article El Moudjahid (2022) →'
      }
    },
    {
      id: 'orb-end-langs',
      video: 'porte',
      tStart: 9.00, tPeakIn: 9.35, tPeakOut: 11.0, tEnd: 11.5,
      fixedSlot: [0.14, 0.52],
      mobileSlot: [0.50, 0.14],
      anchor: [0.24, 0.46],
      speed: 0.12, size: 96,
      img: 'assets/icons/edu-diploma.webp',
      label: 'Langues',
      sub: 'Kabyle · Fr · Ar · En',
      detail: {
        eyebrow: 'Profil · Langues & Savoir-être',
        title: 'Langues & Atouts Humains',
        sub: 'Communication multiculturelle & pédagogie',
        desc: 'Langues parlées et écrites (modifiables dans Studio Admin).',
        showLanguages: true
      }
    },
    {
      id: 'orb-end-skills',
      video: 'porte',
      tStart: 9.05, tPeakIn: 9.40, tPeakOut: 11.0, tEnd: 11.5,
      fixedSlot: [0.14, 0.78],
      mobileSlot: [0.81, 0.14],
      anchor: [0.24, 0.46],
      speed: 0.12, size: 96,
      img: 'assets/icons/skills-oscillo.webp',
      label: 'Skills & Autres',
      sub: 'SolidWorks · Arduino',
      detail: {
        eyebrow: 'Profil complet',
        title: 'Compétences, Skills & Autres',
        sub: 'Modifiable à tout moment dans Studio Admin',
        desc: 'Alliance de l’ingénierie technique, de la vulgarisation et des passions de terrain.',
        showSkills: 'ALL',
        showExtras: true
      }
    }
  ];

  const SOCIAL_ICONS = {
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

  /* ==================== LOADER STUDIO ==================== */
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
    setTimeout(() => { if (studioLoader) studioLoader.classList.add('hidden'); }, 220);
  }
  setTimeout(hideLoader, 2800);

  /* ==================== FLASH APPAREIL PHOTO (CANON 600D) ==================== */
  const shutterFlash = document.getElementById('shutterFlash');
  function triggerShutterFlash() {
    if (!shutterFlash) return;
    shutterFlash.classList.add('flash');
    setTimeout(() => shutterFlash.classList.remove('flash'), 90);
  }

  /* ==================== 3 BALISES <video> HD ==================== */
  const videoHead = document.getElementById('video-head');
  const videoBureau = document.getElementById('video-bureau');
  const videoPorte = document.getElementById('video-portemanteau');
  [videoHead, videoBureau, videoPorte].forEach((v) => { if (v) try { v.pause(); } catch (_) {} });

  let headReady = false, headMissing = false, bureauReady = false, porteReady = false;
  const pendingTime = new WeakMap();
  const lastSeekAt = new WeakMap();

  function primeVideo(v) {
    if (!v) return;
    try { v.pause(); } catch (_) {}
    if (v.readyState >= 1 && v.videoWidth > 0 && v.currentTime === 0) {
      try { v.currentTime = 0.001; } catch (_) {}
    }
  }

  // Débloque et garde chaud le décodeur vidéo matériel sur iOS Safari / Android Chrome dès le 1er contact
  function warmMobileDecoders() {
    [videoBureau, videoPorte].forEach((v) => {
      if (!v) return;
      try {
        const pr = v.play();
        if (pr && typeof pr.then === 'function') {
          pr.then(() => { try { v.pause(); } catch (_) {} }).catch(() => {});
        } else {
          v.pause();
        }
      } catch (_) {}
    });
  }
  window.addEventListener('touchstart', warmMobileDecoders, { once: true, passive: true });
  window.addEventListener('pointerdown', warmMobileDecoders, { once: true, passive: true });
  function updateLoaderState() {
    let pct = 15;
    if (bureauReady) pct += 45;
    if (porteReady) pct += 35;
    if (headReady || headMissing) pct += 5;
    setLoaderProgress(pct, bureauReady && porteReady ? 'Studio prêt !' : 'Chargement des vidéos HD…');
    if (bureauReady) hideLoader();
  }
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
      } else pendingTime.delete(video);
    });
    if (video.readyState >= 1) ready();
  }

  setupVideo(videoHead, () => { headReady = true; headMissing = false; }, () => { headReady = false; headMissing = true; });
  setupVideo(videoBureau, () => { bureauReady = true; });
  setupVideo(videoPorte, () => { porteReady = true; });

  // Charge la vidéo All-Intra (-g 1, zéro B-frames) : 960×540 Baseline ultra-fluide sur téléphone, 1280×720 High sur PC
  const isInitialMobile = window.innerWidth <= 820;
  function attachVideoSources(video, desktopMp4, mobileMp4, fallbackWebm) {
    if (!video) return;
    const primary = isInitialMobile ? mobileMp4 : desktopMp4;
    video.innerHTML = `<source src="${primary}" type="video/mp4" /><source src="${fallbackWebm}" type="video/webm" />`;
    try { video.load(); video.pause(); } catch (_) {}
  }
  attachVideoSources(videoBureau, './assets/gestes-bureau.mp4', './assets/gestes-bureau-mobile.mp4', './assets/gestes-bureau.webm');
  attachVideoSources(videoPorte, './assets/gestes-portemanteau.mp4', './assets/gestes-portemanteau-mobile.mp4', './assets/gestes-portemanteau.webm');

  setTimeout(() => {
    [[videoBureau, './assets/gestes-bureau.webm'], [videoPorte, './assets/gestes-portemanteau.webm']].forEach(([v, webm]) => {
      if (v && v.videoWidth === 0 && !String(v.currentSrc || '').endsWith('.webm')) {
        v.src = webm;
        try { v.load(); v.pause(); } catch (_) {}
      }
    });
  }, 2400);

  function setVideoTime(video, isReady, targetSec) {
    if (!video || !isReady || !Number.isFinite(video.duration) || video.duration <= 0) return;
    const isMob = window.innerWidth <= 820;
    const clamped = Math.max(0, Math.min(video.duration - 0.01, targetSec));
    // Sur mobile : calé sur 24 fps exacts (0.042s) pour ne jamais saturer le décodeur matériel
    const minStep = isMob ? 0.042 : 0.012;
    if (Math.abs(video.currentTime - clamped) < minStep) return;
    const nowMs = performance.now();
    const prevSeek = lastSeekAt.get(video) || 0;
    // Watchdog anti-blocage : si seeking reste bloqué > 180ms sur iOS/Android, on force la reprise
    if (video.seeking && (nowMs - prevSeek) < 180) {
      pendingTime.set(video, clamped);
      return;
    }
    lastSeekAt.set(video, nowMs);
    pendingTime.delete(video);
    try {
      if (typeof video.fastSeek === 'function' && isMob && Math.abs(video.currentTime - clamped) > 0.35) {
        video.fastSeek(clamped);
      } else {
        video.currentTime = clamped;
      }
    } catch (_) {}
  }

  /* DOM UI */
  const heroOverlay = document.getElementById('heroOverlay');
  const orbitSpace = document.getElementById('orbitSpace');
  const holoContainer = document.getElementById('holoContacts');
  const phaseLabel = document.getElementById('phaseLabel');
  const scrollHint = document.getElementById('scrollHint');
  const scrollMeterFill = document.getElementById('scrollMeterFill');
  const closingCard = document.getElementById('closingCard');
  const toastEl = document.getElementById('toast');
  const detailBackdrop = document.getElementById('detailBackdrop');
  const editBackdrop = document.getElementById('editBackdrop');
  const contactsForm = document.getElementById('contactsForm');
  const navPills = Array.from(document.querySelectorAll('.nav-pill'));
  const cDots = Array.from(document.querySelectorAll('.c-dot'));

  let orbitNodes = [];
  let chipNodes = [];

  let targetMouseX = 0.5, smoothMouseX = 0.5, mouseYNorm = 0.5;
  let targetProgress = 0, smoothProgress = 0, smoothPhoneShow = 0;
  let lastBureauTime = 0, flashCooldown = 0, lastTime = performance.now();

  /* ==================== HELPERS ==================== */
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }
  function copyText(val, label) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(val).then(() => showToast(`✓ ${label} copié`)).catch(() => {});
    } else {
      const ta = document.createElement('textarea');
      ta.value = val; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (_) {}
      ta.remove(); showToast(`✓ ${label} copié`);
    }
  }
  function esc(s) { return String(s || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])); }
  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function smoothstep(t) { const x = clamp01(t); return x * x * (3 - 2 * x); }

  function videoPointToViewport(vx, vy) {
    const vw = window.innerWidth, vh = window.innerHeight;
    const videoAspect = 16 / 9;
    const screenAspect = vw / Math.max(1, vh);
    const objPosX = 0.54;
    const objPosY = vw <= 820 ? 0.22 : 0.44;
    let renderW, renderH;
    if (screenAspect > videoAspect) { renderW = vw; renderH = vw / videoAspect; }
    else { renderH = vh; renderW = vh * videoAspect; }
    const offsetX = (vw - renderW) * objPosX;
    const offsetY = (vh - renderH) * objPosY;
    return { px: offsetX + vx * renderW, py: offsetY + vy * renderH };
  }

  /* ==================== CONSTRUCTION DES ICÔNES 3D EN ORBITE ==================== */
  function buildOrbitIcons() {
    orbitSpace.innerHTML = '';
    orbitNodes = ORBIT_ICONS.map((cfg, idx) => {
      const isLink = Boolean(cfg.hrefKey);
      const el = document.createElement(isLink ? 'a' : 'button');
      el.className = 'orbit-icon';
      el.id = cfg.id;
      el.style.setProperty('--sz', `${cfg.size || 104}px`);
      if (isLink) {
        el.href = contacts[cfg.hrefKey] || 'https://www.instagram.com/art__stronomie/';
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
      } else {
        el.type = 'button';
      }
      el.innerHTML = `
        <img src="${esc(cfg.img)}" alt="${esc(cfg.label)}" draggable="false" />
        <span class="orbit-tip">${esc(cfg.label)}${cfg.sub ? `<small>${esc(cfg.sub)}</small>` : ''}</span>
      `;
      if (cfg.detail) el.addEventListener('click', () => openDetail(cfg.detail));
      else if (cfg.action === 'vcard') el.addEventListener('click', downloadVCard);
      orbitSpace.appendChild(el);
      return { el, cfg, idx, smoothVis: 0 };
    });
  }

  function updateOrbitIcons(dt, timeSec, atTop, p, bt, pt) {
    const w = window.innerWidth, h = window.innerHeight;
    const isMobile = w <= 820;

    orbitNodes.forEach((node) => {
      const { el, cfg, idx } = node;
      let target = 0;

      if (!atTop) {
        const isActiveVid = (cfg.video === 'bureau' && p < T.HALF) || (cfg.video === 'porte' && p >= T.HALF);
        const curT = cfg.video === 'bureau' ? bt : pt;
        if (isActiveVid && curT >= cfg.tStart && curT <= cfg.tEnd) {
          if (curT < cfg.tPeakIn) target = smoothstep((curT - cfg.tStart) / Math.max(0.05, cfg.tPeakIn - cfg.tStart));
          else if (curT <= cfg.tPeakOut) target = 1;
          else target = 1 - smoothstep((curT - cfg.tPeakOut) / Math.max(0.05, cfg.tEnd - cfg.tPeakOut));
        }
      }

      node.smoothVis += (target - node.smoothVis) * (1 - Math.exp(-(isMobile ? 14 : 10) * dt));
      const vis = node.smoothVis;

      if (vis <= 0.015) {
        if (el.style.opacity !== '0') {
          el.style.opacity = '0';
          el.classList.remove('interactive');
        }
        return;
      }

      const anchorPt = videoPointToViewport(cfg.anchor[0], cfg.anchor[1]);
      let tx, ty;
      if (isMobile && cfg.mobileSlot) {
        tx = w * cfg.mobileSlot[0];
        ty = h * cfg.mobileSlot[1];
        el.style.setProperty('--sz', '68px');
      } else if (cfg.fixedSlot && !isMobile) {
        tx = w * cfg.fixedSlot[0];
        ty = h * cfg.fixedSlot[1];
        el.style.setProperty('--sz', `${cfg.size || 100}px`);
      } else {
        const angleDeg = (cfg.angle || idx * 65) + Math.sin(timeSec * (cfg.speed || 0.16) * 2.2 + idx) * 10;
        const rad = (angleDeg * Math.PI) / 180;
        const rx = isMobile ? Math.min(w * 0.36, 155) : Math.min(w * (cfg.rx || 0.28), 340);
        const ry = isMobile ? Math.min(h * 0.22, 145) : Math.min(h * (cfg.ry || 0.30), 250);
        tx = anchorPt.px + Math.cos(rad) * rx;
        ty = anchorPt.py + Math.sin(rad) * ry;
        if (isMobile) {
          ty = Math.max(h * 0.65, Math.min(h - 90, ty));
          el.style.setProperty('--sz', '66px');
        } else {
          el.style.setProperty('--sz', `${cfg.size || 100}px`);
        }
      }
      tx = Math.max(isMobile ? 54 : 76, Math.min(w - (isMobile ? 54 : 76), tx));
      ty = Math.max(82, Math.min(h - 88, ty));

      const bobX = Math.sin(timeSec * 1.5 + idx * 1.2) * (isMobile ? 3 : 5) * vis;
      const bobY = Math.cos(timeSec * 1.8 + idx * 0.9) * (isMobile ? 3 : 6) * vis;
      const parX = isMobile ? 0 : (smoothMouseX - 0.5) * -16 * vis;
      const parY = isMobile ? 0 : (mouseYNorm - 0.5) * -10 * vis;

      const x = anchorPt.px + (tx - anchorPt.px) * vis + bobX + parX;
      const y = anchorPt.py + (ty - anchorPt.py) * vis + bobY + parY;
      const scale = 0.28 + 0.72 * vis;

      el.style.opacity = vis.toFixed(3);
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      el.classList.toggle('interactive', vis > 0.5);
    });
  }

  /* ==================== CONTACTS AUTOUR DU TÉLÉPHONE LEVÉ ==================== */
  function getContactItems() {
    const num1Digits = (contacts.phone || '').replace(/\D/g, '');
    const tel1 = (contacts.phone || '').replace(/[^\d+]/g, '');
    const tel2 = (contacts.phone2 || '').replace(/[^\d+]/g, '');
    return [
      { key: 'email',     label: 'Email',        value: contacts.email,    href: `mailto:${contacts.email}`, color: 'linear-gradient(135deg,#ea580c,#c2410c)', sx: 0.14, sy: 0.18 },
      { key: 'phone',     label: 'Tél 1',        value: contacts.phone,    href: `tel:${tel1}`,      color: 'linear-gradient(135deg,#16a34a,#059669)', sx: 0.11, sy: 0.31 },
      { key: 'phone',     label: 'Tél 2',        value: contacts.phone2,   href: `tel:${tel2}`,      color: 'linear-gradient(135deg,#0d9488,#0f766e)', sx: 0.15, sy: 0.44 },
      { key: 'press',     label: 'El Moudjahid', value: 'Article 2022',    href: contacts.press1,    color: 'linear-gradient(135deg,#c6913d,#754d16)', sx: 0.11, sy: 0.57 },
      { key: 'website',   label: 'UMMTO',        value: 'ummto.dz',        href: contacts.press2,    color: 'linear-gradient(135deg,#475569,#1e293b)', sx: 0.16, sy: 0.70 },
      { key: 'press',     label: 'LWASTJ 15',    value: 'lwastj15.vercel', href: contacts.press3,    color: 'linear-gradient(135deg,#0284c7,#1e3a8a)', sx: 0.12, sy: 0.83 },
      { key: 'instagram', label: 'Instagram',    value: '@art__stronomie', href: contacts.instagram, color: 'linear-gradient(135deg,#f58529,#dd2a7b,#8134af)', sx: 0.86, sy: 0.18 },
      { key: 'linkedin',  label: 'LinkedIn',     value: 'ramzi-chikhi',    href: contacts.linkedin,  color: 'linear-gradient(135deg,#0A66C2,#004182)', sx: 0.89, sy: 0.31 },
      { key: 'whatsapp',  label: 'WhatsApp',     value: contacts.phone,    href: `https://wa.me/${num1Digits}`, color: 'linear-gradient(135deg,#25D366,#128C7E)', sx: 0.85, sy: 0.44 },
      { key: 'telegram',  label: 'Telegram',     value: contacts.phone,    href: `https://t.me/+${num1Digits}`, color: 'linear-gradient(135deg,#229ED9,#0088cc)', sx: 0.89, sy: 0.57 },
      { key: 'facebook',  label: 'Facebook',     value: 'Ramzi Chikhi',    href: contacts.facebook,  color: 'linear-gradient(135deg,#1877F2,#0d4ea6)', sx: 0.84, sy: 0.70 },
      { key: 'snapchat',  label: 'Snapchat',     value: 'Ramsey Rhm',      href: contacts.snapchat,  color: 'linear-gradient(135deg,#FFFC00,#e6c800); color:#1a1a1a', sx: 0.88, sy: 0.83 }
    ].filter((c) => c.value && c.href && c.href.trim().length > 0);
  }

  function cleanTelLine(phone) {
    const p = (phone || '').replace(/[^\d+]/g, '');
    return p ? `TEL;TYPE=CELL:${p}` : '';
  }
  function buildVCard() {
    const clean1 = (contacts.phone || '').replace(/[^\d+]/g, '');
    const clean2 = (contacts.phone2 || '').replace(/[^\d+]/g, '');
    return [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${contacts.fullName || 'CHIKHI Ramzi'}`,
      `TITLE:${contacts.title || 'Electromecanicien & Formateur Soroban, Robotique & Astronomie'}`,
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
      const compactVCard = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `FN:${contacts.fullName || 'CHIKHI Ramzi'}`,
        cleanTelLine(contacts.phone),
        contacts.email ? `EMAIL:${contacts.email}` : '',
        contacts.linkedin ? `URL:${contacts.linkedin}` : '',
        'END:VCARD'
      ].filter(Boolean).join('\r\n');
      window.QRCodeLib.toCanvas(qrCanvas, compactVCard, { width: 140, margin: 1, errorCorrectionLevel: 'M', color: { dark: '#111827', light: '#fffdf7' } }, () => {});
    }
    const nameEl = document.getElementById('closingFullName');
    const titleEl = document.getElementById('closingTitle');
    if (nameEl) nameEl.textContent = contacts.fullName || 'CHIKHI Ramzi';
    if (titleEl && contacts.title) titleEl.textContent = contacts.title;
    const apexOrder = document.getElementById('apexOrderBtn');
    const apexProducts = document.getElementById('apexProductsBtn');
    if (apexOrder && contacts.apexShop) apexOrder.href = SD.sanitizeUrl(contacts.apexShop);
    if (apexProducts && contacts.apex3d) apexProducts.href = SD.sanitizeUrl(contacts.apex3d);
  }
  function downloadVCard() {
    const blob = new Blob([buildVCard()], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'CHIKHI-Ramzi.vcf';
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url); showToast('✓ Contact (.vcf) téléchargé !');
  }
  function downloadQRPng() {
    const qrCanvas = document.getElementById('closingQrCanvas');
    if (!qrCanvas) return;
    const a = document.createElement('a');
    a.href = qrCanvas.toDataURL('image/png'); a.download = 'QR-CHIKHI-Ramzi.png';
    document.body.appendChild(a); a.click(); a.remove();
    showToast('✓ QR Code (.png) téléchargé !');
  }
  ['btnDownloadVcf', 'btnHeroVcf'].forEach((id) => { const b = document.getElementById(id); if (b) b.addEventListener('click', downloadVCard); });
  const btnDownloadQr = document.getElementById('btnDownloadQr');
  if (btnDownloadQr) btnDownloadQr.addEventListener('click', downloadQRPng);

  const closingAwardBadge = document.getElementById('closingAwardBadge');
  if (closingAwardBadge) {
    const openAward = () => {
      const trophy = ORBIT_ICONS.find((x) => x.id === 'orb-end-trophy');
      if (trophy && trophy.detail) openDetail(trophy.detail);
    };
    closingAwardBadge.addEventListener('click', openAward);
    closingAwardBadge.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openAward(); } });
  }

  function renderHoloContacts() {
    orbitNodes.forEach((n) => {
      if (n.cfg.hrefKey) n.el.href = contacts[n.cfg.hrefKey] || 'https://www.instagram.com/art__stronomie/';
    });
    renderClosingQR();

    holoContainer.innerHTML = '';
    chipNodes = getContactItems().map((item, idx) => {
      const a = document.createElement('a');
      a.className = 'holo-chip';
      a.href = item.href;
      if (item.href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      a.innerHTML = `
        <span class="holo-icon" style="background:${item.color}">${SOCIAL_ICONS[item.key]}</span>
        <span class="holo-meta"><strong>${esc(item.label)}</strong><small>${esc(item.value.replace(/^https?:\/\/(www\.)?/, ''))}</small></span>
        <button type="button" class="holo-copy" title="Copier ${esc(item.label)}">⧉</button>
      `;
      a.querySelector('.holo-copy').addEventListener('click', (e) => {
        e.preventDefault(); e.stopPropagation();
        copyText(item.href.startsWith('http') ? item.href : item.value, item.label);
      });
      holoContainer.appendChild(a);
      return { el: a, item, idx };
    });
  }

  function updateScatteredContacts(showAmount, timeSec) {
    const w = window.innerWidth, h = window.innerHeight;
    const isMobile = w <= 820;
    const phone = videoPointToViewport(0.64, 0.37);

    chipNodes.forEach(({ el, item, idx }) => {
      if (showAmount <= 0.01) {
        if (el.style.opacity !== '0') { el.style.opacity = '0'; el.classList.remove('interactive'); }
        return;
      }
      const delay = idx * 0.032;
      const local = smoothstep((showAmount - delay) / Math.max(0.32, 1 - chipNodes.length * 0.032));
      let tx, ty;
      if (isMobile) {
        // 2 colonnes largement éparpillées sur les bords gauche/droit pour laisser le centre libre !
        const isRight = idx >= 6;
        const row = isRight ? idx - 6 : idx;
        tx = w * (isRight ? 0.80 : 0.20);
        ty = h * (0.16 + row * 0.115);
      } else {
        tx = Math.max(108, Math.min(w - 108, w * item.sx));
        ty = Math.max(82, Math.min(h - 78, h * item.sy));
      }
      const x = phone.px + (tx - phone.px) * local + Math.sin(timeSec * 1.4 + idx * 0.9) * (isMobile ? 2 : 5) * local + (isMobile ? 0 : (smoothMouseX - 0.5) * -16 * local);
      const y = phone.py + (ty - phone.py) * local + Math.cos(timeSec * 1.7 + idx * 1.1) * (isMobile ? 2 : 6) * local + (isMobile ? 0 : (mouseYNorm - 0.5) * -10 * local);
      el.style.opacity = local.toFixed(3);
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${(0.25 + 0.75 * local).toFixed(3)})`;
      el.classList.toggle('interactive', local > 0.55);
    });
  }

  /* ==================== LIGHTBOX PHOTO ==================== */
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCap');
  let lbItems = [], lbIndex = 0;

  function openLightbox(items, startIdx) {
    if (!items || !items.length) return;
    lbItems = items;
    lbIndex = Math.max(0, Math.min(items.length - 1, startIdx || 0));
    renderLightbox();
    lightbox.classList.add('open');
  }
  function renderLightbox() {
    const it = lbItems[lbIndex];
    if (!it) return;
    lbImg.src = it.src;
    lbImg.alt = it.title || '';
    const bits = [it.title, it.date, it.caption].filter(Boolean);
    lbCap.textContent = bits.join(' — ');
    document.getElementById('lbPrev').style.display = lbItems.length > 1 ? 'grid' : 'none';
    document.getElementById('lbNext').style.display = lbItems.length > 1 ? 'grid' : 'none';
  }
  document.getElementById('lbClose').addEventListener('click', () => lightbox.classList.remove('open'));
  document.getElementById('lbPrev').addEventListener('click', () => { lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length; renderLightbox(); });
  document.getElementById('lbNext').addEventListener('click', () => { lbIndex = (lbIndex + 1) % lbItems.length; renderLightbox(); });
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('open'); });

  /* ==================== MODALES (AVEC TV, GALERIE, SKILLS & AUTRES) ==================== */
  function openDetail(d) {
    document.getElementById('detailEyebrow').textContent = d.eyebrow || '';
    document.getElementById('detailTitle').textContent = d.title || '';
    document.getElementById('detailSub').textContent = d.sub || '';
    document.getElementById('detailDesc').textContent = d.desc || '';

    const listEl = document.getElementById('detailList');
    if (d.showLanguages) {
      listEl.innerHTML = (siteData.languages || []).map((l) => `<li><strong>${esc(l.name)}</strong> : ${esc(l.level)}</li>`).join('');
    } else {
      listEl.innerHTML = (d.bullets || []).map((b) => `<li>${esc(b)}</li>`).join('');
    }

    // Passages TV (bouton Canon 600D)
    const tvEl = document.getElementById('detailTvList');
    if (d.showTvPassages) {
      const tvs = siteData.tvPassages || [];
      tvEl.innerHTML = tvs.length
        ? tvs.map((t) => `
          <div class="tv-item">
            <strong>📺 ${esc(t.title)}</strong>
            <span class="tv-meta">${esc(t.media)}${t.date ? ` · ${esc(t.date)}` : ''}</span>
            ${t.desc ? `<p>${esc(t.desc)}</p>` : ''}
            ${t.url ? `<a href="${esc(SD.sanitizeUrl(t.url))}" target="_blank" rel="noopener noreferrer">Voir le passage / article ↗</a>` : ''}
          </div>
        `).join('')
        : `<div class="tv-item"><p>Ajoutez vos passages TV dans le Studio Admin.</p></div>`;
    } else {
      tvEl.innerHTML = '';
    }

    // Compétences / Skills & Autres
    const skillsEl = document.getElementById('detailSkills');
    if (d.showSkills) {
      const list = d.showSkills === 'ALL'
        ? (siteData.skills || [])
        : (siteData.skills || []).filter((s) => s.category === d.showSkills);
      let html = list.map((s) => `
        <div class="skill-row">
          <div class="skill-row-head"><strong>${esc(s.name)}</strong><span>${esc(s.category)} · ${Number(s.level) || 80}%</span></div>
          <div class="skill-bar"><i style="width:${Math.max(10, Math.min(100, Number(s.level) || 80))}%"></i></div>
        </div>
      `).join('');
      if (d.showExtras && (siteData.extras || []).length) {
        html += siteData.extras.map((ex) => `
          <div class="tv-item">
            <strong>✦ ${esc(ex.title)}</strong>
            ${ex.sub ? `<span class="tv-meta">${esc(ex.sub)}</span>` : ''}
            ${ex.desc ? `<p>${esc(ex.desc)}</p>` : ''}
            ${ex.url ? `<a href="${esc(SD.sanitizeUrl(ex.url))}" target="_blank" rel="noopener noreferrer">Ouvrir ↗</a>` : ''}
          </div>
        `).join('');
      }
      skillsEl.innerHTML = html;
    } else {
      skillsEl.innerHTML = '';
    }

    // Petite galerie photo (pour TOUS les boutons Astro/Photo et autres sections ayant une galerie)
    const galWrap = document.getElementById('detailGalleryWrap');
    if (d.galleryCat) {
      const photos = (siteData.galleries && Array.isArray(siteData.galleries[d.galleryCat])) ? siteData.galleries[d.galleryCat] : [];
      const adminUrl = `admin.html?tab=galleries&cat=${encodeURIComponent(d.galleryCat)}`;
      const headHtml = `<div class="detail-gallery-head"><span>${esc(d.galleryLabel || 'Petite galerie')}</span><a href="${adminUrl}">+ Ajouter photos ↗</a></div>`;
      if (photos.length) {
        galWrap.innerHTML = `${headHtml}<div class="detail-gallery">${photos.map((p, i) => {
          const rawFallback = String(p.src || '').startsWith('./assets/photos/')
            ? `https://raw.githubusercontent.com/${SD.GH_REPO}/${SD.GH_BRANCH}/${p.src.slice(2)}`
            : '';
          return `
          <button type="button" class="dg-tile" data-lb-idx="${i}" aria-label="${esc(p.title)}">
            <img src="${esc(p.src)}"${rawFallback ? ` onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${esc(rawFallback)}';}"` : ''} alt="${esc(p.title)}" loading="lazy" />
            <span>${esc(p.title)}</span>
          </button>`;
        }).join('')}</div>`;
        galWrap.querySelectorAll('[data-lb-idx]').forEach((btn) => {
          btn.addEventListener('click', () => openLightbox(photos, Number(btn.dataset.lbIdx)));
        });
      } else {
        // 3 emplacements élégants prêts à accueillir les photos de Ramzi via Studio Admin
        const placeholders = d.galleryCat === 'tv'
          ? ['Tournage TV', 'Interview', 'Coulisses']
          : d.galleryCat === 'moon'
            ? ['Pleine Lune', 'Croissant', 'Ciel étoilé']
            : d.galleryCat === 'landscape'
              ? ['Kabylie', 'Coucher de soleil', 'Bivouac']
              : ['Portrait', 'Atelier', 'Événement'];
        galWrap.innerHTML = `${headHtml}<div class="detail-gallery">${placeholders.map((lbl) => `
          <a href="${adminUrl}" class="dg-empty-slot" title="Ajouter une photo dans ${esc(lbl)}">
            <b>＋</b>
            <small>${esc(lbl)}<br/>Ajouter</small>
          </a>
        `).join('')}</div>`;
      }
    } else {
      galWrap.innerHTML = '';
    }

    // Liens externes
    const linksEl = document.getElementById('detailLinks');
    const url = d.linkKey ? contacts[d.linkKey] : (d.link && d.link.url);
    const label = d.linkLabel || (d.link && d.link.label);
    linksEl.innerHTML = url
      ? `<a href="${esc(SD.sanitizeUrl(url))}" target="_blank" rel="noopener noreferrer">${esc(label || 'Ouvrir ↗')}</a>`
      : '';

    detailBackdrop.classList.add('open');
  }
  document.getElementById('btnCloseDetail').addEventListener('click', () => detailBackdrop.classList.remove('open'));
  detailBackdrop.addEventListener('click', (e) => { if (e.target === detailBackdrop) detailBackdrop.classList.remove('open'); });

  let adminUnlocked = false;
  async function requestAdminEdit() {
    if (!adminUnlocked) {
      const entered = window.prompt('Accès propriétaire — Entrez votre code PIN :');
      if (entered === null) return;
      if ((await SD.sha256Hex(entered.trim())) !== ADMIN_PIN_HASH) { showToast('⛔ Accès refusé'); return; }
      adminUnlocked = true;
      sessionStorage.setItem('cv_admin_unlocked', '1');
    }
    Object.keys(DEFAULT_CONTACTS).forEach((k) => { if (contactsForm.elements[k]) contactsForm.elements[k].value = contacts[k] || ''; });
    editBackdrop.classList.add('open');
  }
  document.getElementById('btnCloseEdit').addEventListener('click', () => editBackdrop.classList.remove('open'));
  editBackdrop.addEventListener('click', (e) => { if (e.target === editBackdrop) editBackdrop.classList.remove('open'); });
  const btnCopyConfig = document.getElementById('btnCopyConfig');
  if (btnCopyConfig) btnCopyConfig.addEventListener('click', () => copyText(`const DEFAULT_SITE_DATA = ${JSON.stringify(siteData, null, 2)};`, 'Config GitHub copiée'));

  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'e') { e.preventDefault(); requestAdminEdit(); }
    if (e.key === 'Escape') {
      lightbox.classList.remove('open');
      detailBackdrop.classList.remove('open');
      editBackdrop.classList.remove('open');
    }
    if (lightbox.classList.contains('open')) {
      if (e.key === 'ArrowLeft') { lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length; renderLightbox(); }
      if (e.key === 'ArrowRight') { lbIndex = (lbIndex + 1) % lbItems.length; renderLightbox(); }
    }
  });
  if (new URLSearchParams(window.location.search).get('admin') === '1') setTimeout(requestAdminEdit, 450);

  contactsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    for (const [k, v] of new FormData(e.target).entries()) siteData.contacts[k] = String(v).trim();
    contacts = siteData.contacts;
    SD.saveSiteData(siteData);
    renderHoloContacts();
    editBackdrop.classList.remove('open');
    showToast('✓ Coordonnées mises à jour !');
  });
  document.getElementById('btnResetContacts').addEventListener('click', () => {
    siteData.contacts = { ...DEFAULT_CONTACTS };
    contacts = siteData.contacts;
    SD.saveSiteData(siteData);
    renderHoloContacts();
    requestAdminEdit();
    showToast('Coordonnées réinitialisées');
  });

  // Rafraîchit automatiquement depuis GitHub/Vercel (data/site-data.json) pour que PC, téléphone et visiteurs voient les mêmes photos/skills !
  async function syncRemoteData() {
    if (!SD || typeof SD.fetchRemoteSiteData !== 'function') return;
    const res = await SD.fetchRemoteSiteData();
    if (res && res.ok && res.data) {
      siteData = res.data;
      contacts = siteData.contacts;
      renderHoloContacts();
    }
  }
  syncRemoteData();

  window.addEventListener('storage', (e) => {
    if (e.key === SD.STORAGE_KEY) {
      siteData = SD.loadSiteData();
      contacts = siteData.contacts;
      renderHoloContacts();
    }
  });
  window.addEventListener('pageshow', () => {
    siteData = SD.loadSiteData();
    contacts = siteData.contacts;
    renderHoloContacts();
    syncRemoteData();
  });

  document.addEventListener('click', (e) => {
    const jump = e.target.closest('[data-jump]');
    if (!jump) return;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({ top: maxScroll * parseFloat(jump.dataset.jump), behavior: 'smooth' });
  });

  /* ==================== SOURIS & GSAP ScrollTrigger ==================== */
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
    const isMob = window.innerWidth <= 820;
    if (window.gsap && window.ScrollTrigger) {
      gsapActive = true;
      window.gsap.registerPlugin(window.ScrollTrigger);
      window.ScrollTrigger.create({
        trigger: '#scrollTrack', start: 'top top', end: 'bottom bottom', scrub: isMob ? 0.2 : 0.45,
        onUpdate: (self) => { targetProgress = clamp01(self.progress); }
      });
      window.addEventListener('resize', () => {
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      }, { passive: true });
    } else {
      window.addEventListener('scroll', () => { targetProgress = readNativeProgress(); }, { passive: true });
    }
    targetProgress = readNativeProgress(); smoothProgress = targetProgress;
  }

  function updateHUD(p, atTop) {
    scrollMeterFill.style.width = `${(p * 100).toFixed(1)}%`;
    scrollHint.classList.toggle('fade', !atTop);
    let ch = 0, label = 'Accueil';
    if (atTop)                   { ch = 0; label = headReady ? 'Regard · Souris' : 'Accueil'; }
    else if (p < T.CONTACTS_END) { ch = 1; label = 'Contacts'; }
    else if (p < T.HALF)         { ch = 2; label = 'TV · Astro / Photo'; }
    else if (p < T.MILITARY_END) { ch = 3; label = 'Militaire'; }
    else if (p < T.ELECTRO_END)  { ch = 4; label = 'Électroméca'; }
    else if (p < T.TRAINER_END)  { ch = 5; label = 'Formateur'; }
    else                         { ch = 6; label = '3ème Prix · QR'; }
    phaseLabel.textContent = label;
    navPills.forEach((b, i) => b.classList.toggle('active', i === ch));
    cDots.forEach((d, i) => d.classList.toggle('active', i === ch));
    closingCard.classList.toggle('visible', !atTop && p >= (window.innerWidth <= 820 ? 0.94 : T.CLOSING_START));
  }

  /* ==================== BOUCLE rAF ==================== */
  function tick(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    const timeSec = now * 0.001;
    lastTime = now;
    if (flashCooldown > 0) flashCooldown -= dt;

    const isMobile = window.innerWidth <= 820;
    if (!gsapActive) targetProgress = readNativeProgress();
    smoothMouseX += (targetMouseX - smoothMouseX) * (1 - Math.exp(-9 * dt));
    smoothProgress += (targetProgress - smoothProgress) * (1 - Math.exp(-(isMobile ? 16 : 10) * dt));
    if (Math.abs(targetProgress - smoothProgress) < 0.00015) smoothProgress = targetProgress;

    const atTop = window.scrollY <= 20;
    const p = smoothProgress;

    if (atTop) {
      if (headReady && !headMissing && videoHead.readyState >= 2) {
        videoHead.style.opacity = '1'; videoBureau.style.opacity = '0'; videoPorte.style.opacity = '0';
        setVideoTime(videoHead, headReady, smoothMouseX * videoHead.duration);
      } else {
        videoHead.style.opacity = '0'; videoBureau.style.opacity = '1'; videoPorte.style.opacity = '0';
        setVideoTime(videoBureau, bureauReady, 0);
      }
    } else if (p < T.HALF) {
      videoHead.style.opacity = '0'; videoBureau.style.opacity = '1'; videoPorte.style.opacity = '0';
      setVideoTime(videoBureau, bureauReady, clamp01(p / T.HALF) * (videoBureau.duration || 10));
      // Sur mobile : ne jamais décoder la vidéo inactive en parallèle (évite les blocages !)
      if (!isMobile && porteReady && videoPorte.currentTime > 0.05) setVideoTime(videoPorte, porteReady, 0);
      if (bureauReady) {
        if (lastBureauTime < 6.45 && videoBureau.currentTime >= 6.45 && flashCooldown <= 0) {
          triggerShutterFlash(); flashCooldown = 1.6;
        }
        lastBureauTime = videoBureau.currentTime;
      }
    } else {
      videoHead.style.opacity = '0'; videoBureau.style.opacity = '0'; videoPorte.style.opacity = '1';
      setVideoTime(videoPorte, porteReady, clamp01((p - T.HALF) / T.HALF) * (videoPorte.duration || 10));
      if (!isMobile && bureauReady && videoBureau.duration && Math.abs(videoBureau.currentTime - videoBureau.duration) > 0.15) {
        setVideoTime(videoBureau, bureauReady, videoBureau.duration - 0.02);
      }
    }

    if (heroOverlay) {
      heroOverlay.style.opacity = atTop ? '1' : '0';
      heroOverlay.style.transform = atTop ? 'translate(-50%, 0)' : 'translate(-50%, 16px)';
      heroOverlay.style.visibility = atTop ? 'visible' : 'hidden';
      heroOverlay.style.pointerEvents = 'none';
      const pw = heroOverlay.querySelector('.hero-plaque-wrap');
      if (pw) pw.style.pointerEvents = atTop ? 'auto' : 'none';
    }
    const apexGroup = document.getElementById('apex3dGroup');
    if (apexGroup) {
      apexGroup.style.opacity = atTop ? '1' : '0';
      apexGroup.style.visibility = atTop ? 'visible' : 'hidden';
      apexGroup.querySelectorAll('a').forEach((a) => { a.style.pointerEvents = atTop ? 'auto' : 'none'; });
    }

    const bt = bureauReady ? videoBureau.currentTime : 0;
    const pt = porteReady ? videoPorte.currentTime : 0;

    // Contacts autour du téléphone levé (1.15s -> 3.35s)
    let phoneTarget = 0;
    if (!atTop && p < T.HALF && bt >= 1.15 && bt <= 3.35) {
      if (bt < 1.65) phoneTarget = smoothstep((bt - 1.15) / 0.50);
      else if (bt <= 2.90) phoneTarget = 1;
      else phoneTarget = 1 - smoothstep((bt - 2.90) / 0.45);
    }
    smoothPhoneShow += (phoneTarget - smoothPhoneShow) * (1 - Math.exp(-(isMobile ? 16 : 12) * dt));
    if (smoothPhoneShow < 0.004) smoothPhoneShow = 0;
    updateScatteredContacts(smoothPhoneShow, timeSec);

    updateOrbitIcons(dt, timeSec, atTop, p, bt, pt);
    updateHUD(p, atTop);
    requestAnimationFrame(tick);
  }

  buildOrbitIcons();
  renderHoloContacts();
  initScrollTrigger();
  requestAnimationFrame(tick);
})();
