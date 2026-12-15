import * as THREE from 'three';
import {
  backgroundFragment,
  backgroundVertex,
  imageFragment,
  imageVertex,
  WALL,
  wallpaperFragment,
} from './shaders';

/**
 * One WebGL context for the whole home page, drawn on a fixed full-screen
 * canvas behind the DOM:
 *  1. ambient shader background (theme-aware, darkens over the hero)
 *  2. hero wallpaper — an endless tilted wall of the work: duotone tiles, a
 *     colour lens under the pointer, click a tile to open it; twists into a
 *     tunnel as the pinned hero's `--exit` goes 0 → 1
 *  3. DOM-synced images — every `img[data-gl]` is redrawn as a plane that
 *     bends with scroll velocity (clipped to its `[data-gl-clip]` ancestor)
 *  4. cursor reveal — hovering `[data-gl-reveal="src"]` shows that image
 *     following the pointer
 */

export interface WallItem {
  id: string;
  image: string;
  title: string;
}

export interface StageOptions {
  /** Exactly 8 items (4×2 texture atlas). */
  wall: WallItem[];
  onNavigate: (id: string) => void;
}

type Vec3 = [number, number, number];

const HERO_BG: Vec3 = [0.071, 0.071, 0.078];
const ACCENTS: [Vec3, Vec3, Vec3] = [
  [0.451, 0.792, 1.0], // sky
  [0.71, 0.631, 1.0], // violet
  [1.0, 0.706, 0.875], // pink
];

function hslToRgb(h: number, s: number, l: number): Vec3 {
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0), f(8), f(4)];
}

/** Reads the shadcn `--background` token ("224 15% 5%") as raw sRGB. */
function themeBackground(): Vec3 {
  const raw = getComputedStyle(document.documentElement).getPropertyValue('--background').trim();
  const [h, s, l] = raw.split(/\s+/).map((v) => parseFloat(v));
  if ([h, s, l].some((v) => Number.isNaN(v))) return HERO_BG;
  return hslToRgb(h, s / 100, l / 100);
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const NO_CLIP = new THREE.Vector4(-1e5, -1e5, 1e5, 1e5);

interface DomPlane {
  el: HTMLImageElement;
  mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  hover: number;
  hovered: boolean;
  ready: boolean;
  link: Element | null;
  onEnter: () => void;
  onLeave: () => void;
}

export function webglSupported() {
  try {
    const canvas = document.createElement('canvas');
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export class Stage {
  private renderer: THREE.WebGLRenderer;
  private textures = new Map<string, Promise<THREE.Texture>>();
  private loader = new THREE.TextureLoader();
  private disposed = false;
  private frame = 0;
  private timer = new THREE.Timer();
  private width = window.innerWidth;
  private height = window.innerHeight;
  // The shaders run once per pixel, so pixel density is the main cost: phones and
  // tablets draw at up to 1.25x, desktops at up to 1.5x (still crisp, far fewer pixels).
  private touch = !window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  private dpr = Math.min(window.devicePixelRatio || 1, this.touch ? 1.25 : 1.5);
  // adaptive quality: if frames run slow, drop to 1x once
  private slowFrames = 0;
  private frameCount = 0;
  private reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  private finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  private cleanups: Array<() => void> = [];

  // scroll + pointer state
  private lastScroll = window.scrollY;
  private velocity = 0;
  private mouse = new THREE.Vector2(0.5, 0.5); // 0..1, y up
  private mousePx = new THREE.Vector2(-9999, -9999);
  private smoothMouse = new THREE.Vector2(0.5, 0.5);

  // 1. background
  private bgScene = new THREE.Scene();
  private bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private bgMaterial: THREE.ShaderMaterial;

  // 2. hero wallpaper
  private heroEl: HTMLElement | null = null;
  private wallScene = new THREE.Scene();
  private wallMaterial: THREE.ShaderMaterial;
  private hoveredTile: number | null = null;
  private atlasReady = false;
  private hasMouse = 0;
  private wallTime = 0;
  private exit = 0;
  private press = { x: 0, y: 0 };

  // 3 + 4. pixel-space scene
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(45, 1, 1, 4000);
  private planes = new Map<HTMLImageElement, DomPlane>();
  private reveal: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  private revealSrc: string | null = null;
  private revealScale = 0;
  private revealPos = new THREE.Vector2();
  private planeGeometry = new THREE.PlaneGeometry(1, 1, 24, 24);

  constructor(private container: HTMLElement, private options: StageOptions) {
    this.renderer = new THREE.WebGLRenderer({ antialias: !this.touch, alpha: false, powerPreference: 'high-performance' });
    this.renderer.autoClear = false;
    this.renderer.setPixelRatio(this.dpr);
    this.timer.connect(document);
    this.renderer.setSize(this.width, this.height);
    this.renderer.domElement.style.cssText = 'display:block;width:100%;height:100%';
    container.appendChild(this.renderer.domElement);

    this.bgMaterial = new THREE.ShaderMaterial({
      vertexShader: backgroundVertex,
      fragmentShader: backgroundFragment,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uRes: { value: new THREE.Vector2(this.width, this.height) },
        uTime: { value: 0 },
        uHero: { value: 1 },
        uScroll: { value: 0 },
        uIntensity: { value: 0.2 },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uBg: { value: new THREE.Vector3(...themeBackground()) },
        uHeroBg: { value: new THREE.Vector3(...HERO_BG) },
        uA: { value: new THREE.Vector3(...ACCENTS[0]) },
        uB: { value: new THREE.Vector3(...ACCENTS[1]) },
        uC: { value: new THREE.Vector3(...ACCENTS[2]) },
      },
    });
    this.bgScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.bgMaterial));

    this.wallMaterial = new THREE.ShaderMaterial({
      vertexShader: backgroundVertex,
      fragmentShader: wallpaperFragment,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uAtlas: { value: null },
        uRes: { value: new THREE.Vector2(1, 1) },
        uMouse: { value: new THREE.Vector2() },
        uHasMouse: { value: 0 },
        uTime: { value: 0 },
        uVel: { value: 0 },
        uExit: { value: 0 },
        uDrift: { value: 0 },
        uReady: { value: 0 },
        uHeroBottom: { value: 0 },
        uHover: { value: new THREE.Vector2() },
        uHasHover: { value: 0 },
        uA: { value: new THREE.Vector3(...ACCENTS[0]) },
        uB: { value: new THREE.Vector3(...ACCENTS[1]) },
        uC: { value: new THREE.Vector3(...ACCENTS[2]) },
        uDark: { value: new THREE.Vector3(...HERO_BG) },
      },
    });
    this.wallScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.wallMaterial));
    this.buildAtlas();
    this.reveal = this.makeImageMesh(0.94, 0);
    this.reveal.visible = false;
    this.reveal.renderOrder = 10;
    this.scene.add(this.reveal);

    this.resize();
    this.bindEvents();
    this.scan();
    this.loop();
  }

  /* ── setup ─────────────────────────────────────────────────────────── */

  private texture(src: string) {
    let promise = this.textures.get(src);
    if (!promise) {
      promise = new Promise<THREE.Texture>((resolve, reject) => {
        this.loader.load(
          src,
          (tex) => {
            tex.minFilter = THREE.LinearMipmapLinearFilter;
            tex.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());
            resolve(tex);
          },
          undefined,
          reject,
        );
      });
      this.textures.set(src, promise);
    }
    return promise;
  }

  private makeImageMesh(opacity: number, gray: number) {
    const material = new THREE.ShaderMaterial({
      vertexShader: imageVertex,
      fragmentShader: imageFragment,
      transparent: true,
      depthTest: false,
      uniforms: {
        uTex: { value: null },
        uPlane: { value: new THREE.Vector2(1, 1) },
        uImage: { value: new THREE.Vector2(1, 1) },
        uHover: { value: 0 },
        uVelocity: { value: 0 },
        uOpacity: { value: opacity },
        uGray: { value: gray },
        uClip: { value: NO_CLIP.clone() },
      },
    });
    return new THREE.Mesh(this.planeGeometry, material);
  }

  /** Draw the 8 project images into one 4×2 atlas texture (cover-cropped). */
  private buildAtlas() {
    const cell = 512;
    const canvas = document.createElement('canvas');
    canvas.width = cell * 4;
    canvas.height = cell * 2;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#121214';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const loads = this.options.wall.slice(0, 8).map(
      (item, i) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          img.decoding = 'async';
          img.onload = () => {
            const scale = Math.max(cell / img.width, cell / img.height);
            const w = img.width * scale;
            const h = img.height * scale;
            // uv row 0 is the bottom of the texture (flipY): atlas row r sits at canvas row 1 - r
            const col = i % 4;
            const row = 1 - Math.floor(i / 4);
            ctx.save();
            ctx.beginPath();
            ctx.rect(col * cell, row * cell, cell, cell);
            ctx.clip();
            ctx.drawImage(img, col * cell + (cell - w) / 2, row * cell + (cell - h) / 2, w, h);
            ctx.restore();
            resolve();
          };
          img.onerror = () => resolve();
          img.src = item.image;
        }),
    );
    Promise.all(loads).then(() => {
      if (this.disposed) return;
      const texture = new THREE.CanvasTexture(canvas);
      texture.generateMipmaps = false;
      texture.minFilter = THREE.LinearFilter;
      this.wallMaterial.uniforms.uAtlas.value = texture;
      this.atlasReady = true;
    });
  }

  /** JS mirror of the shader's toWall(): which project tile is under a CSS-px point? */
  private wallTile(px: number, py: number): number | null {
    const H = this.height;
    let x = (px - this.width / 2) / H;
    let y = (H / 2 - py) / H;
    const smooth = (e0: number, e1: number, v: number) => {
      const t = THREE.MathUtils.clamp((v - e0) / (e1 - e0), 0, 1);
      return t * t * (3 - 2 * t);
    };
    // mat2(c,-s,s,c) * p  →  (c*x + s*y, -s*x + c*y)
    const rotate = (a: number) => {
      const c = Math.cos(a);
      const s = Math.sin(a);
      [x, y] = [c * x + s * y, -s * x + c * y];
    };
    rotate(this.exit * WALL.twist * (1 - smooth(0, 1.4, Math.hypot(x, y))));
    x *= 1 + this.exit * WALL.zoom;
    y *= 1 + this.exit * WALL.zoom;
    rotate(WALL.tilt);
    let qx = x * WALL.cells + this.wallTime * 0.04;
    const qy = y * WALL.cells + this.wallTime * 0.025 + this.exit * 1.5;
    qx += (((Math.floor(qy) % 2) + 2) % 2) * 0.5;
    const fx = qx - Math.floor(qx);
    const fy = qy - Math.floor(qy);
    const g = WALL.gutter;
    if (fx < g || fx > 1 - g || fy < g || fy > 1 - g) return null;
    const ix = Math.floor(qx);
    const iy = Math.floor(qy);
    this.wallMaterial.uniforms.uHover.value.set(ix, iy);
    return ((((ix * 3 + iy * 5) % 8) + 8) % 8);
  }

  /* ── events ────────────────────────────────────────────────────────── */

  private on<K extends keyof WindowEventMap>(
    target: Window | HTMLElement,
    type: K,
    handler: (event: WindowEventMap[K]) => void,
    options?: AddEventListenerOptions,
  ) {
    target.addEventListener(type, handler as EventListener, options);
    this.cleanups.push(() => target.removeEventListener(type, handler as EventListener, options));
  }

  private bindEvents() {
    this.on(window, 'resize', () => this.resize());

    this.on(window, 'pointermove', (event) => {
      this.mousePx.set(event.clientX, event.clientY);
      this.mouse.set(event.clientX / this.width, 1 - event.clientY / this.height);
      if (!this.hasMouse) this.smoothMouse.copy(this.mouse);
      this.hasMouse = 1;
      // the target isn't always an Element (document, text nodes in SVG…)
      const target = event.target;
      this.updateReveal(
        target instanceof Element ? target : target instanceof Node ? target.parentElement : null,
      );
    }, { passive: true });


    // Re-scan when lazily-loaded sections add images.
    let pending = 0;
    const observer = new MutationObserver(() => {
      window.clearTimeout(pending);
      pending = window.setTimeout(() => this.scan(), 150);
    });
    observer.observe(document.body, { childList: true, subtree: true });

    // Theme switch (class on <html>).
    const themeObserver = new MutationObserver(() => {
      this.bgMaterial.uniforms.uBg.value.set(...themeBackground());
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    this.cleanups.push(() => {
      observer.disconnect();
      themeObserver.disconnect();
      window.clearTimeout(pending);
    });
  }

  private bindHero(hero: HTMLElement) {
    const interactive = (target: EventTarget | null) =>
      target instanceof Element && !!target.closest('a, button, input, textarea, select');

    this.on(hero, 'pointerdown', (event) => {
      this.press = { x: event.clientX, y: event.clientY };
    });
    this.on(hero, 'click', (event) => {
      if (interactive(event.target)) return;
      if (Math.hypot(event.clientX - this.press.x, event.clientY - this.press.y) > 6) return;
      const tile = this.wallTile(event.clientX, event.clientY);
      const item = tile === null ? undefined : this.options.wall[tile];
      if (item) this.options.onNavigate(item.id);
    });
  }

  /** Attach DOM-synced planes for new `img[data-gl]`, drop removed ones. */
  private scan() {
    if (this.disposed) return;

    if (!this.heroEl) {
      const hero = document.querySelector<HTMLElement>('[data-gl-hero]');
      if (hero) {
        this.heroEl = hero;
        this.bindHero(hero);
      }
    }

    for (const [el, plane] of this.planes) {
      if (!el.isConnected) this.removePlane(plane);
    }

    document.querySelectorAll<HTMLImageElement>('img[data-gl]').forEach((el) => {
      if (this.planes.has(el)) return;
      const mesh = this.makeImageMesh(0, Number(el.dataset.glGray ?? 0.35));
      mesh.visible = false;
      const link = el.closest('a');
      const plane: DomPlane = {
        el,
        mesh,
        hover: 0,
        hovered: false,
        ready: false,
        link,
        onEnter: () => { plane.hovered = true; },
        onLeave: () => { plane.hovered = false; },
      };
      link?.addEventListener('pointerenter', plane.onEnter);
      link?.addEventListener('pointerleave', plane.onLeave);
      link?.addEventListener('focus', plane.onEnter);
      link?.addEventListener('blur', plane.onLeave);
      this.planes.set(el, plane);
      this.scene.add(mesh);

      const src = el.currentSrc || el.src;
      this.texture(src)
        .then((tex) => {
          if (this.disposed || !this.planes.has(el)) return;
          mesh.material.uniforms.uTex.value = tex;
          const img = tex.image as HTMLImageElement;
          mesh.material.uniforms.uImage.value.set(img.width, img.height);
          plane.ready = true;
          el.dataset.glReady = '';
        })
        .catch(() => undefined);
    });
  }

  private removePlane(plane: DomPlane) {
    plane.link?.removeEventListener('pointerenter', plane.onEnter);
    plane.link?.removeEventListener('pointerleave', plane.onLeave);
    plane.link?.removeEventListener('focus', plane.onEnter);
    plane.link?.removeEventListener('blur', plane.onLeave);
    this.scene.remove(plane.mesh);
    plane.mesh.material.dispose();
    delete plane.el.dataset.glReady;
    this.planes.delete(plane.el);
  }

  private updateReveal(target: Element | null) {
    if (!this.finePointer.matches) return;
    const row = typeof target?.closest === 'function' ? target.closest<HTMLElement>('[data-gl-reveal]') : null;
    const src = row?.dataset.glReveal ?? null;
    if (src === this.revealSrc) return;
    this.revealSrc = src;
    if (!src) return;
    if (this.revealScale < 0.05) this.revealPos.copy(this.mousePx);
    this.texture(src)
      .then((tex) => {
        if (this.revealSrc !== src) return;
        const u = this.reveal.material.uniforms;
        u.uTex.value = tex;
        const img = tex.image as HTMLImageElement;
        u.uImage.value.set(img.width, img.height);
      })
      .catch(() => undefined);
  }

  /* ── frame ─────────────────────────────────────────────────────────── */

  /** After the first second, if most frames are slower than ~40fps, render at 1x. */
  private adapt(delta: number) {
    if (this.dpr <= 1 || this.frameCount > 240) return;
    this.frameCount++;
    if (this.frameCount < 60) return; // skip start-up frames (textures, layout)
    if (delta > 1 / 40) this.slowFrames++;
    if (this.slowFrames > 45) {
      this.dpr = 1;
      this.renderer.setPixelRatio(1);
      this.resize();
    }
  }

  private resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.renderer.setSize(this.width, this.height);
    this.bgMaterial.uniforms.uRes.value.set(this.width, this.height);

    const distance = 800;
    this.camera.aspect = this.width / this.height;
    this.camera.fov = (2 * Math.atan(this.height / 2 / distance) * 180) / Math.PI;
    this.camera.position.set(0, 0, distance);
    this.camera.updateProjectionMatrix();
    this.wallMaterial.uniforms.uRes.value.set(this.width * this.dpr, this.height * this.dpr);
  }

  private loop = () => {
    if (this.disposed) return;
    this.frame = requestAnimationFrame(this.loop);
    this.render();
  };

  private render() {
    const reduced = this.reduced.matches;
    this.timer.update();
    const rawDelta = this.timer.getDelta();
    const delta = Math.min(rawDelta, 0.05);
    this.adapt(rawDelta);
    const time = reduced ? 0 : this.timer.getElapsed();

    const scroll = window.scrollY;
    const raw = reduced ? 0 : scroll - this.lastScroll;
    this.lastScroll = scroll;
    this.velocity = lerp(this.velocity, raw, 0.18);
    this.smoothMouse.lerp(this.mouse, 0.06);

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - this.height);
    const heroRect = this.heroEl?.getBoundingClientRect();
    const heroMix = heroRect ? THREE.MathUtils.clamp(heroRect.bottom / Math.max(1, heroRect.height), 0, 1) : 0;

    // 1. background
    const bg = this.bgMaterial.uniforms;
    bg.uTime.value = time;
    bg.uHero.value = heroMix;
    bg.uScroll.value = scroll / maxScroll;
    bg.uIntensity.value = lerp(0.09, 0.24, heroMix);
    bg.uMouse.value.copy(this.smoothMouse);

    this.renderer.clear();
    this.renderer.render(this.bgScene, this.bgCamera);

    // 2. hero wallpaper
    if (heroRect && heroRect.bottom > 0 && heroRect.top < this.height && this.heroEl) {
      this.exit = reduced ? 0 : THREE.MathUtils.clamp(parseFloat(this.heroEl.style.getPropertyValue('--exit')) || 0, 0, 1);
      this.wallTime = time;
      const w = this.wallMaterial.uniforms;
      w.uTime.value = time;
      w.uExit.value = this.exit;
      w.uDrift.value = this.exit * 1.5;
      w.uVel.value = this.velocity;
      // The hero's terminal build switches the wall on (data-wall="on").
      const wallOn = this.heroEl.dataset.wall !== 'off' && this.atlasReady;
      w.uReady.value = lerp(w.uReady.value, wallOn ? 1 : 0, reduced ? 1 : 0.035);
      w.uHasMouse.value = lerp(w.uHasMouse.value, this.hasMouse && this.mousePx.y < heroRect.bottom ? 1 : 0, 0.1);
      w.uMouse.value.set(this.smoothMouse.x * this.width * this.dpr, this.smoothMouse.y * this.height * this.dpr);
      w.uHeroBottom.value = (this.height - heroRect.bottom) * this.dpr;

      const overHero = this.finePointer.matches && this.mousePx.y >= heroRect.top && this.mousePx.y <= heroRect.bottom;
      const target = overHero ? document.elementFromPoint(this.mousePx.x, this.mousePx.y) : null;
      const onControl = !!target?.closest('a, button');
      const tile = overHero && !onControl ? this.wallTile(this.mousePx.x, this.mousePx.y) : null;
      w.uHasHover.value = tile === null ? 0 : 1;
      if (tile !== this.hoveredTile) {
        this.hoveredTile = tile;
        this.heroEl.style.cursor = tile === null ? '' : 'pointer';
        this.heroEl.dataset.hoverProject = tile === null ? '' : this.options.wall[tile]?.title ?? '';
      }

      this.renderer.render(this.wallScene, this.bgCamera);
    }

    // 3. DOM-synced images
    const dpr = this.dpr;
    for (const plane of this.planes.values()) {
      const { el, mesh } = plane;
      const rect = el.getBoundingClientRect();
      const onScreen = plane.ready && rect.bottom > -50 && rect.top < this.height + 50 && rect.width > 0;
      mesh.visible = onScreen;
      if (!onScreen) continue;
      const u = mesh.material.uniforms;
      // Rotated ancestors ([data-gl-rotate]): the rect is an axis-aligned bounding
      // box, so use the layout size + the ancestor's rotation instead.
      const rotor = el.closest<HTMLElement>('[data-gl-rotate]');
      let angle = 0;
      let w = rect.width;
      let h = rect.height;
      if (rotor) {
        const t = getComputedStyle(rotor).transform;
        if (t && t !== 'none') {
          const m = new DOMMatrixReadOnly(t);
          angle = Math.atan2(m.b, m.a);
          const scale = Math.hypot(m.a, m.b);
          w = el.offsetWidth * scale;
          h = el.offsetHeight * scale;
        }
      }
      mesh.scale.set(w, h, 1);
      mesh.rotation.z = -angle;
      mesh.position.set(rect.left + rect.width / 2 - this.width / 2, this.height / 2 - rect.top - rect.height / 2, 0);
      u.uPlane.value.set(w, h);
      u.uVelocity.value = this.velocity;
      plane.hover = lerp(plane.hover, plane.hovered ? 1 : 0, 0.1);
      u.uHover.value = plane.hover;
      u.uOpacity.value = lerp(u.uOpacity.value, 1, 0.08);

      const clipEl = el.closest('[data-gl-clip]');
      if (clipEl) {
        const c = clipEl.getBoundingClientRect();
        u.uClip.value.set(c.left * dpr, (this.height - c.bottom) * dpr, c.right * dpr, (this.height - c.top) * dpr);
      }
    }

    // 4. cursor reveal
    const showReveal = !!this.revealSrc && this.reveal.material.uniforms.uTex.value;
    this.revealScale = lerp(this.revealScale, showReveal ? 1 : 0, 0.12);
    this.reveal.visible = this.revealScale > 0.01;
    if (this.reveal.visible) {
      const prevX = this.revealPos.x;
      const prevY = this.revealPos.y;
      this.revealPos.lerp(this.mousePx, reduced ? 1 : 0.14);
      const w = Math.min(420, this.width * 0.28);
      const h = w * 1.22;
      const s = this.revealScale;
      this.reveal.scale.set(w * s, h * s, 1);
      this.reveal.position.set(this.revealPos.x + w * 0.35 - this.width / 2, this.height / 2 - this.revealPos.y, 0);
      this.reveal.rotation.z = reduced ? 0 : THREE.MathUtils.clamp((this.revealPos.x - prevX) * -0.004, -0.25, 0.25);
      const u = this.reveal.material.uniforms;
      u.uPlane.value.set(w, h);
      u.uVelocity.value = reduced ? 0 : (this.revealPos.y - prevY) * 2;
      u.uHover.value = s;
    }

    this.renderer.clearDepth();
    this.renderer.render(this.scene, this.camera);
  }

  /* ── teardown ──────────────────────────────────────────────────────── */

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frame);
    this.cleanups.forEach((fn) => fn());
    for (const plane of this.planes.values()) this.removePlane(plane);
    if (this.heroEl) this.heroEl.style.cursor = '';
    this.wallMaterial.uniforms.uAtlas.value?.dispose();
    this.wallMaterial.dispose();
    this.reveal.material.dispose();
    this.planeGeometry.dispose();
    this.bgMaterial.dispose();
    this.textures.forEach((promise) => promise.then((tex) => tex.dispose()).catch(() => undefined));
    this.timer.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
