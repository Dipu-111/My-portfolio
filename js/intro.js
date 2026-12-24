// Intro: a dot bounces in, a stick drops to make "!", the letters of DIPENDRA tumble out,
// scramble into place, and the photo streams together out of particles (about 8.5 s).
// With reduced motion it jumps straight to the finished frame.

(() => {
  const root = document.querySelector(".intro");
  if (!root) return;
  const WORD = "DIPENDRA";
  const PHOTO = "Myphoto.jpg";
  const DENSITY_GAP = 5; // px between photo particles (4 = dense, 6 = light)
  // Shatter physics: the pointer blasts particles away, they bounce off the edges of
  // the intro and a spring pulls each one back home.
  const HIT_R = 150; // px around the pointer that gets hit
  const PUSH = 42000; // outward acceleration at the pointer (px/s²)
  const SPEED_BOOST = 26; // extra push per px/s of pointer speed, so fast swipes hit harder
  const BURST_R = 320; // click / tap shatters this radius
  const BURST_V = 2600; // px/s a click throws the nearest particles
  const SPRING = 9; // pull back home (higher = snaps back faster)
  const DAMP = 2.6; // friction (lower = more wobble on the way back)
  const BOUNCE = 0.65; // speed kept when a particle hits an edge
  const MAX_V = 4200;

  const $ = (s) => root.querySelector(s);
  const cv = $(".intro-canvas"),
    word = $(".intro-word"),
    lettersEl = $(".intro-letters"),
    dot = $(".intro-dot"),
    stick = $(".intro-stick"),
    spot = $(".intro-spot"),
    glow = $(".intro-glow"),
    sub = $(".intro-sub");
  const mq = matchMedia("(prefers-reduced-motion: reduce)");

  // one span per letter, so each can tumble on its own
  lettersEl.textContent = "";
  const L = [...WORD].map((ch) => {
    const s = document.createElement("span");
    s.className = "l";
    s.textContent = ch;
    lettersEl.appendChild(s);
    return s;
  });

  let anims = [],
    timers = [],
    raf = 0,
    visible = true;
  const stop = () => {
    anims.forEach((a) => a.cancel());
    anims = [];
    timers.forEach(clearTimeout);
    timers = [];
  };
  const A = (el, kf, o) => {
    if (el && el.animate) anims.push(el.animate(kf, Object.assign({ fill: "both" }, o)));
  };
  const T = (f, ms) => timers.push(setTimeout(f, ms));
  const resetLetters = () => L.forEach((el, i) => (el.textContent = WORD[i]));

  function choreo() {
    const E = "cubic-bezier(.16,1,.3,1)";
    const r0 = root.getBoundingClientRect(),
      H = r0.height;
    const wr = word.getBoundingClientRect();
    const fs = parseFloat(getComputedStyle(lettersEl).fontSize);
    const lift = wr.top + wr.height / 2 - (r0.top + H / 2);

    // 0 – 0.6 s: the glow opens
    A(glow, [{ opacity: 0, transform: "scale(.4)" }, { opacity: 1, transform: "none" }], { duration: 1600, easing: E });
    // the word sits in the middle of the stage until 4.6 s, then moves down
    A(word, [{ transform: `translateY(${-lift}px) scale(1.12)` }, { transform: "none" }], {
      delay: 4600,
      duration: 1100,
      easing: "cubic-bezier(.65,0,.35,1)",
    });
    // 0.2 – 1.5 s: a dot bounces in, a spotlight follows it
    const bounce = [
      { transform: "translate(-300px,-360px)", opacity: 0, easing: "cubic-bezier(.5,0,1,1)" },
      { transform: "translate(-190px,0)", opacity: 1, offset: 0.32, easing: "cubic-bezier(0,0,.5,1)" },
      { transform: "translate(-120px,-130px)", offset: 0.5, easing: "cubic-bezier(.5,0,1,1)" },
      { transform: "translate(-55px,0)", offset: 0.68, easing: "cubic-bezier(0,0,.5,1)" },
      { transform: "translate(-25px,-42px)", offset: 0.8, easing: "cubic-bezier(.5,0,1,1)" },
      { transform: "translate(0,0)", offset: 0.92 },
      { transform: "translate(0,0)", opacity: 1 },
    ];
    const dr = dot.getBoundingClientRect(); // measured before the dot starts moving
    A(dot, bounce, { delay: 200, duration: 1300 });
    spot.style.left = dr.left + dr.width / 2 - r0.left + "px";
    spot.style.top = dr.top + dr.height / 2 - r0.top + "px";
    A(spot, bounce.map((k, i) => Object.assign({}, k, { opacity: i === 0 ? 0 : 1 })), { delay: 200, duration: 1300 });
    A(spot, [{ opacity: 1 }, { opacity: 0 }], { delay: 3400, duration: 900, fill: "forwards" });
    // 1.5 – 2.0 s: a stick drops onto the dot, making "!", then tips over
    A(
      stick,
      [
        { transform: "translateY(-260px)", opacity: 0, easing: "cubic-bezier(.5,0,1,1)" },
        { transform: "translateY(0)", opacity: 1, offset: 0.62, easing: "cubic-bezier(0,0,.5,1)" },
        { transform: "translateY(-12px)", offset: 0.8, easing: "cubic-bezier(.5,0,1,1)" },
        { transform: "none", opacity: 1 },
      ],
      { delay: 1500, duration: 520 },
    );
    A(
      stick,
      [
        { transform: "none", opacity: 1 },
        { transform: "rotate(-90deg)", opacity: 1, offset: 0.7 },
        { transform: "rotate(-90deg) translateY(-0.4em)", opacity: 0 },
      ],
      { delay: 2150, duration: 420, easing: "cubic-bezier(.55,0,.75,.2)", fill: "forwards" },
    );
    // 2.3 – 3.9 s: letters tumble out of the stick, left to right
    const sr = stick.getBoundingClientRect(),
      sx = sr.left + sr.width / 2;
    L.forEach((el, i) => {
      const r = el.getBoundingClientRect(),
        dx = sx - (r.left + r.width / 2);
      A(
        el,
        [
          { transform: `translate(${dx}px, ${-0.2 * fs}px) rotate(${-140 + i * 12}deg) scale(.25)`, opacity: 0 },
          { opacity: 1, offset: 0.2 },
          { transform: `translateY(${-0.16 * fs}px) rotate(${i % 2 ? 9 : -9}deg) scale(1.04)`, offset: 0.62 },
          { transform: "none", opacity: 1 },
        ],
        { delay: 2300 + i * 115, duration: 820, easing: "cubic-bezier(.3,.7,.35,1)" },
      );
    });
    // 3.5 s: the dot falls away
    A(dot, [{ transform: "none", opacity: 1 }, { transform: `translateY(${0.9 * fs}px)`, opacity: 0 }], {
      delay: 3500,
      duration: 600,
      easing: "cubic-bezier(.5,0,1,1)",
      fill: "forwards",
    });
    // 3.9 – 4.8 s: letters scramble one by one into the final word, each with a pop
    const AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    L.forEach((el, i) => {
      const s0 = 3900 + i * 85;
      for (let k = 0; k < 5; k++) T(() => (el.textContent = AZ[Math.floor(Math.random() * 26)]), s0 + k * 40);
      T(() => {
        el.textContent = WORD[i];
        anims.push(el.animate([{ transform: "scale(1.22) translateY(-4%)" }, { transform: "none" }], { duration: 420, easing: E }));
      }, s0 + 200);
    });
    // 5.3 s subtitle, 5.8 s a light sweeps across the word
    A(sub, [{ opacity: 0, transform: "translateY(18px)", filter: "blur(6px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }], {
      delay: 5300,
      duration: 900,
      easing: E,
    });
    T(
      () =>
        L.forEach((el, i) =>
          anims.push(
            el.animate([{ backgroundPosition: "160% 0, 0 0" }, { backgroundPosition: "-60% 0, 0 0" }], {
              delay: i * 45,
              duration: 1100,
              easing: "ease-in-out",
            }),
          ),
        ),
      5800,
    );
  }

  // ---------- particles: stars, then the photo streams out of a cloud (5.0 – 8.2 s) ----------
  const img = new Image();
  img.src = PHOTO;
  let ps = [],
    ctx,
    W = 0,
    H = 0,
    t0 = 0,
    last = 0,
    mx = null,
    my = 0,
    smx = null,
    smy = 0,
    px = 0,
    py = 0,
    reduce = false,
    pvx = 0,
    pvy = 0,
    pt = 0,
    burst = null;

  // keepTime: rebuild the particles without restarting or skipping the animation
  function build(skip, keepTime) {
    // The light theme inverts the page, so the dots end up dark on a light background.
    // Place them where the photo is dark instead of bright, so it still reads as a positive photo.
    const light = document.documentElement.classList.contains("light");
    cancelAnimationFrame(raf);
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    last = 0;
    smx = null;
    px = py = 0;
    W = cv.clientWidth;
    H = cv.clientHeight;
    cv.width = W * dpr;
    cv.height = H * dpr;
    ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const gap = W < 700 ? DENSITY_GAP - 1 : DENSITY_GAP;
    const g = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
    ps = [];
    if (img.naturalWidth) {
      // wider than the stage is tall, so the face fills the frame
      let ph = H * 1.34,
        pw = ((ph * img.naturalWidth) / img.naturalHeight) * 1.12,
        oy = -H * 0.14;
      if (pw > W * 1.1) {
        // Narrow screens: the width is the limit, so fit the face in the band
        // between the header and the name instead of bleeding off the top.
        pw = W * 1.1;
        ph = ((pw / 1.12) * img.naturalHeight) / img.naturalWidth;
        const hd = document.querySelector(".hd");
        const top = (hd ? hd.offsetHeight : 72) + 4,
          bottom = word.offsetTop + word.offsetHeight * 0.2,
          band = Math.max(120, bottom - top);
        if (ph > band) {
          ph = band;
          pw = ((ph * img.naturalWidth) / img.naturalHeight) * 1.12;
        }
        oy = top + (band - ph) / 2;
      }
      const ox = (W - pw) / 2;
      const sw = Math.round(pw / gap),
        sh = Math.round(ph / gap);
      try {
        const oc = document.createElement("canvas");
        oc.width = sw;
        oc.height = sh;
        const o = oc.getContext("2d");
        o.drawImage(img, 0, 0, sw, sh);
        const d = o.getImageData(0, 0, sw, sh).data;
        for (let y = 0; y < sh; y++)
          for (let x = 0; x < sw; x++) {
            const i = (y * sw + x) * 4;
            const lum = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
            const nx = (x / sw - 0.5) / 0.4,
              ny = (y / sh - 0.45) / 0.54;
            const mask = Math.max(0, 1 - Math.pow(nx * nx + ny * ny, 2.6));
            const tone = light ? (0.9 - lum) / 0.72 : (lum - 0.12) / 0.72;
            const a = Math.pow(Math.min(1, Math.max(0, tone)), 1.2) * mask;
            if (a < 0.08) continue;
            ps.push({
              tx: ox + x * gap + (Math.random() - 0.5) * gap * 0.9,
              ty: oy + y * gap + (Math.random() - 0.5) * gap * 0.9,
              sx: W / 2 + g() * W * 0.3,
              sy: H * 0.16 + g() * H * 0.16,
              a: Math.min(1, a * 1.25),
              s: gap * (0.35 + a * 0.4),
              d: Math.sqrt(nx * nx + ny * ny) * 650 + Math.random() * 250,
              ph: Math.random() * 6.283,
              z: 0.4 + Math.random() * 0.6,
              ox: 0,
              oy: 0,
              vx: 0,
              vy: 0,
              j: (Math.random() - 0.5) * 1.1, // scatter angle, so the shards don't fly in lockstep
            });
          }
      } catch (e) {
        /* photo unreadable (e.g. opened from file://): stars only */
      }
    }
    const stars = W < 700 ? 200 : 420;
    for (let k = 0; k < stars; k++)
      ps.push({ star: true, sx: Math.random() * W, sy: Math.random() * H, a: 0.15 + Math.random() * 0.45, s: Math.random() < 0.15 ? 1.8 : 1.1, ph: Math.random() * 6.283 });
    reduce = mq.matches;
    if (!keepTime) t0 = performance.now() - (skip || reduce ? 9500 : 0);
    const loop = () => {
      frame();
      if (!reduce && visible) raf = requestAnimationFrame(loop);
    };
    loop();
  }

  function frame() {
    const now = performance.now(),
      t = now - t0;
    const dt = last ? Math.min(50, now - last) / 1000 : 0.016;
    last = now;
    const lerp = 1 - Math.exp(-dt * 9),
      slow = 1 - Math.exp(-dt * 3);
    ctx.clearRect(0, 0, W, H);
    const B = 12,
      buckets = Array.from({ length: B }, () => []);
    const sm = (v) => v * v * (3 - 2 * v);
    const fade = sm(Math.min(1, Math.max(0, (t - 5000) / 1000)));
    if (mx == null) smx = null;
    else if (smx == null) {
      smx = mx;
      smy = my;
    } else {
      smx += (mx - smx) * lerp;
      smy += (my - smy) * lerp;
    }
    const dtp = Math.min(dt, 1 / 30);
    // pointer speed fades out when it stops moving
    if (now - pt > 60) {
      pvx *= 0.8;
      pvy *= 0.8;
    }
    const pSpeed = Math.min(4000, Math.hypot(pvx, pvy));
    const bursting = burst && burst.t <= now;
    const tpx = smx == null ? 0 : (smx - W / 2) * -0.012,
      tpy = smx == null ? 0 : (smy - H / 2) * -0.012;
    px += (tpx - px) * slow;
    py += (tpy - py) * slow;
    for (const p of ps) {
      let x, y, a;
      if (p.star) {
        x = p.sx + Math.sin(t * 0.0002 + p.ph) * 6;
        y = p.sy + Math.cos(t * 0.00025 + p.ph) * 6;
        a = p.a * fade * (0.6 + 0.4 * Math.sin(t * 0.002 + p.ph * 3));
      } else {
        const k = Math.min(1, Math.max(0, (t - 5400 - p.d) / 2000));
        const e = 1 - Math.pow(1 - k, 4);
        const w = (1 - e) * 22 + 0.6;
        x = p.sx + (p.tx - p.sx) * e + Math.sin(t * 0.0005 + p.ph) * w + px * p.z * e;
        y = p.sy + (p.ty - p.sy) * e + Math.cos(t * 0.0004 + p.ph) * w + py * p.z * e;
        a = p.a * fade * (0.3 + 0.7 * sm(k));
        if (e > 0.85) {
          // home position for this frame, before the shatter offset
          const bx = x,
            by = y;
          if (mx != null) {
            const dx = bx + p.ox - mx,
              dy = by + p.oy - my,
              d2 = dx * dx + dy * dy;
            if (d2 < HIT_R * HIT_R && d2 > 0.01) {
              const dd = Math.sqrt(d2),
                f = sm(1 - dd / HIT_R),
                ang = Math.atan2(dy, dx) + p.j;
              const acc = (PUSH + pSpeed * SPEED_BOOST) * f * p.z * dtp;
              p.vx += Math.cos(ang) * acc + pvx * f * 0.35 * dtp * 60;
              p.vy += Math.sin(ang) * acc + pvy * f * 0.35 * dtp * 60;
            }
          }
          if (bursting) {
            const dx = bx + p.ox - burst.x,
              dy = by + p.oy - burst.y,
              d2 = dx * dx + dy * dy;
            if (d2 < BURST_R * BURST_R) {
              const dd = Math.sqrt(d2) || 1,
                f = 1 - dd / BURST_R,
                ang = Math.atan2(dy, dx) + p.j,
                v = BURST_V * f * p.z * (0.6 + Math.random() * 0.8);
              p.vx += Math.cos(ang) * v;
              p.vy += Math.sin(ang) * v;
            }
          }
          if (p.vx || p.vy || p.ox || p.oy) {
            // spring back home, with friction
            p.vx += (-SPRING * p.ox - DAMP * p.vx) * dtp;
            p.vy += (-SPRING * p.oy - DAMP * p.vy) * dtp;
            const sp = Math.hypot(p.vx, p.vy);
            if (sp > MAX_V) {
              p.vx *= MAX_V / sp;
              p.vy *= MAX_V / sp;
            }
            p.ox += p.vx * dtp;
            p.oy += p.vy * dtp;
            // bounce off the edges of the intro (only for particles whose home is on screen)
            if (bx >= 0 && bx <= W) {
              if (bx + p.ox < 0) {
                p.ox = -bx;
                p.vx = Math.abs(p.vx) * BOUNCE;
              } else if (bx + p.ox > W) {
                p.ox = W - bx;
                p.vx = -Math.abs(p.vx) * BOUNCE;
              }
            }
            if (by >= 0 && by <= H) {
              if (by + p.oy < 0) {
                p.oy = -by;
                p.vy = Math.abs(p.vy) * BOUNCE;
              } else if (by + p.oy > H) {
                p.oy = H - by;
                p.vy = -Math.abs(p.vy) * BOUNCE;
              }
            }
            // settled: stop doing work for this particle
            if (Math.abs(p.ox) < 0.05 && Math.abs(p.oy) < 0.05 && Math.abs(p.vx) < 1 && Math.abs(p.vy) < 1) p.ox = p.oy = p.vx = p.vy = 0;
          }
        }
        x += p.ox;
        y += p.oy;
      }
      if (a <= 0.02) continue;
      buckets[Math.min(B - 1, Math.floor(a * B))].push(x, y, p.s);
    }
    if (bursting) burst = null;
    for (let b = 0; b < B; b++) {
      const arr = buckets[b];
      if (!arr.length) continue;
      ctx.fillStyle = "rgba(231,233,239," + ((b + 0.5) / B).toFixed(2) + ")";
      for (let i = 0; i < arr.length; i += 3) ctx.fillRect(arr[i], arr[i + 1], arr[i + 2], arr[i + 2]);
    }
  }

  function run() {
    stop();
    resetLetters();
    if (mq.matches) return build(true);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      choreo();
      build(false);
    }));
  }
  // the photo leans toward the pointer, and shatters where it passes
  root.addEventListener("pointermove", (e) => {
    const r = cv.getBoundingClientRect(),
      x = e.clientX - r.left,
      y = e.clientY - r.top,
      now = performance.now();
    if (mx != null && now > pt) {
      const k = 1000 / Math.max(8, now - pt);
      pvx = pvx * 0.5 + (x - mx) * k * 0.5;
      pvy = pvy * 0.5 + (y - my) * k * 0.5;
    }
    mx = x;
    my = y;
    pt = now;
  });
  root.addEventListener("pointerleave", () => {
    mx = null;
    pvx = pvy = 0;
  });
  // click or tap: a bigger burst
  root.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a, button")) return;
    const r = cv.getBoundingClientRect();
    burst = { x: e.clientX - r.left, y: e.clientY - r.top, t: 0 };
  });
  $("#introReplay").addEventListener("click", run);

  // pause the loop while the intro is off screen
  new IntersectionObserver(([en]) => {
    const was = visible;
    visible = en.isIntersecting;
    if (visible && !was && !reduce && ctx) {
      last = 0;
      const loop = () => {
        frame();
        if (!reduce && visible) raf = requestAnimationFrame(loop);
      };
      cancelAnimationFrame(raf);
      loop();
    }
  }).observe(root);

  let rt;
  let lastW = innerWidth;
  addEventListener("resize", () => {
    if (Math.abs(innerWidth - lastW) < 2) return; // ignore mobile URL-bar height changes
    lastW = innerWidth;
    clearTimeout(rt);
    rt = setTimeout(() => build(true), 200);
  });
  mq.addEventListener?.("change", run);

  // theme switched: rebuild the photo for the new background, mid-animation or not
  let wasLight = document.documentElement.classList.contains("light");
  new MutationObserver(() => {
    const light = document.documentElement.classList.contains("light");
    if (light === wasLight || !ctx) return;
    wasLight = light;
    build(false, true);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

  Promise.all([img.decode().catch(() => {}), document.fonts ? document.fonts.ready : null]).then(run, run);
})();
