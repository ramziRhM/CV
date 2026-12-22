# Personnage 3D Interactif — 360° & Scroll

Page web **HTML / CSS / JavaScript pur (sans framework)** pilotant une séquence de **240 images WebP `720×720`** (extraites 1 image sur 2 depuis `video.mp4` 1280×720 24 fps, recadrées `x=240..960`).

## Structure
```
CVsite/
├── index.html             # Page principale (<canvas> fixe + piste de scroll)
├── styles.css             # Fond studio assorti à la vidéo + bords fondus (max 720px)
├── app.js                 # Préchargement, lissage requestAnimationFrame, fondu sous-image
├── ouvrir-portfolio.bat   # Lanceur local Windows (http://127.0.0.1:5500)
├── video.mp4              # Vidéo source d’origine (1280×720, 24 fps, 480 images)
└── frames/                # 240 images WebP 720×720 (3,15 Mo au total)
    ├── frame_001.webp     # Face (début rotation 360°)
    ├── ...
    ├── frame_125.webp     # Boucle 360° fermée au plus proche de face
    └── frame_240.webp     # Téléphone présenté face caméra
```

## Comportement
1. **En haut de page** : la position horizontale de la souris (ou du doigt) fait tourner le personnage à **360°**. Au centre, il est de face (`frame_001`).
2. **Au scroll (`0 → 16 %`)** : retour fluide de face par le chemin angulaire le plus court.
3. **Scroll (`16 → 56 %`)** : il range sa longue-vue, sort son téléphone et le montre (`frame_125 → frame_240`).
4. **Scroll (`56 → 65 %`)** : courte pause téléphone affiché.
5. **Scroll (`65 → 100 %`)** : la séquence se rejoue **à l’envers** (`frame_240 → frame_125`), il range son téléphone.
6. **Remonter la page** rejoue l’ensemble exactement en sens inverse.

## Lancer dans VS Code
- Ouvre le dossier `C:\Users\RAMZI\Desktop\CVsite` dans VS Code (`Oui, je fais confiance aux auteurs`).
- Ou ouvre directement [http://127.0.0.1:5500](http://127.0.0.1:5500) après avoir lancé `ouvrir-portfolio.bat`.
