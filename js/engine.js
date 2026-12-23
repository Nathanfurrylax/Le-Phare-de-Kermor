// Moteur graphique Canvas 2D procédural, effets d'ambiance et portraits SVG

export class SceneEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.sceneType = 'title';
    this.motionEnabled = true;
    this.time = 0;
    this.lastFrame = 0;
    this.rafId = null;

    this.pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    this.rain = [];
    this.dust = [];
    this.embers = [];
    this.ripples = [];
    this.lightningAlpha = 0;
    this.nextLightning = 7;

    this.initParticles();
    this.resize();
    this.bindEvents();
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('pointermove', (e) => {
      this.pointer.tx = e.clientX / Math.max(1, window.innerWidth);
      this.pointer.ty = e.clientY / Math.max(1, window.innerHeight);
    }, { passive: true });
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  initParticles() {
    this.rain = Array.from({ length: 140 }, () => ({
      x: Math.random(),
      y: Math.random(),
      len: 14 + Math.random() * 26,
      speed: 0.65 + Math.random() * 0.75,
      alpha: 0.08 + Math.random() * 0.18,
    }));

    this.dust = Array.from({ length: 48 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.012,
      vy: -0.005 - Math.random() * 0.01,
      alpha: 0.14 + Math.random() * 0.34,
      phase: Math.random() * Math.PI * 2,
    }));

    this.embers = Array.from({ length: 24 }, () => ({
      x: 0.18 + Math.random() * 0.2,
      y: 0.5 + Math.random() * 0.4,
      r: 1 + Math.random() * 1.8,
      vy: 0.03 + Math.random() * 0.05,
      phase: Math.random() * Math.PI * 2,
    }));

    this.ripples = Array.from({ length: 5 }, (_, i) => ({
      phase: i * 0.2,
    }));
  }

  setScene(sceneType) {
    this.sceneType = sceneType || 'title';
  }

  setMotionEnabled(enabled) {
    this.motionEnabled = Boolean(enabled);
    if (!this.motionEnabled) {
      this.render(0);
    }
  }

  start() {
    if (this.rafId !== null) return;
    this.lastFrame = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - this.lastFrame) / 1000);
      this.lastFrame = now;
      if (this.motionEnabled) {
        this.time += dt;
        this.pointer.x += (this.pointer.tx - this.pointer.x) * 0.04;
        this.pointer.y += (this.pointer.ty - this.pointer.y) * 0.04;
      }
      this.render(dt);
      this.rafId = window.requestAnimationFrame(loop);
    };
    this.rafId = window.requestAnimationFrame(loop);
  }

  stop() {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  render(dt) {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    ctx.clearRect(0, 0, w, h);

    // Mise à jour éventuelle des éclairs pour les scènes de tempête
    if (this.motionEnabled && (this.sceneType === 'title' || this.sceneType === 'lantern' || this.sceneType === 'courtyard')) {
      this.nextLightning -= dt;
      if (this.nextLightning <= 0) {
        this.lightningAlpha = 0.22 + Math.random() * 0.14;
        this.nextLightning = 9 + Math.random() * 14;
      }
    }
    this.lightningAlpha *= 0.9;

    switch (this.sceneType) {
      case 'title':
        this.drawTitleLighthouse(ctx, w, h);
        break;
      case 'harbor':
        this.drawHarbor(ctx, w, h);
        break;
      case 'tavern':
        this.drawTavern(ctx, w, h);
        break;
      case 'clinic':
        this.drawClinic(ctx, w, h);
        break;
      case 'boat':
        this.drawBoat(ctx, w, h);
        break;
      case 'courtyard':
        this.drawCourtyard(ctx, w, h);
        break;
      case 'interior':
        this.drawInterior(ctx, w, h);
        break;
      case 'radio':
        this.drawRadioRoom(ctx, w, h);
        break;
      case 'bunker':
        this.drawBunker(ctx, w, h);
        break;
      case 'stairs':
        this.drawStairs(ctx, w, h);
        break;
      case 'lantern':
        this.drawLanternRoom(ctx, w, h);
        break;
      case 'dawn':
        this.drawDawn(ctx, w, h);
        break;
      default:
        this.drawTitleLighthouse(ctx, w, h);
        break;
    }

    if (this.lightningAlpha > 0.01) {
      ctx.fillStyle = `rgba(186, 212, 232, ${this.lightningAlpha.toFixed(3)})`;
      ctx.fillRect(0, 0, w, h);
    }
  }

  drawSkyGradient(ctx, w, h, top, mid, bottom) {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, top);
    g.addColorStop(0.58, mid);
    g.addColorStop(1, bottom);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  drawWaves(ctx, w, h, baseY, color, amp, speed, count) {
    for (let layer = 0; layer < count; layer += 1) {
      const yOff = baseY + layer * 18;
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w + 24; x += 24) {
        const wave =
          Math.sin(x * 0.008 + this.time * speed * (0.7 + layer * 0.25) + layer * 1.4) * (amp + layer * 2) +
          Math.cos(x * 0.019 - this.time * speed * 0.55 + layer) * (amp * 0.45);
        ctx.lineTo(x, yOff + wave);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = color(layer);
      ctx.fill();
    }
  }

  drawFog(ctx, w, h, yRatio, alpha) {
    const drift = (this.time * 14) % (w * 0.6);
    for (let i = -1; i <= 2; i += 1) {
      const cx = i * w * 0.45 + drift;
      const cy = h * yRatio + Math.sin(this.time * 0.35 + i) * 18;
      const r = w * 0.32;
      const g = ctx.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
      g.addColorStop(0, `rgba(176, 198, 212, ${alpha})`);
      g.addColorStop(1, 'rgba(176, 198, 212, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    }
  }

  drawRain(ctx, w, h, density = 1, wind = 0.22, alphaMul = 1) {
    ctx.save();
    ctx.lineCap = 'round';
    const limit = Math.floor(this.rain.length * density);
    for (let i = 0; i < limit; i += 1) {
      const drop = this.rain[i];
      if (this.motionEnabled) {
        drop.y += drop.speed * 0.028;
        drop.x -= drop.speed * 0.028 * wind;
        if (drop.y > 1.05 || drop.x < -0.05) {
          drop.y = -0.05;
          drop.x = Math.random() * 1.2;
        }
      }
      const x = drop.x * w;
      const y = drop.y * h;
      ctx.strokeStyle = `rgba(205, 222, 234, ${(drop.alpha * alphaMul).toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - drop.len * wind, y + drop.len);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawDust(ctx, w, h, color = 'rgba(232, 196, 134,') {
    for (const p of this.dust) {
      if (this.motionEnabled) {
        p.x += p.vx * 0.04;
        p.y += p.vy * 0.04;
        if (p.y < -0.02) p.y = 1.02;
        if (p.x < -0.02) p.x = 1.02;
        if (p.x > 1.02) p.x = -0.02;
      }
      const twinkle = 0.65 + 0.35 * Math.sin(this.time * 1.6 + p.phase);
      ctx.fillStyle = `${color} ${(p.alpha * twinkle).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawLighthouseTower(ctx, lx, baseY, scale, beamOn = true, beamAlpha = 0.24) {
    // Rocher / îlot
    ctx.fillStyle = '#0c1318';
    ctx.beginPath();
    ctx.moveTo(lx - 135 * scale, baseY + 34 * scale);
    ctx.quadraticCurveTo(lx - 65 * scale, baseY - 12 * scale, lx - 22 * scale, baseY - 2 * scale);
    ctx.quadraticCurveTo(lx + 42 * scale, baseY - 16 * scale, lx + 125 * scale, baseY + 36 * scale);
    ctx.closePath();
    ctx.fill();

    // Tour de granit
    ctx.fillStyle = '#18222a';
    ctx.beginPath();
    ctx.moveTo(lx - 20 * scale, baseY);
    ctx.lineTo(lx - 12 * scale, baseY - 156 * scale);
    ctx.lineTo(lx + 12 * scale, baseY - 156 * scale);
    ctx.lineTo(lx + 22 * scale, baseY);
    ctx.closePath();
    ctx.fill();

    // Reflet latéral subtil
    ctx.fillStyle = 'rgba(214, 152, 78, 0.08)';
    ctx.beginPath();
    ctx.moveTo(lx + 4 * scale, baseY);
    ctx.lineTo(lx + 2 * scale, baseY - 156 * scale);
    ctx.lineTo(lx + 12 * scale, baseY - 156 * scale);
    ctx.lineTo(lx + 22 * scale, baseY);
    ctx.closePath();
    ctx.fill();

    // Galerie et coupole
    const topY = baseY - 156 * scale;
    ctx.fillStyle = '#0d141a';
    ctx.fillRect(lx - 18 * scale, topY - 4 * scale, 36 * scale, 6 * scale);
    ctx.fillRect(lx - 11 * scale, topY - 22 * scale, 22 * scale, 18 * scale);

    ctx.beginPath();
    ctx.arc(lx, topY - 22 * scale, 11 * scale, Math.PI, 0);
    ctx.fill();

    // Fenêtre bleutée de la salle radio
    ctx.fillStyle = 'rgba(111, 182, 192, 0.65)';
    ctx.fillRect(lx - 3 * scale, baseY - 82 * scale, 6 * scale, 9 * scale);

    if (beamOn) {
      const lampY = topY - 13 * scale;
      const sweep = Math.sin(this.time * 0.62);
      const beamStrength = Math.abs(sweep) * 0.65 + 0.35;

      // Halo central
      const halo = ctx.createRadialGradient(lx, lampY, 2, lx, lampY, 90 * scale);
      halo.addColorStop(0, 'rgba(255, 224, 166, 0.92)');
      halo.addColorStop(0.25, 'rgba(224, 164, 86, 0.42)');
      halo.addColorStop(1, 'rgba(224, 164, 86, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(lx, lampY, 90 * scale, 0, Math.PI * 2);
      ctx.fill();

      // Faisceau tournant gauche/droite
      const dir = sweep >= 0 ? 1 : -1;
      const length = Math.max(this.width, this.height) * 0.85;
      const spread = 0.14;
      const angle = (dir === 1 ? 0 : Math.PI) + sweep * 0.06;

      ctx.save();
      ctx.translate(lx, lampY);
      ctx.rotate(angle);
      const bg = ctx.createLinearGradient(0, 0, length, 0);
      bg.addColorStop(0, `rgba(248, 210, 142, ${(beamAlpha * beamStrength).toFixed(3)})`);
      bg.addColorStop(0.45, `rgba(214, 152, 78, ${(beamAlpha * 0.45 * beamStrength).toFixed(3)})`);
      bg.addColorStop(1, 'rgba(214, 152, 78, 0)');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(length, -Math.tan(spread) * length);
      ctx.lineTo(length, Math.tan(spread) * length);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  drawTitleLighthouse(ctx, w, h) {
    const px = (this.pointer.x - 0.5) * 18;
    const py = (this.pointer.y - 0.5) * 10;

    this.drawSkyGradient(ctx, w, h, '#081017', '#10202c', '#0b141c');

    // Nuages lents
    const moonX = w * 0.64 - px * 0.4;
    const moonY = h * 0.24 - py * 0.4;
    const moonGlow = ctx.createRadialGradient(moonX, moonY, 8, moonX, moonY, 220);
    moonGlow.addColorStop(0, 'rgba(195, 214, 226, 0.24)');
    moonGlow.addColorStop(0.35, 'rgba(125, 158, 178, 0.1)');
    moonGlow.addColorStop(1, 'rgba(12, 22, 30, 0)');
    ctx.fillStyle = moonGlow;
    ctx.fillRect(0, 0, w, h * 0.7);

    // Mer et horizon
    const horizonY = h * 0.68 - py * 0.3;
    this.drawWaves(
      ctx,
      w,
      h,
      horizonY,
      (layer) => `rgba(${10 + layer * 4}, ${18 + layer * 5}, ${26 + layer * 6}, ${0.72 + layer * 0.08})`,
      5,
      1.1,
      4
    );

    // Phare de Kermor à droite
    const lx = w * 0.76 - px;
    const scale = Math.max(0.95, Math.min(1.55, h / 560));
    this.drawLighthouseTower(ctx, lx, horizonY + 18, scale, true, 0.26);

    // Reflet de la lanterne sur l'eau
    const refGrad = ctx.createLinearGradient(lx, horizonY + 20, lx, h);
    refGrad.addColorStop(0, 'rgba(224, 168, 92, 0.24)');
    refGrad.addColorStop(1, 'rgba(224, 168, 92, 0)');
    ctx.fillStyle = refGrad;
    for (let i = 0; i < 8; i += 1) {
      const rw = 16 + i * 16 + Math.sin(this.time * 2 + i) * 14;
      ctx.fillRect(lx - rw * 0.5, horizonY + 28 + i * 24, rw, 3);
    }

    this.drawFog(ctx, w, h, 0.66, 0.06);
    this.drawRain(ctx, w, h, 0.85, 0.24, 0.8);
  }

  drawHarbor(ctx, w, h) {
    const px = (this.pointer.x - 0.5) * 12;
    this.drawSkyGradient(ctx, w, h, '#091118', '#11212c', '#0b141b');

    const horizonY = h * 0.34;
    this.drawWaves(
      ctx,
      w,
      h,
      horizonY,
      (layer) => `rgba(${11 + layer * 3}, ${21 + layer * 4}, ${28 + layer * 5}, 0.82)`,
      3.5,
      0.9,
      4
    );

    // Phare lointain éteint
    this.drawLighthouseTower(ctx, w * 0.78 - px * 0.6, horizonY - 2, 0.42, false, 0);

    // Silhouette de la vedette Le Cormoran
    const bx = w * 0.24 + Math.sin(this.time * 0.9) * 6;
    const by = horizonY + 28 + Math.sin(this.time * 1.4) * 3;
    ctx.fillStyle = '#0c1318';
    ctx.beginPath();
    ctx.moveTo(bx - 65, by);
    ctx.lineTo(bx + 70, by);
    ctx.lineTo(bx + 54, by + 22);
    ctx.lineTo(bx - 52, by + 22);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(bx - 18, by - 28, 36, 28);
    ctx.fillStyle = 'rgba(232, 174, 92, 0.88)';
    ctx.fillRect(bx - 8, by - 18, 12, 8);

    // Halo de la lanterne de quai
    const lampX = w * 0.5 - px * 0.3;
    const lampY = h * 0.14;
    const halo = ctx.createRadialGradient(lampX, lampY, 6, lampX, lampY, 170);
    halo.addColorStop(0, 'rgba(236, 176, 94, 0.42)');
    halo.addColorStop(0.5, 'rgba(214, 152, 78, 0.08)');
    halo.addColorStop(1, 'rgba(214, 152, 78, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(lampX - 180, 0, 360, h * 0.6);

    // Jetée en premier plan
    ctx.fillStyle = '#0c1216';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.44);
    ctx.lineTo(w * 0.45, h * 0.4);
    ctx.lineTo(w, h * 0.48);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    this.drawFog(ctx, w, h, 0.34, 0.06);
    this.drawRain(ctx, w, h, 0.9, 0.2, 0.85);
  }

  drawTavern(ctx, w, h) {
    this.drawSkyGradient(ctx, w, h, '#140f0c', '#1a130e', '#0c0907');

    // Trois lampes à pétrole suspendues
    const lamps = [0.24, 0.5, 0.76];
    lamps.forEach((ratio, idx) => {
      const sway = Math.sin(this.time * 0.75 + idx * 1.4) * 5;
      const lx = w * ratio + sway;
      const ly = h * 0.14;
      const flicker = 0.88 + 0.12 * Math.sin(this.time * 6 + idx * 2.1);

      ctx.strokeStyle = 'rgba(180, 146, 100, 0.32)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(w * ratio, 0);
      ctx.lineTo(lx, ly);
      ctx.stroke();

      const g = ctx.createRadialGradient(lx, ly, 4, lx, ly, 240);
      g.addColorStop(0, `rgba(246, 184, 96, ${(0.38 * flicker).toFixed(3)})`);
      g.addColorStop(0.35, `rgba(186, 114, 48, ${(0.14 * flicker).toFixed(3)})`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(lx - 240, 0, 480, h * 0.72);

      ctx.fillStyle = '#f3cb85';
      ctx.beginPath();
      ctx.arc(lx, ly, 5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Braises légères
    for (const e of this.embers) {
      if (this.motionEnabled) {
        e.y -= e.vy * 0.015;
        if (e.y < 0.08) e.y = 0.46 + Math.random() * 0.15;
      }
      const ex = w * e.x + Math.sin(this.time * 2 + e.phase) * 14;
      ctx.fillStyle = 'rgba(235, 134, 62, 0.42)';
      ctx.beginPath();
      ctx.arc(ex, h * e.y, e.r, 0, Math.PI * 2);
      ctx.fill();
    }

    this.drawDust(ctx, w, h, 'rgba(236, 198, 138,');
  }

  drawClinic(ctx, w, h) {
    this.drawSkyGradient(ctx, w, h, '#0d151b', '#131f27', '#0a1015');

    // Fenêtre cintrée avec pluie extérieure
    const wx = w * 0.5;
    const wy = h * 0.2;
    const halo = ctx.createRadialGradient(wx, wy, 20, wx, wy, 360);
    halo.addColorStop(0, 'rgba(138, 182, 192, 0.2)');
    halo.addColorStop(1, 'rgba(12, 20, 26, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, w, h * 0.65);

    // Lignes bathymétriques très discrètes
    ctx.strokeStyle = 'rgba(111, 167, 173, 0.11)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 6; i += 1) {
      ctx.beginPath();
      const ry = h * (0.12 + i * 0.05);
      ctx.moveTo(0, ry);
      for (let x = 0; x <= w; x += 36) {
        ctx.lineTo(x, ry + Math.sin(x * 0.008 + i * 1.1) * 14);
      }
      ctx.stroke();
    }

    this.drawDust(ctx, w, h, 'rgba(204, 218, 224,');
    this.drawRain(ctx, w, h, 0.35, 0.14, 0.32);
  }

  drawBoat(ctx, w, h) {
    this.drawSkyGradient(ctx, w, h, '#060c11', '#0d1b25', '#060b0f');
    const roll = Math.sin(this.time * 1.15) * 8;
    const horizonY = h * 0.3 + roll;

    this.drawWaves(
      ctx,
      w,
      h,
      horizonY,
      (layer) => `rgba(${8 + layer * 4}, ${18 + layer * 5}, ${26 + layer * 6}, 0.88)`,
      6,
      1.65,
      4
    );

    // Faisceau du projecteur de proue
    ctx.save();
    ctx.translate(w * 0.18, h * 0.28 + roll * 0.6);
    const beam = ctx.createLinearGradient(0, 0, w * 0.72, 0);
    beam.addColorStop(0, 'rgba(235, 198, 132, 0.26)');
    beam.addColorStop(1, 'rgba(235, 198, 132, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w * 0.72, -120);
    ctx.lineTo(w * 0.72, 95);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    this.drawLighthouseTower(ctx, w * 0.72, horizonY + 8, 0.72, false, 0);
    this.drawFog(ctx, w, h, 0.3, 0.08);
    this.drawRain(ctx, w, h, 1, 0.32, 0.95);
  }

  drawCourtyard(ctx, w, h) {
    this.drawSkyGradient(ctx, w, h, '#070e14', '#101d26', '#090f15');

    // Base massive de la tour vue en contre-plongée
    ctx.fillStyle = '#121b22';
    ctx.beginPath();
    ctx.moveTo(w * 0.34, h);
    ctx.lineTo(w * 0.42, 0);
    ctx.lineTo(w * 0.58, 0);
    ctx.lineTo(w * 0.66, h);
    ctx.closePath();
    ctx.fill();

    // Fenêtre bleutée de la salle radio
    const fy = h * 0.18;
    const blueGlow = ctx.createRadialGradient(w * 0.5, fy, 4, w * 0.5, fy, 130);
    blueGlow.addColorStop(0, 'rgba(111, 182, 192, 0.36)');
    blueGlow.addColorStop(1, 'rgba(111, 182, 192, 0)');
    ctx.fillStyle = blueGlow;
    ctx.fillRect(w * 0.3, 0, w * 0.4, h * 0.45);
    ctx.fillStyle = 'rgba(146, 212, 220, 0.78)';
    ctx.fillRect(w * 0.5 - 14, fy - 16, 28, 32);

    this.drawFog(ctx, w, h, 0.42, 0.07);
    this.drawRain(ctx, w, h, 1, 0.22, 0.9);
  }

  drawInterior(ctx, w, h) {
    this.drawSkyGradient(ctx, w, h, '#0e1316', '#161b1e', '#090c0e');

    const sway = Math.sin(this.time * 0.9) * 8;
    const lx = w * 0.5 + sway;
    const ly = h * 0.18;
    const g = ctx.createRadialGradient(lx, ly, 12, lx, ly, 360);
    g.addColorStop(0, 'rgba(224, 162, 86, 0.28)');
    g.addColorStop(0.45, 'rgba(164, 110, 52, 0.08)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h * 0.75);

    // Poutres de pierre discrètes
    ctx.strokeStyle = 'rgba(218, 228, 236, 0.05)';
    ctx.lineWidth = 1;
    for (let y = 70; y < h * 0.55; y += 54) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    this.drawDust(ctx, w, h, 'rgba(232, 194, 134,');
  }

  drawRadioRoom(ctx, w, h) {
    this.drawSkyGradient(ctx, w, h, '#071115', '#0c1c22', '#060c10');

    // Halo vert-bleu de l'oscilloscope
    const oy = h * 0.2;
    const og = ctx.createRadialGradient(w * 0.5, oy, 10, w * 0.5, oy, 380);
    og.addColorStop(0, 'rgba(111, 182, 192, 0.22)');
    og.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = og;
    ctx.fillRect(0, 0, w, h * 0.55);

    // Onde sonore animée (448 kHz)
    ctx.save();
    ctx.strokeStyle = 'rgba(130, 212, 208, 0.58)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 6) {
      const env = Math.sin((x / w) * Math.PI);
      const y =
        oy +
        Math.sin(x * 0.025 + this.time * 4.5) * 18 * env +
        Math.sin(x * 0.07 - this.time * 7.2) * 7 * env;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.strokeStyle = 'rgba(130, 212, 208, 0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 8) {
      const y = oy + Math.cos(x * 0.018 - this.time * 3.1) * 26;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    this.drawDust(ctx, w, h, 'rgba(148, 208, 214,');
  }

  drawBunker(ctx, w, h) {
    this.drawSkyGradient(ctx, w, h, '#050a0d', '#0b1418', '#040709');

    // Ondes concentriques du puits acoustique
    const cx = w * 0.5;
    const cy = h * 0.24;
    ctx.save();
    for (const r of this.ripples) {
      const p = (r.phase + this.time * 0.16) % 1;
      const rad = 24 + p * Math.min(w, h) * 0.44;
      ctx.strokeStyle = `rgba(111, 167, 173, ${((1 - p) * 0.34).toFixed(3)})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rad, rad * 0.38, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // Lueur d'huile lampante
    const lamp = ctx.createRadialGradient(w * 0.34, h * 0.22, 6, w * 0.34, h * 0.22, 240);
    lamp.addColorStop(0, 'rgba(222, 160, 82, 0.26)');
    lamp.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = lamp;
    ctx.fillRect(0, 0, w, h * 0.65);

    this.drawDust(ctx, w, h, 'rgba(156, 200, 204,');
  }

  drawStairs(ctx, w, h) {
    this.drawSkyGradient(ctx, w, h, '#091118', '#0d151b', '#05080c');
    const cx = w * 0.5;
    const cy = h * 0.22;

    ctx.save();
    for (let i = 1; i <= 10; i += 1) {
      const r = i * 38 + ((this.time * 8) % 38);
      ctx.strokeStyle = `rgba(196, 210, 222, ${(Math.max(0.03, 0.18 - i * 0.015)).toFixed(3)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    this.drawDust(ctx, w, h, 'rgba(204, 214, 222,');
  }

  drawLanternRoom(ctx, w, h) {
    this.drawSkyGradient(ctx, w, h, '#071019', '#0e1d29', '#070e14');

    const cx = w * 0.5;
    const cy = h * 0.22;
    const angle = this.time * 0.45;

    // Prismes de la lentille de Fresnel
    ctx.save();
    ctx.translate(cx, cy);
    for (let i = 0; i < 6; i += 1) {
      const a = angle + (i * Math.PI) / 3;
      const gx = Math.cos(a) * 140;
      const gy = Math.sin(a) * 44;
      const g = ctx.createRadialGradient(gx, gy, 2, gx, gy, 90);
      g.addColorStop(0, 'rgba(218, 228, 236, 0.18)');
      g.addColorStop(1, 'rgba(218, 228, 236, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(gx - 90, gy - 90, 180, 180);
    }

    ctx.strokeStyle = 'rgba(214, 152, 78, 0.28)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(0, 0, 160, 48, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    this.drawRain(ctx, w, h, 1, 0.34, 0.88);
  }

  drawDawn(ctx, w, h) {
    this.drawSkyGradient(ctx, w, h, '#10202e', '#2c404b', '#6d5742');
    const horizonY = h * 0.54;

    const sun = ctx.createRadialGradient(w * 0.5, horizonY - 10, 12, w * 0.5, horizonY - 10, 380);
    sun.addColorStop(0, 'rgba(248, 210, 148, 0.55)');
    sun.addColorStop(0.45, 'rgba(214, 152, 78, 0.18)');
    sun.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);

    this.drawWaves(
      ctx,
      w,
      h,
      horizonY,
      (layer) => `rgba(${18 + layer * 4}, ${30 + layer * 4}, ${38 + layer * 5}, 0.86)`,
      3,
      0.65,
      4
    );

    this.drawLighthouseTower(ctx, w * 0.72, horizonY + 8, 1.0, true, 0.22);
    this.drawDust(ctx, w, h, 'rgba(248, 224, 174,');
  }
}

export function createPortraitSVG(character) {
  if (!character || !character.palette) return '';
  const { bg, hair, coat, skin, accent } = character.palette;
  const isWoman = character.id === 'margot';
  const hasGlasses = character.id === 'kern';
  const hasBeard = character.id === 'tanguy';

  return `
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${character.name}">
      <rect width="64" height="64" fill="${bg}" />
      <circle cx="32" cy="24" r="22" fill="${accent}" opacity="0.14" />
      <!-- Épaules / manteau -->
      <path d="M10 64 C12 46, 22 42, 32 42 C42 42, 52 46, 54 64 Z" fill="${coat}" />
      <path d="M26 42 L32 52 L38 42" fill="none" stroke="${accent}" stroke-width="2" opacity="0.75" />
      <!-- Cou -->
      <rect x="27" y="34" width="10" height="10" rx="4" fill="${skin}" />
      <!-- Cheveux arrière -->
      ${isWoman
        ? `<path d="M19 25 C19 13, 45 13, 45 25 L47 40 C42 36, 22 36, 17 40 Z" fill="${hair}" />`
        : `<path d="M20 24 C20 12, 44 12, 44 24 Z" fill="${hair}" />`}
      <!-- Visage -->
      <ellipse cx="32" cy="26" rx="11" ry="12.5" fill="${skin}" />
      <!-- Cheveux avant -->
      <path d="M20 24 C21 14, 34 11, 44 21 C40 18, 28 17, 20 24 Z" fill="${hair}" />
      <!-- Yeux -->
      <circle cx="28" cy="25" r="1.4" fill="#182026" />
      <circle cx="36" cy="25" r="1.4" fill="#182026" />
      ${hasGlasses
        ? `<g fill="none" stroke="#1f2933" stroke-width="1.3">
             <circle cx="28" cy="25" r="3.6" />
             <circle cx="36" cy="25" r="3.6" />
             <line x1="31.6" y1="25" x2="32.4" y2="25" />
           </g>`
        : ''}
      ${hasBeard
        ? `<path d="M22 29 C23 39, 41 39, 42 29 C38 35, 26 35, 22 29 Z" fill="${hair}" opacity="0.88" />`
        : `<path d="M29 32 Q32 34 35 32" fill="none" stroke="#7d5948" stroke-width="1.4" stroke-linecap="round" />`}
    </svg>
  `.trim();
}
