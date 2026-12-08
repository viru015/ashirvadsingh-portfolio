import { useEffect } from "react";

export type WindPhase =
  | "calm"
  | "breeze-right"
  | "breeze-left"
  | "gust-right"
  | "gust-left";

export interface WindConfig {
  /** Minimum delay before picking a new wind state (ms). */
  minPhaseMs?: number;
  /** Maximum delay before picking a new wind state (ms). */
  maxPhaseMs?: number;
}

export interface WindState {
  /** Signed horizontal wind vector in [-1, 1]; positive = left-to-right, negative = right-to-left. */
  x: number;
  /** Continuous direction bias in [-1, 1]. */
  direction: number;
  /** Overall wind intensity in [0, 1]. */
  strength: number;
  /** Additional gust surge intensity in [0, 1]. */
  gust: number;
  /** Speed multiplier >= 1 derived from wind strength. */
  speed: number;
  /** Current weather phase. */
  phase: WindPhase;
  /** Active simulation time in seconds. */
  time: number;
  /** Clamped frame delta in seconds. */
  dt: number;
  /** True when user prefers reduced motion. */
  reducedMotion: boolean;
}

export type WindListener = (state: WindState) => void;

export interface WindOverride {
  direction: number;
  strength: number;
  gust?: number;
  phase?: WindPhase;
}

interface WindTarget {
  vx: number;
  gustPeak: number;
  durationMs: number;
}

const DEFAULT_CONFIG: Required<WindConfig> = {
  minPhaseMs: 3600,
  maxPhaseMs: 7600,
};

const listeners = new Set<WindListener>();

const sharedState: WindState = {
  x: 0.34,
  direction: 1,
  strength: 0.34,
  gust: 0,
  speed: 1.48,
  phase: "breeze-right",
  time: 0,
  dt: 1 / 60,
  reducedMotion: false,
};

let overrideState: WindOverride | null = null;
let manualPhaseRequest: WindPhase | null = null;

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

const randomBetween = (min: number, max: number) =>
  Math.random() * (max - min) + min;

function targetForPhase(phase: WindPhase): WindTarget {
  switch (phase) {
    case "calm":
      return {
        vx: randomBetween(-0.06, 0.06),
        gustPeak: 0,
        durationMs: randomBetween(3400, 5600),
      };
    case "breeze-right":
      return {
        vx: randomBetween(0.28, 0.52),
        gustPeak: 0.08,
        durationMs: randomBetween(4600, 7800),
      };
    case "breeze-left":
      return {
        vx: -randomBetween(0.26, 0.5),
        gustPeak: 0.08,
        durationMs: randomBetween(4400, 7400),
      };
    case "gust-right":
      return {
        vx: randomBetween(0.74, 0.96),
        gustPeak: randomBetween(0.68, 0.95),
        durationMs: randomBetween(2800, 4400),
      };
    case "gust-left":
      return {
        vx: -randomBetween(0.7, 0.94),
        gustPeak: randomBetween(0.65, 0.92),
        durationMs: randomBetween(2800, 4400),
      };
  }
}

function chooseNextPhase(previousPhase: WindPhase | null): WindPhase {
  const roll = Math.random();

  if (previousPhase === "gust-right" || previousPhase === "gust-left") {
    // After a brisk gust, settle back into a gentler breeze or calm lull.
    if (roll < 0.38) return "calm";
    return previousPhase === "gust-right" ? "breeze-right" : "breeze-left";
  }

  if (roll < 0.24 && previousPhase !== "calm") {
    return "calm";
  }
  if (roll < 0.56) {
    return "breeze-right";
  }
  if (roll < 0.8) {
    return "breeze-left";
  }
  return Math.random() < 0.62 ? "gust-right" : "gust-left";
}

function applyWindCssVars(root: HTMLElement, state: WindState) {
  root.style.setProperty("--wind-direction", state.direction.toFixed(3));
  root.style.setProperty("--wind-strength", state.strength.toFixed(3));
  root.style.setProperty("--wind-speed", state.speed.toFixed(3));
  root.style.setProperty("--wind-x", state.x.toFixed(3));
  root.style.setProperty("--wind-gust", state.gust.toFixed(3));
}

function notifyListeners() {
  for (const listener of listeners) {
    listener(sharedState);
  }
}

export function getWindState(): WindState {
  return sharedState;
}

export function subscribeWind(listener: WindListener): () => void {
  listeners.add(listener);
  listener(sharedState);
  return () => {
    listeners.delete(listener);
  };
}

declare global {
  interface Window {
    __WINTER_WIND__?: {
      getState: () => WindState;
      setOverride: (override: WindOverride | null) => void;
      triggerPhase: (phase: WindPhase) => void;
    };
  }
}

/**
 * Shared atmospheric wind controller writing smooth CSS custom properties
 * onto `:root` and notifying imperative animation subscribers without
 * triggering React re-renders. Honors `prefers-reduced-motion` and tab visibility.
 */
export function useWindController(config?: WindConfig) {
  const minPhaseMs = config?.minPhaseMs ?? DEFAULT_CONFIG.minPhaseMs;
  const maxPhaseMs = config?.maxPhaseMs ?? DEFAULT_CONFIG.maxPhaseMs;

  useEffect(() => {
    if (typeof window === "undefined") return;

    const root = document.documentElement;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let rafId: number | null = null;
    let lastTimestamp = performance.now();
    let elapsedTotal = 0;

    // Begin in a soft left-to-right breeze so the winter scene feels immediately alive.
    let currentVx = 0.34;
    let currentGust = 0.04;
    let currentPhase: WindPhase = "breeze-right";
    let targetVx = 0.42;
    let targetGust = 0.06;
    let phaseRemainingMs = randomBetween(minPhaseMs, maxPhaseMs);

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const syncReducedCalm = () => {
      sharedState.x = 0;
      sharedState.direction = 0;
      sharedState.strength = 0;
      sharedState.gust = 0;
      sharedState.speed = 1;
      sharedState.phase = "calm";
      sharedState.dt = 0;
      sharedState.reducedMotion = true;
      applyWindCssVars(root, sharedState);
      notifyListeners();
    };

    const tick = (now: number) => {
      if (mediaQuery.matches) {
        rafId = null;
        syncReducedCalm();
        return;
      }
      if (document.visibilityState === "hidden") {
        rafId = null;
        return;
      }

      const dtMs = Math.min(Math.max(now - lastTimestamp, 0), 64);
      const dt = dtMs / 1000;
      lastTimestamp = now;
      elapsedTotal += dt;

      if (manualPhaseRequest) {
        currentPhase = manualPhaseRequest;
        const nextTarget = targetForPhase(currentPhase);
        targetVx = nextTarget.vx;
        targetGust = nextTarget.gustPeak;
        phaseRemainingMs = clamp(
          nextTarget.durationMs,
          minPhaseMs * 0.7,
          maxPhaseMs
        );
        manualPhaseRequest = null;
      } else {
        phaseRemainingMs -= dtMs;
        if (phaseRemainingMs <= 0) {
          currentPhase = chooseNextPhase(currentPhase);
          const nextTarget = targetForPhase(currentPhase);
          targetVx = nextTarget.vx;
          targetGust = nextTarget.gustPeak;
          phaseRemainingMs = clamp(
            nextTarget.durationMs,
            minPhaseMs * 0.7,
            maxPhaseMs
          );
        }
      }

      // Smoothly ease signed velocity so direction reversals glide naturally through calm.
      const desiredVx = overrideState
        ? clamp(overrideState.direction, -1, 1) *
          clamp(overrideState.strength, 0, 1)
        : targetVx;
      const desiredGust = overrideState
        ? clamp(
            overrideState.gust ??
              Math.max(0, (overrideState.strength - 0.55) * 2),
            0,
            1
          )
        : targetGust;

      const vxEase = 1 - Math.exp(-dt * (overrideState ? 2.4 : 0.78));
      const gustEase = 1 - Math.exp(-dt * (overrideState ? 2.8 : 1.05));

      currentVx += (desiredVx - currentVx) * vxEase;
      currentGust += (desiredGust - currentGust) * gustEase;

      // Multi-harmonic turbulence creates organic swells instead of robotic sine waves.
      const baseStrength = Math.abs(currentVx);
      const turbulenceScale = Math.max(baseStrength, 0.08);
      const turbulence =
        (Math.sin(elapsedTotal * 0.95) * 0.042 +
          Math.sin(elapsedTotal * 2.25 + 1.4) * 0.024 +
          Math.sin(elapsedTotal * 4.1 + 2.7) * 0.011) *
        turbulenceScale;

      const effectiveVx = clamp(currentVx + turbulence, -1, 1);
      const effectiveStrength = clamp(Math.abs(effectiveVx), 0, 1);
      // Smooth direction curve near 0 avoids abrupt sign snapping during calm lulls.
      const effectiveDirection = clamp(effectiveVx / 0.18, -1, 1);
      const effectiveGust = clamp(
        currentGust +
          Math.max(0, Math.sin(elapsedTotal * 1.85 + 0.6)) *
            0.12 *
            currentGust,
        0,
        1
      );

      sharedState.x = effectiveVx;
      sharedState.direction = effectiveDirection;
      sharedState.strength = effectiveStrength;
      sharedState.gust = effectiveGust;
      sharedState.speed = 1 + effectiveStrength * 1.35 + effectiveGust * 0.35;
      sharedState.phase = overrideState?.phase ?? currentPhase;
      sharedState.time = elapsedTotal;
      sharedState.dt = dt;
      sharedState.reducedMotion = false;

      applyWindCssVars(root, sharedState);
      notifyListeners();

      rafId = requestAnimationFrame(tick);
    };

    const startIfAllowed = () => {
      if (mediaQuery.matches) {
        stopLoop();
        syncReducedCalm();
        return;
      }
      if (document.visibilityState === "hidden") {
        stopLoop();
        return;
      }
      sharedState.reducedMotion = false;
      if (rafId === null) {
        lastTimestamp = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    window.__WINTER_WIND__ = {
      getState: () => ({ ...sharedState }),
      setOverride: (override) => {
        overrideState = override;
      },
      triggerPhase: (phase) => {
        overrideState = null;
        manualPhaseRequest = phase;
      },
    };

    const handleMotionChange = () => startIfAllowed();
    const handleVisibilityChange = () => startIfAllowed();

    startIfAllowed();

    mediaQuery.addEventListener("change", handleMotionChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      stopLoop();
      mediaQuery.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      delete window.__WINTER_WIND__;
    };
  }, [minPhaseMs, maxPhaseMs]);
}
