import React, { useEffect, useRef, useState } from "react";
import { getUi, subscribeUi } from "./uistore.js";

export const CURSOR_COLORS = {
  purple: {
    id: "purple",
    name: "Магический аметист",
    glow0: "rgba(124, 58, 237, 0.28)",
    glow1: "rgba(109, 40, 217, 0.12)",
    glow2: "rgba(139, 92, 246, 0.03)",
    dotBase: [109, 40, 217], // глубокий фиолетовый
    dotCenter: [168, 85, 247], // умеренный пурпурный
    core: "#c084fc",
    ring: "rgba(124, 58, 237, 0.35)",
    preview: "#a855f7",
    accent: "#8b5cf6",
    accent2: "#a78bfa",
    accentDark: "#7c3aed",
    btn: "#6366f1",
    btn2: "#818cf8",
    glow: "rgba(139, 92, 246, 0.32)",
    glowSm: "rgba(139, 92, 246, 0.18)",
    glowLg: "rgba(139, 92, 246, 0.55)",
    spotlight1: "rgba(168, 85, 247, 0.35)",
    spotlight2: "rgba(99, 102, 241, 0.15)",
    softBg: "rgba(139, 92, 246, 0.08)",
    softBg2: "rgba(139, 92, 246, 0.16)",
    softBorder: "rgba(139, 92, 246, 0.25)",
    softBorder2: "rgba(167, 139, 250, 0.5)",
  },
  cyan: {
    id: "cyan",
    name: "Лазурный шторм",
    glow0: "rgba(14, 116, 144, 0.28)",
    glow1: "rgba(8, 145, 178, 0.12)",
    glow2: "rgba(6, 182, 212, 0.03)",
    dotBase: [14, 116, 144], // глубокий циан
    dotCenter: [6, 182, 212],
    core: "#22d3ee",
    ring: "rgba(14, 165, 233, 0.35)",
    preview: "#06b6d4",
    accent: "#06b6d4",
    accent2: "#22d3ee",
    accentDark: "#0891b2",
    btn: "#0284c7",
    btn2: "#38bdf8",
    glow: "rgba(6, 182, 212, 0.32)",
    glowSm: "rgba(6, 182, 212, 0.18)",
    glowLg: "rgba(34, 211, 238, 0.55)",
    spotlight1: "rgba(6, 182, 212, 0.35)",
    spotlight2: "rgba(14, 165, 233, 0.15)",
    softBg: "rgba(6, 182, 212, 0.08)",
    softBg2: "rgba(6, 182, 212, 0.16)",
    softBorder: "rgba(6, 182, 212, 0.25)",
    softBorder2: "rgba(34, 211, 238, 0.5)",
  },
  gold: {
    id: "gold",
    name: "Священный свет",
    glow0: "rgba(180, 83, 9, 0.28)",
    glow1: "rgba(217, 119, 6, 0.12)",
    glow2: "rgba(245, 158, 11, 0.03)",
    dotBase: [161, 98, 7], // глубокий янтарный
    dotCenter: [217, 119, 6],
    core: "#fde047",
    ring: "rgba(217, 119, 6, 0.35)",
    preview: "#eab308",
    accent: "#f59e0b",
    accent2: "#fbbf24",
    accentDark: "#d97706",
    btn: "#d97706",
    btn2: "#f59e0b",
    glow: "rgba(245, 158, 11, 0.32)",
    glowSm: "rgba(245, 158, 11, 0.18)",
    glowLg: "rgba(251, 191, 36, 0.55)",
    spotlight1: "rgba(245, 158, 11, 0.35)",
    spotlight2: "rgba(217, 119, 6, 0.15)",
    softBg: "rgba(245, 158, 11, 0.08)",
    softBg2: "rgba(245, 158, 11, 0.16)",
    softBorder: "rgba(245, 158, 11, 0.25)",
    softBorder2: "rgba(251, 191, 36, 0.5)",
  },
  red: {
    id: "red",
    name: "Пламя дракона",
    glow0: "rgba(185, 28, 28, 0.28)",
    glow1: "rgba(220, 38, 38, 0.12)",
    glow2: "rgba(239, 68, 68, 0.03)",
    dotBase: [153, 27, 27], // глубокий рубиновый
    dotCenter: [220, 38, 38],
    core: "#f87171",
    ring: "rgba(220, 38, 38, 0.35)",
    preview: "#ef4444",
    accent: "#ef4444",
    accent2: "#f87171",
    accentDark: "#dc2626",
    btn: "#dc2626",
    btn2: "#ef4444",
    glow: "rgba(239, 68, 68, 0.32)",
    glowSm: "rgba(239, 68, 68, 0.18)",
    glowLg: "rgba(248, 113, 113, 0.55)",
    spotlight1: "rgba(239, 68, 68, 0.35)",
    spotlight2: "rgba(220, 38, 38, 0.15)",
    softBg: "rgba(239, 68, 68, 0.08)",
    softBg2: "rgba(239, 68, 68, 0.16)",
    softBorder: "rgba(239, 68, 68, 0.25)",
    softBorder2: "rgba(248, 113, 113, 0.5)",
  },
  green: {
    id: "green",
    name: "Изумрудный луч",
    glow0: "rgba(21, 128, 61, 0.28)",
    glow1: "rgba(22, 163, 74, 0.12)",
    glow2: "rgba(34, 197, 94, 0.03)",
    dotBase: [21, 128, 61], // глубокий изумрудный
    dotCenter: [34, 197, 94],
    core: "#4ade80",
    ring: "rgba(34, 197, 94, 0.35)",
    preview: "#22c55e",
    accent: "#10b981",
    accent2: "#34d399",
    accentDark: "#059669",
    btn: "#059669",
    btn2: "#10b981",
    glow: "rgba(16, 185, 129, 0.32)",
    glowSm: "rgba(16, 185, 129, 0.18)",
    glowLg: "rgba(52, 211, 153, 0.55)",
    spotlight1: "rgba(16, 185, 129, 0.35)",
    spotlight2: "rgba(5, 150, 105, 0.15)",
    softBg: "rgba(16, 185, 129, 0.08)",
    softBg2: "rgba(16, 185, 129, 0.16)",
    softBorder: "rgba(16, 185, 129, 0.25)",
    softBorder2: "rgba(52, 211, 153, 0.5)",
  },
};

export default function CursorGlow() {
  const [ui, setUiState] = useState(getUi());
  useEffect(() => subscribeUi(setUiState), []);

  const uiRef = useRef(ui);
  uiRef.current = ui;

  const canvasRef = useRef(null);
  const curPos = useRef({ x: -1000, y: -1000 });
  const targetPos = useRef({ x: -1000, y: -1000 });
  const isInside = useRef(true);
  const isRunning = useRef(false);
  const animFrameId = useRef(null);

  // DOM-волны при кликах
  const [ripples, setRipples] = useState([]);

  const colorConfig = CURSOR_COLORS[ui.cursorColor] || CURSOR_COLORS.purple;

  const startLoopRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let cssW = window.innerWidth;
    let cssH = window.innerHeight;

    // Кэш предрендеренного радиального градиента для быстрого drawImage вместо пересчёта градиента каждый кадр
    let glowSprite = null;
    let spriteKey = "";
    const getGlowSprite = (activeColors, radius) => {
      const key = `${activeColors.id}:${radius}`;
      if (glowSprite && spriteKey === key) return glowSprite;
      const size = radius * 2;
      const off = document.createElement("canvas");
      off.width = size;
      off.height = size;
      const octx = off.getContext("2d");
      const grad = octx.createRadialGradient(radius, radius, 0, radius, radius, radius);
      grad.addColorStop(0, activeColors.glow0);
      grad.addColorStop(0.4, activeColors.glow1);
      grad.addColorStop(0.8, activeColors.glow2);
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      octx.fillStyle = grad;
      octx.fillRect(0, 0, size, size);
      glowSprite = off;
      spriteKey = key;
      return off;
    };

    const setupCanvas = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cssW = window.innerWidth;
      cssH = window.innerHeight;
      canvas.width = Math.floor(cssW * dpr);
      canvas.height = Math.floor(cssH * dpr);
      canvas.style.width = cssW + "px";
      canvas.style.height = cssH + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setupCanvas();

    const onResize = () => {
      setupCanvas();
      lastPill = null;
      startLoop();
    };
    window.addEventListener("resize", onResize);

    const PILL_SELECTOR = ".skill-row, .stat-roll .roll-btn, .passive, .subvital, .char-card, .charbar, .cond-box, .hp-box, .tab, .vital, .lvl-chip, .gold-pill, .panel, .att-table tbody tr, .sp-item, .feat-item, .inv-row, .wpn-card, .pill-hover";
    let pendingPillTarget = null;
    let pendingPointerX = -1000;
    let pendingPointerY = -1000;
    let lastPill = null;
    let lastPillRect = null;
    let spotlightDirty = false;

    const updatePillSpotlight = () => {
      if (!spotlightDirty) return;
      spotlightDirty = false;
      const currentUi = uiRef.current;
      if (currentUi.pillHover === false || currentUi.pillSpotlight === false || !pendingPillTarget) return;
      const pill = pendingPillTarget.closest?.(PILL_SELECTOR);
      if (!pill) {
        lastPill = null;
        lastPillRect = null;
        return;
      }
      if (pill !== lastPill || !lastPillRect) {
        lastPill = pill;
        lastPillRect = pill.getBoundingClientRect();
      }
      pill.style.setProperty("--mx", `${(pendingPointerX - lastPillRect.left).toFixed(1)}px`);
      pill.style.setProperty("--my", `${(pendingPointerY - lastPillRect.top).toFixed(1)}px`);
    };

    const onScroll = () => { lastPillRect = null; };
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });

    const render = () => {
      updatePillSpotlight();
      ctx.clearRect(0, 0, cssW, cssH);

      const currentUi = uiRef.current;
      if (currentUi.cursorGlow === false) {
        isRunning.current = false;
        return;
      }

      const activeColors = CURSOR_COLORS[currentUi.cursorColor] || CURSOR_COLORS.purple;
      const radius = Math.max(100, Math.min(500, Number(currentUi.cursorRadius) || 240));

      const dx = targetPos.current.x - curPos.current.x;
      const dy = targetPos.current.y - curPos.current.y;
      curPos.current.x += dx * 0.22;
      curPos.current.y += dy * 0.22;

      const px = curPos.current.x;
      const py = curPos.current.y;

      if (isInside.current && px > -radius && px < cssW + radius && py > -radius && py < cssH + radius) {
        // 1. Предрендеренное мягкое радиальное свечение (без пересоздания градиента)
        const sprite = getGlowSprite(activeColors, radius);
        ctx.drawImage(sprite, px - radius, py - radius);

        // 2. Интерактивная точечная сетка (без дорогого shadowBlur на каждую точку)
        if (currentUi.cursorDotGrid !== false) {
          const gridSize = Math.max(14, Math.min(60, Number(currentUi.cursorDotSpacing) || 28));
          const minX = Math.max(0, Math.floor((px - radius) / gridSize) * gridSize);
          const maxX = Math.min(cssW, Math.ceil((px + radius) / gridSize) * gridSize);
          const minY = Math.max(0, Math.floor((py - radius) / gridSize) * gridSize);
          const maxY = Math.min(cssH, Math.ceil((py + radius) / gridSize) * gridSize);
          const radiusSq = radius * radius;
          const [br, bg, bb] = activeColors.dotBase;
          const [cr, cg, cb] = activeColors.dotCenter;

          for (let x = minX; x <= maxX; x += gridSize) {
            const xdx = x - px;
            const xdxSq = xdx * xdx;
            for (let y = minY; y <= maxY; y += gridSize) {
              const ydy = y - py;
              const distSq = xdxSq + ydy * ydy;
              if (distSq <= radiusSq) {
                const dist = Math.sqrt(distSq);
                const factor = 1 - dist / radius;
                const alpha = 0.14 + Math.pow(factor, 1.4) * 0.46;
                const dotR = 1.0 + factor * 1.1 + Math.pow(factor, 2.2) * 1.2;

                const isCenter = factor > 0.65;
                const r = isCenter ? cr : br;
                const g = isCenter ? cg : bg;
                const b = isCenter ? cb : bb;

                if (factor > 0.55) {
                  ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.28).toFixed(3)})`;
                  ctx.beginPath();
                  ctx.arc(x, y, dotR + 2.2, 0, Math.PI * 2);
                  ctx.fill();
                }

                ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
                ctx.beginPath();
                ctx.arc(x, y, dotR, 0, Math.PI * 2);
                ctx.fill();
              }
            }
          }
        }

        // 3. Центральное световое ядро (опциональная точка на острие курсора)
        if (currentUi.cursorCenterDot) {
          ctx.fillStyle = activeColors.ring;
          ctx.beginPath();
          ctx.arc(px, py, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = activeColors.core;
          ctx.beginPath();
          ctx.arc(px, py, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Цикл засыпает при полной неподвижности мыши (0% CPU в простое)
      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1 || spotlightDirty) {
        animFrameId.current = requestAnimationFrame(render);
      } else {
        isRunning.current = false;
      }
    };

    const startLoop = () => {
      if (!isRunning.current) {
        isRunning.current = true;
        animFrameId.current = requestAnimationFrame(render);
      }
    };

    startLoopRef.current = startLoop;

    const onPointerMove = (e) => {
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;
      isInside.current = true;
      pendingPillTarget = e.target;
      pendingPointerX = e.clientX;
      pendingPointerY = e.clientY;
      spotlightDirty = true;
      startLoop();
    };

    const onMouseEnter = (e) => {
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;
      isInside.current = true;
      startLoop();
    };

    const onMouseLeave = () => {
      isInside.current = false;
      lastPill = null;
      lastPillRect = null;
      startLoop();
    };

    const onPointerDown = (e) => {
      if (uiRef.current.cursorRipple === false) return;
      const ripId = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-4), { id: ripId, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== ripId));
      }, 650);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseenter", onMouseEnter);
    document.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("pointerdown", onPointerDown, { capture: true, passive: true });

    startLoop();

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("pointerdown", onPointerDown, { capture: true });
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
      isRunning.current = false;
    };
  }, []); // Слушатели событий монтируются один раз!

  // При любом изменении настроек в модалке мгновенно синхронизируем стили и запускаем перерисовку
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    const colorId = ui.cursorColor || "purple";
    const styleId = ui.uiStyle || "default";
    const cfg = CURSOR_COLORS[colorId] || CURSOR_COLORS.purple;

    root.dataset.theme = colorId;
    body.dataset.theme = colorId;
    root.dataset.uiStyle = styleId;
    body.dataset.uiStyle = styleId;

    root.style.setProperty("--theme-accent", cfg.accent);
    root.style.setProperty("--theme-accent2", cfg.accent2);
    root.style.setProperty("--theme-accent-dark", cfg.accentDark);
    root.style.setProperty("--theme-btn", cfg.btn);
    root.style.setProperty("--theme-btn2", cfg.btn2);
    root.style.setProperty("--theme-glow", cfg.glow);
    root.style.setProperty("--theme-glow-sm", cfg.glowSm);
    root.style.setProperty("--theme-glow-lg", cfg.glowLg);
    root.style.setProperty("--theme-spotlight-1", cfg.spotlight1);
    root.style.setProperty("--theme-spotlight-2", cfg.spotlight2);
    root.style.setProperty("--theme-soft-bg", cfg.softBg);
    root.style.setProperty("--theme-soft-bg2", cfg.softBg2);
    root.style.setProperty("--theme-soft-border", cfg.softBorder);
    root.style.setProperty("--theme-soft-border2", cfg.softBorder2);
    root.style.setProperty("--purple", cfg.accent);
    root.style.setProperty("--purple2", cfg.accent2);
    root.style.setProperty("--accent", cfg.btn);
    root.style.setProperty("--accent2", cfg.btn2);

    root.style.setProperty("--pill-spotlight-size", `${ui.pillSpotlightRadius || 130}px`);
    const alpha = (ui.pillHover === false || ui.pillSpotlight === false) ? 0 : ((ui.pillSpotlightIntensity || 70) / 100);
    root.style.setProperty("--pill-spotlight-alpha", alpha.toFixed(2));
    root.style.setProperty("--pill-lift-x", (ui.pillHover === false || ui.pillHoverLift === false) ? "0px" : "4px");
    root.style.setProperty("--pill-lift-y", (ui.pillHover === false || ui.pillHoverLift === false) ? "0px" : "-2px");

    if (ui.pillHover === false) {
      body.classList.add("no-pill-hover");
    } else {
      body.classList.remove("no-pill-hover");
    }

    if (ui.pillHover === false || ui.pillSpotlight === false) {
      body.classList.add("no-pill-spotlight");
    } else {
      body.classList.remove("no-pill-spotlight");
    }

    if (ui.pillHover === false || ui.pillHoverLift === false) {
      body.classList.add("no-pill-lift");
    } else {
      body.classList.remove("no-pill-lift");
    }

    if (ui.cursorGlow === false) {
      if (canvasRef.current) {
        const ctx = canvasRef.current.getContext("2d");
        ctx?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      }
    } else {
      startLoopRef.current?.();
    }
  }, [
    ui.cursorGlow,
    ui.cursorDotGrid,
    ui.cursorDotSpacing,
    ui.cursorRadius,
    ui.cursorColor,
    ui.uiStyle,
    ui.cursorCenterDot,
    ui.pillHover,
    ui.pillSpotlight,
    ui.pillSpotlightIntensity,
    ui.pillSpotlightRadius,
    ui.pillHoverLift,
  ]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="cursor-glow-canvas"
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 1,
          display: ui.cursorGlow === false ? "none" : "block",
        }}
      />

      {/* Магические волны при клике */}
      {ripples.map((r) => (
        <div
          key={r.id}
          className="cursor-glow-ripple"
          style={{
            left: r.x - 20,
            top: r.y - 20,
            borderColor: colorConfig.ring,
            boxShadow: `0 0 16px 2px ${colorConfig.ring}`,
          }}
        />
      ))}
    </>
  );
}
