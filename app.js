/* ==========================================================================
   CHIKHI Ramzi — CV Portfolio 3D Éparpillé & Immersion WebGL
   240 images WebP 720×720 + Rotation 360° Souris/Doigt + Scroll 6 Chapitres
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'chikhi_ramzi_cv3d_contacts_v3';
  const TOTAL_FRAMES = 240;
  const ROT_COUNT = 125;
  const PHONE_START = 124;
  const PHONE_END = TOTAL_FRAMES - 1;
  const FRAME_SIZE = 720;

  /* Chronologie du scroll (0.0 -> 1.0)
     0.00..0.14 : Identité + 360° souris -> retour de face
     0.14..0.28 : Formation (range longue-vue)
     0.28..0.44 : Expérience, Stage & Associatif (sort le téléphone)
     0.44..0.67 : Téléphone affiché + Immersion WebGL & Coordonnées 100%
     0.67..0.79 : Range le téléphone en poche (séquence à l'envers)
     0.79..0.94 : Compétences techniques, Savoir-être, Langues & Intérêts (téléphone rangé !)
     0.94..1.00 : Carte signature finale */
  const P_RETURN_FRONT = 0.12;
  const P_PHONE_FWD    = 0.56;
  const P_PHONE_HOLD   = 0.68;
  const P_PHONE_BACK   = 0.80;

  const DEFAULT_CONTACTS = {
    fullName: 'CHIKHI Ramzi',
    phone: '+213 797 73 60 54', // Appel, WhatsApp & Telegram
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

  /* Données réelles du CV de Mr CHIKHI Ramzi, éparpillées en 3D autour du personnage */
  const CV_NODES = [
    /* -------- CHAPITRE 1 : IDENTITÉ & 360° (0.00 -> 0.16) -------- */
    {
      id: 'hero', chapter: 0, heroSculpt: true, start: -0.05, peakStart: 0.0, peakEnd: 0.10, end: 0.16,
      x: -0.31, y: -0.02, z: 46, ry: 14, rx: 0,
      html: `
        <span class="hero-kicker">✦ Électromécanicien · Master 2</span>
        <h2 class="hero-name-3d">
          <span class="name-last">Chikhi</span>
          <span class="name-first">Ramzi</span>
        </h2>
        <div class="hero-rule"></div>
        <p class="hero-lead">Ingénierie électromécanique, drones, robotique &amp; passion de l’astronomie.</p>
        <div class="cv-tags"><span>Drones</span><span>Robotique</span><span>Soroban</span><span>Astronomie</span></div>
      `
    },
    {
      id: 'pill-born', chapter: 0, pill: true, start: -0.05, peakStart: 0.0, peakEnd: 0.10, end: 0.16,
      x: 0.31, y: -0.24, z: 22, ry: -10,
      html: `<span>📍</span> Tizi-Ouzou · Azeffoune`
    },
    {
      id: 'pill-award', chapter: 0, pill: true, start: -0.05, peakStart: 0.0, peakEnd: 0.10, end: 0.16,
      x: 0.34, y: -0.04, z: 30, ry: -14,
      html: `<span>🏆</span> 3ème Prix Astronomie 2024`
    },
    {
      id: 'pill-scratch', chapter: 0, pill: true, start: -0.05, peakStart: 0.0, peakEnd: 0.10, end: 0.16,
      x: 0.31, y: 0.16, z: 24, ry: -10,
      html: `<span>🤖</span> 48 Formateurs Scratch`
    },

    /* -------- CHAPITRE 2 : FORMATION (0.12 -> 0.25) -------- */
    {
      id: 'edu-master', chapter: 1, start: 0.11, peakStart: 0.15, peakEnd: 0.21, end: 0.25,
      x: -0.34, y: -0.17, z: 40, ry: 13, w: '266px', dark: true,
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
      },
      html: `
        <span class="eyebrow">09/2022 – 11/2024</span>
        <h3>Master 2 Maintenance industrielle</h3>
        <div class="cv-meta">UMMTO · Tizi-Ouzou</div>
        <p>Conception &amp; réalisation de drones à voilure fixe, fiabilité, acoustique appliquée.</p>
        <span class="cv-more">Cliquer pour le détail →</span>
      `
    },
    {
      id: 'edu-soroban', chapter: 1, start: 0.12, peakStart: 0.16, peakEnd: 0.21, end: 0.25,
      x: 0.34, y: -0.16, z: 36, ry: -13, w: '266px',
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
      },
      html: `
        <span class="eyebrow">02/2023 – 06/2024</span>
        <h3>Formateur des formateurs, SOROBAN</h3>
        <div class="cv-meta">International Academy</div>
        <p>Animation, calcul mental, Rubik’s (3×3, 4×4, pyramidal, cylindre) &amp; fiches techniques.</p>
        <span class="cv-more">Cliquer pour le détail →</span>
      `
    },
    {
      id: 'edu-licence', chapter: 1, start: 0.12, peakStart: 0.16, peakEnd: 0.22, end: 0.26,
      x: -0.34, y: 0.18, z: 26, ry: 10, w: '256px',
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
      },
      html: `
        <span class="eyebrow">09/2018 – 07/2022</span>
        <h3>Licence Maintenance industrielle</h3>
        <div class="cv-meta">UMMTO · Tizi-Ouzou</div>
        <p>CAO, électronique, électrotechnique, ondes-vibration &amp; résistance des matériaux.</p>
        <span class="cv-more">Cliquer pour le détail →</span>
      `
    },
    {
      id: 'edu-bac', chapter: 1, start: 0.13, peakStart: 0.17, peakEnd: 0.22, end: 0.26,
      x: 0.33, y: 0.18, z: 20, ry: -10, w: '238px',
      html: `
        <span class="eyebrow">Juillet 2018</span>
        <h3>Baccalauréat Scientifique</h3>
        <div class="cv-meta">Lycée IBN MAATI</div>
        <p>Boukhalfa, Tizi-Ouzou.</p>
      `
    },

    /* -------- CHAPITRE 3 : EXPÉRIENCE (0.24 -> 0.36, s'efface juste avant le flip téléphone à frame_190) -------- */
    {
      id: 'exp-soroban', chapter: 2, start: 0.23, peakStart: 0.27, peakEnd: 0.33, end: 0.365,
      x: -0.35, y: -0.25, z: 36, ry: 12, w: '264px', dark: true,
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
      },
      html: `
        <span class="eyebrow">Déc 2023 – Actuel</span>
        <h3>Formateur Soroban</h3>
        <div class="cv-meta">EcoProgress · IDL · Eco’Phenix</div>
        <p>Enfants &amp; adultes, préparation aux olympiades de calcul mental et Rubik’s.</p>
        <span class="cv-more">Voir les missions →</span>
      `
    },
    {
      id: 'exp-robotique', chapter: 2, start: 0.24, peakStart: 0.28, peakEnd: 0.33, end: 0.365,
      x: 0.35, y: -0.25, z: 38, ry: -12, w: '260px',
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
      },
      html: `
        <span class="eyebrow">Sep 2023 – Actuel</span>
        <h3>Formateur Robotique</h3>
        <div class="cv-meta">LWASTJ Tizi-Ouzou</div>
        <p>Adolescents, animateurs juniors &amp; programmation électronique.</p>
        <span class="cv-more">Voir les missions →</span>
      `
    },
    {
      id: 'exp-scratch', chapter: 2, start: 0.24, peakStart: 0.28, peakEnd: 0.33, end: 0.365,
      x: -0.37, y: 0.01, z: 30, ry: 14, w: '256px',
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
      },
      html: `
        <span class="eyebrow">Oct 2024 – Jan 2025</span>
        <h3>Formateur Scratch · ODEJ</h3>
        <div class="cv-meta">48 Formateurs · Wilaya T-O</div>
        <p>Sessions interactives, TP en petits groupes &amp; suivi pédagogique.</p>
        <span class="cv-more">Voir les missions →</span>
      `
    },
    {
      id: 'exp-astro', chapter: 2, start: 0.24, peakStart: 0.28, peakEnd: 0.33, end: 0.365,
      x: 0.37, y: 0.01, z: 32, ry: -14, w: '264px', dark: true,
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
      },
      html: `
        <span class="eyebrow">2018 – Actuel · LWASTJ</span>
        <h3>Astronomie &amp; Science</h3>
        <p>Festival africain d’astronomie 2022, astrophotographie &amp; Nuits des étoiles.</p>
        <span class="award-badge">🏆 3ème Prix Olympiade 2024</span>
        <span class="cv-more" style="display:block">Voir + article presse →</span>
      `
    },
    {
      id: 'exp-seaal', chapter: 2, start: 0.25, peakStart: 0.29, peakEnd: 0.34, end: 0.37,
      x: -0.34, y: 0.27, z: 26, ry: 11, w: '258px',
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
      },
      html: `
        <span class="eyebrow">Mars – Avril 2022</span>
        <h3>Stage SEAAL · Taksebt</h3>
        <p>Moteurs asynchrones, armoires électriques, automates &amp; pompage haut débit.</p>
        <span class="cv-more">Voir le stage →</span>
      `
    },
    {
      id: 'exp-assoc', chapter: 2, start: 0.25, peakStart: 0.29, peakEnd: 0.34, end: 0.37,
      x: 0.34, y: 0.27, z: 24, ry: -11, w: '258px',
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
      },
      html: `
        <span class="eyebrow">2020 – Actuel</span>
        <h3>Mouvement Associatif</h3>
        <div class="cv-meta">Fondateur GeekTronic &amp; FASTJ</div>
        <p>Jeunes Astronomes Amateurs, LWASTJ &amp; Petits Débrouillards.</p>
        <span class="cv-more">Voir tout →</span>
      `
    },

    /* -------- CHAPITRE 5 (APRÈS CONTACTS & TÉLÉPHONE RANGÉ) : COMPÉTENCES, LANGUES & INTÉRÊTS (0.79 -> 0.94) -------- */
    {
      id: 'skills-tech', chapter: 4, start: 0.78, peakStart: 0.82, peakEnd: 0.90, end: 0.94,
      x: -0.35, y: -0.13, z: 38, ry: 13, w: '268px', dark: true,
      html: `
        <span class="eyebrow">Compétences Techniques</span>
        <h3>Ingénierie &amp; Prototypage</h3>
        <div class="cv-tags">
          <span>SolidWorks 3D</span><span>Arduino</span><span>Simulation élec.</span>
          <span>Outillage élec.</span><span>Prototypage rapide</span><span>Éco-conception</span>
          <span>Bureautique</span><span>Optimisation coûts</span>
        </div>
      `
    },
    {
      id: 'skills-soft', chapter: 4, start: 0.79, peakStart: 0.83, peakEnd: 0.90, end: 0.94,
      x: -0.34, y: 0.19, z: 26, ry: 10, w: '250px',
      html: `
        <span class="eyebrow">Savoir-être</span>
        <h3>Atouts humains</h3>
        <div class="cv-tags">
          <span>Travail d’équipe</span><span>Créativité &amp; innovation</span>
          <span>Initiative recherche</span><span>Pédagogie</span>
        </div>
      `
    },
    {
      id: 'skills-langs', chapter: 4, start: 0.79, peakStart: 0.83, peakEnd: 0.90, end: 0.94,
      x: 0.35, y: -0.14, z: 38, ry: -13, w: '256px',
      html: `
        <span class="eyebrow">Langues</span>
        <h3>4 Langues maîtrisées</h3>
        <div class="lang-row"><div class="lang-top"><span>Kabyle</span><span>Maternelle</span></div><div class="lang-bar"><div class="lang-fill" style="width:100%"></div></div></div>
        <div class="lang-row"><div class="lang-top"><span>Français</span><span>Avancé</span></div><div class="lang-bar"><div class="lang-fill" style="width:88%"></div></div></div>
        <div class="lang-row"><div class="lang-top"><span>Arabe</span><span>Avancée</span></div><div class="lang-bar"><div class="lang-fill" style="width:88%"></div></div></div>
        <div class="lang-row"><div class="lang-top"><span>Anglais</span><span>Intermédiaire</span></div><div class="lang-bar"><div class="lang-fill" style="width:74%"></div></div></div>
      `
    },
    {
      id: 'skills-interests', chapter: 4, start: 0.80, peakStart: 0.84, peakEnd: 0.90, end: 0.94,
      x: 0.34, y: 0.21, z: 24, ry: -10, w: '258px', dark: true,
      html: `
        <span class="eyebrow">Centres d’intérêt</span>
        <h3>Passions</h3>
        <div class="cv-tags">
          <span>Aéromodélisme</span><span>Astronomie</span><span>Robotique</span>
          <span>Automobile</span><span>Randonnées &amp; Bivouac</span><span>Musique</span>
          <span>Football</span><span>Associatif</span>
        </div>
      `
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

  /* DOM */
  const canvas = document.getElementById('characterCanvas');
  const ctx = canvas.getContext('2d', { alpha: true });
  const canvasShell = document.getElementById('canvasShell');
  const cameraHotspot = document.getElementById('cameraHotspot');
  const shutterFlash = document.getElementById('shutterFlash');
  const skyCanvas = document.getElementById('skyCanvas');
  const moonPortal = document.getElementById('moonPortal');
  const webglCanvas = document.getElementById('webglCanvas');
  const cvSpace = document.getElementById('cvSpace');
  const holoContainer = document.getElementById('holoContacts');
  const preloader = document.getElementById('preloader');
  const preloadText = document.getElementById('preloadText');
  const preloadFill = document.getElementById('preloadFill');
  const preloadPct = document.getElementById('preloadPct');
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

  const cosmicSky = window.createCosmicSky ? window.createCosmicSky(skyCanvas) : { render() {}, resize() {} };
  const webgl = window.createWebGLImmersion(webglCanvas);

  const images = new Array(TOTAL_FRAMES);
  let loadedCount = 0;
  let ready = false;
  let lastBlendKey = '';

  let contacts = loadContacts();
  let cvDomNodes = [];
  let chipNodes = [];

  /* États animés */
  let pointerXNorm = 0.5, pointerYNorm = 0.5;
  let smoothMouseX = 0.5, smoothMouseY = 0.5;
  let targetRotIdx = 0, smoothRotIdx = 0;
  let targetScroll = 0, smoothScroll = 0;
  let smoothHolo = 0;
  let lastTime = performance.now();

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
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(val).then(() => showToast(`✓ ${label} copié`)).catch(() => {});
    else {
      const ta = document.createElement('textarea');
      ta.value = val; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (_) {}
      ta.remove(); showToast(`✓ ${label} copié`);
    }
  }
  function esc(s) { return String(s || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])); }
  function frameUrl(idx) { return `frames/frame_${String(idx + 1).padStart(3, '0')}.webp?v=17`; }
  function mod(n, m) { return ((n % m) + m) % m; }
  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function smoothstep(t) { const x = clamp01(t); return x * x * (3 - 2 * x); }
  function shortestRotDelta(from, to) {
    let d = mod(to, ROT_COUNT) - mod(from, ROT_COUNT);
    if (d > ROT_COUNT / 2) d -= ROT_COUNT;
    if (d < -ROT_COUNT / 2) d += ROT_COUNT;
    return d;
  }

  function getPhoneOrigin() {
    const r = canvasShell.getBoundingClientRect();
    const x = (r.left + r.width * 0.405) / Math.max(1, window.innerWidth);
    const y = (r.top + r.height * 0.485) / Math.max(1, window.innerHeight);
    return { x, y, cx: x * window.innerWidth, cy: y * window.innerHeight };
  }

  /* ==================== CONSTRUCTION DU CV 3D ÉPARPILLÉ ==================== */
  function buildCVNodes() {
    cvSpace.innerHTML = '';
    cvDomNodes = CV_NODES.map((cfg, idx) => {
      const el = document.createElement('article');
      el.className = `cv-node${cfg.heroSculpt ? ' hero-sculpt' : ''}${cfg.dark ? ' dark' : ''}${cfg.pill ? ' pill' : ''}${cfg.detail ? ' clickable' : ''}`;
      if (cfg.w) el.style.setProperty('--w', cfg.w);
      el.innerHTML = cfg.html;
      if (cfg.detail) {
        el.addEventListener('click', () => openDetail(cfg.detail));
      }
      cvSpace.appendChild(el);
      return { el, cfg, idx };
    });
  }

  function updateCVNodes(p, timeSec) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const isMobile = w <= 1160;

    cvDomNodes.forEach(({ el, cfg, idx }) => {
      let vis = 0;
      if (p >= cfg.start && p <= cfg.end) {
        if (p < cfg.peakStart) vis = smoothstep((p - cfg.start) / Math.max(0.001, cfg.peakStart - cfg.start));
        else if (p <= cfg.peakEnd) vis = 1;
        else vis = 1 - smoothstep((p - cfg.peakEnd) / Math.max(0.001, cfg.end - cfg.peakEnd));
      }
      if (vis <= 0.008) {
        el.style.opacity = '0';
        el.classList.remove('interactive');
        return;
      }

      // Position de base adaptée Desktop / Mobile (jamais sur le visage du personnage)
      const side = cfg.x < 0 ? -1 : 1;
      const baseX = isMobile
        ? w * 0.5 + side * Math.min(w * 0.27, 155)
        : w * 0.5 + cfg.x * Math.min(w, 1460);
      const baseY = h * 0.5 + cfg.y * Math.min(h, 820);

      // Glissement de profondeur au scroll + lévitation douce + parallaxe souris
      const drift = (p - (cfg.peakStart + cfg.peakEnd) * 0.5) * -90;
      const floatY = Math.sin(timeSec * 1.45 + idx * 1.1) * 5 * vis;
      const parX = (smoothMouseX - 0.5) * -22 * vis;
      const parY = (smoothMouseY - 0.5) * -14 * vis;

      const scale = 0.84 + 0.16 * vis;
      const ry = (isMobile ? 0 : cfg.ry) * vis + (smoothMouseX - 0.5) * -8;
      const rx = (smoothMouseY - 0.5) * 6;

      el.style.opacity = vis.toFixed(3);
      el.style.transform = `translate3d(${(baseX + parX).toFixed(1)}px, ${(baseY + drift + floatY + parY).toFixed(1)}px, ${(cfg.z * vis).toFixed(1)}px) translate(-50%, -50%) scale(${scale.toFixed(3)}) rotateY(${ry.toFixed(1)}deg) rotateX(${rx.toFixed(1)}deg)`;
      el.classList.toggle('interactive', vis > 0.55);
    });
  }

  /* ==================== COORDONNÉES HOLOGRAPHIQUES (TÉLÉPHONE) ==================== */
  function getContactItems() {
    const num1Digits = (contacts.phone || '').replace(/\D/g, '');
    const tel1 = (contacts.phone || '').replace(/[^\d+]/g, '');
    const tel2 = (contacts.phone2 || '').replace(/[^\d+]/g, '');

    return [
      // Arc gauche (5 cartes)
      { key: 'linkedin',  label: 'LinkedIn',  value: 'ramzi-chikhi',      href: contacts.linkedin,                       color: 'linear-gradient(135deg,#0A66C2,#004182)', side: -1 },
      { key: 'instagram', label: 'Instagram', value: '@art__stronomie',   href: contacts.instagram,                      color: 'linear-gradient(135deg,#f58529,#dd2a7b,#8134af)', side: -1 },
      { key: 'facebook',  label: 'Facebook',  value: 'Ramzi Chikhi',      href: contacts.facebook,                       color: 'linear-gradient(135deg,#1877F2,#0d4ea6)', side: -1 },
      { key: 'whatsapp',  label: 'WhatsApp',  value: contacts.phone,      href: `https://wa.me/${num1Digits}`,           color: 'linear-gradient(135deg,#25D366,#128C7E)', side: -1 },
      { key: 'snapchat',  label: 'Snapchat',  value: 'Ramsey Rhm',        href: contacts.snapchat,                       color: 'linear-gradient(135deg,#FFFC00,#e6c800); color:#1a1a1a', side: -1 },
      // Arc droit (6 cartes : Email, Tél 1, Tél 2, Telegram + Presse / Web)
      { key: 'email',     label: 'Email',     value: contacts.email,      href: `mailto:${contacts.email}`,              color: 'linear-gradient(135deg,#ea580c,#c2410c)', side: 1 },
      { key: 'phone',     label: 'Tél 1',     value: contacts.phone,      href: `tel:${tel1}`,                           color: 'linear-gradient(135deg,#16a34a,#059669)', side: 1 },
      { key: 'phone',     label: 'Tél 2',     value: contacts.phone2,     href: `tel:${tel2}`,                           color: 'linear-gradient(135deg,#0d9488,#0f766e)', side: 1 },
      { key: 'telegram',  label: 'Telegram',  value: contacts.phone,      href: `https://t.me/+${num1Digits}`,           color: 'linear-gradient(135deg,#229ED9,#0088cc)', side: 1 },
      { key: 'press',     label: 'Presse · El Moudjahid', value: contacts.press1, href: contacts.press1,                 color: 'linear-gradient(135deg,#c6913d,#754d16)', side: 1 },
      { key: 'website',   label: 'Web · UMMTO', value: contacts.press2,   href: contacts.press2,                         color: 'linear-gradient(135deg,#334155,#1e293b)', side: 1 },
      { key: 'press',     label: 'Web · LWASTJ 15', value: contacts.press3, href: contacts.press3,                      color: 'linear-gradient(135deg,#0284c7,#1e3a8a)', side: 1 }
    ].filter((c) => c.value && c.value.trim().length > 0 && c.href && c.href.trim().length > 0);
  }

  function buildVCard() {
    const clean1 = (contacts.phone || '').replace(/[^\d+]/g, '');
    const clean2 = (contacts.phone2 || '').replace(/[^\d+]/g, '');
    const lines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${contacts.fullName || 'CHIKHI Ramzi'}`,
      'TITLE:Electromecanicien & Formateur',
      clean1 ? `TEL;TYPE=CELL:${clean1}` : '',
      clean2 ? `TEL;TYPE=CELL:${clean2}` : '',
      contacts.email ? `EMAIL:${contacts.email}` : '',
      contacts.linkedin ? `URL:${contacts.linkedin}` : '',
      'ADR;TYPE=HOME:;;Boukhalfa, Tizi-Ouzou;;;Algerie',
      `NOTE:Instagram: ${contacts.instagram || ''} | Facebook: ${contacts.facebook || ''} | Snapchat: ${contacts.snapchat || ''} | LWASTJ: ${contacts.press3 || ''}`,
      'END:VCARD'
    ].filter(Boolean);
    return lines.join('\r\n');
  }

  function renderClosingQR() {
    const qrCanvas = document.getElementById('closingQrCanvas');
    if (qrCanvas && window.QRCodeLib && typeof window.QRCodeLib.toCanvas === 'function') {
      window.QRCodeLib.toCanvas(
        qrCanvas,
        buildVCard(),
        { width: 244, margin: 1, errorCorrectionLevel: 'M', color: { dark: '#111827', light: '#fffdf7' } },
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
    const url = qrCanvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = 'QR-CHIKHI-Ramzi.png';
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast('✓ QR Code (.png) téléchargé !');
  }

  const btnDownloadVcf = document.getElementById('btnDownloadVcf');
  if (btnDownloadVcf) btnDownloadVcf.addEventListener('click', downloadVCard);
  const btnDownloadQr = document.getElementById('btnDownloadQr');
  if (btnDownloadQr) btnDownloadQr.addEventListener('click', downloadQRPng);

  function renderHoloContacts() {
    brandName.textContent = contacts.fullName || 'CHIKHI Ramzi';
    if (cameraHotspot) {
      cameraHotspot.href = contacts.gallery || contacts.instagram || 'https://www.instagram.com/art__stronomie/';
    }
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
        e.preventDefault(); e.stopPropagation();
        copyText(item.href.startsWith('http') ? item.href : item.value, item.label);
      });
      holoContainer.appendChild(a);
      return { el: a, item, idx };
    });
  }

  function updateHoloPositions(holoAmount, timeSec) {
    const w = window.innerWidth, h = window.innerHeight;
    const isMobile = w <= 1160;
    const origin = getPhoneOrigin();

    [-1, 1].forEach((side) => {
      const list = chipNodes.filter((n) => n.item.side === side);
      const count = list.length;
      list.forEach((node, i) => {
        const delay = i * 0.05;
        const local = smoothstep((holoAmount - delay) / Math.max(0.25, 1 - count * 0.05));
        const frac = count > 1 ? i / (count - 1) : 0.5;
        const arcY = (frac - 0.5) * (isMobile ? Math.min(h * 0.62, 410) : Math.min(h * 0.70, 520));
        const curve = Math.sin(frac * Math.PI);

        const targetX = isMobile
          ? (side === -1 ? Math.max(76, w * 0.21) : Math.min(w - 76, w * 0.79))
          : w * 0.5 + side * (Math.min(w * 0.34, 410) + curve * 52);
        const targetY = h * 0.5 + arcY;

        const floatY = Math.sin(timeSec * 1.9 + node.idx * 0.9) * 5 * local;
        const parX = (smoothMouseX - 0.5) * (side * 10 - 16) * local;
        const parY = (smoothMouseY - 0.5) * -12 * local;

        const x = origin.cx + (targetX - origin.cx) * local + parX;
        const y = origin.cy + (targetY - origin.cy) * local + floatY + parY;
        const scale = 0.2 + 0.8 * local;
        const rotY = side * (isMobile ? -5 : -13) * local + (1 - local) * side * 38;

        node.el.style.opacity = local.toFixed(3);
        node.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${(local * 44).toFixed(1)}px) translate(-50%, -50%) scale(${scale.toFixed(3)}) rotateY(${rotY.toFixed(1)}deg)`;
        node.el.classList.toggle('interactive', local > 0.6);
      });
    });
  }

  /* ==================== MODALES ==================== */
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

  /* ==================== ACCÈS ADMIN PRIVÉ (BOUTON ÉDITER RETIRÉ) ====================
     Accès réservé via : URL ?admin=1  OU  Ctrl+Shift+E  OU  triple-clic sur ton nom.
     Protégé par le code PIN propriétaire (vérifié en SHA-256).
     NOTE : pour une modification publique permanente visible par tous les visiteurs,
     seul un push sur ton dépôt GitHub privé (ramziRhM/CV) peut réécrire le site en ligne. */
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
      if (h !== ADMIN_PIN_HASH) {
        showToast('⛔ Accès refusé — réservé au propriétaire');
        return;
      }
      adminUnlocked = true;
    }
    openEdit();
  }

  function openEdit() {
    Object.keys(DEFAULT_CONTACTS).forEach((k) => { if (contactsForm.elements[k]) contactsForm.elements[k].value = contacts[k] || ''; });
    editBackdrop.classList.add('open');
  }

  const btnEditLegacy = document.getElementById('btnEditContacts');
  if (btnEditLegacy) btnEditLegacy.addEventListener('click', requestAdminEdit);
  document.getElementById('btnCloseEdit').addEventListener('click', () => editBackdrop.classList.remove('open'));
  editBackdrop.addEventListener('click', (e) => { if (e.target === editBackdrop) editBackdrop.classList.remove('open'); });

  const btnCopyConfig = document.getElementById('btnCopyConfig');
  if (btnCopyConfig) {
    btnCopyConfig.addEventListener('click', () => {
      const snippet = `const DEFAULT_CONTACTS = ${JSON.stringify(contacts, null, 2)};`;
      copyText(snippet, 'Config GitHub copiée');
    });
  }

  // Triple-clic sur le nom en haut à gauche -> accès propriétaire discret
  let brandClicks = 0, brandClickTimer = null;
  document.querySelector('.hud-brand').addEventListener('click', (e) => {
    brandClicks++;
    clearTimeout(brandClickTimer);
    brandClickTimer = setTimeout(() => { brandClicks = 0; }, 650);
    if (brandClicks >= 3) {
      e.stopPropagation();
      brandClicks = 0;
      requestAdminEdit();
    }
  });

  // Flash photo discret au clic sur l'appareil photo du personnage
  if (cameraHotspot) {
    cameraHotspot.addEventListener('click', () => {
      if (shutterFlash) {
        shutterFlash.classList.remove('fire');
        void shutterFlash.offsetWidth;
        shutterFlash.classList.add('fire');
      }
      showToast('📸 Ouverture de mes belles prises…');
    });
  }

  // Raccourci clavier secret : Ctrl + Shift + E
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'e') {
      e.preventDefault();
      requestAdminEdit();
    }
  });

  // Détection ?admin=1 dans l'URL
  if (new URLSearchParams(window.location.search).get('admin') === '1') {
    setTimeout(requestAdminEdit, 450);
  }
  contactsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    for (const [k, v] of new FormData(e.target).entries()) contacts[k] = String(v).trim();
    saveContacts(); renderHoloContacts(); editBackdrop.classList.remove('open');
    showToast('✓ Coordonnées WebGL mises à jour !');
  });
  document.getElementById('btnResetContacts').addEventListener('click', () => {
    contacts = { ...DEFAULT_CONTACTS }; saveContacts(); renderHoloContacts(); openEdit();
    showToast('Coordonnées réinitialisées');
  });

  /* Navigation par chapitres */
  document.addEventListener('click', (e) => {
    const jump = e.target.closest('[data-jump]');
    if (!jump) return;
    const ratio = parseFloat(jump.dataset.jump);
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({ top: maxScroll * ratio, behavior: 'smooth' });
  });

  /* ==================== REDIMENSIONNEMENT & PRÉCHARGEMENT ==================== */
  function resizeAll() {
    const cssSize = Math.min(window.innerWidth, window.innerHeight, FRAME_SIZE);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const buf = Math.min(FRAME_SIZE, Math.round(cssSize * dpr));
    if (canvas.width !== buf || canvas.height !== buf) { canvas.width = buf; canvas.height = buf; lastBlendKey = ''; }
    cosmicSky.resize();
    webgl.resize();
  }
  resizeAll();
  window.addEventListener('resize', resizeAll, { passive: true });

  async function loadSingleFrame(idx) {
    const img = new Image();
    img.decoding = 'async';
    img.src = frameUrl(idx);
    await new Promise((r) => { img.onload = r; img.onerror = r; });
    if (typeof img.decode === 'function') { try { await img.decode(); } catch (_) {} }
    images[idx] = img;
    loadedCount++;
    const pct = Math.round((loadedCount / TOTAL_FRAMES) * 100);
    preloadText.textContent = `${loadedCount} / ${TOTAL_FRAMES} images WebP`;
    preloadFill.style.width = `${pct}%`;
    preloadPct.textContent = `${pct}%`;
    if (idx === 0 && img.complete && img.naturalWidth > 0) drawFrame(0);
  }
  async function preloadAllFrames() {
    await loadSingleFrame(0);
    const BATCH = 12;
    for (let i = 1; i < TOTAL_FRAMES; i += BATCH) {
      const jobs = [];
      for (let j = i; j < Math.min(TOTAL_FRAMES, i + BATCH); j++) jobs.push(loadSingleFrame(j));
      await Promise.all(jobs);
    }
    ready = true;
    preloader.classList.add('hidden');
  }

  function drawFrame(idx) {
    const img = images[Math.max(0, Math.min(TOTAL_FRAMES - 1, idx))];
    if (!img || !img.complete || !img.naturalWidth) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.globalAlpha = 1;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    lastBlendKey = `${idx}`;
  }
  function drawBlended(a, b, t) {
    const sa = Math.max(0, Math.min(TOTAL_FRAMES - 1, a));
    const sb = Math.max(0, Math.min(TOTAL_FRAMES - 1, b));
    const cl = clamp01(t);
    const key = cl < 0.04 ? `${sa}` : cl > 0.96 ? `${sb}` : `${sa}:${sb}:${Math.round(cl * 20)}`;
    if (key === lastBlendKey) return;
    const imgA = images[sa];
    if (!imgA || !imgA.complete || !imgA.naturalWidth) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.globalAlpha = 1;
    ctx.drawImage(imgA, 0, 0, canvas.width, canvas.height);
    if (cl >= 0.04 && cl <= 0.96 && sb !== sa) {
      const imgB = images[sb];
      if (imgB && imgB.complete && imgB.naturalWidth) {
        ctx.globalAlpha = cl;
        ctx.drawImage(imgB, 0, 0, canvas.width, canvas.height);
        ctx.globalAlpha = 1;
      }
    }
    lastBlendKey = key;
  }

  /* ==================== ÉVÉNEMENTS ==================== */
  function updatePointer(x, y) {
    pointerXNorm = clamp01(x / Math.max(1, window.innerWidth));
    pointerYNorm = clamp01(y / Math.max(1, window.innerHeight));
    targetRotIdx = mod((0.5 - pointerXNorm) * 2 * (ROT_COUNT / 2), ROT_COUNT);
  }
  window.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.pointerType === 'pen') updatePointer(e.clientX, e.clientY); }, { passive: true });
  window.addEventListener('touchmove', (e) => { if (e.touches[0] && targetScroll < P_RETURN_FRONT) updatePointer(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  window.addEventListener('touchstart', (e) => { if (e.touches[0] && targetScroll < P_RETURN_FRONT) updatePointer(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') { detailBackdrop.classList.remove('open'); editBackdrop.classList.remove('open'); } });

  function updateScrollTarget() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetScroll = clamp01(window.scrollY / maxScroll);
  }
  window.addEventListener('scroll', updateScrollTarget, { passive: true });
  updateScrollTarget();

  /* ==================== BOUCLE 60/120 FPS ==================== */
  function updateHUD(p) {
    scrollMeterFill.style.width = `${(p * 100).toFixed(1)}%`;
    scrollHint.classList.toggle('fade', p > 0.03);

    let ch = 0, label = '360° · Souris';
    if (p < 0.14)      { ch = 0; label = '360° · Identité'; }
    else if (p < 0.29) { ch = 1; label = 'Formation'; }
    else if (p < 0.45) { ch = 2; label = 'Expérience'; }
    else if (p < 0.68) { ch = 3; label = 'WebGL · Contacts'; }
    else if (p < 0.79) { ch = 3; label = 'Rangement téléphone'; }
    else if (p < 0.94) { ch = 4; label = 'Skills & Langues'; }
    else               { ch = 5; label = 'Fin de visite'; }

    phaseLabel.textContent = label;
    navPills.forEach((b, i) => b.classList.toggle('active', i === Math.min(4, ch)));
    cDots.forEach((d, i) => d.classList.toggle('active', i === ch));
    closingCard.classList.toggle('visible', p >= 0.94);
  }

  function tick(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    const timeSec = now * 0.001;
    lastTime = now;

    smoothScroll += (targetScroll - smoothScroll) * (1 - Math.exp(-10 * dt));
    if (Math.abs(targetScroll - smoothScroll) < 0.0001) smoothScroll = targetScroll;
    smoothMouseX += (pointerXNorm - smoothMouseX) * (1 - Math.exp(-9 * dt));
    smoothMouseY += (pointerYNorm - smoothMouseY) * (1 - Math.exp(-9 * dt));

    const p = smoothScroll;
    let fi = 0, bn = 0, ba = 0;

    if (p <= P_RETURN_FRONT) {
      const blend = smoothstep(p / P_RETURN_FRONT);
      const eff = mod(targetRotIdx + shortestRotDelta(targetRotIdx, 0) * blend, ROT_COUNT);
      smoothRotIdx = mod(smoothRotIdx + shortestRotDelta(smoothRotIdx, eff) * (1 - Math.exp(-12 * dt)), ROT_COUNT);
      const w = mod(smoothRotIdx, ROT_COUNT);
      fi = Math.floor(w) % ROT_COUNT; bn = (fi + 1) % ROT_COUNT; ba = w - Math.floor(w);
    } else if (p <= P_PHONE_FWD) {
      smoothRotIdx = 0;
      const ex = PHONE_START + ((p - P_RETURN_FRONT) / (P_PHONE_FWD - P_RETURN_FRONT)) * (PHONE_END - PHONE_START);
      fi = Math.floor(ex); bn = Math.min(PHONE_END, fi + 1); ba = ex - fi;
    } else if (p <= P_PHONE_HOLD) {
      smoothRotIdx = 0; fi = PHONE_END;
    } else if (p <= P_PHONE_BACK) {
      smoothRotIdx = 0;
      const ex = PHONE_END - ((p - P_PHONE_HOLD) / (P_PHONE_BACK - P_PHONE_HOLD)) * (PHONE_END - PHONE_START);
      fi = Math.floor(ex); bn = Math.min(PHONE_END, fi + 1); ba = ex - fi;
    } else {
      // Téléphone rangé en poche ! Le personnage reste proprement de face pendant Skills & Langues
      smoothRotIdx = 0; fi = PHONE_START;
    }

    if (ready) drawBlended(fi, bn, ba);

    /* Déclenchement VERROUILLÉ À L'IMAGE EXACTE du retournement du téléphone :
       - frame_190 (index 189) : début exact du retournement vers nous
       - frame_197 (index 196) : écran face caméra -> déploiement complet des coordonnées & WebGL ! */
    let targetWebgl = 0.08;
    let targetHolo = 0;

    if (fi >= 189) {
      const k = smoothstep((fi + ba - 189) / 8);
      targetHolo = k;
      targetWebgl = 0.14 + 0.86 * k;
    } else if (p >= 0.14 && p <= 0.94) {
      targetWebgl = 0.16; // léger halo 3D ambiant pendant les chapitres CV
    }

    // Coupe franche côté Expérience pour éviter tout chevauchement avec l'arrivée des contacts
    const inPhoneFacing = targetHolo > 0.08;
    if (inPhoneFacing) {
      phaseLabel.textContent = 'WebGL · Contacts';
      navPills.forEach((b, i) => b.classList.toggle('active', i === 3));
      cDots.forEach((d, i) => d.classList.toggle('active', i === 3));
    }

    smoothHolo += (targetHolo - smoothHolo) * (1 - Math.exp(-8 * dt));
    if (smoothHolo < 0.002) smoothHolo = 0;

    // Ciel 3D nocturne WebGL (étoiles, nébuleuse, étoiles filantes, petites planètes)
    cosmicSky.render(timeSec, smoothMouseX, smoothMouseY, p);

    // Parallaxe 3D douce sur la Lune cliquable (lien vers les photos Instagram)
    if (moonPortal) {
      const mx = (smoothMouseX - 0.5) * -22;
      const my = (smoothMouseY - 0.5) * -14 + Math.sin(timeSec * 0.9) * 5;
      moonPortal.style.transform = `translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0)`;
    }

    // Suivi exact du bouton appareil photo sur le torse du personnage
    if (cameraHotspot) {
      // Visible uniquement quand le personnage est de face (rotation avant OU séquence téléphone)
      const facingFrontRot = fi < 16 || fi > 108 || fi >= 124;
      cameraHotspot.classList.toggle('is-hidden', !facingFrontRot);
      // Interpolation douce entre la position plein-pied (56.2%, 46.8%) et le gros plan téléphone (61.5%, 67.5%)
      const zoomT = fi <= 165 ? 0 : fi >= 198 ? 1 : smoothstep((fi - 165) / 33);
      const camX = 56.2 + (61.5 - 56.2) * zoomT;
      const camY = 46.8 + (67.5 - 46.8) * zoomT;
      cameraHotspot.style.left = `${camX.toFixed(2)}%`;
      cameraHotspot.style.top = `${camY.toFixed(2)}%`;
    }

    const origin = getPhoneOrigin();
    webgl.render(timeSec, Math.max(smoothHolo, targetWebgl * 0.6), origin.x, origin.y, smoothMouseX, smoothMouseY);

    updateHUD(p);
    if (inPhoneFacing) {
      phaseLabel.textContent = 'WebGL · Contacts';
      navPills.forEach((b, i) => b.classList.toggle('active', i === 3));
      cDots.forEach((d, i) => d.classList.toggle('active', i === 3));
    }
    updateCVNodes(p, timeSec);
    updateHoloPositions(smoothHolo, timeSec);

    requestAnimationFrame(tick);
  }

  /* ==================== INIT ==================== */
  buildCVNodes();
  renderHoloContacts();
  preloadAllFrames();
  requestAnimationFrame(tick);
})();
