/**
 * High-resolution painterly animated-film assets and dynamic atmospheric textures
 * for the Winter Garden environment. Optimized nocturnal WebP layers are cached at
 * module level on first load for instant re-use and smooth 60fps canvas animation.
 */

export interface ParticleSprites {
  snowCrisp: HTMLCanvasElement;
  snowBokeh: HTMLCanvasElement;
  smokeCool: HTMLCanvasElement;
  smokeWarm: HTMLCanvasElement;
  sparkGlow: HTMLCanvasElement;
  fireGlow: HTMLCanvasElement;
  clouds: HTMLCanvasElement[];
}

export interface PaintedAssetBundle {
  ready: boolean;
  backdrop: HTMLCanvasElement;
  charLeft: HTMLCanvasElement;
  charRight: HTMLCanvasElement;
  catSleeping: HTMLCanvasElement;
  campfirePit: HTMLCanvasElement;
  pineDark: HTMLCanvasElement;
  pineSage: HTMLCanvasElement;
  birchTree: HTMLCanvasElement;
  snowBush: HTMLCanvasElement;
  particles: ParticleSprites;
}

function makeCanvas(
  w: number,
  h: number,
  dpr = 1
): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w * dpr));
  c.height = Math.max(1, Math.round(h * dpr));
  const ctx = c.getContext("2d")!;
  if (dpr !== 1) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return [c, ctx];
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function toOffscreenCanvas(img: HTMLImageElement): HTMLCanvasElement {
  const w = img.naturalWidth || img.width;
  const h = img.naturalHeight || img.height;
  const [c, ctx] = makeCanvas(w, h, 1);
  ctx.drawImage(img, 0, 0, w, h);
  return c;
}

function buildCloudSprite(w: number, h: number, seedOffset: number): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(w, h, 1);
  const blobs = [
    [0.28, 0.54, 0.14, 0.16],
    [0.44, 0.46, 0.17, 0.2],
    [0.58, 0.5, 0.16, 0.18],
    [0.72, 0.56, 0.13, 0.15],
    [0.5, 0.56, 0.22, 0.14],
  ] as const;

  for (let i = 0; i < blobs.length; i++) {
    const [bx, by, rx, ry] = blobs[i];
    const jitter = Math.sin((i + seedOffset) * 3.1) * 0.025;
    const cx = w * (bx + jitter);
    const cy = h * (by + jitter * 0.4);
    const rxPx = w * rx;
    const ryPx = h * ry;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ryPx / rxPx);
    const grad = ctx.createRadialGradient(0, -rxPx * 0.15, rxPx * 0.04, 0, 0, rxPx);
    grad.addColorStop(0, "rgba(176, 204, 234, 0.36)");
    grad.addColorStop(0.5, "rgba(116, 152, 194, 0.15)");
    grad.addColorStop(1, "rgba(42, 70, 108, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, rxPx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  return c;
}

export function createParticleSprites(): ParticleSprites {
  const [snowCrisp, scCtx] = makeCanvas(28, 28, 1);
  const scGrad = scCtx.createRadialGradient(14, 14, 0.8, 14, 14, 13.5);
  scGrad.addColorStop(0, "rgba(255, 255, 255, 1)");
  scGrad.addColorStop(0.38, "rgba(232, 243, 255, 0.92)");
  scGrad.addColorStop(0.76, "rgba(196, 222, 248, 0.28)");
  scGrad.addColorStop(1, "rgba(196, 222, 248, 0)");
  scCtx.fillStyle = scGrad;
  scCtx.fillRect(0, 0, 28, 28);

  const [snowBokeh, sbCtx] = makeCanvas(44, 44, 1);
  const sbGrad = sbCtx.createRadialGradient(22, 22, 1.5, 22, 22, 21.5);
  sbGrad.addColorStop(0, "rgba(255, 255, 255, 0.78)");
  sbGrad.addColorStop(0.42, "rgba(218, 236, 254, 0.44)");
  sbGrad.addColorStop(0.8, "rgba(182, 212, 244, 0.1)");
  sbGrad.addColorStop(1, "rgba(182, 212, 244, 0)");
  sbCtx.fillStyle = sbGrad;
  sbCtx.fillRect(0, 0, 44, 44);

  const [smokeCool, smCtx] = makeCanvas(84, 84, 1);
  const smGrad = smCtx.createRadialGradient(42, 42, 3, 42, 42, 40);
  smGrad.addColorStop(0, "rgba(176, 198, 224, 0.34)");
  smGrad.addColorStop(0.45, "rgba(130, 158, 192, 0.16)");
  smGrad.addColorStop(1, "rgba(74, 102, 138, 0)");
  smCtx.fillStyle = smGrad;
  smCtx.fillRect(0, 0, 84, 84);

  const [smokeWarm, swCtx] = makeCanvas(84, 84, 1);
  const swGrad = swCtx.createRadialGradient(42, 42, 3, 42, 42, 40);
  swGrad.addColorStop(0, "rgba(255, 198, 146, 0.32)");
  swGrad.addColorStop(0.48, "rgba(188, 168, 186, 0.16)");
  swGrad.addColorStop(1, "rgba(100, 122, 154, 0)");
  swCtx.fillStyle = swGrad;
  swCtx.fillRect(0, 0, 84, 84);

  const [sparkGlow, spCtx] = makeCanvas(34, 34, 1);
  const spGrad = spCtx.createRadialGradient(17, 17, 0.5, 17, 17, 16.5);
  spGrad.addColorStop(0, "rgba(255, 248, 204, 1)");
  spGrad.addColorStop(0.32, "rgba(255, 168, 62, 0.72)");
  spGrad.addColorStop(0.75, "rgba(234, 92, 16, 0.18)");
  spGrad.addColorStop(1, "rgba(234, 92, 16, 0)");
  spCtx.fillStyle = spGrad;
  spCtx.fillRect(0, 0, 34, 34);

  const [fireGlow, fgCtx] = makeCanvas(160, 160, 1);
  const fgGrad = fgCtx.createRadialGradient(80, 80, 4, 80, 80, 78);
  fgGrad.addColorStop(0, "rgba(255, 224, 142, 0.62)");
  fgGrad.addColorStop(0.35, "rgba(255, 138, 42, 0.28)");
  fgGrad.addColorStop(0.7, "rgba(220, 78, 18, 0.08)");
  fgGrad.addColorStop(1, "rgba(220, 78, 18, 0)");
  fgCtx.fillStyle = fgGrad;
  fgCtx.fillRect(0, 0, 160, 160);

  return {
    snowCrisp,
    snowBokeh,
    smokeCool,
    smokeWarm,
    sparkGlow,
    fireGlow,
    clouds: [
      buildCloudSprite(480, 260, 1),
      buildCloudSprite(520, 260, 2.7),
    ],
  };
}

let cachedBundlePromise: Promise<PaintedAssetBundle> | null = null;

export function loadPaintedSceneAssets(): Promise<PaintedAssetBundle> {
  if (cachedBundlePromise) return cachedBundlePromise;

  cachedBundlePromise = Promise.all([
    loadImage("/scene/winter-backdrop.webp"),
    loadImage("/scene/char-left.webp"),
    loadImage("/scene/char-right.webp"),
    loadImage("/scene/cat-sleeping.webp"),
    loadImage("/scene/campfire-pit.webp"),
    loadImage("/scene/pine-dark.webp"),
    loadImage("/scene/pine-sage.webp"),
    loadImage("/scene/birch-tree.webp"),
    loadImage("/scene/snow-bush.webp"),
  ]).then(
    ([
      backdropImg,
      charLeftImg,
      charRightImg,
      catImg,
      pitImg,
      pineDarkImg,
      pineSageImg,
      birchImg,
      bushImg,
    ]) => ({
      ready: true,
      backdrop: toOffscreenCanvas(backdropImg),
      charLeft: toOffscreenCanvas(charLeftImg),
      charRight: toOffscreenCanvas(charRightImg),
      catSleeping: toOffscreenCanvas(catImg),
      campfirePit: toOffscreenCanvas(pitImg),
      pineDark: toOffscreenCanvas(pineDarkImg),
      pineSage: toOffscreenCanvas(pineSageImg),
      birchTree: toOffscreenCanvas(birchImg),
      snowBush: toOffscreenCanvas(bushImg),
      particles: createParticleSprites(),
    })
  );

  return cachedBundlePromise;
}
