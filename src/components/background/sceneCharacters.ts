import type { WindState } from "../../utils/windController";
import type { PaintedAssetBundle } from "./painterlyAssets";

export interface ClearingRenderResult {
  flameTipX: number;
  flameTipY: number;
}

function drawGroundShadowEllipse(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, ry / rx);
  const g = ctx.createRadialGradient(0, 0, rx * 0.12, 0, 0, rx);
  g.addColorStop(0, `rgba(14, 26, 46, ${alpha.toFixed(3)})`);
  g.addColorStop(0.55, `rgba(18, 34, 58, ${(alpha * 0.55).toFixed(3)})`);
  g.addColorStop(1, "rgba(18, 34, 58, 0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFlameTongue(
  ctx: CanvasRenderingContext2D,
  bx: number,
  by: number,
  halfW: number,
  height: number,
  leanX: number,
  waveA: number,
  waveB: number,
  fillStyle: CanvasGradient | string,
  alpha = 1
) {
  const tipX = bx + leanX;
  const tipY = by - height;

  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.fillStyle = fillStyle;
  ctx.beginPath();
  ctx.moveTo(bx - halfW, by);
  ctx.bezierCurveTo(
    bx - halfW * 1.18 + waveA * 0.55 + leanX * 0.14,
    by - height * 0.34,
    bx - halfW * 0.42 + leanX * 0.55 + waveB * 0.65,
    by - height * 0.74,
    tipX,
    tipY
  );
  ctx.bezierCurveTo(
    bx + halfW * 0.45 + leanX * 0.62 - waveB * 0.42,
    by - height * 0.74,
    bx + halfW * 1.15 + waveA * 0.38 + leanX * 0.2,
    by - height * 0.32,
    bx + halfW,
    by
  );
  ctx.quadraticCurveTo(bx, by + 4, bx - halfW, by);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawCampfireFlames(
  ctx: CanvasRenderingContext2D,
  fx: number,
  fy: number,
  scale: number,
  wind: WindState,
  assets: PaintedAssetBundle,
  flicker: number
): ClearingRenderResult {
  const t = wind.reducedMotion ? 0 : wind.time;
  const windForce = wind.reducedMotion ? 0 : wind.x;
  const gust = wind.reducedMotion ? 0 : wind.gust;

  const leanBase = windForce * (18 + gust * 14) * scale;
  const flickerWaveA = wind.reducedMotion ? 0 : Math.sin(t * 7.4) * 3.8 * scale;
  const flickerWaveB = wind.reducedMotion ? 0 : Math.cos(t * 10.6 + 1.1) * 2.9 * scale;
  const heightPulse = wind.reducedMotion
    ? 1
    : 1 + Math.sin(t * 6.4) * 0.065 + Math.cos(t * 11.1) * 0.04 + gust * 0.08;

  ctx.save();
  ctx.globalCompositeOperation = "lighter";

  // Volumetric ember aura halo behind flames
  const auraR = (62 + flicker * 10) * scale;
  ctx.globalAlpha = 0.52 + flicker * 0.14;
  ctx.drawImage(
    assets.particles.fireGlow,
    fx + leanBase * 0.25 - auraR,
    fy - 18 * scale - auraR,
    auraR * 2,
    auraR * 2
  );

  // Outer crimson-orange painterly fire plume
  const outerH = 44 * scale * heightPulse;
  const outerGrad = ctx.createLinearGradient(fx, fy + 4 * scale, fx + leanBase, fy - outerH);
  outerGrad.addColorStop(0, "rgba(234, 78, 18, 0.85)");
  outerGrad.addColorStop(0.45, "rgba(249, 118, 24, 0.72)");
  outerGrad.addColorStop(1, "rgba(253, 186, 72, 0)");
  drawFlameTongue(
    ctx,
    fx,
    fy + 2 * scale,
    18 * scale,
    outerH,
    leanBase + flickerWaveA * 0.75,
    flickerWaveA,
    flickerWaveB,
    outerGrad,
    0.88
  );

  // Secondary dancing side flame tongue
  drawFlameTongue(
    ctx,
    fx - 6 * scale,
    fy + 3 * scale,
    11 * scale,
    30 * scale * heightPulse,
    leanBase * 0.78 - 4 * scale + flickerWaveB * 0.9,
    -flickerWaveB,
    flickerWaveA,
    outerGrad,
    0.76
  );

  // Mid amber-saffron flame heart
  const midH = 34 * scale * heightPulse;
  const midGrad = ctx.createLinearGradient(fx, fy + 2 * scale, fx + leanBase * 0.72, fy - midH);
  midGrad.addColorStop(0, "rgba(255, 146, 36, 0.95)");
  midGrad.addColorStop(0.55, "rgba(253, 206, 84, 0.84)");
  midGrad.addColorStop(1, "rgba(254, 243, 178, 0.05)");
  drawFlameTongue(
    ctx,
    fx + 1 * scale,
    fy + 2 * scale,
    12.5 * scale,
    midH,
    leanBase * 0.76 + flickerWaveB * 0.7,
    flickerWaveB,
    flickerWaveA,
    midGrad,
    0.94
  );

  // Luminous incandescent core
  const coreH = 21 * scale * (0.96 + Math.sin(t * 9.5) * 0.05);
  const coreGrad = ctx.createLinearGradient(fx, fy + 2 * scale, fx + leanBase * 0.45, fy - coreH);
  coreGrad.addColorStop(0, "rgba(255, 224, 130, 0.98)");
  coreGrad.addColorStop(0.65, "rgba(255, 248, 210, 0.88)");
  coreGrad.addColorStop(1, "rgba(255, 250, 228, 0.1)");
  drawFlameTongue(
    ctx,
    fx,
    fy + 2 * scale,
    7.2 * scale,
    coreH,
    leanBase * 0.45 + flickerWaveA * 0.35,
    flickerWaveA * 0.45,
    flickerWaveB * 0.45,
    coreGrad,
    0.96
  );

  ctx.restore();

  return {
    flameTipX: fx + leanBase + flickerWaveA * 0.5,
    flameTipY: fy - outerH * 0.86,
  };
}

function drawMugSteam(
  ctx: CanvasRenderingContext2D,
  mx: number,
  my: number,
  scale: number,
  wind: WindState
) {
  if (wind.reducedMotion) return;
  const t = wind.time;
  const drift = wind.x * 14 * scale;

  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 2; i++) {
    const off = i * 4.5 * scale;
    const wave = Math.sin(t * 2.2 + i * 1.9) * 3.2 * scale;
    ctx.strokeStyle = `rgba(226, 238, 252, ${0.22 - i * 0.05})`;
    ctx.lineWidth = (1.6 - i * 0.3) * scale;
    ctx.beginPath();
    ctx.moveTo(mx + off, my);
    ctx.bezierCurveTo(
      mx + off + drift * 0.35 - wave,
      my - 9 * scale,
      mx + off + drift * 0.75 + wave,
      my - 19 * scale,
      mx + off + drift + wave * 0.6,
      my - 28 * scale
    );
    ctx.stroke();
  }
  ctx.restore();
}

export function drawClearingScene(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  groundY: number,
  scale: number,
  wind: WindState,
  assets: PaintedAssetBundle
): ClearingRenderResult {
  const t = wind.reducedMotion ? 0 : wind.time;
  const flicker = wind.reducedMotion
    ? 0.5
    : 0.5 + Math.sin(t * 5.8) * 0.26 + Math.sin(t * 13.2 + 0.8) * 0.16;

  // 1. Dynamic warm firelight glow washing across the snow clearing around hearth & friends
  ctx.save();
  const snowGlowRx = (210 + flicker * 26) * scale;
  const snowGlowRy = snowGlowRx * 0.34;
  ctx.translate(centerX, groundY + 6 * scale);
  ctx.scale(1, snowGlowRy / snowGlowRx);
  const poolGrad = ctx.createRadialGradient(0, 0, snowGlowRx * 0.06, 0, 0, snowGlowRx);
  poolGrad.addColorStop(0, `rgba(255, 194, 108, ${(0.36 + flicker * 0.08).toFixed(3)})`);
  poolGrad.addColorStop(0.32, `rgba(244, 128, 46, ${(0.22 + flicker * 0.05).toFixed(3)})`);
  poolGrad.addColorStop(0.68, "rgba(186, 86, 36, 0.08)");
  poolGrad.addColorStop(1, "rgba(160, 72, 32, 0)");
  ctx.fillStyle = poolGrad;
  ctx.beginPath();
  ctx.arc(0, 0, snowGlowRx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Sprite metrics anchored around centerX at groundY
  const pitW = 112 * scale;
  const pitH = (assets.campfirePit.height / assets.campfirePit.width) * pitW;
  const pitX = centerX;
  const pitY = groundY + 12 * scale;

  const leftH = 148 * scale;
  const leftW = (assets.charLeft.width / assets.charLeft.height) * leftH;
  const leftX = centerX - 102 * scale;
  const leftY = groundY + 4 * scale;

  const rightH = 147 * scale;
  const rightW = (assets.charRight.width / assets.charRight.height) * rightH;
  const rightX = centerX + 100 * scale;
  const rightY = groundY + 4 * scale;

  const catW = 68 * scale;
  const catH = (assets.catSleeping.height / assets.catSleeping.width) * catW;
  const catX = centerX + 82 * scale;
  const catY = groundY + 18 * scale;

  // 2. Soft nocturnal ambient occlusion contact shadows cast outward into the snow
  drawGroundShadowEllipse(ctx, leftX - 6 * scale, leftY - 4 * scale, 64 * scale, 14 * scale, 0.42);
  drawGroundShadowEllipse(ctx, rightX + 6 * scale, rightY - 4 * scale, 64 * scale, 14 * scale, 0.42);
  drawGroundShadowEllipse(ctx, pitX, pitY - 2 * scale, 58 * scale, 14 * scale, 0.36);
  drawGroundShadowEllipse(ctx, catX + 2 * scale, catY - 2 * scale, 35 * scale, 9 * scale, 0.38);

  // 3. Rustic stone-ring campfire pit & glowing log coals
  ctx.drawImage(
    assets.campfirePit,
    pitX - pitW * 0.5,
    pitY - pitH,
    pitW,
    pitH
  );

  // 4. Living multi-layered campfire flames leaning with wind.x
  const flameAnchorX = pitX;
  const flameAnchorY = pitY - pitH * 0.42;
  const flameTip = drawCampfireFlames(
    ctx,
    flameAnchorX,
    flameAnchorY,
    scale,
    wind,
    assets,
    flicker
  );

  // 5. Left animated-film friend seated on log warming hands (subtle breathing & lean)
  const leftBreath = wind.reducedMotion ? 0 : Math.sin(t * 1.45) * 0.008;
  const leftLean = wind.reducedMotion ? 0 : Math.sin(t * 0.92 + 0.4) * 0.012 + wind.x * 0.006;
  ctx.save();
  ctx.translate(leftX, leftY);
  ctx.rotate(leftLean);
  ctx.scale(1 - leftBreath * 0.35, 1 + leftBreath);
  ctx.drawImage(assets.charLeft, -leftW * 0.5, -leftH, leftW, leftH);
  ctx.restore();

  // Warm flickering firelight bounce glow brushed across left friend's front/hands
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const lfGlowR = 68 * scale;
  const lfGrad = ctx.createRadialGradient(
    leftX + 22 * scale,
    leftY - leftH * 0.48,
    4,
    leftX + 18 * scale,
    leftY - leftH * 0.48,
    lfGlowR
  );
  lfGrad.addColorStop(0, `rgba(255, 162, 68, ${(0.22 + flicker * 0.1).toFixed(3)})`);
  lfGrad.addColorStop(0.55, "rgba(245, 118, 38, 0.08)");
  lfGrad.addColorStop(1, "rgba(245, 118, 38, 0)");
  ctx.fillStyle = lfGrad;
  ctx.beginPath();
  ctx.arc(leftX + 18 * scale, leftY - leftH * 0.48, lfGlowR, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 6. Right animated-film friend seated on log holding steaming mug
  const rightBreath = wind.reducedMotion ? 0 : Math.sin(t * 1.35 + 1.8) * 0.008;
  const rightLean = wind.reducedMotion ? 0 : Math.sin(t * 0.85 + 2.1) * 0.011 + wind.x * 0.006;
  ctx.save();
  ctx.translate(rightX, rightY);
  ctx.rotate(rightLean);
  ctx.scale(1 - rightBreath * 0.35, 1 + rightBreath);
  ctx.drawImage(assets.charRight, -rightW * 0.5, -rightH, rightW, rightH);
  ctx.restore();

  // Subtle mug steam rising into the winter air
  drawMugSteam(ctx, rightX - 18 * scale, rightY - rightH * 0.61, scale, wind);

  // Warm flickering firelight bounce across right friend's coat & face
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const rfGlowR = 68 * scale;
  const rfGrad = ctx.createRadialGradient(
    rightX - 20 * scale,
    rightY - rightH * 0.5,
    4,
    rightX - 16 * scale,
    rightY - rightH * 0.5,
    rfGlowR
  );
  rfGrad.addColorStop(0, `rgba(255, 162, 68, ${(0.21 + flicker * 0.09).toFixed(3)})`);
  rfGrad.addColorStop(0.55, "rgba(245, 118, 38, 0.08)");
  rfGrad.addColorStop(1, "rgba(245, 118, 38, 0)");
  ctx.fillStyle = rfGrad;
  ctx.beginPath();
  ctx.arc(rightX - 16 * scale, rightY - rightH * 0.5, rfGlowR, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 7. Sleeping curled tabby cat breathing softly beside the right friend's boots & warm snow
  const catBreath = wind.reducedMotion ? 0 : Math.sin(t * 1.55 + 0.9) * 0.024;
  ctx.save();
  ctx.translate(catX, catY);
  ctx.scale(1 - catBreath * 0.25, 1 + catBreath);
  ctx.drawImage(assets.catSleeping, -catW * 0.5, -catH, catW, catH);
  ctx.restore();

  // Soft firelight highlight brushing the cat's back & ear facing the fire
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const catGlow = ctx.createRadialGradient(
    catX - catW * 0.24,
    catY - catH * 0.45,
    2,
    catX - catW * 0.2,
    catY - catH * 0.45,
    30 * scale
  );
  catGlow.addColorStop(0, `rgba(255, 168, 76, ${(0.18 + flicker * 0.08).toFixed(3)})`);
  catGlow.addColorStop(1, "rgba(255, 168, 76, 0)");
  ctx.fillStyle = catGlow;
  ctx.beginPath();
  ctx.arc(catX - catW * 0.2, catY - catH * 0.45, 30 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  return flameTip;
}
