/* GLSL for the home page WebGL stage. All colours are raw sRGB (no colour management). */

const coverFn = /* glsl */ `
  vec2 cover(vec2 uv, vec2 plane, vec2 image) {
    float pa = plane.x / plane.y;
    float ia = image.x / image.y;
    vec2 ratio = vec2(min(pa / ia, 1.0), min(ia / pa, 1.0));
    return vec2(uv.x * ratio.x + (1.0 - ratio.x) * 0.5, uv.y * ratio.y + (1.0 - ratio.y) * 0.5);
  }
`;

/* ── Fullscreen ambient background ─────────────────────────────────────── */
export const backgroundVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const backgroundFragment = /* glsl */ `
  precision highp float;
  uniform vec2 uRes;
  uniform float uTime;
  uniform float uHero;
  uniform float uScroll;
  uniform float uIntensity;
  uniform vec2 uMouse;
  uniform vec3 uBg;
  uniform vec3 uHeroBg;
  uniform vec3 uA;
  uniform vec3 uB;
  uniform vec3 uC;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.02; a *= 0.5; }
    return v;
  }

  void main() {
    vec2 p = vUv * vec2(uRes.x / uRes.y, 1.0);
    float t = uTime * 0.035;
    float n = fbm(p * 1.3 + vec2(t, -t * 0.7) + uScroll * 2.0);
    float m = fbm(p * 2.1 - vec2(t * 0.6, t) + n * 1.6);

    vec3 base = mix(uBg, uHeroBg, uHero);
    vec3 tint = mix(mix(uA, uB, smoothstep(0.3, 0.7, n)), uC, smoothstep(0.45, 0.85, m));
    float glow = smoothstep(0.42, 0.95, m);
    glow += (1.0 - smoothstep(0.0, 0.5, distance(vUv, uMouse))) * 0.35 * uHero;

    vec3 col = mix(base, tint, clamp(glow * uIntensity, 0.0, 1.0));
    col += (hash(vUv * uRes + fract(uTime)) - 0.5) * 0.03;
    gl_FragColor = vec4(col, 1.0);
  }
`;

/* ── DOM-synced image planes (gallery + cursor reveal) ─────────────────── */
export const imageVertex = /* glsl */ `
  uniform float uVelocity;
  uniform float uHover;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 p = position;
    float wave = sin(uv.x * 3.14159);
    p.y -= wave * clamp(uVelocity, -30.0, 30.0) * 0.0009;
    p.z += wave * sin(uv.y * 3.14159) * uHover * 40.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

export const imageFragment = /* glsl */ `
  precision highp float;
  uniform sampler2D uTex;
  uniform vec2 uPlane;
  uniform vec2 uImage;
  uniform float uHover;
  uniform float uVelocity;
  uniform float uOpacity;
  uniform float uGray;
  uniform vec4 uClip;
  varying vec2 vUv;
  ${coverFn}
  void main() {
    if (gl_FragCoord.x < uClip.x || gl_FragCoord.x > uClip.z ||
        gl_FragCoord.y < uClip.y || gl_FragCoord.y > uClip.w) discard;
    vec2 uv = cover(vUv, uPlane, uImage);
    uv = (uv - 0.5) * (1.0 - uHover * 0.07) + 0.5;
    float shift = clamp(uVelocity, -30.0, 30.0) * 0.00018;
    vec4 c = texture2D(uTex, uv);
    float r = texture2D(uTex, uv + vec2(0.0, shift)).r;
    float b = texture2D(uTex, uv - vec2(0.0, shift)).b;
    vec3 col = vec3(r, c.g, b);
    float g = dot(col, vec3(0.299, 0.587, 0.114));
    col = mix(col, vec3(g) * 0.9, uGray * (1.0 - uHover));
    gl_FragColor = vec4(col, uOpacity);
  }
`;

/* ── Hero wallpaper: endless tilted wall of work ───────────────────────────
 * Keep toWall() in sync with Stage.wallTile() (JS mirror used for hover/click). */
export const WALL = { cells: 2.4, gutter: 0.035, tilt: -0.14, twist: 3.0, zoom: 2.2, lens: 0.28 };

export const wallpaperFragment = /* glsl */ `
  precision highp float;
  uniform sampler2D uAtlas;
  uniform vec2 uRes;
  uniform vec2 uMouse;
  uniform float uHasMouse;
  uniform float uTime;
  uniform float uVel;
  uniform float uExit;
  uniform float uDrift;
  uniform float uReady;
  uniform float uHeroBottom;
  uniform vec2 uHover;
  uniform float uHasHover;
  uniform vec3 uA;
  uniform vec3 uB;
  uniform vec3 uC;
  uniform vec3 uDark;
  varying vec2 vUv;

  const float CELLS = ${WALL.cells.toFixed(3)};
  const float GUT = ${WALL.gutter.toFixed(3)};

  mat2 rot(float a) { float c = cos(a); float s = sin(a); return mat2(c, -s, s, c); }
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) { v += a * noise(p); p = rot(0.5) * p * 2.02; a *= 0.5; }
    return v;
  }

  vec2 toWall(vec2 p) {
    float ang = uExit * ${WALL.twist.toFixed(3)} * (1.0 - smoothstep(0.0, 1.4, length(p)));
    p = rot(ang) * p;
    p *= 1.0 + uExit * ${WALL.zoom.toFixed(3)};
    p = rot(${WALL.tilt.toFixed(3)}) * p;
    vec2 q = p * CELLS + vec2(uTime * 0.04, uTime * 0.025 + uDrift);
    q.x += mod(floor(q.y), 2.0) * 0.5;
    return q;
  }

  vec3 shade(vec2 p, float lens) {
    vec2 q = toWall(p);
    vec2 id = floor(q);
    vec2 inner = (fract(q) - GUT) / (1.0 - 2.0 * GUT);
    if (inner.x < 0.0 || inner.y < 0.0 || inner.x > 1.0 || inner.y > 1.0) return uDark;
    float idx = mod(id.x * 3.0 + id.y * 5.0, 8.0);
    float hovered = uHasHover * (1.0 - step(0.5, distance(id, uHover)));
    inner = (inner - 0.5) * (1.0 - hovered * 0.1) + 0.5;
    inner = clamp(inner, 0.004, 0.996);
    vec2 cell = vec2(mod(idx, 4.0), floor(idx / 4.0));
    vec3 src = texture2D(uAtlas, (cell + inner) / vec2(4.0, 2.0)).rgb;
    float lum = dot(src, vec3(0.299, 0.587, 0.114));
    float k = mod(idx, 3.0);
    vec3 acc = k < 0.5 ? uA : (k < 1.5 ? uB : uC);
    // mostly greyscale with a faint accent tint; full colour only in the lens
    vec3 tint = mix(vec3(lum), acc * lum * 1.3, 0.22);
    vec3 duo = mix(uDark, tint, smoothstep(0.05, 0.95, lum)) * 0.6;
    return mix(duo, src, max(lens, hovered));
  }

  void main() {
    if (gl_FragCoord.y < uHeroBottom) discard;
    vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
    vec2 m = (uMouse - 0.5 * uRes) / uRes.y;
    vec2 d = p - m;
    float r = length(d);
    float lens = (1.0 - smoothstep(0.0, ${WALL.lens.toFixed(3)}, r)) * uHasMouse;
    vec2 pl = p - d * lens * 0.45;

    // colour split fades out while the hero scrolls away: the exit is black and white
    float ca = (clamp(uVel, -40.0, 40.0) * 0.0005 + lens * 0.005) * (1.0 - smoothstep(0.0, 0.2, uExit));
    vec3 col;
    col.r = shade(pl + vec2(ca, 0.0), lens).r;
    col.g = shade(pl, lens).g;
    col.b = shade(pl - vec2(ca, 0.0), lens).b;

    // drifting smoke veil: darkens the wall in soft billows, a faint haze on the crests
    vec2 sp = p * 1.6 + vec2(uTime * 0.03, -uTime * 0.02);
    float smoke = fbm(sp + 2.5 * vec2(fbm(sp + uTime * 0.05), fbm(sp + vec2(4.1, 1.7) - uTime * 0.04)));
    col *= mix(1.0, mix(0.35, 1.05, smoothstep(0.25, 0.75, smoke)), 1.0 - lens);
    col += smoothstep(0.55, 0.85, smoke) * 0.05 * (1.0 - lens);

    col *= mix(1.0, 0.5, smoothstep(0.35, 1.1, length(p * vec2(0.75, 1.0))));
    // scrolling out: no colour, only greys, and the wall sinks back behind the drawing
    col = mix(col, vec3(dot(col, vec3(0.299, 0.587, 0.114))), smoothstep(0.0, 0.25, uExit));
    col = mix(uDark, col, uReady * (1.0 - uExit * 0.75));
    col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.04;
    gl_FragColor = vec4(col, 1.0);
  }
`;
