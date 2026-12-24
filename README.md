# CHIKHI Ramzi — Portfolio Studio Vidéo Interactif

Version mise à jour du portfolio **HTML / CSS / JavaScript pur** propulsée par **3 séquences vidéo studio** pilotées à la souris (`lerp`) et au scroll (**GSAP ScrollTrigger**), avec effets **WebGL**, **vCard (.vcf)**, **QR Code** et panneau propriétaire **"Mes Coordonnées WebGL"**.

## Structure active
```
CVsite/
├── index.html                  # Structure principale (sans préchargeur 240 WebP)
├── styles.css                  # Design studio sombre / ambré + glassmorphism
├── app.js                      # Moteur vidéo (mousemove lerp + GSAP ScrollTrigger)
├── webgl.js                    # Ondes & particules holographiques autour du téléphone
├── vendor/qrcode.min.js        # Générateur QR Code vCard hors-ligne
└── assets/
    ├── head-tracking.mp4       # À déposer : suivi de la tête au survol (scrollY <= 20)
    ├── gestes-bureau.mp4       # All-intra 240 I-frames : Téléphone & Canon 600D (scroll 0 → 0.5)
    ├── gestes-portemanteau.mp4 # All-intra 240 I-frames : Casquette, combinaison & blouse (scroll 0.5 → 1)
    └── ramzi-logo.webp         # Logo badge de la barre supérieure / favicon
```

## Notes
- Le fond repose strictement sur **3 balises `<video>` HTML5** (`#video-head`, `#video-bureau`, `#video-portemanteau`) sans image fixe de fond, sans `poster`, sans `autoplay` ni `loop`.
- Les 2 vidéos générées sont encodées en **all-intra (`-g 1`, 240 keyframes / 240 images)** pour un pilotage `video.currentTime` instantané en avant comme en arrière.
- Si `assets/head-tracking.mp4` est absent, la frame 0 de `#video-bureau` s'affiche temporairement à `scrollY <= 20`. Déposez votre fichier dans `assets/head-tracking.mp4` pour activer immédiatement le suivi du regard à la souris (`mouseX * videoHead.duration` lissé via `rAF + lerp`).
- **Accès propriétaire ("Mes Coordonnées WebGL")** : triple-clic sur le nom en haut à gauche, `Ctrl + Shift + E`, ou `?admin=1` (code PIN inchangé).
