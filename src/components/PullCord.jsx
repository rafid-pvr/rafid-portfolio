import { useEffect, useRef } from 'react';

/*
  Pull cord light switch.
  A small rope simulation (points joined by fixed-length links, moved by gravity).
  - Grab the wooden pull and drag it: the rope follows, swings and stretches the switch.
  - Pull past the click point to switch light / dark; let go and it springs back up.
  - A quick tap gives the cord a tug that also switches the mode.
  - Moving the mouse across the rope brushes it so it sways.
*/

const SEGMENTS = 22;
const GRAVITY = 3800; // px per second²
const STEP = 1 / 120; // physics step (seconds)
const PASSES = 14; // link-solving passes per step

export default function PullCord({ theme, onToggle }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const handleRef = useRef(null);
  const toggleRef = useRef(onToggle);
  toggleRef.current = onToggle;

  useEffect(() => {
    const wrap = wrapRef.current, canvas = canvasRef.current, handle = handleRef.current;
    const ctx = canvas?.getContext?.('2d');
    if (!ctx) return undefined; // no canvas (old browser / tests)

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let W = 200, H = 400, dpr = 1, ropeLen = 220, travel = 60, hidden = 80, link = 10, anchorX = 100, thick = 3.4, size = 1.2;
    let pts = [];
    let pull = 0, pullV = 0, armed = true; // switch travel (px) and its speed
    let grabbed = -1, grabOffset = { x: 0, y: 0 }, pointer = null, pointerPrev = null, downAt = 0, downPos = null, moved = 0;
    let raf = 0, last = 0, acc = 0, still = 0;
    const brush = { last: null };

    const local = (e) => { const r = wrap.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };

    function layout() {
      const vw = window.innerWidth, vh = window.innerHeight;
      const small = vw < 761;
      ropeLen = small ? 90 : Math.min(280, Math.max(180, vh * 0.3));
      travel = small ? 50 : 66;
      thick = small ? 3 : 3.6;
      size = small ? 1.05 : 1.25;
      hidden = travel + 20;
      W = 200;
      H = Math.round(ropeLen + travel + 150);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      wrap.style.width = `${W}px`; wrap.style.height = `${H}px`;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`; canvas.style.height = `${H}px`;
      const newX = W - (small ? 24 : 40);
      link = (ropeLen + hidden) / SEGMENTS;
      if (!pts.length) {
        for (let i = 0; i <= SEGMENTS; i++) {
          const y = -hidden + i * link;
          pts.push({ x: newX, y, px: newX, py: y, w: i === 0 ? 0 : i === SEGMENTS ? 0.3 : 1 });
        }
      } else {
        const dx = newX - anchorX;
        pts.forEach((p) => { p.x += dx; p.px += dx; });
      }
      anchorX = newX;
      wake();
    }

    function physics(dt) {
      if (grabbed < 0) { // spring pulls the switch back up
        pullV += (-650 * pull - 30 * pullV) * dt;
        pull += pullV * dt;
        if (pull < 0) { pull = 0; pullV *= -0.25; } // switch housing stops it at the top
      }
      if (pull > travel * 0.78 && armed) { armed = false; toggleRef.current(); try { navigator.vibrate?.(10); } catch { /* ignore */ } }
      if (pull < travel * 0.2) armed = true;

      const top = pts[0];
      top.x = top.px = anchorX; top.y = top.py = -hidden + pull;

      for (let i = 1; i <= SEGMENTS; i++) { // move each point by its own speed + gravity
        const p = pts[i];
        if (i === grabbed) continue;
        const vx = (p.x - p.px) * 0.993, vy = (p.y - p.py) * 0.993;
        p.px = p.x; p.py = p.y;
        p.x += vx; p.y += vy + GRAVITY * dt * dt;
      }
      if (grabbed >= 0 && pointer) {
        const g = pts[grabbed];
        let tx = Math.max(12, Math.min(W - 12, pointer.x - grabOffset.x));
        let ty = Math.min(H - 50, pointer.y - grabOffset.y);
        // the hand can only pull as far as the rope + switch travel allow (soft rubbery end stop)
        const reach = grabbed * link;
        const dx = tx - anchorX, dy = ty + hidden, dist = Math.hypot(dx, dy) || 0.0001;
        let need = dist - reach;
        if (need > travel) {
          const over = need - travel;
          const allowed = reach + travel + (over * 0.12) / (1 + over / 150);
          tx = anchorX + (dx / dist) * allowed; ty = -hidden + (dy / dist) * allowed;
          need = travel;
        }
        const before = pull;
        pull += (Math.max(0, need) - pull) * 0.5;
        pullV = (pull - before) / dt;
        g.px = g.x; g.py = g.y;
        g.x = tx; g.y = ty;
      }
      for (let k = 0; k < PASSES; k++) { // keep links at fixed length
        for (let i = 0; i < SEGMENTS; i++) {
          const a = pts[i], b = pts[i + 1];
          const wa = i === grabbed ? 0 : a.w, wb = i + 1 === grabbed ? 0 : b.w;
          const total = wa + wb; if (!total) continue;
          const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.0001;
          const f = (d - link) / d / total;
          a.x += dx * f * wa; a.y += dy * f * wa;
          b.x -= dx * f * wb; b.y -= dy * f * wb;
        }
      }
      for (let i = 1; i <= SEGMENTS; i++) {
        const p = pts[i];
        p.x = Math.max(12, Math.min(W - 12, p.x));
        p.y = Math.min(H - 50, p.y);
      }
    }

    function smoothPath(c) {
      c.beginPath();
      c.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length - 1; i++) {
        c.quadraticCurveTo(pts[i].x, pts[i].y, (pts[i].x + pts[i + 1].x) / 2, (pts[i].y + pts[i + 1].y) / 2);
      }
      const e = pts[pts.length - 1];
      c.lineTo(e.x, e.y);
    }

    function pullShape(c) { // egg-shaped wooden pull, drawn pointing down from (0,0)
      c.beginPath();
      c.moveTo(-2.6, 7);
      c.bezierCurveTo(-4.5, 11, -10, 14, -10, 23);
      c.bezierCurveTo(-10, 31, -5.6, 36, 0, 36);
      c.bezierCurveTo(5.6, 36, 10, 31, 10, 23);
      c.bezierCurveTo(10, 14, 4.5, 11, 2.6, 7);
      c.closePath();
    }

    function drawPull(c, x, y, angle, shadow) {
      c.save();
      c.translate(x, y); c.rotate(angle - Math.PI / 2); c.scale(size, size);
      if (shadow) { pullShape(c); c.fill(); c.restore(); return; }
      const cap = c.createLinearGradient(-4, 0, 4, 0); // brass cap
      cap.addColorStop(0, '#4f3f22'); cap.addColorStop(0.35, '#f0dca0'); cap.addColorStop(0.6, '#b89448'); cap.addColorStop(1, '#3f3119');
      c.fillStyle = cap; c.fillRect(-3.6, -0.5, 7.2, 8);
      c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(-3.6, 2.4, 7.2, 0.8); c.fillRect(-3.6, 4.8, 7.2, 0.7);
      pullShape(c); // walnut body
      const wood = c.createLinearGradient(-10, 0, 10, 0);
      wood.addColorStop(0, '#1f120a'); wood.addColorStop(0.25, '#70431f'); wood.addColorStop(0.42, '#b0703f');
      wood.addColorStop(0.62, '#7a4626'); wood.addColorStop(0.88, '#38200f'); wood.addColorStop(1, '#1a0f07');
      c.fillStyle = wood; c.fill();
      c.save(); pullShape(c); c.clip();
      c.strokeStyle = 'rgba(28,12,4,.3)'; c.lineWidth = 0.5;
      for (let k = -3; k <= 3; k++) { c.beginPath(); c.moveTo(k * 2.3, 8); c.bezierCurveTo(k * 2.8 + 1.2, 17, k * 2.1 - 1, 27, k * 1.5, 36); c.stroke(); }
      const shine = c.createRadialGradient(-3.8, 18, 0.5, -3.8, 18, 9);
      shine.addColorStop(0, 'rgba(255,225,185,.45)'); shine.addColorStop(1, 'rgba(255,225,185,0)');
      c.fillStyle = shine; c.fillRect(-11, 6, 22, 31);
      const base = c.createLinearGradient(0, 25, 0, 36);
      base.addColorStop(0, 'rgba(0,0,0,0)'); base.addColorStop(1, 'rgba(0,0,0,.35)');
      c.fillStyle = base; c.fillRect(-11, 6, 22, 31);
      c.restore();
      c.fillStyle = 'rgba(255,242,222,.4)';
      c.beginPath(); c.ellipse(-4.6, 21, 1.1, 5, -0.1, 0, Math.PI * 2); c.fill();
      c.restore();
    }

    function draw() {
      const c = ctx;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, W, H);
      const end = pts[SEGMENTS], before = pts[SEGMENTS - 1];
      const angle = Math.atan2(end.y - before.y, end.x - before.x);
      const shadowA = document.documentElement.dataset.theme === 'light' ? 0.2 : 0.4;

      c.save(); // soft shadow on the wall
      c.translate(6, 10);
      if ('filter' in c) c.filter = 'blur(3px)';
      c.lineCap = 'round'; c.strokeStyle = `rgba(0,0,0,${shadowA * 0.8})`; c.lineWidth = thick + 1;
      smoothPath(c); c.stroke();
      c.fillStyle = `rgba(0,0,0,${shadowA})`; drawPull(c, end.x, end.y, angle, true);
      c.restore();

      c.lineCap = 'round'; c.lineJoin = 'round'; // braided cotton rope
      smoothPath(c); c.strokeStyle = '#6d6252'; c.lineWidth = thick + 1.2; c.stroke();
      smoothPath(c); c.strokeStyle = '#d9cfbd'; c.lineWidth = thick; c.stroke();
      c.strokeStyle = 'rgba(100,84,64,.55)'; c.lineWidth = Math.max(0.6, thick * 0.25);
      c.beginPath();
      for (let i = 0; i < SEGMENTS; i++) { // diagonal twist marks
        const a = pts[i], b = pts[i + 1];
        const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1, tx = dx / len, ty = dy / len;
        for (let s = 0; s < len; s += thick * 1.1) {
          const x = a.x + tx * s, y = a.y + ty * s;
          if (y < -2) continue;
          const h = thick * 0.5;
          c.moveTo(x + ty * h - tx * h * 0.7, y - tx * h - ty * h * 0.7);
          c.lineTo(x - ty * h + tx * h * 0.7, y + tx * h + ty * h * 0.7);
        }
      }
      c.stroke();
      c.save(); c.translate(-thick * 0.22, 0);
      smoothPath(c); c.strokeStyle = 'rgba(255,252,244,.5)'; c.lineWidth = thick * 0.28; c.stroke();
      c.restore();

      drawPull(c, end.x, end.y, angle, false);
      const hx = end.x + Math.cos(angle) * 22 * size, hy = end.y + Math.sin(angle) * 22 * size;
      handle.style.transform = `translate(${hx}px, ${hy}px)`;
    }

    function energy() {
      let e = Math.abs(pullV) + Math.abs(pull);
      for (const p of pts) e += Math.abs(p.x - p.px) + Math.abs(p.y - p.py);
      return e;
    }

    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now; acc += dt;
      while (acc >= STEP) { physics(STEP); acc -= STEP; }
      draw();
      still = grabbed < 0 && energy() < 0.05 ? still + 1 : 0;
      raf = still > 30 ? 0 : requestAnimationFrame(frame); // sleep when the rope is at rest
    }
    function wake() { if (!raf) { last = performance.now(); still = 0; raf = requestAnimationFrame(frame); } }

    function tug() {
      wake();
      if (reduce) { toggleRef.current(); return; }
      pullV = travel * 58; // yank it down; the spring brings it back
      pts[SEGMENTS].px = pts[SEGMENTS].x + 1.5;
    }

    function onMove(e) { if (grabbed < 0) return; e.preventDefault(); pointerPrev = pointer; pointer = local(e); moved = Math.max(moved, Math.hypot(pointer.x - downPos.x, pointer.y - downPos.y)); }
    function endDrag() {
      if (grabbed < 0) return;
      const g = pts[grabbed];
      if (pointer && pointerPrev) { // fling, gently
        const vx = Math.max(-25, Math.min(25, pointer.x - pointerPrev.x)), vy = Math.max(-25, Math.min(25, pointer.y - pointerPrev.y));
        g.px = g.x - vx * 0.4; g.py = g.y - vy * 0.4;
      }
      const tap = moved < 6 && performance.now() - downAt < 300;
      grabbed = -1; pointer = pointerPrev = null;
      wrap.classList.remove('dragging');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
      if (tap) tug();
    }
    function startDrag(e, index) {
      wake();
      grabbed = index;
      const p = local(e), g = pts[index];
      grabOffset = { x: p.x - g.x, y: p.y - g.y };
      pointer = pointerPrev = p; downAt = performance.now(); downPos = p; moved = 0;
      wrap.classList.add('dragging');
      window.addEventListener('pointermove', onMove, { passive: false });
      window.addEventListener('pointerup', endDrag);
      window.addEventListener('pointercancel', endDrag);
    }

    const onHandleDown = (e) => { e.preventDefault(); try { handle.setPointerCapture(e.pointerId); } catch { /* ignore */ } startDrag(e, SEGMENTS); };
    const onDocDown = (e) => { // grab the rope anywhere along its length (mouse)
      if (e.pointerType !== 'mouse' || e.button !== 0 || grabbed >= 0 || e.target === handle) return;
      const p = local(e);
      if (p.x < 0 || p.y < 0 || p.x > W || p.y > H) return;
      let best = -1, bestD = 10;
      for (let i = 2; i <= SEGMENTS; i++) { if (pts[i].y < 0) continue; const d = Math.hypot(pts[i].x - p.x, pts[i].y - p.y); if (d < bestD) { bestD = d; best = i; } }
      if (best > 0) { e.preventDefault(); startDrag(e, best); }
    };
    const onBrush = (e) => { // brushing past nudges the rope
      if (grabbed >= 0 || e.pointerType !== 'mouse') return;
      const p = local(e);
      if (p.x < -20 || p.y < -20 || p.x > W + 20 || p.y > H + 20) { brush.last = null; return; }
      if (brush.last) {
        const vx = p.x - brush.last.x, vy = p.y - brush.last.y;
        let touched = false;
        for (let i = 2; i <= SEGMENTS; i++) {
          const q = pts[i], d = Math.hypot(q.x - p.x, q.y - p.y);
          if (d < 16) { const f = (1 - d / 16) * 0.35; q.x += vx * f; q.y += vy * f * 0.5; touched = true; }
        }
        if (touched) wake();
      }
      brush.last = p;
    };

    handle.addEventListener('pointerdown', onHandleDown);
    document.addEventListener('pointerdown', onDocDown);
    window.addEventListener('pointermove', onBrush, { passive: true });
    window.addEventListener('resize', layout);
    layout();
    // let the cord drop in from the top with a little swing
    pts.forEach((p, i) => { p.y -= ropeLen; p.py = p.y; p.x += i * 0.6; });

    return () => {
      cancelAnimationFrame(raf);
      handle.removeEventListener('pointerdown', onHandleDown);
      document.removeEventListener('pointerdown', onDocDown);
      window.removeEventListener('pointermove', onBrush);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('resize', layout);
    };
  }, []);

  const next = theme === 'light' ? 'dark' : 'light';
  return (
    <div className="cord" ref={wrapRef}>
      <canvas ref={canvasRef} aria-hidden="true" />
      <button
        ref={handleRef}
        className="cord-hit"
        role="switch"
        aria-checked={theme === 'dark'}
        aria-label={`Switch to ${next} mode (pull the cord)`}
        title={`Pull for ${next} mode`}
        // keyboard / assistive "click" (detail 0) switches directly; mouse and touch go through the rope
        onClick={(e) => { if (e.detail === 0) onToggle(); }}
      />
    </div>
  );
}
