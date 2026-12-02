import { useEffect, useRef } from 'react';
import './InteractiveEnvironment.css';

const MAGNETIC = '.primary-btn';

/** One pointer reference and one animation clock for the field and cursor. */
export default function InteractiveEnvironment({ ambient = true }) {
  const canvasRef = useRef(null);
  const cursorRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const ring = cursorRef.current;
    const dot = dotRef.current;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    const pointer = { x: -1000, y: -1000, active: false };
    let width, height, particles = [], frame = 0, last = 0, elapsed = 0;
    let ringX = -1000, ringY = -1000, magnetic = null, pressed = false;
    let enabled = false, native = false, slowFrames = 0, quality = (navigator.hardwareConcurrency || 8) <= 4 ? .65 : 1;
    let waves = [], fieldIntensity = 1, intensity = 1;

    function resetMagnet() {
      if (magnetic) magnetic.style.removeProperty('translate');
      magnetic = null;
    }
    function hide() {
      pointer.active = false;
      document.documentElement.classList.remove('custom-cursor-ready');
      ring.style.opacity = dot.style.opacity = '0';
      resetMagnet();
    }
    function resize() {
      width = innerWidth; height = innerHeight;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(width < 768 ? 38 : 95, Math.max(20, Math.floor(width * height / 17000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width, y: Math.random() * height,
        vx: (Math.random() - .5) * 7, vy: (Math.random() - .5) * 7,
        layer: .35 + Math.random() * .65, radius: .6 + Math.random() * .9, phase: Math.random() * Math.PI * 2, light: 0,
      }));
      if (reduced.matches) draw(0);
    }
    function classify(target) {
      const element = target instanceof Element ? target : null;
      native = !window.getSelection()?.isCollapsed || !!element?.closest('input, textarea, select, [contenteditable], [disabled], [aria-disabled="true"], p, h1, h2, h3, h4, li');
      const image = element?.closest('[data-cursor="project"]');
      const button = element?.closest('button, .primary-btn, .secondary-btn, .demo-btn, .github-btn, .resume-btn, .resume-download-btn, .social-btn');
      const drag = element?.closest('[data-cursor="drag"], [draggable="true"]');
      const external = element?.closest('a[href^="http"]');
      ring.dataset.state = image ? 'project' : drag ? 'drag' : button ? 'button' : external ? 'external' : element?.closest('a') ? 'link' : 'default';
      ring.querySelector('span').textContent = image ? 'VIEW' : drag ? 'DRAG' : external ? '↗' : '';
      const next = !native ? element?.closest(MAGNETIC) : null;
      if (next !== magnetic) { resetMagnet(); magnetic = next; }
      document.documentElement.classList.toggle('custom-cursor-ready', enabled && pointer.active && !native);
      ring.style.opacity = dot.style.opacity = native ? '0' : '1';
    }
    function move(event) {
      if (event.pointerType === 'touch') { hide(); return; }
      if (!enabled) return;
      const first = !pointer.active;
      pointer.x = event.clientX; pointer.y = event.clientY; pointer.active = true;
      if (first) { ringX = pointer.x; ringY = pointer.y; }
      dot.style.transform = `translate3d(${pointer.x}px,${pointer.y}px,0)`;
      classify(event.target);
    }
    function down(event) {
      pressed = true; ring.classList.add('is-pressed');
      ring.classList.remove('click-ripple'); void ring.offsetWidth; ring.classList.add('click-ripple');
      const target = event.target instanceof Element ? event.target : null;
      if (ambient && !reduced.matches && target?.closest('main') && !target.closest('a,button,input,textarea,select,details,summary,p,h1,h2,h3,h4,img,svg,li,label,dialog')) {
        waves = [...waves.slice(-3), { x:event.clientX, y:event.clientY, time:elapsed }];
      }
    }
    function up() { pressed = false; ring.classList.remove('is-pressed'); }
    function key(event) { if (event.key === 'Tab') hide(); }
    function scroll() {
      const section = document.elementFromPoint(innerWidth * .5, innerHeight * .4)?.closest('section')?.id;
      fieldIntensity = section === 'home' ? 1 : section === 'lab' ? .8 : section === 'contact' ? .7 : .5;
      resetMagnet();
      if (pointer.active) classify(document.elementFromPoint(pointer.x, pointer.y));
    }
    function draw(dt) {
      ctx.clearRect(0, 0, width, height);
      const active = enabled && pointer.active;
      intensity += (fieldIntensity - intensity) * Math.min(1, dt * 2);
      ctx.globalAlpha = intensity;
      waves = waves.filter(w => elapsed - w.time < 3);
      for (const wave of waves) {
        const age = elapsed - wave.time;
        ctx.strokeStyle = `rgba(255,214,0,${.075 * (1-age/3)})`;
        ctx.lineWidth = .7; ctx.beginPath(); ctx.arc(wave.x, wave.y, age * 140, 0, Math.PI * 2); ctx.stroke();
      }
      if (active) {
        const glow = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 270);
        glow.addColorStop(0, 'rgba(255,214,0,.035)'); glow.addColorStop(1, 'rgba(255,214,0,0)');
        ctx.fillStyle = glow; ctx.fillRect(0, 0, width, height);
      }
      const count = Math.floor(particles.length * quality);
      for (let i = 0; i < count; i++) {
        const p = particles[i];
        const dx = p.x - pointer.x, dy = p.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        let proximity = active ? Math.max(0, 1 - distance / 175) : 0;
        for (const wave of waves) {const age = elapsed-wave.time; proximity = Math.max(proximity, Math.max(0, 1-Math.abs(Math.hypot(p.x-wave.x,p.y-wave.y)-age*140)/35)*(1-age/3));}
        p.light += (proximity - p.light) * Math.min(1, dt * 5);
        if (dt) {
          p.x += (p.vx + Math.sin(elapsed * .2 + p.phase) * 2 + (distance ? dx / distance : 0) * proximity * 9) * dt * p.layer;
          p.y += (p.vy + Math.cos(elapsed * .18 + p.phase) * 2 + (distance ? dy / distance : 0) * proximity * 9) * dt * p.layer;
          if (p.x < -10) p.x = width + 10; if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10; if (p.y > height + 10) p.y = -10;
        }
        for (let j = i + 1; j < count; j++) {
          const q = particles[j], x = p.x - q.x, y = p.y - q.y;
          const squared = x * x + y * y;
          if (squared > 135 * 135) continue;
          const alpha = (1 - Math.sqrt(squared) / 135) * (.075 + Math.max(p.light, q.light) * .17);
          ctx.strokeStyle = `rgba(255,214,0,${alpha})`; ctx.lineWidth = .55;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
        if (active && p.light > .025 && distance < 175) {
          ctx.strokeStyle = `rgba(255,214,0,${p.light * .22 * (1 - distance / 175)})`;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(pointer.x, pointer.y); ctx.stroke();
        }
        const twinkle = .035 * Math.sin(elapsed * .7 + p.phase);
        ctx.fillStyle = p.light > .08 ? `rgba(255,214,0,${.3 + p.light * .65})` : `rgba(255,214,0,${.24 + twinkle})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.radius * p.layer, 0, Math.PI * 2); ctx.fill();
      }
    }
    function tick(time) {
      const delta = last ? time - last : 16.67; last = time;
      const dt = Math.min(delta / 1000, .04); elapsed += dt;
      if (delta > 28) slowFrames++; else slowFrames = Math.max(0, slowFrames - 1);
      if (slowFrames > 70 && quality > .55) { quality = Math.max(.55, quality - .15); slowFrames = 0; }
      if (ambient) draw(dt);
      if (enabled && pointer.active) {
        const blend = 1 - Math.exp(-dt * 17);
        ringX += (pointer.x - ringX) * blend; ringY += (pointer.y - ringY) * blend;
        ring.style.transform = `translate3d(${ringX}px,${ringY}px,0)`;
        if (magnetic && !pressed) {
          const rect = magnetic.getBoundingClientRect();
          const x = Math.max(-6, Math.min(6, (pointer.x - rect.left - rect.width / 2) * .12));
          const y = Math.max(-6, Math.min(6, (pointer.y - rect.top - rect.height / 2) * .12));
          magnetic.style.translate = `${x}px ${y}px`;
        }
      }
      frame = requestAnimationFrame(tick);
    }
    function configure() {
      cancelAnimationFrame(frame); last = 0;
      enabled = fine.matches && !reduced.matches;
      hide(); up();
      if (reduced.matches) particles.forEach(p => { p.light = 0; });
      if (reduced.matches) draw(0);
      else if (!document.hidden) frame = requestAnimationFrame(tick);
    }
    resize(); draw(0); configure();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', hide);
    document.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    window.addEventListener('keydown', key);
    window.addEventListener('scroll', scroll, { passive: true });
    document.addEventListener('visibilitychange', configure);
    reduced.addEventListener('change', configure); fine.addEventListener('change', configure);
    return () => {
      cancelAnimationFrame(frame); hide();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down); window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', hide); document.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide); window.removeEventListener('keydown', key);
      window.removeEventListener('scroll', scroll); document.removeEventListener('visibilitychange', configure);
      reduced.removeEventListener('change', configure); fine.removeEventListener('change', configure);
    };
  }, [ambient]);

  return <>
    <canvas ref={canvasRef} className="constellation-canvas" aria-hidden="true" />
    <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    <div ref={cursorRef} className="cursor-ring" aria-hidden="true"><span>↗</span></div>
  </>;
}
