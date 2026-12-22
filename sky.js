/* ==========================================================================
   3D WebGL Night Sky Engine (Pure GLSL — Zero Framework, Zero CDN)
   Deep cosmic nebula, 900+ 3D parallax stars, shooting stars & orbiting
   shaded mini-planets reacting smoothly to mouse & scroll!
   ========================================================================== */

(() => {
  'use strict';

  function createCosmicSky(canvas) {
    if (!canvas) return { render() {}, resize() {} };

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: true,
      powerPreference: 'high-performance'
    });
    if (!gl) return { render() {}, resize() {} };

    /* -------- SHADER 1: DEEP NEBULA + MINI 3D PLANETS (RAY-SHADED 2D) -------- */
    const bgVS = `
      attribute vec2 aPos;
      varying vec2 vUv;
      void main() {
        vUv = aPos * 0.5 + 0.5;
        gl_Position = vec4(aPos, 0.0, 1.0);
      }
    `;

    const bgFS = `
      precision mediump float;
      varying vec2 vUv;
      uniform vec2 uRes;
      uniform vec2 uMouse;
      uniform float uTime;
      uniform float uScroll;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0, a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p *= 2.05;
          a *= 0.5;
        }
        return v;
      }

      // Render a tiny shaded 3D sphere planet with atmospheric rim
      vec4 planet(vec2 uv, vec2 center, float radius, vec3 baseCol, vec3 rimCol, vec2 lightDir) {
        vec2 d = uv - center;
        float dist = length(d);
        if (dist > radius * 1.45) return vec4(0.0);

        float halo = exp(-max(0.0, dist - radius) * 28.0) * 0.28;
        if (dist > radius) return vec4(rimCol, halo);

        float z = sqrt(max(0.0, radius * radius - dot(d, d)));
        vec3 n = normalize(vec3(d.x, d.y, z));
        vec3 l = normalize(vec3(lightDir, 0.65));
        float diff = max(0.0, dot(n, l));
        float rim = pow(1.0 - max(0.0, n.z), 2.4);
        float band = 0.88 + 0.12 * sin((d.y / radius) * 14.0 + uTime * 0.4);
        vec3 col = baseCol * band * (0.14 + 0.96 * diff) + rimCol * rim * 0.62;
        float aa = smoothstep(radius, radius - 0.004, dist);
        return vec4(col, aa);
      }

      void main() {
        float aspect = uRes.x / max(1.0, uRes.y);
        vec2 uv = vec2((vUv.x - 0.5) * aspect, vUv.y - 0.5);
        vec2 par = (uMouse - 0.5) * vec2(0.06, 0.04);

        // Rich midnight observatory sky gradient
        vec3 topCol = vec3(0.035, 0.052, 0.105);
        vec3 midCol = vec3(0.062, 0.085, 0.145);
        vec3 botCol = vec3(0.115, 0.122, 0.155);
        vec3 sky = mix(botCol, mix(midCol, topCol, smoothstep(0.0, 0.75, vUv.y)), smoothstep(0.0, 1.0, vUv.y));

        // Drifting volumetric nebula clouds
        vec2 nUv = uv * 1.9 + par * 2.2 + vec2(uTime * 0.012, uScroll * 0.35);
        float n1 = fbm(nUv);
        float n2 = fbm(nUv * 1.6 - vec2(uTime * 0.009, -0.4));
        vec3 nebCyan = vec3(0.11, 0.34, 0.44);
        vec3 nebViolet = vec3(0.20, 0.13, 0.32);
        vec3 nebGold = vec3(0.36, 0.25, 0.14);
        sky += nebCyan * smoothstep(0.42, 0.88, n1) * 0.26;
        sky += nebViolet * smoothstep(0.48, 0.90, n2) * 0.22;
        sky += nebGold * smoothstep(0.58, 0.95, n1 * n2 * 1.7) * 0.16;

        // Subtle cool-indigo cosmic depth glow behind the floating 3D figurine (no white circle)
        float centerHalo = exp(-dot(uv * vec2(1.0, 1.0), uv * vec2(1.0, 1.0)) * 3.8);
        sky += vec3(0.08, 0.14, 0.22) * centerHalo * 0.42;

        // ---- 3D Orbiting Mini-Planets ----
        // Planet 1: Tiny Saturn-like golden world (upper-left sky)
        vec2 p1c = vec2(-0.62 * aspect * 0.55, 0.28) + par * 1.4 + vec2(sin(uTime * 0.22) * 0.025, cos(uTime * 0.18) * 0.015);
        vec2 rd = (uv - p1c);
        vec2 ringP = vec2(rd.x * 0.92 + rd.y * 0.39, -rd.x * 0.39 + rd.y * 0.92);
        float ringD = length(vec2(ringP.x, ringP.y * 3.8));
        float ringMask = smoothstep(0.036, 0.043, ringD) * (1.0 - smoothstep(0.062, 0.072, ringD));
        vec4 pl1 = planet(uv, p1c, 0.031, vec3(0.84, 0.69, 0.48), vec3(0.98, 0.86, 0.62), vec2(0.8, 0.5));
        sky = mix(sky, vec3(0.85, 0.75, 0.56), ringMask * 0.52);
        sky = mix(sky, pl1.rgb, pl1.a);

        // Planet 2: Tiny icy sapphire planet (lower-left sky)
        vec2 p2c = vec2(-0.56 * aspect * 0.62, -0.24) + par * 1.9 + vec2(cos(uTime * 0.28) * 0.02, sin(uTime * 0.24) * 0.02);
        vec4 pl2 = planet(uv, p2c, 0.021, vec3(0.36, 0.68, 0.86), vec3(0.68, 0.92, 1.0), vec2(0.7, 0.6));
        sky = mix(sky, pl2.rgb, pl2.a);

        // Planet 3: Tiny warm terracotta Mars-like planet (mid-right outer sky)
        vec2 p3c = vec2(0.59 * aspect * 0.65, -0.14) + par * 1.6 + vec2(sin(uTime * 0.19 + 1.5) * 0.022, cos(uTime * 0.21) * 0.018);
        vec4 pl3 = planet(uv, p3c, 0.024, vec3(0.78, 0.40, 0.28), vec3(1.0, 0.68, 0.46), vec2(-0.6, 0.7));
        sky = mix(sky, pl3.rgb, pl3.a);

        // Planet 4: Distant lilac speck world (top center-left)
        vec2 p4c = vec2(-0.24 * aspect * 0.52, 0.37) + par * 0.9 + vec2(cos(uTime * 0.14) * 0.016, sin(uTime * 0.15) * 0.01);
        vec4 pl4 = planet(uv, p4c, 0.012, vec3(0.64, 0.56, 0.82), vec3(0.88, 0.80, 1.0), vec2(0.6, 0.5));
        sky = mix(sky, pl4.rgb, pl4.a);

        // Subtle shooting star sweeping across the sky
        float stPhase = fract(uTime * 0.12);
        float active = step(stPhase, 0.18);
        float prog = stPhase / 0.18;
        vec2 stStart = vec2(-0.45 * aspect, 0.42);
        vec2 stDir = normalize(vec2(1.0, -0.38));
        vec2 stHead = stStart + stDir * (prog * 1.45);
        vec2 rel = uv - stHead;
        float along = dot(rel, -stDir);
        float perp = length(rel + stDir * along);
        float streak = active * smoothstep(0.0, 0.20, along) * (1.0 - smoothstep(0.20, 0.28, along)) * exp(-perp * 210.0);
        sky += vec3(0.88, 0.94, 1.0) * streak * (1.0 - prog) * 1.4;

        gl_FragColor = vec4(sky, 1.0);
      }
    `;

    /* -------- SHADER 2: 900+ 3D PARALLAX TWINKLING STARS -------- */
    const stVS = `
      attribute vec4 aStar; // x, y in [-1..1], z = depth [0.2..1.0], w = twinkle phase
      uniform vec2 uMouse;
      uniform float uTime;
      uniform float uScroll;
      uniform float uDpr;
      varying float vBright;
      varying float vHue;

      void main() {
        vec2 pos = aStar.xy;
        // True 3D depth parallax with mouse & gentle vertical drift with scroll
        pos.x -= (uMouse.x - 0.5) * 0.22 * aStar.z;
        pos.y += (uMouse.y - 0.5) * 0.14 * aStar.z;
        pos.y = mod(pos.y + uScroll * 0.45 * aStar.z + 1.0, 2.0) - 1.0;
        pos.x = mod(pos.x + 1.0, 2.0) - 1.0;

        gl_Position = vec4(pos, 0.0, 1.0);
        float tw = 0.58 + 0.42 * sin(uTime * (1.4 + aStar.z * 2.2) + aStar.w * 6.283);
        gl_PointSize = (1.1 + aStar.z * 2.6) * uDpr * (0.85 + 0.25 * tw);
        vBright = (0.35 + 0.65 * aStar.z) * tw;
        vHue = aStar.w;
      }
    `;

    const stFS = `
      precision mediump float;
      varying float vBright;
      varying float vHue;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        if (d > 1.0) discard;
        float glow = pow(1.0 - d, 2.0);
        vec3 warm = vec3(1.0, 0.91, 0.74);
        vec3 cool = vec3(0.76, 0.90, 1.0);
        vec3 col = mix(cool, warm, smoothstep(0.2, 0.85, vHue));
        gl_FragColor = vec4(col, glow * vBright);
      }
    `;

    function compile(type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    }
    function link(vs, fs) {
      const p = gl.createProgram();
      gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
      gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(p);
      return p;
    }

    const bgProg = link(bgVS, bgFS);
    const stProg = link(stVS, stFS);

    const quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const STAR_COUNT = 820;
    const starData = new Float32Array(STAR_COUNT * 4);
    for (let i = 0; i < STAR_COUNT; i++) {
      starData[i * 4 + 0] = Math.random() * 2 - 1;
      starData[i * 4 + 1] = Math.random() * 2 - 1;
      starData[i * 4 + 2] = 0.2 + Math.random() * 0.8;
      starData[i * 4 + 3] = Math.random();
    }
    const stBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, stBuf);
    gl.bufferData(gl.ARRAY_BUFFER, starData, gl.STATIC_DRAW);

    const bgLoc = {
      aPos: gl.getAttribLocation(bgProg, 'aPos'),
      uRes: gl.getUniformLocation(bgProg, 'uRes'),
      uMouse: gl.getUniformLocation(bgProg, 'uMouse'),
      uTime: gl.getUniformLocation(bgProg, 'uTime'),
      uScroll: gl.getUniformLocation(bgProg, 'uScroll')
    };
    const stLoc = {
      aStar: gl.getAttribLocation(stProg, 'aStar'),
      uMouse: gl.getUniformLocation(stProg, 'uMouse'),
      uTime: gl.getUniformLocation(stProg, 'uTime'),
      uScroll: gl.getUniformLocation(stProg, 'uScroll'),
      uDpr: gl.getUniformLocation(stProg, 'uDpr')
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

    function render(timeSec, mouseX, mouseY, scrollP) {
      gl.disable(gl.BLEND);
      gl.useProgram(bgProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.enableVertexAttribArray(bgLoc.aPos);
      gl.vertexAttribPointer(bgLoc.aPos, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(bgLoc.uRes, canvas.width, canvas.height);
      gl.uniform2f(bgLoc.uMouse, mouseX, 1 - mouseY);
      gl.uniform1f(bgLoc.uTime, timeSec);
      gl.uniform1f(bgLoc.uScroll, scrollP);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      gl.useProgram(stProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, stBuf);
      gl.enableVertexAttribArray(stLoc.aStar);
      gl.vertexAttribPointer(stLoc.aStar, 4, gl.FLOAT, false, 0, 0);
      gl.uniform2f(stLoc.uMouse, mouseX, 1 - mouseY);
      gl.uniform1f(stLoc.uTime, timeSec);
      gl.uniform1f(stLoc.uScroll, scrollP);
      gl.uniform1f(stLoc.uDpr, dpr);
      gl.drawArrays(gl.POINTS, 0, STAR_COUNT);
    }

    return { render, resize };
  }

  window.createCosmicSky = createCosmicSky;
})();
