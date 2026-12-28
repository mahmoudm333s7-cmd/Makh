import React, { useEffect, useRef } from 'react';

const COLORS = {
  blue: [112, 151, 255],
  coral: [255, 112, 126],
  pale: [190, 211, 255],
};

const rgba = (color, alpha) => `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha})`;

function drawCell(ctx, item, time) {
  const pulse = 1 + Math.sin(time * 0.001 + item.phase) * 0.045;
  const radius = item.size * pulse;
  ctx.save();
  ctx.translate(item.x, item.y);
  ctx.rotate(item.rotation);

  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = rgba(item.color, 0.045);
  ctx.fill();
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = rgba(item.color, 0.42);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.78, 0, Math.PI * 2);
  ctx.strokeStyle = rgba(item.color, 0.16);
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(radius * 0.12, -radius * 0.06, radius * 0.34, radius * 0.27, 0.35, 0, Math.PI * 2);
  ctx.fillStyle = rgba(item.color, 0.17);
  ctx.fill();
  ctx.strokeStyle = rgba(item.color, 0.52);
  ctx.stroke();

  for (let i = 0; i < 5; i += 1) {
    const angle = (Math.PI * 2 * i) / 5 + item.phase;
    ctx.beginPath();
    ctx.arc(Math.cos(angle) * radius * 0.57, Math.sin(angle) * radius * 0.57, 1.7, 0, Math.PI * 2);
    ctx.fillStyle = rgba(COLORS.pale, 0.65);
    ctx.fill();
  }
  ctx.restore();
}

function drawBacterium(ctx, item, time) {
  ctx.save();
  ctx.translate(item.x, item.y);
  ctx.rotate(item.rotation + Math.sin(time * 0.0007 + item.phase) * 0.12);
  const w = item.size * 1.65;
  const h = item.size * 0.72;

  ctx.beginPath();
  ctx.roundRect(-w / 2, -h / 2, w, h, h / 2);
  ctx.fillStyle = rgba(item.color, 0.09);
  ctx.fill();
  ctx.lineWidth = 1.3;
  ctx.strokeStyle = rgba(item.color, 0.58);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-w * 0.28, 0);
  ctx.bezierCurveTo(-w * 0.1, -h * 0.3, w * 0.08, h * 0.3, w * 0.28, 0);
  ctx.strokeStyle = rgba(COLORS.pale, 0.5);
  ctx.lineWidth = 1;
  ctx.stroke();

  for (let i = 0; i < 4; i += 1) {
    const px = -w * 0.25 + i * w * 0.16;
    ctx.beginPath();
    ctx.arc(px, Math.sin(i * 2 + item.phase) * h * 0.13, 1.5, 0, Math.PI * 2);
    ctx.fillStyle = rgba(item.color, 0.8);
    ctx.fill();
  }

  ctx.beginPath();
  ctx.moveTo(w * 0.45, 0);
  ctx.bezierCurveTo(w * 0.8, -h, w * 0.75, h * 1.3, w * 1.18, Math.sin(time * 0.002 + item.phase) * h);
  ctx.strokeStyle = rgba(item.color, 0.42);
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();
}

function drawDna(ctx, item, time) {
  ctx.save();
  ctx.translate(item.x, item.y);
  ctx.rotate(item.rotation);
  const length = item.size * 2.8;
  const steps = 26;
  const amplitude = item.size * 0.48;
  const phase = time * 0.00055 + item.phase;

  for (let strand = 0; strand < 2; strand += 1) {
    ctx.beginPath();
    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      const x = (t - 0.5) * length;
      const y = Math.sin(t * Math.PI * 3.2 + phase + strand * Math.PI) * amplitude;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = rgba(strand === 0 ? item.color : COLORS.pale, 0.62);
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  for (let i = 0; i <= 10; i += 1) {
    const t = i / 10;
    const x = (t - 0.5) * length;
    const y1 = Math.sin(t * Math.PI * 3.2 + phase) * amplitude;
    const y2 = Math.sin(t * Math.PI * 3.2 + phase + Math.PI) * amplitude;
    ctx.beginPath();
    ctx.moveTo(x, y1);
    ctx.lineTo(x, y2);
    ctx.strokeStyle = rgba(item.color, 0.2);
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.restore();
}

const createParticle = (width, height, index) => {
  const kind = ['cell', 'bacteria', 'dna'][index % 3];
  return {
    kind,
    side: index % 2 === 0 ? 'left' : 'right',
    x: index % 2 === 0 ? Math.random() * Math.max(54, width * 0.085) : width - Math.random() * Math.max(70, width * 0.12),
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.22,
    vy: (Math.random() - 0.5) * 0.2,
    size: kind === 'cell' ? 17 + Math.random() * 15 : 12 + Math.random() * 12,
    rotation: Math.random() * Math.PI * 2,
    phase: Math.random() * Math.PI * 2,
    color: index % 2 ? COLORS.blue : COLORS.coral,
  };
};

const BioBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !ctx) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: -1000, y: -1000, active: false, down: false };
    const ripples = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let frame = 0;
    let lastTime = 0;
    let visible = !document.hidden;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = width < 640 ? 6 : width < 1100 ? 8 : 12;
      particles = Array.from({ length: count }, (_, i) => createParticle(width, height, i));
      render(performance.now(), true);
    };

    const onPointerMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };
    const onPointerLeave = () => { pointer.active = false; pointer.down = false; };
    const onPointerDown = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
      pointer.down = true;
      ripples.push({ x: pointer.x, y: pointer.y, radius: 4, alpha: 0.55 });
      if (ripples.length > 5) ripples.shift();
    };
    const onPointerUp = () => { pointer.down = false; };
    const onVisibility = () => {
      visible = !document.hidden;
      if (visible && !reducedMotion && !frame) frame = requestAnimationFrame(animate);
    };

    function render(time, staticFrame = false) {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((item) => {
        if (!staticFrame) {
          item.x += item.vx;
          item.y += item.vy;
          const edgeWidth = Math.max(54, width * 0.085);
          const minX = item.side === 'left' ? 12 : width - edgeWidth;
          const maxX = item.side === 'left' ? edgeWidth : width - 12;
          if (item.x < minX) { item.x = minX; item.vx = Math.abs(item.vx) * 0.7; }
          if (item.x > maxX) { item.x = maxX; item.vx = -Math.abs(item.vx) * 0.7; }
          if (item.y < -70) item.y = height + 70;
          if (item.y > height + 70) item.y = -70;

          if (pointer.active) {
            const dx = item.x - pointer.x;
            const dy = item.y - pointer.y;
            const distance = Math.hypot(dx, dy);
            if (distance > 0 && distance < 145) {
              const force = (1 - distance / 145) * (pointer.down ? 0.075 : 0.025);
              item.vx += (dx / distance) * force;
              item.vy += (dy / distance) * force;
            }
          }
          item.vx *= 0.992;
          item.vy *= 0.992;
          const speed = Math.hypot(item.vx, item.vy);
          if (speed > 0.48) {
            item.vx = (item.vx / speed) * 0.48;
            item.vy = (item.vy / speed) * 0.48;
          }
        }

        if (item.kind === 'cell') drawCell(ctx, item, time);
        else if (item.kind === 'bacteria') drawBacterium(ctx, item, time);
        else drawDna(ctx, item, time);
      });

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const ripple = ripples[i];
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
        ctx.strokeStyle = rgba(COLORS.blue, ripple.alpha);
        ctx.lineWidth = 1.2;
        ctx.stroke();
        if (!staticFrame) {
          ripple.radius += 2.1;
          ripple.alpha *= 0.965;
          if (ripple.alpha < 0.025) ripples.splice(i, 1);
        }
      }
    }

    function animate(time) {
      frame = 0;
      if (!visible) return;
      const delta = lastTime ? Math.min(time - lastTime, 32) : 16;
      lastTime = time;
      if (delta > 0) render(time);
      frame = requestAnimationFrame(animate);
    }

    resize();
    if (!reducedMotion) frame = requestAnimationFrame(animate);
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerLeave, { passive: true });
    window.addEventListener('blur', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerLeave);
      window.removeEventListener('blur', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="bio-background print-hidden" aria-hidden="true" />;
};

export default BioBackground;
