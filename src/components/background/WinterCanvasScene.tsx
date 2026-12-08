import { useEffect, useRef } from "react";
import {
  getWindState,
  subscribeWind,
  type WindState,
} from "../../utils/windController";
import {
  createParticleSprites,
  loadPaintedSceneAssets,
  type PaintedAssetBundle,
  type ParticleSprites,
} from "./painterlyAssets";
import { drawClearingScene } from "./sceneCharacters";

interface CloudInstance {
  x: number;
  yFrac: number;
  scale: number;
  speedFactor: number;
  alpha: number;
  variant: number;
}

interface TreePlacement {
  xFrac: number;
  bottomOffset: number;
  heightPx: number;
  kind: "pineDark" | "pineSage" | "birch";
  flip: boolean;
  stiffness: number;
  freq: number;
  phase: number;
  desktopOnly?: boolean;
}

interface BushPlacement {
  xFrac: number;
  bottomOffset: number;
  widthPx: number;
  flip: boolean;
  phase: number;
  desktopOnly?: boolean;
}

interface GrassBlade {
  dx: number;
  height: number;
  restLean: number;
  flex: number;
  freq: number;
  phase: number;
  width: number;
  color: string;
}

interface GrassPlacement {
  xFrac: number;
  bottomOffset: number;
  desktopOnly?: boolean;
  blades: GrassBlade[];
}

interface Snowflake {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVy: number;
  radius: number;
  layer: 0 | 1 | 2 | 3;
  alpha: number;
  windFactor: number;
  flutterAmp: number;
  flutterFreq: number;
  phase: number;
}

interface SmokePuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  growRate: number;
  age: number;
  maxAge: number;
  maxAlpha: number;
  phase: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  age: number;
  maxAge: number;
  jitterFreq: number;
  jitterAmp: number;
  phase: number;
}

interface SpindriftWisp {
  x: number;
  yFrac: number;
  width: number;
  height: number;
  speed: number;
  alpha: number;
  phase: number;
}

const TREES: TreePlacement[] = [
  { xFrac: 0.038, bottomOffset: 112, heightPx: 410, kind: "pineDark", flip: false, stiffness: 0.9, freq: 1.32, phase: 0.3 },
  { xFrac: 0.118, bottomOffset: 132, heightPx: 335, kind: "birch", flip: false, stiffness: 1.04, freq: 1.5, phase: 1.1, desktopOnly: true },
  { xFrac: 0.175, bottomOffset: 146, heightPx: 265, kind: "pineSage", flip: true, stiffness: 1.08, freq: 1.65, phase: 2.2, desktopOnly: true },
  { xFrac: 0.962, bottomOffset: 110, heightPx: 418, kind: "pineDark", flip: true, stiffness: 0.88, freq: 1.28, phase: 1.4 },
  { xFrac: 0.884, bottomOffset: 130, heightPx: 340, kind: "birch", flip: true, stiffness: 1.02, freq: 1.48, phase: 2.7, desktopOnly: true },
  { xFrac: 0.822, bottomOffset: 148, heightPx: 270, kind: "pineSage", flip: false, stiffness: 1.1, freq: 1.62, phase: 0.7, desktopOnly: true },
];

const BUSHES: BushPlacement[] = [
  { xFrac: 0.055, bottomOffset: 62, widthPx: 185, flip: false, phase: 0.5 },
  { xFrac: 0.155, bottomOffset: 86, widthPx: 145, flip: true, phase: 1.8, desktopOnly: true },
  { xFrac: 0.945, bottomOffset: 60, widthPx: 192, flip: true, phase: 1.2 },
  { xFrac: 0.845, bottomOffset: 84, widthPx: 148, flip: false, phase: 2.5, desktopOnly: true },
];

const GRASS_CLUSTERS: GrassPlacement[] = [
  {
    xFrac: 0.095,
    bottomOffset: 54,
    blades: [
      { dx: -7, height: 18, restLean: -3, flex: 1.05, freq: 2.4, phase: 0.2, width: 1.5, color: "#4c6a7d" },
      { dx: -2, height: 24, restLean: -1, flex: 1.25, freq: 2.1, phase: 0.9, width: 1.6, color: "#3d586b" },
      { dx: 3, height: 20, restLean: 3, flex: 1.15, freq: 2.6, phase: 1.6, width: 1.4, color: "#5c7c8f" },
      { dx: 8, height: 15, restLean: 5, flex: 0.95, freq: 2.9, phase: 2.3, width: 1.3, color: "#506e81" },
    ],
  },
  {
    xFrac: 0.21,
    bottomOffset: 64,
    desktopOnly: true,
    blades: [
      { dx: -5, height: 16, restLean: -3, flex: 1.0, freq: 2.5, phase: 1.1, width: 1.4, color: "#506e81" },
      { dx: 0, height: 22, restLean: 0, flex: 1.22, freq: 2.2, phase: 1.8, width: 1.5, color: "#3d586b" },
      { dx: 5, height: 17, restLean: 4, flex: 1.1, freq: 2.7, phase: 2.5, width: 1.3, color: "#5c7c8f" },
    ],
  },
  {
    xFrac: 0.79,
    bottomOffset: 64,
    desktopOnly: true,
    blades: [
      { dx: -5, height: 17, restLean: -3, flex: 1.02, freq: 2.5, phase: 0.8, width: 1.4, color: "#506e81" },
      { dx: 0, height: 21, restLean: 0, flex: 1.2, freq: 2.2, phase: 1.5, width: 1.5, color: "#3d586b" },
      { dx: 5, height: 15, restLean: 3, flex: 0.98, freq: 2.7, phase: 2.3, width: 1.3, color: "#5c7c8f" },
    ],
  },
  {
    xFrac: 0.905,
    bottomOffset: 54,
    blades: [
      { dx: -7, height: 16, restLean: -4, flex: 1.0, freq: 2.7, phase: 0.3, width: 1.4, color: "#506e81" },
      { dx: -2, height: 22, restLean: -1, flex: 1.22, freq: 2.2, phase: 1.0, width: 1.6, color: "#3d586b" },
      { dx: 3, height: 24, restLean: 2, flex: 1.28, freq: 2.05, phase: 1.7, width: 1.5, color: "#4c6a7d" },
      { dx: 8, height: 17, restLean: 4, flex: 1.06, freq: 2.5, phase: 2.4, width: 1.3, color: "#5c7c8f" },
    ],
  },
];

function createSnowflakes(w: number, h: number): Snowflake[] {
  const isCompact = w < 640;
  const counts: [number, number, number, number] = isCompact
    ? [28, 28, 22, 12]
    : [48, 46, 36, 20];
  const flakes: Snowflake[] = [];

  for (let layer = 0 as 0 | 1 | 2 | 3; layer <= 3; layer = (layer + 1) as 0 | 1 | 2 | 3) {
    for (let i = 0; i < counts[layer]; i++) {
      const r = Math.random();
      const baseVy =
        layer === 0
          ? 18 + r * 12
          : layer === 1
            ? 30 + r * 18
            : layer === 2
              ? 46 + r * 22
              : 66 + r * 26;
      const radius =
        layer === 0
          ? 1.1 + r * 1.0
          : layer === 1
            ? 2.0 + r * 1.4
            : layer === 2
              ? 3.1 + r * 1.8
              : 4.8 + r * 2.8;
      const windFactor =
        layer === 0
          ? 65 + r * 22
          : layer === 1
            ? 125 + r * 36
            : layer === 2
              ? 195 + r * 48
              : 270 + r * 60;
      const alpha =
        layer === 0
          ? 0.34 + r * 0.22
          : layer === 1
            ? 0.52 + r * 0.24
            : layer === 2
              ? 0.68 + r * 0.24
              : 0.56 + r * 0.26;

      flakes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: 0,
        vy: baseVy,
        baseVy,
        radius,
        layer,
        alpha,
        windFactor,
        flutterAmp: 12 + layer * 9 + r * 14,
        flutterFreq: 1.2 + r * 1.4,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }
  return flakes;
}

function createClouds(w: number): CloudInstance[] {
  return [
    { x: w * 0.14, yFrac: 0.14, scale: 1.05, speedFactor: 1.0, alpha: 0.32, variant: 0 },
    { x: w * 0.48, yFrac: 0.11, scale: 1.25, speedFactor: 0.85, alpha: 0.24, variant: 1 },
    { x: w * 0.78, yFrac: 0.19, scale: 0.95, speedFactor: 1.15, alpha: 0.28, variant: 0 },
  ];
}

function createSpindrift(w: number): SpindriftWisp[] {
  const count = w < 640 ? 6 : 12;
  const items: SpindriftWisp[] = [];
  for (let i = 0; i < count; i++) {
    items.push({
      x: Math.random() * w,
      yFrac: Math.random(),
      width: 64 + Math.random() * 110,
      height: 5 + Math.random() * 7,
      speed: 145 + Math.random() * 120,
      alpha: 0.08 + Math.random() * 0.08,
      phase: Math.random() * Math.PI * 2,
    });
  }
  return items;
}

/**
 * Draws the environmental backdrop using cover scaling anchored toward the snowy lower
 * clearing so mountains, twilight sky, and snow horizon frame cleanly across desktop and mobile.
 */
function drawBackdropCover(
  ctx: CanvasRenderingContext2D,
  backdrop: HTMLCanvasElement,
  width: number,
  height: number,
  parallaxY: number
) {
  const srcW = backdrop.width;
  const srcH = backdrop.height;
  const scale = Math.max(width / srcW, (height + 48) / srcH);
  const drawW = srcW * scale;
  const drawH = srcH * scale;
  const dx = (width - drawW) * 0.5;
  const dy = (height - drawH) * 0.82 - parallaxY * 0.45;
  ctx.drawImage(backdrop, dx, dy, drawW, drawH);
}

/**
 * Draws a tree sprite using smooth articulated horizontal bands from anchored root
 * base to crown tip so pine boughs and birch branches sway organically in wind gusts.
 */
function drawSwayingTree(
  ctx: CanvasRenderingContext2D,
  sprite: HTMLCanvasElement,
  baseX: number,
  baseY: number,
  targetH: number,
  flip: boolean,
  stiffness: number,
  freq: number,
  phase: number,
  wind: WindState
): number {
  const t = wind.reducedMotion ? 0 : wind.time;
  const windPush = wind.reducedMotion ? 0 : wind.x;
  const gust = wind.reducedMotion ? 0 : wind.gust;

  const naturalBend = windPush * (15 + gust * 11) * stiffness;
  const swayWave = wind.reducedMotion
    ? 0
    : (Math.sin(t * freq + phase) * 2.4 + Math.sin(t * freq * 2.1 + phase * 1.4) * 1.1) *
      (0.5 + gust * 1.1);
  const crownOffsetX = naturalBend + swayWave;

  const targetW = (sprite.width / sprite.height) * targetH;
  const bands = 14;
  const srcBandH = sprite.height / bands;
  const dstBandH = targetH / bands;

  // Soft snow-contact shadow beneath tree trunk
  ctx.save();
  ctx.translate(baseX + crownOffsetX * 0.16, baseY);
  ctx.scale(1, 0.24);
  const sh = ctx.createRadialGradient(0, 0, targetW * 0.08, 0, 0, targetW * 0.42);
  sh.addColorStop(0, "rgba(12, 24, 42, 0.42)");
  sh.addColorStop(1, "rgba(12, 24, 42, 0)");
  ctx.fillStyle = sh;
  ctx.beginPath();
  ctx.arc(0, 0, targetW * 0.42, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  for (let b = 0; b < bands; b++) {
    // Index 0 = bottom root, index bands-1 = top tip
    const fracBottom = b / bands;
    const fracMid = (b + 0.5) / bands;
    const curve = Math.pow(fracMid, 1.55);
    const localHarmonic = wind.reducedMotion
      ? 0
      : Math.sin(t * (freq + 0.4) + phase - fracMid * 1.2) * (1.5 * curve);
    const offsetX = crownOffsetX * curve + localHarmonic;

    const sy = sprite.height - (b + 1) * srcBandH;
    const sh = b === bands - 1 ? srcBandH : srcBandH + 1.5;
    const dy = baseY - (b + 1) * dstBandH;
    const dh = b === bands - 1 ? dstBandH : dstBandH + 1.2;

    ctx.save();
    ctx.translate(baseX + offsetX, dy);
    if (flip) ctx.scale(-1, 1);
    ctx.drawImage(
      sprite,
      0,
      Math.max(0, sy),
      sprite.width,
      Math.min(sprite.height - sy, sh),
      -targetW * 0.5,
      0,
      targetW,
      dh
    );
    ctx.restore();
    void fracBottom;
  }
  ctx.restore();

  return (crownOffsetX / Math.max(120, targetH)) * 45;
}

function drawSwayingBush(
  ctx: CanvasRenderingContext2D,
  sprite: HTMLCanvasElement,
  baseX: number,
  baseY: number,
  targetW: number,
  flip: boolean,
  phase: number,
  wind: WindState
) {
  const t = wind.reducedMotion ? 0 : wind.time;
  const gust = wind.reducedMotion ? 0 : wind.gust;
  const shear = wind.reducedMotion
    ? 0
    : wind.x * (0.045 + gust * 0.04) + Math.sin(t * 2.35 + phase) * 0.015;

  const targetH = (sprite.height / sprite.width) * targetW;

  // Ground contact shadow
  ctx.save();
  ctx.translate(baseX + shear * targetH * 0.2, baseY - 2);
  ctx.scale(1, 0.22);
  const sh = ctx.createRadialGradient(0, 0, targetW * 0.1, 0, 0, targetW * 0.52);
  sh.addColorStop(0, "rgba(12, 24, 42, 0.46)");
  sh.addColorStop(1, "rgba(12, 24, 42, 0)");
  ctx.fillStyle = sh;
  ctx.beginPath();
  ctx.arc(0, 0, targetW * 0.52, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(baseX, baseY);
  ctx.transform(1, 0, -shear, 1, 0, 0);
  if (flip) ctx.scale(-1, 1);
  ctx.drawImage(sprite, -targetW * 0.5, -targetH, targetW, targetH);
  ctx.restore();
}

function drawGrassCluster(
  ctx: CanvasRenderingContext2D,
  cluster: GrassPlacement,
  baseX: number,
  baseY: number,
  wind: WindState
): number {
  const t = wind.reducedMotion ? 0 : wind.time;
  let sampleDx = 0;

  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < cluster.blades.length; i++) {
    const b = cluster.blades[i];
    const windBend = wind.reducedMotion
      ? 0
      : wind.x * b.flex * (16 + wind.gust * 12) +
        Math.sin(t * b.freq + b.phase) * (2.6 + wind.strength * 4.5);
    const tipDx = b.restLean + windBend;
    if (i === 1) sampleDx = tipDx;

    const x0 = baseX + b.dx;
    const tipX = x0 + tipDx;
    const tipY = baseY - b.height;

    ctx.strokeStyle = b.color;
    ctx.lineWidth = b.width;
    ctx.beginPath();
    ctx.moveTo(x0, baseY);
    ctx.quadraticCurveTo(x0 + tipDx * 0.34, baseY - b.height * 0.55, tipX, tipY);
    ctx.stroke();
  }
  ctx.restore();

  return sampleDx;
}

declare global {
  interface Window {
    __WINTER_SCENE_METRICS__?: {
      cloud0X: number;
      treeCrownAngleDeg: number;
      grassTipDx: number;
      flameTipX: number;
      flameTipY: number;
      smokeCount: number;
      sparkCount: number;
      snowCount: number;
    };
  }
}

export default function WinterCanvasScene() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(2, window.devicePixelRatio || 1);
    let scrollY = window.scrollY;
    let renderedStaticOnce = false;
    let disposed = false;

    const fallbackParticles: ParticleSprites = createParticleSprites();
    let loadedAssets: PaintedAssetBundle | null = null;

    let flakes = createSnowflakes(width, height);
    let clouds = createClouds(width);
    let spindrift = createSpindrift(width);
    const smokePuffs: SmokePuff[] = [];
    const sparks: Spark[] = [];
    const pineDust: Spark[] = [];
    let smokeCooldown = 0;
    let sparkCooldown = 0;
    let dustCooldown = 0;

    const configureCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    configureCanvas();

    loadPaintedSceneAssets()
      .then((bundle) => {
        if (disposed) return;
        loadedAssets = bundle;
        renderedStaticOnce = false;
        const currentWind = getWindState();
        if (currentWind.reducedMotion) {
          renderFrame(currentWind);
          renderedStaticOnce = true;
        }
      })
      .catch((err) => {
        console.error("Failed to load winter scene assets:", err);
      });

    const onResize = () => {
      configureCanvas();
      flakes = createSnowflakes(width, height);
      clouds = createClouds(width);
      spindrift = createSpindrift(width);
      renderedStaticOnce = false;
      const currentWind = getWindState();
      if (currentWind.reducedMotion) {
        renderFrame(currentWind);
        renderedStaticOnce = true;
      }
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const renderFrame = (wind: WindState) => {
      const t = wind.reducedMotion ? 0 : wind.time;
      const dt = wind.reducedMotion ? 0 : wind.dt;
      const isMobile = width < 768;

      ctx.clearRect(0, 0, width, height);

      if (!loadedAssets) {
        // Seamless nocturnal fallback sky during rapid initial WebP decode
        const sky = ctx.createLinearGradient(0, 0, 0, height);
        sky.addColorStop(0, "#0b192c");
        sky.addColorStop(0.55, "#193556");
        sky.addColorStop(1, "#2a496b");
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, width, height);
        return;
      }

      const assets = loadedAssets;
      const particles = loadedAssets.particles ?? fallbackParticles;

      // 1. Painterly night winter backdrop with subtle mountain-valley parallax
      const parallaxY = Math.min(48, scrollY * 0.032);
      drawBackdropCover(ctx, assets.backdrop, width, height, parallaxY);

      // 2. Soft drifting moonlit clouds gliding with atmospheric wind
      for (const cloud of clouds) {
        if (!wind.reducedMotion) {
          cloud.x += (11 * cloud.speedFactor + wind.x * 26 * cloud.speedFactor) * dt;
          if (cloud.x > width + 280) cloud.x = -280;
          if (cloud.x < -280) cloud.x = width + 280;
        }
        const sprite = particles.clouds[cloud.variant % particles.clouds.length];
        const cw = sprite.width * cloud.scale * (isMobile ? 0.68 : 1);
        const ch = sprite.height * cloud.scale * (isMobile ? 0.68 : 1);
        const cy = height * cloud.yFrac - parallaxY * 0.2;
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        ctx.globalAlpha = cloud.alpha;
        ctx.drawImage(sprite, cloud.x - cw * 0.5, cy - ch * 0.5, cw, ch);
        ctx.restore();
      }

      // 3. Far depth snowfall drifting across distant valley peaks
      for (const flake of flakes) {
        if (flake.layer !== 0) continue;
        drawSnowflake(ctx, flake, wind, t, dt, width, height, particles);
      }

      // 4. Articulated swaying snow-laden pines & frosted winter birches
      const treeScaleBase = isMobile ? 0.58 : Math.min(1.06, Math.max(0.84, width / 1380));
      let sampleCrownAngle = 0;

      for (const tree of TREES) {
        if (tree.desktopOnly && isMobile) continue;
        const sprite =
          tree.kind === "pineDark"
            ? assets.pineDark
            : tree.kind === "pineSage"
              ? assets.pineSage
              : assets.birchTree;
        const tx = width * tree.xFrac;
        const ty = height - (isMobile ? tree.bottomOffset - 36 : tree.bottomOffset);
        const angle = drawSwayingTree(
          ctx,
          sprite,
          tx,
          ty,
          tree.heightPx * treeScaleBase,
          tree.flip,
          tree.stiffness,
          tree.freq,
          tree.phase,
          wind
        );
        if (tree === TREES[0]) sampleCrownAngle = angle;
      }

      // Gust-shed snow powder off pine boughs during brisk gusts
      if (!wind.reducedMotion) {
        dustCooldown -= dt;
        if (wind.gust > 0.48 && dustCooldown <= 0 && pineDust.length < 24) {
          const visibleTrees = TREES.filter((tr) => !(tr.desktopOnly && isMobile));
          const src = visibleTrees[Math.floor(Math.random() * visibleTrees.length)];
          if (src) {
            pineDust.push({
              x: width * src.xFrac + (Math.random() - 0.5) * 34,
              y: height - src.bottomOffset - 80 - Math.random() * 90,
              vx: wind.x * 165,
              vy: 16 + Math.random() * 24,
              radius: 1.4 + Math.random() * 1.4,
              age: 0,
              maxAge: 1.5 + Math.random() * 0.8,
              jitterFreq: 4,
              jitterAmp: 12,
              phase: Math.random() * 6,
            });
          }
          dustCooldown = 0.08;
        }
        for (let i = pineDust.length - 1; i >= 0; i--) {
          const p = pineDust[i];
          p.age += dt;
          if (p.age >= p.maxAge) {
            pineDust.splice(i, 1);
            continue;
          }
          p.vx += (wind.x * 230 - p.vx) * Math.min(1, dt * 4);
          p.vy += 12 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          const a = (1 - p.age / p.maxAge) * 0.72;
          ctx.fillStyle = `rgba(228, 240, 255, ${a.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 5. Snow-covered foreground bushes
      const bushScaleBase = isMobile ? 0.65 : Math.min(1.04, Math.max(0.84, width / 1380));
      for (const bush of BUSHES) {
        if (bush.desktopOnly && isMobile) continue;
        drawSwayingBush(
          ctx,
          assets.snowBush,
          width * bush.xFrac,
          height - (isMobile ? bush.bottomOffset - 16 : bush.bottomOffset),
          bush.widthPx * bushScaleBase,
          bush.flip,
          bush.phase,
          wind
        );
      }

      // 6. Ground-level blowing snow spindrift mist during breezes & gusts
      if (!wind.reducedMotion && wind.strength > 0.14) {
        const groundZoneTop = height - (isMobile ? 125 : 165);
        for (const wisp of spindrift) {
          wisp.x += wind.x * wisp.speed * (0.8 + wind.gust * 0.9) * dt;
          if (wisp.x > width + wisp.width) wisp.x = -wisp.width;
          if (wisp.x < -wisp.width) wisp.x = width + wisp.width;

          const wy = groundZoneTop + wisp.yFrac * (height - groundZoneTop - 12);
          const alpha =
            wisp.alpha *
            Math.min(1, (wind.strength - 0.12) * 1.4) *
            (0.75 + 0.25 * Math.sin(t * 2.1 + wisp.phase));

          const grad = ctx.createLinearGradient(
            wisp.x - wisp.width * 0.5,
            wy,
            wisp.x + wisp.width * 0.5,
            wy
          );
          grad.addColorStop(0, "rgba(218, 234, 252, 0)");
          grad.addColorStop(0.5, `rgba(218, 234, 252, ${alpha.toFixed(3)})`);
          grad.addColorStop(1, "rgba(218, 234, 252, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.ellipse(wisp.x, wy, wisp.width * 0.5, wisp.height * 0.5, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 7. Wind-rippling foreground winter grass tufts
      let sampleGrassDx = 0;
      for (const cluster of GRASS_CLUSTERS) {
        if (cluster.desktopOnly && isMobile) continue;
        const dx = drawGrassCluster(
          ctx,
          cluster,
          width * cluster.xFrac,
          height - (isMobile ? cluster.bottomOffset - 12 : cluster.bottomOffset),
          wind
        );
        if (cluster === GRASS_CLUSTERS[0]) sampleGrassDx = dx;
      }

      // 8. Campfire Clearing: dynamic firelight glow, animated flames, friends on logs, sleeping cat
      const clearingScale = isMobile
        ? Math.min(0.76, Math.max(0.62, width / 490))
        : Math.min(1.16, Math.max(0.88, Math.min(width / 1360, height / 880)));
      const clearingY = height - (isMobile ? 16 : 16);
      const { flameTipX, flameTipY } = drawClearingScene(
        ctx,
        width * 0.5,
        clearingY,
        clearingScale,
        wind,
        assets
      );

      // 9. Rising curved smoke plume + glowing spark streaks
      if (!wind.reducedMotion) {
        smokeCooldown -= dt;
        if (smokeCooldown <= 0 && smokePuffs.length < 34) {
          smokePuffs.push({
            x: flameTipX + (Math.random() - 0.5) * 8,
            y: flameTipY - 2,
            vx: wind.x * 46 + (Math.random() - 0.5) * 8,
            vy: -(28 + Math.random() * 14),
            radius: 11 + Math.random() * 6,
            growRate: 7.4 + Math.random() * 3.8,
            age: 0,
            maxAge: 5.4 + Math.random() * 2.2,
            maxAlpha: 0.44 + Math.random() * 0.14,
            phase: Math.random() * Math.PI * 2,
          });
          smokeCooldown = 0.12 + Math.random() * 0.08;
        }

        sparkCooldown -= dt;
        if (sparkCooldown <= 0 && sparks.length < 38) {
          sparks.push({
            x: flameTipX + (Math.random() - 0.5) * 16,
            y: flameTipY + 6 + Math.random() * 10,
            vx: wind.x * 58 + (Math.random() - 0.5) * 24,
            vy: -(48 + Math.random() * 40 + wind.gust * 20),
            radius: 1.4 + Math.random() * 1.7,
            age: 0,
            maxAge: 1.3 + Math.random() * 1.4,
            jitterFreq: 4.5 + Math.random() * 4.5,
            jitterAmp: 16 + Math.random() * 20,
            phase: Math.random() * Math.PI * 2,
          });
          sparkCooldown = Math.max(0.05, 0.09 + Math.random() * 0.08 - wind.gust * 0.04);
        }
      }

      for (let i = smokePuffs.length - 1; i >= 0; i--) {
        const puff = smokePuffs[i];
        if (!wind.reducedMotion) {
          puff.age += dt;
          if (puff.age >= puff.maxAge) {
            smokePuffs.splice(i, 1);
            continue;
          }
          const life = puff.age / puff.maxAge;
          const targetVx =
            wind.x * (120 + life * 95 + wind.gust * 65) +
            Math.sin(t * 1.45 + puff.phase + life * 3) * 12;
          puff.vx += (targetVx - puff.vx) * Math.min(1, dt * 2.5);
          puff.vy *= 1 - dt * 0.12;
          puff.x += puff.vx * dt;
          puff.y += puff.vy * dt;
          puff.radius += puff.growRate * dt;
        }
        const life = puff.age / puff.maxAge;
        const fadeIn = Math.min(1, life / 0.14);
        const fadeOut = Math.pow(1 - life, 1.3);
        const alpha = puff.maxAlpha * fadeIn * fadeOut * (wind.reducedMotion ? 0.5 : 1);
        if (alpha > 0.005) {
          const sprite = life < 0.22 ? particles.smokeWarm : particles.smokeCool;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.drawImage(
            sprite,
            puff.x - puff.radius,
            puff.y - puff.radius,
            puff.radius * 2,
            puff.radius * 2
          );
          ctx.restore();
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        if (!wind.reducedMotion) {
          sp.age += dt;
          if (sp.age >= sp.maxAge) {
            sparks.splice(i, 1);
            continue;
          }
          const jitter = Math.sin(t * sp.jitterFreq + sp.phase) * sp.jitterAmp;
          const targetVx = wind.x * (150 + wind.gust * 105) + jitter;
          sp.vx += (targetVx - sp.vx) * Math.min(1, dt * 3.8);
          sp.vy += 12 * dt;
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
        }

        const life = sp.age / sp.maxAge;
        const alpha =
          Math.min(1, life / 0.1) *
          Math.pow(1 - life, 1.35) *
          (wind.reducedMotion ? 0.55 : 1);
        if (alpha <= 0.01) continue;

        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = alpha * 0.68;
        const gr = sp.radius * 3.6;
        ctx.drawImage(particles.sparkGlow, sp.x - gr, sp.y - gr, gr * 2, gr * 2);

        ctx.globalAlpha = alpha * 0.95;
        ctx.strokeStyle =
          life < 0.3 ? "#fef08a" : life < 0.65 ? "#fb923c" : "#ea580c";
        ctx.lineWidth = Math.max(1, sp.radius * (1 - life * 0.45));
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(sp.x, sp.y);
        ctx.lineTo(sp.x - sp.vx * 0.042, sp.y - sp.vy * 0.042);
        ctx.stroke();
        ctx.restore();
      }

      // 10. Mid & foreground bokeh snowfall layers
      for (const flake of flakes) {
        if (flake.layer === 0) continue;
        drawSnowflake(ctx, flake, wind, t, dt, width, height, particles);
      }

      window.__WINTER_SCENE_METRICS__ = {
        cloud0X: Number(clouds[0]?.x.toFixed(1) ?? 0),
        treeCrownAngleDeg: Number(sampleCrownAngle.toFixed(2)),
        grassTipDx: Number(sampleGrassDx.toFixed(2)),
        flameTipX: Number(flameTipX.toFixed(1)),
        flameTipY: Number(flameTipY.toFixed(1)),
        smokeCount: smokePuffs.length,
        sparkCount: sparks.length,
        snowCount: flakes.length,
      };
    };

    const unsubscribe = subscribeWind((wind) => {
      if (wind.reducedMotion) {
        if (!renderedStaticOnce) {
          sparks.length = 0;
          smokePuffs.length = 0;
          pineDust.length = 0;
          renderFrame(wind);
          if (loadedAssets) renderedStaticOnce = true;
        }
        return;
      }
      renderedStaticOnce = false;
      renderFrame(wind);
    });

    return () => {
      disposed = true;
      unsubscribe();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      delete window.__WINTER_SCENE_METRICS__;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none"
    />
  );
}

function drawSnowflake(
  ctx: CanvasRenderingContext2D,
  flake: Snowflake,
  wind: WindState,
  t: number,
  dt: number,
  width: number,
  height: number,
  particles: ParticleSprites
) {
  if (!wind.reducedMotion) {
    const flutter = Math.sin(t * flake.flutterFreq + flake.phase) * flake.flutterAmp;
    const targetVx = wind.x * flake.windFactor + flutter;
    flake.vx += (targetVx - flake.vx) * Math.min(1, dt * 3.4);
    flake.vy = flake.baseVy * (1 + wind.gust * 0.22);

    flake.x += flake.vx * dt;
    flake.y += flake.vy * dt;

    if (flake.y > height + 16) {
      flake.y = -14;
      flake.x = Math.random() * width;
    } else if (flake.y < -18) {
      flake.y = height + 10;
    }
    if (flake.x > width + 22) flake.x = -20;
    else if (flake.x < -22) flake.x = width + 20;
  }

  ctx.save();
  ctx.globalAlpha = flake.alpha * (wind.reducedMotion ? 0.65 : 1);
  if (flake.layer === 3) {
    const d = flake.radius * 2.8;
    ctx.drawImage(particles.snowBokeh, flake.x - d * 0.5, flake.y - d * 0.5, d, d);
  } else if (flake.layer >= 1) {
    const d = flake.radius * 2.4;
    ctx.drawImage(particles.snowCrisp, flake.x - d * 0.5, flake.y - d * 0.5, d, d);
  } else {
    ctx.fillStyle = "#e6f0fc";
    ctx.beginPath();
    ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
