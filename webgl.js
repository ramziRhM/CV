/* ==========================================================================
   WebGL Holographic Immersion Engine (Pure GLSL — Zero Framework, Zero CDN)
   Radiates 3D energy rings, glowing particles & cyan/gold aura straight
   from the smartphone screen when the character reveals his phone!
   ========================================================================== */

(() => {
  'use strict';

  function createWebGLImmersion(canvas) {
    if (!canvas) return { render() {}, resize() {} };

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
      powerPreference: 'high-performance'
    });

    if (!gl) {
      return { render() {}, resize() {} };
    }

    /* -------- SHADER 1: HOLOGRAPHIC PORTAL RINGS (FULLSCREEN QUAD) -------- */
    const ringVS = `
      attribute vec2 aPos;
      varying vec2 vUv;
      void main() {
        vUv = aPos * 0.5 + 0.5;
        gl_Position = vec4(aPos, 0.0, 1.0);
      }
    `;

    const ringFS = `
      precision mediump float;
      varying vec2 vUv;
      uniform vec2 uRes;
      uniform vec2 uOrigin;     // normalized phone center (0..1)
      uniform vec2 uMouse;      // normalized mouse (0..1)
      uniform float uTime;
      uniform float uIntensity; // 0..1

      void main() {
        if (uIntensity <= 0.002) {
          gl_FragColor = vec4(0.0);
          return;
        }

        float aspect = uRes.x / max(1.0, uRes.y);
        vec2 p = (vUv - uOrigin) * vec2(aspect, 1.0);
        vec2 m = (uMouse - uOrigin) * vec2(aspect, 1.0);

        // Subtle reactive gravitational ripple toward cursor
        float md = length(p - m);
        p += normalize(p - m + 0.0001) * exp(-md * 4.5) * 0.018 * uIntensity * sin(uTime * 3.0);

        float r = length(p);
        float angle = atan(p.y, p.x);

        // Soft volumetric cyan-gold smartphone screen glow
        float coreGlow = exp(-r * 3.8) * 0.42;
        float wideAura = exp(-r * 1.65) * 0.20;

        // Expanding animated radar / portal rings radiating out of the phone
        float wave1 = sin(r * 26.0 - uTime * 3.2 + angle * 2.0) * 0.5 + 0.5;
        float rings = smoothstep(0.90, 0.995, wave1) * exp(-r * 2.1) * 0.55;

        // Secondary delicate harmonic ring arcs
        float wave2 = sin(r * 14.0 - uTime * 1.8 - angle * 3.0) * 0.5 + 0.5;
        float arcs = smoothstep(0.94, 0.998, wave2) * smoothstep(0.08, 0.22, r) * exp(-r * 1.45) * 0.48;

        // Subtle concentric target ring right around the phone screen
        float ringA = exp(-pow((r - (0.14 + 0.08 * uIntensity)) * 42.0, 2.0)) * 0.55;
        float ringB = exp(-pow((r - (0.28 + 0.16 * uIntensity)) * 34.0, 2.0)) * 0.34;
        float sweep = 0.65 + 0.35 * sin(angle * 4.0 + uTime * 2.4);

        vec3 cyan = vec3(0.32, 0.86, 0.94);
        vec3 gold = vec3(0.90, 0.72, 0.38);
        vec3 white = vec3(0.96, 0.99, 1.0);

        vec3 col = vec3(0.0);
        col += mix(cyan, white, 0.4) * coreGlow;
        col += mix(gold, cyan, 0.5 + 0.5 * sin(angle + uTime * 0.8)) * wideAura;
        col += mix(cyan, gold, smoothstep(0.0, 0.55, r)) * (rings + arcs);
        col += mix(cyan, gold, 0.45) * (ringA + ringB) * sweep;

        float alpha = clamp((coreGlow + wideAura + rings + arcs + ringA + ringB) * uIntensity, 0.0, 0.72);
        gl_FragColor = vec4(col, alpha);
      }
    `;

    /* -------- SHADER 2: 3D ORBITING HOLOGRAPHIC PARTICLES -------- */
    const ptVS = `
      attribute vec3 aSeed;     // x: angle, y: radius, z: speed/phase
      uniform vec2 uRes;
      uniform vec2 uOrigin;
      uniform vec2 uMouse;
      uniform float uTime;
      uniform float uIntensity;
      uniform float uDpr;
      varying float vAlpha;
      varying float vMix;

      void main() {
        float aspect = uRes.x / max(1.0, uRes.y);
        float a = aSeed.x + uTime * (0.25 + aSeed.z * 0.55);
        float expand = mix(0.02, 0.14 + aSeed.y * 0.52, pow(uIntensity, 0.75));
        float waveZ = sin(a * 2.0 + uTime * 1.4 + aSeed.z * 6.283);

        // 3D tilted elliptical orbital swirl originating from the phone
        vec2 offset = vec2(
          cos(a) * expand * (0.9 + 0.25 * waveZ) / aspect,
          sin(a) * expand * 0.58 + sin(a * 3.0 + uTime) * 0.03 * uIntensity
        );

        // Subtle attraction toward cursor
        vec2 pull = (uMouse - uOrigin) * (0.04 * aSeed.y * uIntensity);

        vec2 pos = uOrigin + offset + pull;
        vec2 clip = pos * 2.0 - 1.0;
        gl_Position = vec4(clip, 0.0, 1.0);

        float depth = 0.5 + 0.5 * waveZ;
        gl_PointSize = (2.2 + 5.2 * depth * (0.4 + 0.6 * aSeed.y)) * uDpr * (0.4 + 0.6 * uIntensity);
        vAlpha = uIntensity * (0.28 + 0.62 * depth) * (0.7 + 0.3 * sin(uTime * 3.5 + aSeed.x * 5.0));
        vMix = aSeed.z;
      }
    `;

    const ptFS = `
      precision mediump float;
      varying float vAlpha;
      varying float vMix;

      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c) * 2.0;
        if (d > 1.0) discard;
        float glow = pow(1.0 - d, 2.2);
        vec3 cyan = vec3(0.36, 0.90, 0.96);
        vec3 gold = vec3(0.95, 0.78, 0.42);
        vec3 col = mix(cyan, gold, vMix);
        gl_FragColor = vec4(col + 0.22 * glow, glow * vAlpha);
      }
    `;

    function compile(type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    }

    function link(vsSrc, fsSrc) {
      const pr = gl.createProgram();
      gl.attachShader(pr, compile(gl.VERTEX_SHADER, vsSrc));
      gl.attachShader(pr, compile(gl.FRAGMENT_SHADER, fsSrc));
      gl.linkProgram(pr);
      return pr;
    }

    const ringProg = link(ringVS, ringFS);
    const ptProg = link(ptVS, ptFS);

    // Fullscreen quad buffer
    const quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    // 360 3D orbiting particle seeds
    const PARTICLE_COUNT = 360;
    const seeds = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      seeds[i * 3 + 0] = Math.random() * Math.PI * 2;
      seeds[i * 3 + 1] = 0.08 + Math.random() * 0.92;
      seeds[i * 3 + 2] = Math.random();
    }
    const ptBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, ptBuf);
    gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);

    // Uniform/attrib locations
    const ringLoc = {
      aPos: gl.getAttribLocation(ringProg, 'aPos'),
      uRes: gl.getUniformLocation(ringProg, 'uRes'),
      uOrigin: gl.getUniformLocation(ringProg, 'uOrigin'),
      uMouse: gl.getUniformLocation(ringProg, 'uMouse'),
      uTime: gl.getUniformLocation(ringProg, 'uTime'),
      uIntensity: gl.getUniformLocation(ringProg, 'uIntensity')
    };
    const ptLoc = {
      aSeed: gl.getAttribLocation(ptProg, 'aSeed'),
      uRes: gl.getUniformLocation(ptProg, 'uRes'),
      uOrigin: gl.getUniformLocation(ptProg, 'uOrigin'),
      uMouse: gl.getUniformLocation(ptProg, 'uMouse'),
      uTime: gl.getUniformLocation(ptProg, 'uTime'),
      uIntensity: gl.getUniformLocation(ptProg, 'uIntensity'),
      uDpr: gl.getUniformLocation(ptProg, 'uDpr')
    };

    let dpr = 1;
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.floor(window.innerWidth * dpr);
      const h = Math.floor(window.innerHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    resize();

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);

    function render(timeSec, intensity, originX, originY, mouseX, mouseY) {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (intensity <= 0.002) return;

      // WebGL Y goes bottom->top, DOM goes top->bottom
      const oy = 1 - originY;
      const my = 1 - mouseY;

      // 1) Holographic Portal Rings
      gl.useProgram(ringProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.enableVertexAttribArray(ringLoc.aPos);
      gl.vertexAttribPointer(ringLoc.aPos, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(ringLoc.uRes, canvas.width, canvas.height);
      gl.uniform2f(ringLoc.uOrigin, originX, oy);
      gl.uniform2f(ringLoc.uMouse, mouseX, my);
      gl.uniform1f(ringLoc.uTime, timeSec);
      gl.uniform1f(ringLoc.uIntensity, intensity);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      // 2) 3D Orbital Particles
      gl.useProgram(ptProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, ptBuf);
      gl.enableVertexAttribArray(ptLoc.aSeed);
      gl.vertexAttribPointer(ptLoc.aSeed, 3, gl.FLOAT, false, 0, 0);
      gl.uniform2f(ptLoc.uRes, canvas.width, canvas.height);
      gl.uniform2f(ptLoc.uOrigin, originX, oy);
      gl.uniform2f(ptLoc.uMouse, mouseX, my);
      gl.uniform1f(ptLoc.uTime, timeSec);
      gl.uniform1f(ptLoc.uIntensity, intensity);
      gl.uniform1f(ptLoc.uDpr, dpr);
      gl.drawArrays(gl.POINTS, 0, PARTICLE_COUNT);
    }

    return { render, resize };
  }

  window.createWebGLImmersion = createWebGLImmersion;
})();
