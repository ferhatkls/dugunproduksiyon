"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

interface CloudParticle {
  // Polar coordinate offsets relative to the moving cloud cluster center
  localRadius: number;
  localAngle: number;
  orbitSpeed: number;
  wobbleSpeed: number;
  wobbleOffset: number;
  wobbleAmp: number;

  // Actual rendered coordinates and velocity
  x: number;
  y: number;
  vx: number;
  vy: number;

  // Visual appearance: solid flat circle
  radius: number;
  r: number;
  g: number;
  b: number;
  baseAlpha: number;
  shimmerSpeed: number;
  shimmerOffset: number;

  // Depth for 3D parallax layering (0.4 distant, 1.0 foreground)
  depth: number;

  // 0 = primary dense cloud, 1 = companion trailing wisp
  clusterGroup: number;

  // Proximity dimming factor (smoothly dims near text)
  dimFactor: number;
}

interface ObstacleRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export function CinematicParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pathname = usePathname();

  // Route change spawn animation tracker
  const spawnRef = useRef<{
    startTime: number;
    duration: number;
    progress: number;
  }>({
    startTime: Date.now(),
    duration: 1400,
    progress: 0,
  });

  // Cached DOM obstacle bounds (text headings, paragraphs, cards)
  const obstaclesRef = useRef<ObstacleRect[]>([]);
  const footerTopRef = useRef<number>(99999);
  const leftDensityRef = useRef<number>(0.5); // 0 (left empty) to 1 (left full)

  // Trigger spawn animation whenever route changes
  useEffect(() => {
    spawnRef.current = {
      startTime: Date.now(),
      duration: 1400,
      progress: 0,
    };
  }, [pathname]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse coordinates with smooth lerp tracking
    const mouse = {
      targetX: width * 0.7,
      targetY: height * 0.35,
      currentX: width * 0.7,
      currentY: height * 0.35,
      active: false,
    };

    // Scroll progress normalized [0, 1] with smoothed interpolation
    let targetScrollProgress = 0;
    let currentScrollProgress = 0;

    const updateScrollProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      targetScrollProgress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
    };
    updateScrollProgress();

    // DOM Obstacle scanner (Throttled text & footer detection)
    let lastObstacleScan = 0;
    const scanObstacles = () => {
      const now = Date.now();
      if (now - lastObstacleScan < 180) return; // run at most ~5 times/sec for peak 60fps
      lastObstacleScan = now;

      // 1. Detect Footer position
      const footer = document.querySelector("footer");
      if (footer) {
        footerTopRef.current = footer.getBoundingClientRect().top;
      } else {
        footerTopRef.current = 99999;
      }

      // 2. Scan key readable text blocks and headings
      const nodes = document.querySelectorAll(
        "main h1, main h2, main h3, main p, main form, main .bg-surface-elevated, main .bg-surface-card"
      );
      const boxes: ObstacleRect[] = [];
      let leftCount = 0;
      let rightCount = 0;
      const vMidX = window.innerWidth * 0.5;

      nodes.forEach((el) => {
        const r = el.getBoundingClientRect();
        // Only evaluate elements visible on or near current viewport
        if (r.bottom > -80 && r.top < window.innerHeight + 80) {
          boxes.push({
            left: r.left - 24,
            top: r.top - 16,
            right: r.right + 24,
            bottom: r.bottom + 16,
          });

          // Measure left vs right content weight for Content-Aware Flow
          if (r.top > 0 && r.bottom < window.innerHeight) {
            const centerX = (r.left + r.right) / 2;
            if (centerX < vMidX) leftCount++;
            else rightCount++;
          }
        }
      });

      obstaclesRef.current = boxes;
      const total = leftCount + rightCount;
      leftDensityRef.current = total > 0 ? leftCount / total : 0.5;
    };

    scanObstacles();

    // Brand color palette: Atelier Gold, Champagne, Warm Silk Cream, Amber
    const colors = [
      { r: 212, g: 175, b: 55 },   // Atelier Gold (#D4AF37)
      { r: 235, g: 205, b: 125 },  // Luminous Champagne (#E5C378)
      { r: 248, g: 244, b: 236 },  // Warm Silk Cream (#F7F4EE)
      { r: 220, g: 165, b: 55 },   // Warm Amber Gold
    ];

    // Particle count: dense, rich organic cloud
    const count = Math.min(260, Math.max(140, Math.floor((width * height) / 5200)));
    const particles: CloudParticle[] = [];
    const maxClusterRadius = Math.min(width * 0.28, 280);

    for (let i = 0; i < count; i++) {
      const col = colors[Math.floor(Math.random() * colors.length)];
      const depth = 0.4 + Math.random() * 0.6; // 0.4 to 1.0

      // 80% in primary dense cloud, 20% in companion trailing swirl
      const isCompanion = Math.random() < 0.2;
      const clusterGroup = isCompanion ? 1 : 0;

      // Exponential distribution concentrating dots near the cloud core
      const rFactor = Math.pow(Math.random(), 0.72);
      const localRadius = rFactor * (isCompanion ? maxClusterRadius * 0.75 : maxClusterRadius);
      const localAngle = Math.random() * Math.PI * 2;

      // Solid flat dot radius: varied between 1.6px and 4.2px
      const baseRadius = 1.6 + Math.random() * 2.6;
      const radius = baseRadius * (0.65 + depth * 0.35);

      // Solid, clearly visible base alpha
      const baseAlpha = 0.38 + Math.random() * 0.45 * depth;

      particles.push({
        localRadius,
        localAngle,
        orbitSpeed: (Math.random() - 0.5) * 0.0035,
        wobbleSpeed: 0.01 + Math.random() * 0.02,
        wobbleOffset: Math.random() * Math.PI * 2,
        wobbleAmp: 10 + Math.random() * 20,

        x: width * 0.75,
        y: height * 0.35,
        vx: 0,
        vy: 0,

        radius,
        r: col.r,
        g: col.g,
        b: col.b,
        baseAlpha,
        shimmerSpeed: 0.015 + Math.random() * 0.025,
        shimmerOffset: Math.random() * Math.PI * 2,

        depth,
        clusterGroup,
        dimFactor: 1.0,
      });
    }

    // HiDPI screen scaling (capped at 2x)
    const handleResize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
      updateScrollProgress();
      scanObstacles();
    };

    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });

    // Pointer move listener
    const handlePointerMove = (e: PointerEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
    };

    const handlePointerLeave = () => {
      mouse.active = false;
    };

    const handleScroll = () => {
      updateScrollProgress();
      scanObstacles();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });

    let time = 0;

    // Main 60FPS Render Loop
    const render = () => {
      time += 1;

      // 1. Calculate Route Change Spawn / Blossom Progress
      const elapsed = Date.now() - spawnRef.current.startTime;
      const rawProgress = Math.min(1, elapsed / spawnRef.current.duration);
      // Ease-out cubic: blossoms out gracefully
      const spawnCurve = 1 - Math.pow(1 - rawProgress, 3);
      spawnRef.current.progress = spawnCurve;

      // 2. Smooth lerp for scroll progress
      currentScrollProgress += (targetScrollProgress - currentScrollProgress) * 0.055;

      // 3. Smooth lerp for mouse coordinates
      mouse.currentX += (mouse.targetX - mouse.currentX) * 0.05;
      mouse.currentY += (mouse.targetY - mouse.currentY) * 0.05;

      // 4. Content-Aware Flow (Akıllı Konumlandırma) & Fluid S-Curve Trajectory:
      // Instead of an arbitrary wave, it checks the left/right content density:
      // If left side has heavy text (e.g. Hakkımızda 5-col manifesto), the cloud biases towards the open right gutter.
      // If right side is heavy, it biases towards the open left gutter.
      const leftHeavy = leftDensityRef.current > 0.55;
      const rightHeavy = leftDensityRef.current < 0.45;

      // Baseline S-curve oscillation
      const curveAngle = currentScrollProgress * Math.PI * 2.6;
      let cosVal = Math.cos(curveAngle);

      // Adapt wave direction to avoid text clusters
      if (leftHeavy && cosVal < 0) {
        cosVal = cosVal * 0.45; // don't push as far left when left is full of text
      } else if (rightHeavy && cosVal > 0) {
        cosVal = cosVal * 0.45; // don't push as far right when right is full of text
      }

      // Horizontal position: sweeps between open whitespace gutters (20% to 78%)
      const baseClusterX = width * (0.49 + cosVal * 0.29);

      // Vertical position: natural floating descent and breathing
      const sinVal = Math.sin(currentScrollProgress * Math.PI * 2.0);
      const baseClusterY = height * (0.40 + sinVal * 0.22);

      // Mouse gravitational bias
      const mouseBiasX = mouse.active ? (mouse.currentX - width * 0.5) * 0.08 : 0;
      const mouseBiasY = mouse.active ? (mouse.currentY - height * 0.5) * 0.08 : 0;

      const mainClusterCenterX = baseClusterX + mouseBiasX;
      const mainClusterCenterY = baseClusterY + mouseBiasY;

      // Companion trailing cluster offset
      const companionCenterX = mainClusterCenterX - cosVal * 110 + Math.sin(time * 0.01) * 25;
      const companionCenterY = mainClusterCenterY + 65 + Math.cos(time * 0.012) * 20;

      ctx.clearRect(0, 0, width, height);

      const obstacles = obstaclesRef.current;
      const footerTop = footerTopRef.current;

      // 5. Update and render every single particle
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Choose cluster center
        const centerX = p.clusterGroup === 0 ? mainClusterCenterX : companionCenterX;
        const centerY = p.clusterGroup === 0 ? mainClusterCenterY : companionCenterY;

        // Internal organic breathing & orbit inside the cloud
        p.localAngle += p.orbitSpeed;
        const radialWobble = Math.sin(time * p.wobbleSpeed + p.wobbleOffset) * p.wobbleAmp;

        // Spawn dispersion: dots blossom outwards from cluster center on page load
        const blossomScale = 0.25 + 0.75 * spawnCurve;
        const currentDist = (p.localRadius + radialWobble) * blossomScale;

        // Target position in the cloud
        const targetX = centerX + Math.cos(p.localAngle) * currentDist * (0.8 + p.depth * 0.2);
        const targetY = centerY + Math.sin(p.localAngle) * (currentDist * 0.75) * (0.8 + p.depth * 0.2);

        // Smooth spring physics pulling particle towards its cloud coordinate
        p.vx += (targetX - p.x) * 0.045;
        p.vy += (targetY - p.y) * 0.045;

        // Mouse local repulsion (if cursor moves directly through the cloud)
        if (mouse.active) {
          const dx = mouse.currentX - p.x;
          const dy = mouse.currentY - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const repulseRadius = 130;

          if (dist < repulseRadius && dist > 0) {
            const force = (1 - dist / repulseRadius) * 2.8 * p.depth;
            p.vx -= (dx / dist) * force * 0.6;
            p.vy -= (dy / dist) * force * 0.6;
          }
        }

        // Apply velocities with damping
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.88;
        p.vy *= 0.88;

        // 6. Proximity Fade (Yazı Okunabilirliği ve Dinamik Soluklaşma):
        // If particle coordinates fall inside or very close to any active text box, dim it down!
        let isNearText = false;
        for (let b = 0; b < obstacles.length; b++) {
          const box = obstacles[b];
          if (
            p.x >= box.left &&
            p.x <= box.right &&
            p.y >= box.top &&
            p.y <= box.bottom
          ) {
            isNearText = true;
            break;
          }
        }

        const targetDim = isNearText ? 0.14 : 1.0;
        p.dimFactor += (targetDim - p.dimFactor) * 0.12; // Smooth fade transition

        // 7. Footer Masking & Fade-out:
        // As particles approach the footer top edge, smoothly fade them out completely.
        let footerFade = 1.0;
        if (footerTop < height) {
          const distToFooter = footerTop - p.y;
          if (distToFooter <= 0) {
            footerFade = 0; // Behind footer: 100% invisible
          } else if (distToFooter < 140) {
            footerFade = distToFooter / 140; // Soft 140px fade-out gradient
          }
        }

        // 8. Final Alpha Calculation:
        // Combines base alpha, breathing shimmer, spawn effect, text proximity dimming, and footer fade.
        const shimmer = Math.sin(time * p.shimmerSpeed + p.shimmerOffset) * 0.12;
        const dynamicBaseAlpha = Math.max(0.18, Math.min(0.92, p.baseAlpha + shimmer));
        const finalAlpha = dynamicBaseAlpha * p.dimFactor * spawnCurve * footerFade;

        // Skip drawing if invisible (saves GPU cycles)
        if (finalAlpha <= 0.015) continue;

        // RENDER: PURE SOLID FLAT CIRCLE (Clean, single-color, flat circle per design spec)
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.r}, ${p.g}, ${p.b}, ${finalAlpha})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    // Page visibility listener: pause when tab is inactive to preserve battery and CPU
    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrameId);
      } else {
        updateScrollProgress();
        scanObstacles();
        animationFrameId = requestAnimationFrame(render);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [pathname]);

  return (
    <canvas
      id="cinematic-particle-canvas"
      ref={canvasRef}
      aria-hidden="true"
      className="fixed top-0 left-0 w-screen h-screen pointer-events-none z-0"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}
