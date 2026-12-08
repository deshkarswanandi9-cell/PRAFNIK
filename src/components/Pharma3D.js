/**
 * Lightweight Interactive 3D Molecular Engine & Hero Parallax Controller.
 * Zero external dependencies, adaptive mobile density, and reduced-motion compliant.
 */
(function (global) {
  function prefersReducedMotion() {
    return global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function isFinePointer() {
    return global.matchMedia && global.matchMedia('(hover: hover) and (pointer: fine)').matches;
  }

  /**
   * Renders a slow-moving 3D molecular lattice & floating glass particles on a canvas.
   */
  function initMolecularCanvas(canvas, options) {
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var opts = options || {};
    var darkTheme = opts.theme !== 'light';
    var isMobile = global.innerWidth < 768;
    var reduced = prefersReducedMotion();

    var nodeCount = isMobile ? (opts.mobileCount || 12) : (opts.desktopCount || 24);
    var particleCount = isMobile ? 10 : 22;
    var width = 0;
    var height = 0;
    var dpr = Math.min(global.devicePixelRatio || 1, 2);
    var mouseX = 0;
    var mouseY = 0;
    var targetMouseX = 0;
    var targetMouseY = 0;
    var rafId = null;

    var nodes = [];
    var particles = [];

    function seedScene() {
      nodes = [];
      particles = [];
      for (var i = 0; i < nodeCount; i++) {
        nodes.push({
          x: (Math.random() - 0.5) * 700,
          y: (Math.random() - 0.5) * 440,
          z: (Math.random() - 0.5) * 340,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          vz: (Math.random() - 0.5) * 0.18,
          r: 4.5 + Math.random() * 6.5,
          isTeal: i % 2 === 0
        });
      }
      for (var j = 0; j < particleCount; j++) {
        particles.push({
          x: Math.random(),
          y: Math.random(),
          r: 1 + Math.random() * 2.2,
          speedY: 0.00018 + Math.random() * 0.00028,
          alpha: 0.18 + Math.random() * 0.35
        });
      }
    }

    function resize() {
      var rect = canvas.getBoundingClientRect();
      width = rect.width || canvas.parentElement.clientWidth || 800;
      height = rect.height || canvas.parentElement.clientHeight || 420;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function project(node, rotX, rotY) {
      var cosY = Math.cos(rotY);
      var sinY = Math.sin(rotY);
      var cosX = Math.cos(rotX);
      var sinX = Math.sin(rotX);

      var x1 = node.x * cosY - node.z * sinY;
      var z1 = node.z * cosY + node.x * sinY;
      var y1 = node.y * cosX - z1 * sinX;
      var z2 = z1 * cosX + node.y * sinX;

      var fov = 560;
      var scale = fov / (fov + z2 + 260);
      return {
        sx: width * 0.5 + x1 * scale,
        sy: height * 0.5 + y1 * scale,
        scale: scale,
        z: z2,
        r: Math.max(2, node.r * scale),
        isTeal: node.isTeal
      };
    }

    function drawFrame(time) {
      ctx.clearRect(0, 0, width, height);

      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      var t = (time || 0) * 0.00025;
      var rotY = t + mouseX * 0.25;
      var rotX = Math.sin(t * 0.8) * 0.16 + mouseY * 0.2;

      // Ambient micro-particles
      for (var pIdx = 0; pIdx < particles.length; pIdx++) {
        var pt = particles[pIdx];
        if (!reduced) {
          pt.y -= pt.speedY * 16;
          if (pt.y < -0.05) pt.y = 1.05;
        }
        ctx.beginPath();
        ctx.arc(pt.x * width, pt.y * height, pt.r, 0, Math.PI * 2);
        ctx.fillStyle = darkTheme
          ? 'rgba(8, 184, 197, ' + pt.alpha + ')'
          : 'rgba(8, 127, 175, ' + (pt.alpha * 0.55) + ')';
        ctx.fill();
      }

      var projected = [];
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        if (!reduced) {
          n.x += n.vx;
          n.y += n.vy;
          n.z += n.vz;
          if (n.x > 360 || n.x < -360) n.vx *= -1;
          if (n.y > 230 || n.y < -230) n.vy *= -1;
          if (n.z > 180 || n.z < -180) n.vz *= -1;
        }
        projected.push(project(n, rotX, rotY));
      }

      // Draw thin connecting molecular bonds
      var maxDist = isMobile ? 130 : 155;
      ctx.lineWidth = 1;
      for (var a = 0; a < projected.length; a++) {
        for (var b = a + 1; b < projected.length; b++) {
          var dx = projected[a].sx - projected[b].sx;
          var dy = projected[a].sy - projected[b].sy;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            var opacity = (1 - dist / maxDist) * (darkTheme ? 0.34 : 0.2);
            ctx.beginPath();
            ctx.moveTo(projected[a].sx, projected[a].sy);
            ctx.lineTo(projected[b].sx, projected[b].sy);
            ctx.strokeStyle = darkTheme
              ? 'rgba(8, 184, 197, ' + opacity.toFixed(3) + ')'
              : 'rgba(6, 59, 120, ' + opacity.toFixed(3) + ')';
            ctx.stroke();
          }
        }
      }

      // Sort back-to-front and draw glass molecular spheres
      projected.sort(function (u, v) {
        return v.z - u.z;
      });

      for (var k = 0; k < projected.length; k++) {
        var sp = projected[k];
        var grad = ctx.createRadialGradient(
          sp.sx - sp.r * 0.32,
          sp.sy - sp.r * 0.32,
          sp.r * 0.1,
          sp.sx,
          sp.sy,
          sp.r
        );
        if (darkTheme) {
          grad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
          grad.addColorStop(0.45, sp.isTeal ? 'rgba(8, 184, 197, 0.58)' : 'rgba(8, 127, 175, 0.55)');
          grad.addColorStop(1, 'rgba(6, 59, 120, 0.2)');
        } else {
          grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
          grad.addColorStop(0.5, sp.isTeal ? 'rgba(8, 169, 154, 0.34)' : 'rgba(8, 127, 175, 0.3)');
          grad.addColorStop(1, 'rgba(6, 59, 120, 0.1)');
        }

        ctx.beginPath();
        ctx.arc(sp.sx, sp.sy, sp.r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.strokeStyle = darkTheme ? 'rgba(223, 245, 252, 0.34)' : 'rgba(8, 127, 175, 0.25)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      if (!reduced) {
        rafId = global.requestAnimationFrame(drawFrame);
      }
    }

    if (isFinePointer() && !reduced) {
      var section = canvas.parentElement;
      if (section) {
        section.addEventListener('pointermove', function (e) {
          var rect = section.getBoundingClientRect();
          targetMouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          targetMouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        });
        section.addEventListener('pointerleave', function () {
          targetMouseX = 0;
          targetMouseY = 0;
        });
      }
    }

    seedScene();
    resize();
    global.addEventListener('resize', resize, { passive: true });
    drawFrame(0);

    return function destroy() {
      if (rafId) global.cancelAnimationFrame(rafId);
      global.removeEventListener('resize', resize);
    };
  }

  /**
   * Adds mouse-driven 3D parallax to the Hero capsule rig on desktop.
   */
  function initHeroParallax(heroSection, rigEl) {
    if (!heroSection || !rigEl || !isFinePointer() || prefersReducedMotion()) return;

    heroSection.addEventListener('pointermove', function (e) {
      var rect = heroSection.getBoundingClientRect();
      var nx = (e.clientX - rect.left) / rect.width - 0.5;
      var ny = (e.clientY - rect.top) / rect.height - 0.5;
      var rotY = nx * 16;
      var rotX = -ny * 12;
      var tx = nx * 14;
      var ty = ny * 10;
      rigEl.style.transform =
        'translate3d(' + tx.toFixed(1) + 'px, ' + ty.toFixed(1) + 'px, 0) rotateX(' + rotX.toFixed(2) + 'deg) rotateY(' + rotY.toFixed(2) + 'deg)';
    });

    heroSection.addEventListener('pointerleave', function () {
      rigEl.style.transform = 'translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)';
    });
  }

  /**
   * Builds the HTML markup for the interactive 3D Pharmaceutical Hero Visual Stage.
   */
  function renderHeroStage(mountEl) {
    if (!mountEl) return;
    mountEl.innerHTML =
      '<div class="hero-3d-stage" aria-hidden="true">' +
        '<div class="hero-3d-glow"></div>' +
        '<div class="hero-orbit-ring hero-orbit-ring-1"></div>' +
        '<div class="hero-orbit-ring hero-orbit-ring-2"></div>' +
        '<div class="hero-3d-rig" id="hero-3d-rig">' +
          '<div class="glass-sphere glass-sphere-1"></div>' +
          '<div class="glass-sphere glass-sphere-2"></div>' +
          '<div class="mini-capsule mini-capsule-1">' +
            '<span class="capsule-half capsule-half-left"></span>' +
            '<span class="capsule-half capsule-half-right"></span>' +
          '</div>' +
          '<div class="mini-capsule mini-capsule-2">' +
            '<span class="capsule-half capsule-half-left"></span>' +
            '<span class="capsule-half capsule-half-right"></span>' +
          '</div>' +
          '<div class="mini-capsule mini-capsule-3">' +
            '<span class="capsule-half capsule-half-left"></span>' +
            '<span class="capsule-half capsule-half-right"></span>' +
          '</div>' +
          '<div class="capsule-shadow"></div>' +
          '<div class="capsule-float-wrap">' +
            '<div class="capsule-3d">' +
              '<span class="capsule-half capsule-half-left"></span>' +
              '<span class="capsule-seam"></span>' +
              '<span class="capsule-half capsule-half-right"></span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="hero-glass-hud">' +
          '<div class="hud-stat"><span class="hud-value">7</span><span class="hud-label">Formulations</span></div>' +
          '<div class="hud-stat"><span class="hud-value">5</span><span class="hud-label">Therapy Areas</span></div>' +
          '<div class="hud-stat"><span class="hud-value">10x10</span><span class="hud-label">Standard Packs</span></div>' +
        '</div>' +
      '</div>';
  }

  function initAllScenes() {
    var heroCanvas = document.getElementById('hero-molecular-canvas');
    if (heroCanvas) {
      initMolecularCanvas(heroCanvas, { theme: 'dark', desktopCount: 22, mobileCount: 10 });
    }

    var qualityCanvas = document.getElementById('quality-molecular-canvas');
    if (qualityCanvas) {
      initMolecularCanvas(qualityCanvas, { theme: 'light', desktopCount: 18, mobileCount: 8 });
    }

    var stageMount = document.getElementById('hero-3d-mount');
    if (stageMount) {
      renderHeroStage(stageMount);
      var heroSection = stageMount.closest('section');
      var rigEl = document.getElementById('hero-3d-rig');
      initHeroParallax(heroSection, rigEl);
    }
  }

  global.Prafnik3D = {
    initAllScenes: initAllScenes,
    initMolecularCanvas: initMolecularCanvas
  };
})(window);
