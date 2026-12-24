/* ==========================================================================
   CHIKHI Ramzi — v38 : Icônes 3D Or & Obsidienne en Orbite autour de chaque Objet
   - Téléphone levé    : QR Code 3D + 12 contacts éparpillés autour du téléphone
   - Canon 600D levé   : Caméra, Lune, Paysage, Studio, Trophée gravitent autour
   - Casquette mil.    : Casquette militaire 3D gravite autour
   - Combinaison bleue : Moteur, Armoire élec., Usine, Oscilloscope, Diplôme
   - Blouse blanche    : Soroban, Robotique, Astronomie, Trophée
   - Fin / Profil      : Oscilloscope, Diplôme, QR vCard + carte QR scannable
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'chikhi_ramzi_cv3d_contacts_v3';

  const T = {
    CONTACTS_END: 0.20,
    HALF: 0.50,
    MILITARY_END: 0.64,
    ELECTRO_END: 0.765,
    TRAINER_END: 0.94,
    CLOSING_START: 0.94
  };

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

  /* Toutes les icônes 3D or & obsidienne en orbite autour de l'objet correspondant dans la vidéo */
  const ORBIT_ICONS = [
    /* -------- 1. TÉLÉPHONE LEVÉ (video-bureau 1.15s -> 3.35s) -------- */
    {
      id: 'orb-phone-qr',
      video: 'bureau',
      tStart: 1.15, tPeakIn: 1.60, tPeakOut: 2.95, tEnd: 3.35,
      anchor: [0.64, 0.37],
      angle: -108, rx: 0.14, ry: 0.24, speed: 0.22, size: 108,
      img: 'assets/icons/contacts-qr.webp',
      label: 'Enregistrer Contact',
      sub: 'Télécharger .vcf',
      action: 'vcard'
    },

    /* -------- 2. APPAREIL PHOTO CANON 600D (video-bureau 4.9s -> 8.3s) -------- */
    {
      id: 'orb-photo-cam',
      video: 'bureau',
      tStart: 4.95, tPeakIn: 5.55, tPeakOut: 7.65, tEnd: 8.25,
      anchor: [0.43, 0.43],
      angle: -145, rx: 0.19, ry: 0.25, speed: 0.16, size: 112,
      img: 'assets/icons/photo-camera.webp',
      label: 'Canon 600D',
      sub: '@art__stronomie ↗',
      hrefKey: 'gallery'
    },
    {
      id: 'orb-photo-moon',
      video: 'bureau',
      tStart: 5.05, tPeakIn: 5.65, tPeakOut: 7.65, tEnd: 8.25,
      anchor: [0.43, 0.43],
      angle: -40, rx: 0.23, ry: 0.28, speed: 0.16, size: 110,
      img: 'assets/icons/astro-moon.webp',
      label: 'Photos de Lune',
      sub: '@art__stronomie ↗',
      hrefKey: 'instagram'
    },
    {
      id: 'orb-photo-land',
      video: 'bureau',
      tStart: 5.10, tPeakIn: 5.70, tPeakOut: 7.65, tEnd: 8.25,
      anchor: [0.43, 0.43],
      angle: 170, rx: 0.20, ry: 0.24, speed: 0.16, size: 102,
      img: 'assets/icons/photo-landscape.webp',
      label: 'Belles prises',
      sub: 'Paysages & Nuits',
      detail: {
        eyebrow: 'Astrophotographie & Paysages',
        title: 'Mes belles prises (@art__stronomie)',
        sub: 'Canon 600D · Observations & Sorties nature',
        desc: 'Captures lunaires, ciel nocturne, paysages de Kabylie et reportages scientifiques.',
        bullets: [
          'Astrophotographie lunaire & planétaire au Canon 600D',
          'Nuits des étoiles & sorties d’observation LWASTJ',
          'Galerie complète disponible sur Instagram @art__stronomie'
        ],
        link: { label: 'Ouvrir @art__stronomie ↗', url: 'https://www.instagram.com/art__stronomie/' }
      }
    },
    {
      id: 'orb-photo-studio',
      video: 'bureau',
      tStart: 5.15, tPeakIn: 5.75, tPeakOut: 7.65, tEnd: 8.25,
      anchor: [0.43, 0.43],
      angle: 120, rx: 0.19, ry: 0.25, speed: 0.16, size: 96,
      img: 'assets/icons/photo-studio.webp',
      label: 'Studio & Portrait',
      sub: 'Prise de vue',
      detail: {
        eyebrow: 'Photographie',
        title: 'Prise de vue Studio & Événements',
        sub: 'Canon 600D · Lumière & Cadrage',
        desc: 'Couverture photo d’ateliers scientifiques, compétitions et portraits.',
        bullets: [
          'Prises de vue en studio & lumière contrôlée',
          'Couverture du 1er Festival Africain d’Astronomie (Août 2022)',
          'Montage et mise en valeur visuelle'
        ],
        link: { label: 'Voir la galerie Instagram ↗', url: 'https://www.instagram.com/art__stronomie/' }
      }
    },
    {
      id: 'orb-photo-trophy',
      video: 'bureau',
      tStart: 5.20, tPeakIn: 5.80, tPeakOut: 7.65, tEnd: 8.25,
      anchor: [0.43, 0.43],
      angle: 28, rx: 0.21, ry: 0.24, speed: 0.16, size: 102,
      img: 'assets/icons/award-trophy.webp',
      label: '3ème Prix 2024',
      sub: 'El Moudjahid 2022',
      detail: {
        eyebrow: 'Distinction & Presse',
        title: '3ème Prix Olympiade d’Astronomie 2024',
        sub: 'Mostaganem · LWASTJ Tizi-Ouzou',
        desc: 'Récompense nationale en astronomie et couverture presse lors du 1er Festival Africain d’Astronomie.',
        bullets: [
          '3ème Prix « Olympiade Nationale d’Astronomie » 2024 à Mostaganem',
          'Organisation du 1er Festival Africain d’Astronomie (Août 2022)',
          'First National Meeting of Young Amateur Astronomers'
        ],
        link: {
          label: 'Lire l’article El Moudjahid (2022) →',
          url: 'https://www.elmoudjahid.dz/fr/societe/1er-festival-de-l-astronomie-tizi-ouzou-voyage-intergalactique-pour-des-enfants-sahraouis-186562'
        }
      }
    },

    /* -------- 3. CASQUETTE MILITAIRE (video-portemanteau 0.55s -> 2.75s) -------- */
    {
      id: 'orb-mil-cap',
      video: 'porte',
      tStart: 0.55, tPeakIn: 1.05, tPeakOut: 2.35, tEnd: 2.80,
      anchor: [0.58, 0.34],
      angle: -165, rx: 0.17, ry: 0.20, speed: 0.18, size: 122,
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
        ]
      }
    },

    /* -------- 4. COMBINAISON BLEUE D'ÉLECTROMÉCANICIEN (video-portemanteau 2.95s -> 5.20s) -------- */
    {
      id: 'orb-el-motor',
      video: 'porte',
      tStart: 2.95, tPeakIn: 3.40, tPeakOut: 4.80, tEnd: 5.25,
      anchor: [0.64, 0.50],
      angle: -155, rx: 0.21, ry: 0.25, speed: 0.15, size: 108,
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
        ]
      }
    },
    {
      id: 'orb-el-cabinet',
      video: 'porte',
      tStart: 3.00, tPeakIn: 3.45, tPeakOut: 4.80, tEnd: 5.25,
      anchor: [0.64, 0.50],
      angle: -30, rx: 0.20, ry: 0.25, speed: 0.15, size: 106,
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
        ]
      }
    },
    {
      id: 'orb-el-factory',
      video: 'porte',
      tStart: 3.05, tPeakIn: 3.50, tPeakOut: 4.80, tEnd: 5.25,
      anchor: [0.64, 0.50],
      angle: 170, rx: 0.22, ry: 0.25, speed: 0.15, size: 102,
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
        ]
      }
    },
    {
      id: 'orb-el-oscillo',
      video: 'porte',
      tStart: 3.10, tPeakIn: 3.55, tPeakOut: 4.80, tEnd: 5.25,
      anchor: [0.64, 0.50],
      angle: 118, rx: 0.21, ry: 0.26, speed: 0.15, size: 100,
      img: 'assets/icons/skills-oscillo.webp',
      label: 'CAO & Arduino',
      sub: 'SolidWorks · Élec.',
      detail: {
        eyebrow: 'Compétences Techniques',
        title: 'Ingénierie, CAO & Électronique',
        sub: 'Outils & Technologies maîtrisés',
        desc: 'Maîtrise complète de la chaîne conception → simulation → prototypage.',
        bullets: [
          'SolidWorks 3D & CAO',
          'Arduino & simulation électrique',
          'Outillage électrique & prototypage rapide',
          'Éco-conception, bureautique & optimisation des coûts'
        ]
      }
    },
    {
      id: 'orb-el-diploma',
      video: 'porte',
      tStart: 3.15, tPeakIn: 3.60, tPeakOut: 4.80, tEnd: 5.25,
      anchor: [0.64, 0.50],
      angle: 35, rx: 0.20, ry: 0.25, speed: 0.15, size: 100,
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
      anchor: [0.71, 0.49],
      angle: -158, rx: 0.22, ry: 0.25, speed: 0.15, size: 112,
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
        ]
      }
    },
    {
      id: 'orb-tr-robotics',
      video: 'porte',
      tStart: 5.65, tPeakIn: 6.15, tPeakOut: 8.15, tEnd: 8.65,
      anchor: [0.71, 0.49],
      angle: 170, rx: 0.23, ry: 0.25, speed: 0.15, size: 110,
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
        ]
      }
    },
    {
      id: 'orb-tr-astro',
      video: 'porte',
      tStart: 5.75, tPeakIn: 6.25, tPeakOut: 8.15, tEnd: 8.65,
      anchor: [0.71, 0.49],
      angle: 118, rx: 0.20, ry: 0.26, speed: 0.15, size: 108,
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
        link: { label: 'Portail LWASTJ 15 ↗', url: 'https://lwastj15.vercel.app/' }
      }
    },
    {
      id: 'orb-tr-award',
      video: 'porte',
      tStart: 5.80, tPeakIn: 6.30, tPeakOut: 8.15, tEnd: 8.65,
      anchor: [0.71, 0.49],
      angle: -70, rx: 0.18, ry: 0.24, speed: 0.15, size: 96,
      img: 'assets/icons/award-trophy.webp',
      label: '3ème Prix 2024',
      sub: 'El Moudjahid 2022',
      detail: {
        eyebrow: 'Distinctions & Presse',
        title: 'Prix & Reconnaissances',
        sub: 'Olympiade Nationale d’Astronomie 2024',
        desc: 'Reconnaissance nationale de l’engagement scientifique et pédagogique.',
        bullets: [
          '3ème Prix « Olympiade Nationale d’Astronomie » 2024 à Mostaganem',
          'Organisation du 1er Festival Africain d’Astronomie (Août 2022)'
        ],
        link: {
          label: 'Lire l’article El Moudjahid (2022) →',
          url: 'https://www.elmoudjahid.dz/fr/societe/1er-festival-de-l-astronomie-tizi-ouzou-voyage-intergalactique-pour-des-enfants-sahraouis-186562'
        }
      }
    },

    /* -------- 6. PROFIL & FIN (video-portemanteau 8.95s -> 10.0s) -------- */
    {
      id: 'orb-end-langs',
      video: 'porte',
      tStart: 8.95, tPeakIn: 9.35, tPeakOut: 10.5, tEnd: 11.0,
      anchor: [0.22, 0.46],
      angle: -90, rx: 0.08, ry: 0.16, speed: 0.12, size: 106,
      img: 'assets/icons/edu-diploma.webp',
      label: '4 Langues',
      sub: 'Kabyle · Fr · Ar · En',
      detail: {
        eyebrow: 'Profil · Langues & Savoir-être',
        title: '4 Langues & Atouts Humains',
        sub: 'Communication multiculturelle & pédagogie',
        desc: 'Kabyle (maternelle), Français (avancé), Arabe (avancée), Anglais (intermédiaire).',
        bullets: [
          'Kabyle : Maternelle',
          'Français : Avancé',
          'Arabe : Avancée',
          'Anglais : Intermédiaire',
          'Atouts : Travail d’équipe, Créativité & innovation, Initiative recherche, Pédagogie'
        ]
      }
    },
    {
      id: 'orb-end-skills',
      video: 'porte',
      tStart: 9.00, tPeakIn: 9.40, tPeakOut: 10.5, tEnd: 11.0,
      anchor: [0.22, 0.46],
      angle: 80, rx: 0.08, ry: 0.16, speed: 0.12, size: 104,
      img: 'assets/icons/skills-oscillo.webp',
      label: 'Skills & Passions',
      sub: 'SolidWorks · Arduino',
      detail: {
        eyebrow: 'Profil complet',
        title: 'Compétences & Centres d’intérêt',
        sub: 'Technique & Passions',
        desc: 'Alliance de l’ingénierie technique, de la vulgarisation et des passions de terrain.',
        bullets: [
          'Techniques : SolidWorks 3D, Arduino, Simulation élec., Outillage élec., Prototypage rapide, Éco-conception, Bureautique, Optimisation coûts',
          'Passions : Aéromodélisme, Astronomie, Robotique, Automobile, Randonnées & Bivouac, Musique, Football, Associatif'
        ]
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

  /* ==================== 3 BALISES <video> HD ==================== */
  const videoHead = document.getElementById('video-head');
  const videoBureau = document.getElementById('video-bureau');
  const videoPorte = document.getElementById('video-portemanteau');
  [videoHead, videoBureau, videoPorte].forEach((v) => { if (v) try { v.pause(); } catch (_) {} });

  let headReady = false, headMissing = false, bureauReady = false, porteReady = false;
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
    if (video.seeking) { pendingTime.set(video, clamped); return; }
    try { video.currentTime = clamped; } catch (_) {}
  }

  /* DOM UI */
  const heroOverlay = document.getElementById('heroOverlay');
  const heroInner = heroOverlay.querySelector('.hero-inner');
  const moonPortal = document.getElementById('moonPortal');
  const cameraHotspot = document.getElementById('cameraHotspot');
  const shutterFlash = document.getElementById('shutterFlash');
  const orbitSpace = document.getElementById('orbitSpace');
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
  let orbitNodes = [];
  let chipNodes = [];

  let targetMouseX = 0.5, smoothMouseX = 0.5, mouseYNorm = 0.5;
  let targetProgress = 0, smoothProgress = 0, smoothPhoneShow = 0;
  let lastBureauTime = 0, flashCooldown = 0, lastTime = performance.now();

  /* ==================== HELPERS ==================== */
  function loadContacts() {
    try { const r = localStorage.getItem(STORAGE_KEY); if (r) return { ...DEFAULT_CONTACTS, ...JSON.parse(r) }; } catch (_) {}
    return { ...DEFAULT_CONTACTS };
  }
  function saveContacts() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts)); } catch (_) {} }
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

  function triggerShutterFlash() {
    if (!shutterFlash) return;
    shutterFlash.classList.remove('fire');
    void shutterFlash.offsetWidth;
    shutterFlash.classList.add('fire');
  }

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

      node.smoothVis += (target - node.smoothVis) * (1 - Math.exp(-10 * dt));
      const vis = node.smoothVis;

      if (vis <= 0.015) {
        if (el.style.opacity !== '0') {
          el.style.opacity = '0';
          el.classList.remove('interactive');
        }
        return;
      }

      const anchorPt = videoPointToViewport(cfg.anchor[0], cfg.anchor[1]);
      // Vrai mouvement orbital lent et naturel autour de l'objet tenu !
      const angleDeg = cfg.angle + Math.sin(timeSec * cfg.speed * 2.2 + idx) * 10;
      const rad = (angleDeg * Math.PI) / 180;
      const rx = isMobile ? Math.min(w * 0.34, 150) : Math.min(w * cfg.rx, 290);
      const ry = isMobile ? Math.min(h * 0.22, 145) : Math.min(h * cfg.ry, 210);

      let tx = anchorPt.px + Math.cos(rad) * rx;
      let ty = anchorPt.py + Math.sin(rad) * ry;
      if (isMobile) {
        // Sur mobile, garde les icônes autour de la moitié basse dégagée du visage
        ty = Math.max(h * 0.50, Math.min(h - 92, ty));
        el.style.setProperty('--sz', '72px');
      } else {
        el.style.setProperty('--sz', `${cfg.size || 104}px`);
      }
      tx = Math.max(66, Math.min(w - 66, tx));
      ty = Math.max(92, Math.min(h - 86, ty));

      const bobX = Math.sin(timeSec * 1.5 + idx * 1.2) * 5 * vis;
      const bobY = Math.cos(timeSec * 1.8 + idx * 0.9) * 6 * vis;
      const parX = (smoothMouseX - 0.5) * -16 * vis;
      const parY = (mouseYNorm - 0.5) * -10 * vis;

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
      { key: 'instagram', label: 'Instagram', value: '@art__stronomie', href: contacts.instagram, color: 'linear-gradient(135deg,#f58529,#dd2a7b,#8134af)', angle: -52, r: 1.05 },
      { key: 'linkedin',  label: 'LinkedIn',  value: 'ramzi-chikhi',    href: contacts.linkedin,  color: 'linear-gradient(135deg,#0A66C2,#004182)', angle: -22, r: 1.16 },
      { key: 'whatsapp',  label: 'WhatsApp',  value: contacts.phone,    href: `https://wa.me/${num1Digits}`, color: 'linear-gradient(135deg,#25D366,#128C7E)', angle: 8, r: 1.08 },
      { key: 'telegram',  label: 'Telegram',  value: contacts.phone,    href: `https://t.me/+${num1Digits}`, color: 'linear-gradient(135deg,#229ED9,#0088cc)', angle: 36, r: 1.16 },
      { key: 'facebook',  label: 'Facebook',  value: 'Ramzi Chikhi',    href: contacts.facebook,  color: 'linear-gradient(135deg,#1877F2,#0d4ea6)', angle: 66, r: 1.06 },
      { key: 'snapchat',  label: 'Snapchat',  value: 'Ramsey Rhm',      href: contacts.snapchat,  color: 'linear-gradient(135deg,#FFFC00,#e6c800); color:#1a1a1a', angle: 96, r: 1.04 },
      { key: 'email',     label: 'Email',     value: contacts.email,    href: `mailto:${contacts.email}`, color: 'linear-gradient(135deg,#ea580c,#c2410c)', angle: 168, r: 1.38 },
      { key: 'phone',     label: 'Tél 1',     value: contacts.phone,    href: `tel:${tel1}`,      color: 'linear-gradient(135deg,#16a34a,#059669)', angle: 192, r: 1.40 },
      { key: 'phone',     label: 'Tél 2',     value: contacts.phone2,   href: `tel:${tel2}`,      color: 'linear-gradient(135deg,#0d9488,#0f766e)', angle: 215, r: 1.32 },
      { key: 'press',     label: 'El Moudjahid', value: 'Article 2022', href: contacts.press1,    color: 'linear-gradient(135deg,#c6913d,#754d16)', angle: 146, r: 1.34 },
      { key: 'website',   label: 'UMMTO',     value: 'ummto.dz',        href: contacts.press2,    color: 'linear-gradient(135deg,#475569,#1e293b)', angle: 126, r: 1.24 },
      { key: 'press',     label: 'LWASTJ 15', value: 'lwastj15.vercel', href: contacts.press3,    color: 'linear-gradient(135deg,#0284c7,#1e3a8a)', angle: 235, r: 1.18 }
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
      window.QRCodeLib.toCanvas(qrCanvas, buildVCard(), { width: 200, margin: 1, errorCorrectionLevel: 'M', color: { dark: '#111827', light: '#fffdf7' } }, () => {});
    }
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

  function renderHoloContacts() {
    if (brandName) brandName.textContent = contacts.fullName || 'CHIKHI Ramzi';
    if (cameraHotspot) cameraHotspot.href = contacts.gallery || contacts.instagram || 'https://www.instagram.com/art__stronomie/';
    if (moonPortal) moonPortal.href = contacts.instagram || 'https://www.instagram.com/art__stronomie/';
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
    const baseRx = Math.min(w * 0.22, 260);
    const baseRy = Math.min(h * 0.26, 195);

    chipNodes.forEach(({ el, item, idx }) => {
      if (showAmount <= 0.01) {
        if (el.style.opacity !== '0') { el.style.opacity = '0'; el.classList.remove('interactive'); }
        return;
      }
      const delay = idx * 0.032;
      const local = smoothstep((showAmount - delay) / Math.max(0.32, 1 - chipNodes.length * 0.032));
      let tx, ty;
      if (isMobile) {
        const col = idx % 3, row = Math.floor(idx / 3);
        tx = w * (0.19 + col * 0.31);
        ty = h - 78 - (3 - row) * 44;
      } else {
        const rad = (item.angle * Math.PI) / 180;
        tx = Math.max(96, Math.min(w - 96, phone.px + Math.cos(rad) * baseRx * item.r));
        ty = Math.max(76, Math.min(h - 76, phone.py + Math.sin(rad) * baseRy * item.r));
      }
      const x = phone.px + (tx - phone.px) * local + Math.sin(timeSec * 1.4 + idx * 0.9) * 5 * local + (smoothMouseX - 0.5) * -16 * local;
      const y = phone.py + (ty - phone.py) * local + Math.cos(timeSec * 1.7 + idx * 1.1) * 6 * local + (mouseYNorm - 0.5) * -10 * local;
      el.style.opacity = local.toFixed(3);
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${(0.25 + 0.75 * local).toFixed(3)})`;
      el.classList.toggle('interactive', local > 0.55);
    });
  }

  /* ==================== MODALES ==================== */
  function openDetail(d) {
    document.getElementById('detailEyebrow').textContent = d.eyebrow || '';
    document.getElementById('detailTitle').textContent = d.title || '';
    document.getElementById('detailSub').textContent = d.sub || '';
    document.getElementById('detailDesc').textContent = d.desc || '';
    document.getElementById('detailList').innerHTML = (d.bullets || []).map((b) => `<li>${esc(b)}</li>`).join('');
    document.getElementById('detailLinks').innerHTML = d.link ? `<a href="${esc(d.link.url)}" target="_blank" rel="noopener noreferrer">${esc(d.link.label)}</a>` : '';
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
      if ((await sha256Hex(entered.trim())) !== ADMIN_PIN_HASH) { showToast('⛔ Accès refusé'); return; }
      adminUnlocked = true;
    }
    Object.keys(DEFAULT_CONTACTS).forEach((k) => { if (contactsForm.elements[k]) contactsForm.elements[k].value = contacts[k] || ''; });
    editBackdrop.classList.add('open');
  }
  document.getElementById('btnCloseEdit').addEventListener('click', () => editBackdrop.classList.remove('open'));
  editBackdrop.addEventListener('click', (e) => { if (e.target === editBackdrop) editBackdrop.classList.remove('open'); });
  const btnCopyConfig = document.getElementById('btnCopyConfig');
  if (btnCopyConfig) btnCopyConfig.addEventListener('click', () => copyText(`const DEFAULT_CONTACTS = ${JSON.stringify(contacts, null, 2)};`, 'Config GitHub copiée'));

  let brandClicks = 0, brandClickTimer = null;
  const hudBrand = document.querySelector('.hud-brand');
  if (hudBrand) hudBrand.addEventListener('click', (e) => {
    brandClicks++; clearTimeout(brandClickTimer);
    brandClickTimer = setTimeout(() => { brandClicks = 0; }, 650);
    if (brandClicks >= 3) { e.stopPropagation(); brandClicks = 0; requestAdminEdit(); }
  });
  if (cameraHotspot) cameraHotspot.addEventListener('click', () => { triggerShutterFlash(); showToast('📸 Ouverture de @art__stronomie…'); });
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'e') { e.preventDefault(); requestAdminEdit(); }
    if (e.key === 'Escape') { detailBackdrop.classList.remove('open'); editBackdrop.classList.remove('open'); }
  });
  if (new URLSearchParams(window.location.search).get('admin') === '1') setTimeout(requestAdminEdit, 450);

  contactsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    for (const [k, v] of new FormData(e.target).entries()) contacts[k] = String(v).trim();
    saveContacts(); renderHoloContacts(); editBackdrop.classList.remove('open');
    showToast('✓ Coordonnées mises à jour !');
  });
  document.getElementById('btnResetContacts').addEventListener('click', () => {
    contacts = { ...DEFAULT_CONTACTS }; saveContacts(); renderHoloContacts(); requestAdminEdit();
    showToast('Coordonnées réinitialisées');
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
    if (window.gsap && window.ScrollTrigger) {
      gsapActive = true;
      window.gsap.registerPlugin(window.ScrollTrigger);
      window.ScrollTrigger.create({
        trigger: '#scrollTrack', start: 'top top', end: 'bottom bottom', scrub: 0.5,
        onUpdate: (self) => { targetProgress = clamp01(self.progress); }
      });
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
    else if (p < T.HALF)         { ch = 2; label = 'Canon 600D · Lune'; }
    else if (p < T.MILITARY_END) { ch = 3; label = 'Militaire'; }
    else if (p < T.ELECTRO_END)  { ch = 4; label = 'Électroméca'; }
    else if (p < T.TRAINER_END)  { ch = 5; label = 'Formateur'; }
    else                         { ch = 6; label = 'Profil & QR'; }
    phaseLabel.textContent = label;
    navPills.forEach((b, i) => b.classList.toggle('active', i === ch));
    cDots.forEach((d, i) => d.classList.toggle('active', i === ch));
    closingCard.classList.toggle('visible', !atTop && p >= (window.innerWidth <= 820 ? 0.96 : T.CLOSING_START));
  }

  /* ==================== BOUCLE rAF ==================== */
  function tick(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    const timeSec = now * 0.001;
    lastTime = now;
    if (flashCooldown > 0) flashCooldown -= dt;

    if (!gsapActive) targetProgress = readNativeProgress();
    smoothMouseX += (targetMouseX - smoothMouseX) * (1 - Math.exp(-9 * dt));
    smoothProgress += (targetProgress - smoothProgress) * (1 - Math.exp(-10 * dt));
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
      if (porteReady && videoPorte.currentTime > 0.05) setVideoTime(videoPorte, porteReady, 0);
      if (bureauReady) {
        if (lastBureauTime < 6.45 && videoBureau.currentTime >= 6.45 && flashCooldown <= 0) {
          triggerShutterFlash(); flashCooldown = 1.6;
        }
        lastBureauTime = videoBureau.currentTime;
      }
    } else {
      videoHead.style.opacity = '0'; videoBureau.style.opacity = '0'; videoPorte.style.opacity = '1';
      setVideoTime(videoPorte, porteReady, clamp01((p - T.HALF) / T.HALF) * (videoPorte.duration || 10));
      if (bureauReady && videoBureau.duration && Math.abs(videoBureau.currentTime - videoBureau.duration) > 0.15) {
        setVideoTime(videoBureau, bureauReady, videoBureau.duration - 0.02);
      }
    }

    heroOverlay.style.opacity = atTop ? '1' : '0';
    heroOverlay.style.transform = atTop ? 'translate3d(0,0,0)' : 'translate3d(0,-14px,0)';
    heroOverlay.style.visibility = atTop ? 'visible' : 'hidden';
    if (heroInner) heroInner.style.pointerEvents = atTop ? 'auto' : 'none';

    const bt = bureauReady ? videoBureau.currentTime : 0;
    const pt = porteReady ? videoPorte.currentTime : 0;

    // Contacts autour du téléphone levé (1.15s -> 3.35s)
    let phoneTarget = 0;
    if (!atTop && p < T.HALF && bt >= 1.15 && bt <= 3.35) {
      if (bt < 1.65) phoneTarget = smoothstep((bt - 1.15) / 0.50);
      else if (bt <= 2.90) phoneTarget = 1;
      else phoneTarget = 1 - smoothstep((bt - 2.90) / 0.45);
    }
    smoothPhoneShow += (phoneTarget - smoothPhoneShow) * (1 - Math.exp(-12 * dt));
    if (smoothPhoneShow < 0.004) smoothPhoneShow = 0;
    updateScatteredContacts(smoothPhoneShow, timeSec);

    // Icônes 3D or & obsidienne en orbite autour de chaque objet tenu !
    updateOrbitIcons(dt, timeSec, atTop, p, bt, pt);

    // Hotspot Canon 600D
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
      moonPortal.style.transform = `translate3d(${((smoothMouseX - 0.5) * -10).toFixed(1)}px, ${((mouseYNorm - 0.5) * -6 + Math.sin(timeSec * 0.9) * 3).toFixed(1)}px, 0)`;
    }

    updateHUD(p, atTop);
    requestAnimationFrame(tick);
  }

  buildOrbitIcons();
  renderHoloContacts();
  initScrollTrigger();
  requestAnimationFrame(tick);
})();
