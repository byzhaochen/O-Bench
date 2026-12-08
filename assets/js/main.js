/* ==========================================================================
   O-Bench — Interactive Controller (100% offline / file:// compatible)
   ========================================================================== */
(function () {
  "use strict";

  const DATA = window.OBENCH_DATA;
  if (!DATA) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  /* ------------------------------------------------------------------------
     Floating Tooltip Helper
     ------------------------------------------------------------------------ */
  const tooltipEl = $("#chartTooltip");

  function showTooltip(html, clientX, clientY) {
    if (!tooltipEl) return;
    tooltipEl.innerHTML = html;
    tooltipEl.classList.add("visible");
    const pad = 14;
    const rect = tooltipEl.getBoundingClientRect();
    let x = clientX + pad;
    let y = clientY - rect.height - 10;
    if (x + rect.width > window.innerWidth - 12) x = clientX - rect.width - pad;
    if (y < 12) y = clientY + pad;
    tooltipEl.style.left = x + "px";
    tooltipEl.style.top = y + "px";
  }

  function hideTooltip() {
    if (tooltipEl) tooltipEl.classList.remove("visible");
  }

  /* ------------------------------------------------------------------------
     1. Scroll Progress, Nav Active State, Slide Rail & Reveal Animations
     ------------------------------------------------------------------------ */
  function initScrollAndNav() {
    const progressEl = $("#scrollProgress");
    const navLinks = $$(".nav-links a[href^='#']:not(.nav-cta)");
    const railDots = $$(".rail-dot");
    const slides = $$(".snap-slide");

    function setActiveId(activeId) {
      navLinks.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === "#" + activeId);
      });
      railDots.forEach((d) => {
        d.classList.toggle("active", d.dataset.target === activeId);
      });
    }

    function onScroll() {
      const doc = document.documentElement;
      const scrollTop = doc.scrollTop || document.body.scrollTop;
      const maxScroll = Math.max(1, doc.scrollHeight - doc.clientHeight);
      if (progressEl) {
        progressEl.style.width = ((scrollTop / maxScroll) * 100).toFixed(2) + "%";
      }

      const probe = scrollTop + window.innerHeight * 0.42;
      let activeId = slides[0] ? slides[0].id : "top";
      for (const sec of slides) {
        if (sec.offsetTop <= probe) activeId = sec.id;
      }
      setActiveId(activeId);
    }

    railDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const target = $("#" + dot.dataset.target);
        if (target) target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
      });
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const reveals = $$(".reveal");
    if ("IntersectionObserver" in window && !prefersReduced) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in-view");
              obs.unobserve(e.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      reveals.forEach((el) => obs.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("in-view"));
    }

    // KPI Count-Up
    const counters = $$("[data-count]");
    function animateCount(el) {
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      const suffix = el.dataset.suffix || "";
      const format = (val) =>
        decimals > 0
          ? val.toFixed(decimals) + suffix
          : Math.round(val).toLocaleString("en-US") + suffix;
      if (prefersReduced) {
        el.textContent = format(target);
        return;
      }
      const duration = 850;
      const start = performance.now();
      function step(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = format(target * eased);
        if (t < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    if ("IntersectionObserver" in window) {
      const kpiObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              animateCount(e.target);
              kpiObs.unobserve(e.target);
            }
          });
        },
        { threshold: 0.3 }
      );
      counters.forEach((c) => kpiObs.observe(c));
    }
  }

  /* ------------------------------------------------------------------------
     2. Hero Refined Optical Sculpture:
        Minimalist Sculptural Target Behind + Crafted Fluted Glass Occluder In Front
     ------------------------------------------------------------------------ */
  function initHeroOpticalCanvas() {
    const canvas = $("#amodalHeroCanvas");
    const stage = $("#heroCanvasStage");
    if (!canvas || !stage) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 480;
    let height = 480;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      const rect = stage.getBoundingClientRect();
      width = Math.max(260, rect.width);
      height = Math.max(260, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    const imgNailong = new Image();
    const imgOccluder = new Image();
    const imgContour = new Image();
    imgNailong.src = "assets/img/hero/nailong_3d.png";
    imgOccluder.src = "assets/img/hero/occluder_3d.png";
    imgContour.src = "assets/img/hero/nailong_contour.png";

    let hovering = false;
    let targetX = 0.44;
    let targetY = 0.49;
    let lensX = 0.44;
    let lensY = 0.49;
    let lensR = 80;
    let targetR = 80;

    function updateLensFromEvent(e) {
      const rect = stage.getBoundingClientRect();
      targetX = Math.max(0.14, Math.min(0.86, (e.clientX - rect.left) / rect.width));
      targetY = Math.max(0.14, Math.min(0.86, (e.clientY - rect.top) / rect.height));
      hovering = true;
      targetR = 96;
    }
    stage.addEventListener("pointerenter", () => {
      hovering = true;
      targetR = 96;
    });
    stage.addEventListener("pointerdown", updateLensFromEvent);
    stage.addEventListener("pointermove", updateLensFromEvent);
    stage.addEventListener("pointerleave", () => {
      hovering = false;
      targetR = 80;
    });
    stage.addEventListener("pointercancel", () => {
      hovering = false;
      targetR = 80;
    });

    function roundRectPath(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function ready(img) {
      return img.complete && img.naturalWidth > 0;
    }

    function computeTransforms(t, ox, oy) {
      const s = Math.min(width, height);
      const nlBob = prefersReduced ? 0 : Math.sin(t * 1.15) * 3.2;
      const ocSway = prefersReduced ? 0 : Math.sin(t * 0.85 + 0.6) * 2.0;

      const nlSize = s * 0.66;
      const nlX = width * 0.57 - nlSize * 0.5 + ox * -12;
      const nlY = height * 0.45 - nlSize * 0.5 + oy * -8 + nlBob;

      const ocSize = s * 0.63;
      const ocX = width * 0.37 - ocSize * 0.5 + ox * 15;
      const ocY = height * 0.53 - ocSize * 0.5 + oy * 10 + ocSway;

      return { s, nlSize, nlX, nlY, ocSize, ocX, ocY, nlBob, ocSway };
    }

    function drawShadows(tr) {
      const { s, nlX, nlSize, ocX, ocSize } = tr;
      ctx.save();

      // Back target ground shadow (under Nailong)
      const ncx = nlX + nlSize * 0.51;
      const ncy = height * 0.775;
      const ng = ctx.createRadialGradient(ncx, ncy, s * 0.02, ncx, ncy, s * 0.25);
      ng.addColorStop(0, "rgba(43, 33, 27, 0.14)");
      ng.addColorStop(0.65, "rgba(43, 33, 27, 0.05)");
      ng.addColorStop(1, "rgba(43, 33, 27, 0)");
      ctx.fillStyle = ng;
      ctx.beginPath();
      ctx.ellipse(ncx, ncy, s * 0.25, s * 0.044, 0, 0, Math.PI * 2);
      ctx.fill();

      // Front occluder ground shadow (under terracotta pot)
      const ocx = ocX + ocSize * 0.49;
      const ocy = height * 0.82;
      const og = ctx.createRadialGradient(ocx, ocy, s * 0.02, ocx, ocy, s * 0.22);
      og.addColorStop(0, "rgba(43, 33, 27, 0.19)");
      og.addColorStop(0.65, "rgba(43, 33, 27, 0.07)");
      og.addColorStop(1, "rgba(43, 33, 27, 0)");
      ctx.fillStyle = og;
      ctx.beginPath();
      ctx.ellipse(ocx, ocy, s * 0.22, s * 0.042, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function drawNailong(tr, withContour) {
      if (!ready(imgNailong)) return;
      ctx.save();
      ctx.drawImage(imgNailong, tr.nlX, tr.nlY, tr.nlSize, tr.nlSize);
      if (withContour && ready(imgContour)) {
        ctx.globalAlpha = 0.92;
        ctx.drawImage(imgContour, tr.nlX, tr.nlY, tr.nlSize, tr.nlSize);
      }
      ctx.restore();
    }

    function drawOccluder(tr, alpha, castShadow) {
      if (!ready(imgOccluder)) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      if (castShadow) {
        ctx.shadowColor = "rgba(43, 33, 27, 0.16)";
        ctx.shadowBlur = 22;
        ctx.shadowOffsetX = 8;
        ctx.shadowOffsetY = 10;
      }
      ctx.drawImage(imgOccluder, tr.ocX, tr.ocY, tr.ocSize, tr.ocSize);
      ctx.restore();
    }

    function render(now) {
      const t = prefersReduced ? 1.1 : now * 0.001;

      if (!hovering && !prefersReduced) {
        targetX = 0.45 + Math.sin(t * 0.56) * 0.12;
        targetY = 0.48 + Math.sin(t * 1.12) * 0.10;
      }

      lensX += (targetX - lensX) * 0.09;
      lensY += (targetY - lensY) * 0.09;
      lensR += (targetR - lensR) * 0.1;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.48;
      const ox = lensX - 0.5;
      const oy = lensY - 0.5;
      const tr = computeTransforms(t, ox, oy);

      // Subtle warm editorial calibration ring behind the 3D scene
      ctx.save();
      const backdropG = ctx.createRadialGradient(cx, cy, tr.s * 0.04, cx, cy, tr.s * 0.45);
      backdropG.addColorStop(0, "rgba(243, 236, 222, 0.52)");
      backdropG.addColorStop(0.72, "rgba(243, 236, 222, 0.16)");
      backdropG.addColorStop(1, "rgba(243, 236, 222, 0)");
      ctx.fillStyle = backdropG;
      ctx.beginPath();
      ctx.arc(cx, cy, tr.s * 0.45, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(43, 33, 27, 0.07)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, tr.s * 0.43, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Ground contact shadows for clear depth separation
      drawShadows(tr);

      // Layer 1: 3D Nailong (occluded target in back)
      drawNailong(tr, false);

      // Layer 2: 3D Terracotta Potted Monstera (non-rectangular foreground occluder)
      drawOccluder(tr, 1.0, true);

      // Layer 3: Interactive Circular Optical "Amodal Lens" seeing right through the plant
      const lx = lensX * width;
      const ly = lensY * height;
      const lr = lensR * (tr.s / 460);

      ctx.save();
      ctx.beginPath();
      ctx.arc(lx, ly, lr, 0, Math.PI * 2);
      ctx.clip();

      // Luminous warm optical crystal interior
      const lg = ctx.createRadialGradient(lx - lr * 0.25, ly - lr * 0.25, lr * 0.05, lx, ly, lr);
      lg.addColorStop(0, "rgba(253, 252, 249, 0.98)");
      lg.addColorStop(0.84, "rgba(248, 244, 235, 0.96)");
      lg.addColorStop(1, "rgba(239, 232, 219, 0.98)");
      ctx.fillStyle = lg;
      ctx.fillRect(lx - lr, ly - lr, lr * 2, lr * 2);

      // Fine terracotta architectural reticle grid inside lens
      ctx.strokeStyle = "rgba(201, 85, 61, 0.075)";
      ctx.lineWidth = 0.8;
      for (let gx = Math.floor((lx - lr) / 18) * 18; gx <= lx + lr; gx += 18) {
        ctx.beginPath();
        ctx.moveTo(gx, ly - lr);
        ctx.lineTo(gx, ly + lr);
        ctx.stroke();
      }
      for (let gy = Math.floor((ly - lr) / 18) * 18; gy <= ly + lr; gy += 18) {
        ctx.beginPath();
        ctx.moveTo(lx - lr, gy);
        ctx.lineTo(lx + lr, gy);
        ctx.stroke();
      }

      // Revealed unoccluded 3D Nailong + dashed terracotta amodal contour
      drawNailong(tr, true);

      // Whisper-faint ghosted occluder so viewer retains foreground spatial context
      drawOccluder(tr, 0.13, false);

      // Subtle optical glass inner sheen arc
      const sheen = ctx.createLinearGradient(lx - lr, ly - lr, lx + lr * 0.5, ly + lr * 0.5);
      sheen.addColorStop(0, "rgba(255, 255, 255, 0.26)");
      sheen.addColorStop(0.38, "rgba(255, 255, 255, 0)");
      sheen.addColorStop(1, "rgba(43, 33, 27, 0.04)");
      ctx.fillStyle = sheen;
      ctx.fillRect(lx - lr, ly - lr, lr * 2, lr * 2);

      ctx.restore();

      // Precision optical lens bezel + ticks + micro badge
      ctx.save();
      ctx.shadowColor = "rgba(43, 33, 27, 0.16)";
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.arc(lx, ly, lr, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(43, 33, 27, 0.34)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.arc(lx, ly, lr - 4.5, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(201, 85, 61, 0.45)";
      ctx.lineWidth = 0.9;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].forEach((ang) => {
        ctx.beginPath();
        ctx.moveTo(lx + Math.cos(ang) * (lr - 7), ly + Math.sin(ang) * (lr - 7));
        ctx.lineTo(lx + Math.cos(ang) * (lr + 4), ly + Math.sin(ang) * (lr + 4));
        ctx.strokeStyle = "#C9553D";
        ctx.lineWidth = 1.25;
        ctx.stroke();
      });

      const badgeW = 96;
      const badgeH = 18;
      const bx = lx - badgeW / 2;
      const by = ly + lr + 8;
      roundRectPath(bx, by, badgeW, badgeH, 9);
      ctx.fillStyle = "rgba(43, 33, 27, 0.88)";
      ctx.fill();
      ctx.fillStyle = "#FAF8F3";
      ctx.font = "600 8.8px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText("AMODAL LENS", lx, by + 12);
      ctx.restore();

      if (!prefersReduced) requestAnimationFrame(render);
    }

    requestAnimationFrame(render);
  }

  /* ------------------------------------------------------------------------
     3. Interactive Showcase (No-Wrap Stat Footer + Bulletproof No-Select Drag)
     ------------------------------------------------------------------------ */
  function initFig2Showcase() {
    const examples = DATA.fig2Examples;
    const tabsEl = $("#fig2Tabs");
    const frame = $("#compareFrame");
    const occImg = $("#compareOccImg");
    const origImg = $("#compareOrigImg");
    const overlay = $("#compareOverlay");
    const divider = $("#compareDivider");
    const handle = $("#compareHandle");

    const tierTag = $("#showcaseTierTag");
    const taskTag = $("#showcaseTaskTag");
    const occTag = $("#showcaseOccTag");
    const qEl = $("#showcaseQuestion");
    const optsEl = $("#showcaseOptions");
    const fbEl = $("#answerFeedback");
    const revealBtn = $("#revealAnswerBtn");
    const okEl = $("#showcaseOkCnt");
    const failEl = $("#showcaseFailCnt");
    const barEl = $("#showcaseModelBar");

    if (!tabsEl || !frame) return;

    let activeIdx = 0;
    let splitPct = examples[0].defaultSplit;
    let revealed = false;
    let pickedKey = null;
    let dragging = false;
    let splitAnimId = null;

    function setSplit(pct) {
      splitPct = Math.max(0, Math.min(100, pct));
      overlay.style.clipPath = `inset(0 0 0 ${splitPct}%)`;
      divider.style.left = splitPct + "%";
      handle.style.left = splitPct + "%";
      frame.setAttribute("aria-valuenow", String(Math.round(splitPct)));
    }

    function animateSplitTo(targetPct) {
      if (splitAnimId) cancelAnimationFrame(splitAnimId);
      if (prefersReduced) {
        setSplit(targetPct);
        return;
      }
      const startPct = splitPct;
      const startTime = performance.now();
      const dur = 520;
      function step(now) {
        const t = Math.min(1, (now - startTime) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        setSplit(startPct + (targetPct - startPct) * eased);
        if (t < 1) splitAnimId = requestAnimationFrame(step);
        else splitAnimId = null;
      }
      splitAnimId = requestAnimationFrame(step);
    }

    function renderFeedback(item) {
      fbEl.className = "answer-feedback";
      fbEl.innerHTML = "";
      if (!revealed && pickedKey === null) return;

      const isRight = pickedKey === item.answer;
      let cls = "is-info";
      let icon = "i";
      let msg = `Ground truth is <strong>Option ${item.answer}</strong> (${item.correct_cnt}/${item.total_models} MLLMs correct).`;

      if (pickedKey !== null) {
        if (isRight) {
          cls = "is-ok";
          icon = "✓";
          msg = `<strong>Correct!</strong> Only <strong>${item.correct_cnt} / ${item.total_models}</strong> MLLMs got this right.`;
        } else {
          cls = "is-err";
          icon = "✕";
          msg = `<strong>Not quite.</strong> Ground truth is <strong>Option ${item.answer}</strong>.`;
        }
      }

      fbEl.className = `answer-feedback visible ${cls}`;
      fbEl.innerHTML = `
        <span class="fb-text">
          <span class="fb-icon" aria-hidden="true">${icon}</span>
          <span>${msg}</span>
        </span>
        <button type="button" class="fb-peek-btn" id="fbPeekBtn">Peek Original</button>
      `;

      const peekBtn = $("#fbPeekBtn", fbEl);
      if (peekBtn) {
        peekBtn.addEventListener("click", () => {
          animateSplitTo(splitPct < 15 ? item.defaultSplit : 0);
        });
      }
    }

    function renderOptions(item) {
      optsEl.innerHTML = "";
      item.options.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "showcase-opt";
        const isCorrect = opt.key === item.answer;
        const isPicked = pickedKey === opt.key;

        if (revealed || pickedKey !== null) {
          if (isCorrect) {
            btn.classList.add("is-correct");
            if (isPicked) btn.classList.add("is-picked");
          } else if (isPicked) {
            btn.classList.add("is-wrong");
          }
        }

        btn.innerHTML = `<span class="opt-key">${opt.key}</span><span>${opt.text}</span>`;
        btn.addEventListener("click", () => {
          pickedKey = opt.key;
          revealed = true;
          revealBtn.textContent = "Hide Answer";
          renderOptions(item);
          renderFeedback(item);
        });
        optsEl.appendChild(btn);
      });
    }

    function loadExample(idx) {
      activeIdx = idx;
      revealed = false;
      pickedKey = null;
      const item = examples[idx];

      occImg.src = item.occ_img;
      origImg.src = item.orig_img;
      occImg.alt = `${item.task} — O-Bench occluded input`;
      origImg.alt = `${item.task} — unoccluded ground truth`;

      tierTag.textContent = item.tier + " Tier";
      tierTag.className = "tag " + (item.tier === "Basic" ? "slate" : "ochre");
      taskTag.textContent = item.taskFull;
      occTag.textContent = `Occlusion ${item.occ_rate.toFixed(1)}%`;

      qEl.textContent = item.question;
      revealBtn.textContent = "Reveal Answer";
      renderOptions(item);
      renderFeedback(item);

      const failCnt = item.total_models - item.correct_cnt;
      okEl.textContent = `✓ ${item.correct_cnt}`;
      failEl.textContent = `✗ ${failCnt} / ${item.total_models} MLLMs`;
      barEl.style.width = ((item.correct_cnt / item.total_models) * 100).toFixed(1) + "%";

      setSplit(item.defaultSplit);

      $$(".task-tab", tabsEl).forEach((t, i) => {
        const isActive = i === idx;
        t.classList.toggle("active", isActive);
        t.setAttribute("aria-selected", String(isActive));
      });
    }

    examples.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.className = "task-tab" + (idx === 0 ? " active" : "");
      btn.setAttribute("aria-selected", String(idx === 0));
      btn.textContent = item.task;
      btn.addEventListener("click", () => loadExample(idx));
      tabsEl.appendChild(btn);
    });

    revealBtn.addEventListener("click", () => {
      revealed = !revealed;
      if (!revealed) {
        pickedKey = null;
      }
      revealBtn.textContent = revealed ? "Hide Answer" : "Reveal Answer";
      renderOptions(examples[activeIdx]);
      renderFeedback(examples[activeIdx]);
    });

    $$(".snap-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.snap;
        if (mode === "occ") animateSplitTo(100);
        else if (mode === "orig") animateSplitTo(0);
        else animateSplitTo(examples[activeIdx].defaultSplit);
      });
    });

    function updateFromClientX(clientX) {
      const rect = frame.getBoundingClientRect();
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setSplit(pct);
    }

    frame.addEventListener("dragstart", (e) => e.preventDefault());
    frame.addEventListener("selectstart", (e) => e.preventDefault());
    frame.addEventListener("mousedown", (e) => e.preventDefault());

    frame.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      if (window.getSelection) {
        try {
          window.getSelection().removeAllRanges();
        } catch (_) {}
      }
      if (splitAnimId) {
        cancelAnimationFrame(splitAnimId);
        splitAnimId = null;
      }
      dragging = true;
      frame.classList.add("dragging");
      try {
        frame.setPointerCapture(e.pointerId);
      } catch (_) {}
      updateFromClientX(e.clientX);
    });

    frame.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      e.preventDefault();
      updateFromClientX(e.clientX);
    });

    const endDrag = () => {
      dragging = false;
      frame.classList.remove("dragging");
    };
    frame.addEventListener("pointerup", endDrag);
    frame.addEventListener("pointercancel", endDrag);

    frame.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setSplit(splitPct - 5);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setSplit(splitPct + 5);
      }
    });

    loadExample(0);
  }

  /* ------------------------------------------------------------------------
     4. Warm Radar — Human vs. Gemini-2.5-Pro, Exact Original Per-Axis Scales
     ------------------------------------------------------------------------ */
  function initWarmRadar() {
    const svg = $("#warmRadarSvg");
    const legendEl = $("#radarLegend");
    if (!svg || !legendEl) return;

    const NS = "http://www.w3.org/2000/svg";
    const axes = DATA.radarAxes;
    const series = DATA.radarSeries;

    const cx = 220;
    const cy = 200;
    const maxR = 142;
    const n = axes.length;

    const hiddenIds = new Set();
    let focusedId = null;

    function normRadius(axisIdx, value) {
      const ax = axes[axisIdx];
      const frac = Math.max(0, Math.min(1, (value - ax.min) / (ax.max - ax.min)));
      return frac * maxR;
    }

    function polarFrac(axisIdx, frac) {
      const angle = -Math.PI / 2 + (axisIdx * 2 * Math.PI) / n;
      const r = frac * maxR;
      return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
    }

    function polarVal(axisIdx, value) {
      const angle = -Math.PI / 2 + (axisIdx * 2 * Math.PI) / n;
      const r = normRadius(axisIdx, value);
      return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
    }

    function el(tag, attrs, parent) {
      const node = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs || {})) {
        node.setAttribute(k, String(v));
      }
      if (parent) parent.appendChild(node);
      return node;
    }

    function render() {
      svg.innerHTML = "";

      const gridGroup = el("g", {}, svg);
      // 5 concentric circles matching exact tick levels (0.2, 0.4, 0.6, 0.8, 1.0)
      [0.2, 0.4, 0.6, 0.8, 1.0].forEach((lvl) => {
        el(
          "circle",
          {
            cx,
            cy,
            r: (lvl * maxR).toFixed(1),
            fill: lvl === 1.0 ? "rgba(253, 252, 249, 0.62)" : "none",
            stroke: lvl === 1.0 ? "rgba(43, 33, 27, 0.18)" : "rgba(43, 33, 27, 0.09)",
            "stroke-width": lvl === 1.0 ? 1.25 : 0.95
          },
          gridGroup
        );
      });

      // Radial spokes + exact per-axis ticks aligned directly to each ring
      axes.forEach((ax, i) => {
        const angle = -Math.PI / 2 + (i * 2 * Math.PI) / n;
        const [x2, y2] = polarFrac(i, 1.0);
        el(
          "line",
          {
            x1: cx,
            y1: cy,
            x2: x2.toFixed(1),
            y2: y2.toFixed(1),
            stroke: "rgba(43, 33, 27, 0.12)",
            "stroke-width": 1
          },
          gridGroup
        );

        const perpX = -Math.sin(angle) * 9.5;
        const perpY = Math.cos(angle) * 9.5;
        ax.ticks.forEach((tickVal, ti) => {
          const frac = (ti + 1) / ax.ticks.length;
          const [tx, ty] = polarFrac(i, frac);
          const lbl = el(
            "text",
            {
              x: (tx + perpX).toFixed(1),
              y: (ty + perpY + 3).toFixed(1),
              "text-anchor": "middle",
              fill: "#7D7065",
              "font-size": "9.2",
              "font-family": "JetBrains Mono, monospace",
              "paint-order": "stroke",
              stroke: "#f3efe6",
              "stroke-width": "3"
            },
            gridGroup
          );
          lbl.textContent = String(tickVal);
        });

        const [lx, ly] = polarFrac(i, 1.18);
        const anchor = Math.abs(lx - cx) < 12 ? "middle" : lx > cx ? "start" : "end";
        const label = el(
          "text",
          {
            x: lx.toFixed(1),
            y: (ly + 2).toFixed(1),
            "text-anchor": anchor,
            fill: "#2B211B",
            "font-size": "13.5",
            "font-weight": "700",
            "font-family": "JetBrains Mono, monospace"
          },
          gridGroup
        );
        label.textContent = ax.key;

        const sub = el(
          "text",
          {
            x: lx.toFixed(1),
            y: (ly + 14).toFixed(1),
            "text-anchor": anchor,
            fill: ax.tier === "Basic" ? "#38637d" : "#b37a32",
            "font-size": "9",
            "font-weight": "600",
            "letter-spacing": "0.05em"
          },
          gridGroup
        );
        sub.textContent = ax.tier.toUpperCase();
      });

      // Data Polygons (Human + Gemini-2.5-Pro)
      const polyGroup = el("g", {}, svg);
      series
        .slice()
        .reverse()
        .forEach((s) => {
          if (hiddenIds.has(s.id)) return;
          const isDim = focusedId && focusedId !== s.id;
          const isFocus = focusedId === s.id;
          const pts = s.values
            .map((v, i) => polarVal(i, v).map((c) => c.toFixed(1)).join(","))
            .join(" ");

          el(
            "polygon",
            {
              points: pts,
              fill: s.fill,
              stroke: s.color,
              "stroke-width": isFocus ? 3 : 2.3,
              "stroke-linejoin": "round",
              class: "radar-poly",
              opacity: isDim ? 0.18 : 1
            },
            polyGroup
          );

          s.values.forEach((v, i) => {
            const [vx, vy] = polarVal(i, v);
            const dot = el(
              "circle",
              {
                cx: vx.toFixed(1),
                cy: vy.toFixed(1),
                r: isFocus ? 5 : 4,
                fill: "#fdfcf9",
                stroke: s.color,
                "stroke-width": 2.2,
                opacity: isDim ? 0.2 : 1,
                style: "cursor:pointer"
              },
              polyGroup
            );

            dot.addEventListener("pointerenter", (e) => {
              const ax = axes[i];
              const rows = series
                .filter((item) => !hiddenIds.has(item.id))
                .map(
                  (item) =>
                    `<div style="display:flex;justify-content:space-between;gap:14px;">
                      <span style="color:${item.id === s.id ? "#faf8f3" : "rgba(250,248,243,0.72)"}">${item.label}</span>
                      <strong style="font-family:JetBrains Mono,monospace">${item.values[i].toFixed(1)}%</strong>
                    </div>`
                )
                .join("");
              showTooltip(
                `<div style="font-weight:600;margin-bottom:5px;color:#f3d2c7">${ax.key} · ${ax.name}</div>${rows}`,
                e.clientX,
                e.clientY
              );
            });
            dot.addEventListener("pointermove", (e) => {
              if (tooltipEl && tooltipEl.classList.contains("visible")) {
                showTooltip(tooltipEl.innerHTML, e.clientX, e.clientY);
              }
            });
            dot.addEventListener("pointerleave", hideTooltip);
          });
        });
    }

    series.forEach((s) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "radar-pill";
      btn.innerHTML = `<span class="swatch" style="background:${s.color}"></span><span>${s.label}</span><span class="pill-score">${s.oscore.toFixed(1)}</span>`;
      btn.addEventListener("click", () => {
        if (hiddenIds.has(s.id)) hiddenIds.delete(s.id);
        else if (hiddenIds.size < series.length - 1) hiddenIds.add(s.id);
        btn.classList.toggle("muted", hiddenIds.has(s.id));
        render();
      });
      btn.addEventListener("pointerenter", () => {
        if (!hiddenIds.has(s.id)) {
          focusedId = s.id;
          render();
        }
      });
      btn.addEventListener("pointerleave", () => {
        focusedId = null;
        render();
      });
      legendEl.appendChild(btn);
    });

    render();
  }

  /* ------------------------------------------------------------------------
     4b. Evolution of Frontier MLLMs (Overview Right Panel — O-Score / Basic / Adv.)
     ------------------------------------------------------------------------ */
  /* ------------------------------------------------------------------------
     Shared Official Brand Logos (Inline SVG Sprite, 100% offline)
     ------------------------------------------------------------------------ */
  const BRAND_SPRITE = "<svg id=\"obenchBrandSprite\" aria-hidden=\"true\" style=\"position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;\"><defs><linearGradient gradientUnits=\"userSpaceOnUse\" id=\"ob-gemini-lobe-icons-gemini-0-_R_0_\" x1=\"7\" x2=\"11\" y1=\"15.5\" y2=\"12\"><stop stop-color=\"#08B962\"></stop><stop offset=\"1\" stop-color=\"#08B962\" stop-opacity=\"0\"></stop></linearGradient><linearGradient gradientUnits=\"userSpaceOnUse\" id=\"ob-gemini-lobe-icons-gemini-1-_R_0_\" x1=\"8\" x2=\"11.5\" y1=\"5.5\" y2=\"11\"><stop stop-color=\"#F94543\"></stop><stop offset=\"1\" stop-color=\"#F94543\" stop-opacity=\"0\"></stop></linearGradient><linearGradient gradientUnits=\"userSpaceOnUse\" id=\"ob-gemini-lobe-icons-gemini-2-_R_0_\" x1=\"3.5\" x2=\"17.5\" y1=\"13.5\" y2=\"12\"><stop stop-color=\"#FABC12\"></stop><stop offset=\".46\" stop-color=\"#FABC12\" stop-opacity=\"0\"></stop></linearGradient></defs><symbol id=\"brand-icon-openai\" viewBox=\"0 0 24 24\" fill=\"currentColor\" fill-rule=\"evenodd\"><path d=\"M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z\"></path></symbol><symbol id=\"brand-icon-claude\" viewBox=\"0 0 24 24\" fill-rule=\"nonzero\"><path d=\"M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z\" fill=\"#D97757\" fill-rule=\"nonzero\"></path></symbol><symbol id=\"brand-icon-gemini\" viewBox=\"0 0 24 24\"><path d=\"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z\" fill=\"#3186FF\"></path><path d=\"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z\" fill=\"url(#ob-gemini-lobe-icons-gemini-0-_R_0_)\"></path><path d=\"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z\" fill=\"url(#ob-gemini-lobe-icons-gemini-1-_R_0_)\"></path><path d=\"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z\" fill=\"url(#ob-gemini-lobe-icons-gemini-2-_R_0_)\"></path></symbol><symbol id=\"brand-icon-qwen\" viewBox=\"0 0 24 24\"><path d=\"M19.713 2.825h-5.907c0-.251-.066-.503-.196-.728L12.819.728A1.46 1.46 0 0 0 11.559 0h-1.58c-.52 0-1 .275-1.26.728l-2.42 4.19a1.45 1.45 0 0 0 0 1.453l.791 1.37c.26.448.74.727 1.26.727h11.36c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-.79-1.37a1.46 1.46 0 0 0-1.26-.728zM.195 9.905l2.951 5.115a1.46 1.46 0 0 0-.531.531l-.791 1.37a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h4.84c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451L5.086 7.083a1.46 1.46 0 0 0-1.26-.728h-1.58c-.52 0-1 .276-1.26.728l-.79 1.37a1.45 1.45 0 0 0 0 1.452m15.888 13.367 2.951-5.115c.217.125.469.196.728.196h1.582c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-2.42-4.191a1.46 1.46 0 0 0-1.259-.728h-1.582c-.52 0-1 .276-1.259.728l-5.678 9.838a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h1.582c.52 0 1-.275 1.26-.728z\" fill=\"#082dff\"></path></symbol><symbol id=\"brand-icon-kimi\" viewBox=\"0 0 24 24\"><path d=\"M21.846 0a1.923 1.923 0 110 3.846H20.15a.226.226 0 01-.227-.226V1.923C19.923.861 20.784 0 21.846 0z\" fill=\"#1783FF\"></path><path d=\"M11.065 11.199l7.257-7.2c.137-.136.06-.41-.116-.41H14.3a.164.164 0 00-.117.051l-7.82 7.756c-.122.12-.302.013-.302-.179V3.82c0-.127-.083-.23-.185-.23H3.186c-.103 0-.186.103-.186.23V19.77c0 .128.083.23.186.23h2.69c.103 0 .186-.102.186-.23v-3.25c0-.069.025-.135.069-.178l2.424-2.406a.158.158 0 01.205-.023l6.484 4.772a7.677 7.677 0 003.453 1.283c.108.012.2-.095.2-.23v-3.06c0-.117-.07-.212-.164-.227a5.028 5.028 0 01-2.027-.807l-5.613-4.064c-.117-.078-.132-.279-.028-.381z\" fill=\"currentColor\"></path></symbol><symbol id=\"brand-icon-hunyuan\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" fill=\"#0055E9\" r=\"12\"></circle><path d=\"M12 0c.518 0 1.028.033 1.528.096A6.188 6.188 0 0112.12 12.28l-.12.001c-2.99 0-5.242 2.179-5.554 5.11-.223 2.086.353 4.412 2.242 6.146C3.672 22.1 0 17.479 0 12 0 5.373 5.373 0 12 0z\" fill=\"#A8DFF5\"></path><path d=\"M5.286 5a2.438 2.438 0 01.682 3.38c-3.962 5.966-3.215 10.743 2.648 15.136C3.636 22.056 0 17.452 0 12c0-1.787.39-3.482 1.09-5.006.253-.435.525-.872.817-1.311A2.438 2.438 0 015.286 5z\" fill=\"#0055E9\"></path><path d=\"M12.98.04c.272.021.543.053.81.093.583.106 1.117.254 1.538.44 6.638 2.927 8.07 10.052 1.748 15.642a4.125 4.125 0 01-5.822-.358c-1.51-1.706-1.3-4.184.357-5.822.858-.848 3.108-1.223 4.045-2.441 1.257-1.634 2.122-6.009-2.523-7.506L12.98.039z\" fill=\"#00BCFF\"></path><path d=\"M13.528.096A6.187 6.187 0 0112 12.281a5.75 5.75 0 00-1.71.255c.147-.905.595-1.784 1.321-2.501.858-.848 3.108-1.223 4.045-2.441 1.27-1.651 2.14-6.104-2.676-7.554.184.014.367.033.548.056z\" fill=\"#ECECEE\"></path></symbol><symbol id=\"brand-icon-deepseek\" viewBox=\"0 0 24 24\"><path d=\"M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z\" fill=\"#4D6BFE\"></path></symbol><symbol id=\"brand-icon-molmo\" viewBox=\"0 0 24 24\"><path d=\"M9.553 9.378H4.777V4.835H8.62c.513 0 .932-.42.932-.932V.058h4.544v4.777a4.542 4.542 0 01-4.544 4.543zm-4.776.467H0v4.543h3.845c.512 0 .932.42.932.932v3.845H9.32v-4.777a4.542 4.542 0 00-4.543-4.543zM20.05 9.61a.935.935 0 01-.932-.932V4.835h-4.543V9.61a4.542 4.542 0 004.543 4.544h4.777V9.612H20.05zM9.787 19.166v4.777h4.544v-3.845c0-.513.42-.932.932-.932h3.845V14.62H14.33a4.542 4.542 0 00-4.544 4.544z\" fill=\"#F0529C\"></path></symbol><symbol id=\"brand-icon-internvl\" viewBox=\"0 0 24 24\"><path d=\"M5.54 19.662s2.24-.25 2.365-.29c.125-.042 2.45.082 2.45.082l1.493.374 1.37.498.373.125 2.033-.748 2.45-.373 1.659.041 1.286.166.54.166-.042 2.242-1.12-.291-2.159-.166-1.494.124-1.286.291-1.161.374-.83.332-1.744-.664-2.116-.416H7.158l-1.618.291v-2.158z\" fill=\"#858599\" fill-opacity=\".5\"></path><path d=\"M13.46 23c-3.773-2.078-7.78-.832-7.82-.819l-.453.144v-2.86l.24-.078c.174-.056 4.324-1.354 8.366.871l-.333.607c-3.244-1.786-6.66-1.115-7.58-.885V21.4c1.203-.286 4.595-.834 7.913.993L13.46 23V23z\" fill=\"#858599\"></path><path d=\"M13.413 23l-.334-.607c3.319-1.827 6.71-1.279 7.914-.993v-1.419c-.92-.231-4.337-.9-7.58.885l-.334-.607c4.042-2.225 8.192-.927 8.366-.87l.24.077v2.862l-.452-.147c-.04-.013-4.046-1.258-7.82.819z\" fill=\"#858599\"></path><path d=\"M17.756 16.476a.904.904 0 00-.264-.651.822.822 0 00-.632-.255.997.997 0 00-.644.293c-.175.212-.26.433-.259.685a.874.874 0 00.256.632c.175.187.39.272.644.255.246 0 .459-.1.633-.293a.97.97 0 00.268-.667l-.002.001zM10.769 17.143a.928.928 0 00.264-.658.993.993 0 00-.262-.679.908.908 0 00-.633-.227 1.089 1.089 0 00-.644.274 1.005 1.005 0 00-.265.685c0 .25.089.465.264.643.17.187.383.271.636.255.26-.008.471-.1.639-.293z\" fill=\"#858599\" fill-opacity=\".5\"></path><path d=\"M13.4 19.65c-.693 0-1.374-.058-1.895-.192-1.403-.36-2.52-1.01-3.413-1.986-.929-1.017-.988-1.996-1.05-3.033-.008-.133-.016-.267-.026-.405-.083-1.147-.626-2.941-.631-2.958l-.043-.141.086-.119A6.966 6.966 0 019.44 8.441c1.128-.47 2.47-.716 4.105-.752 2.721-.159 5.688.973 7.056 2.692l.086.109-.62 2.89c-.006.155-.052.968-.276 2.63-.263 1.947-2.668 3.061-3.903 3.377-.628.162-1.57.262-2.488.262zm-6.41-8.603c.134.46.538 1.912.613 2.944.01.139.018.277.026.412.06 1.01.109 1.809.896 2.672.815.89 1.837 1.484 3.125 1.814 1.092.28 3.061.194 4.091-.071.887-.228 3.24-1.19 3.468-2.889.24-1.786.272-2.593.273-2.6v-.026l.572-2.664c-.9-1.728-1.433-2.082-2.578-2.514-1.206-.455-2.677.075-3.903.148h-.01c-3.126.068-5.418-.935-6.574 2.773h.001z\" fill=\"#858599\"></path><path d=\"M19.545 10.862c.223.573.317.86.526 1.386 0 0 .552-.887.727-1.522.175-.641.068-1.458-.07-2.221-.344-1.282-.612-1.381-1.647-2.14a8.668 8.668 0 00-1.565-.84 12.303 12.303 0 00-3.83-.8 12.175 12.175 0 00-3.842.57 8.258 8.258 0 00-1.602.745c-1.075.695-1.823 1.674-2.24 2.932-.112.473-.29.927-.245 1.365.2 2.01 1.512 2.893 1.422 2.409-.117-.625-.042-.994.119-1.592.304-1.13 1.025-1.965 2.163-2.497h.004c.221-.062 1.344-.7 2.834.062.396.17 1.088.629 1.434.618.347-.01.846-.345 1.21-.572.683-.428 1.33-.574 2.184-.303 1.243.39 2.005 1.274 2.418 2.401z\" fill=\"#858599\"></path><path d=\"M1.217 9.86l.934.274 1.071-.055.77-.522.825-.742.604-.825.77-.797.741-.467 1.016-.22-.687 1.209-.577.576-1.209 1.676-.549.825-.632.44-.907.604s-.797.165-.879.192c-.081.028-.741.138-.741.138l-.577-.028-.44-.137.412-.825.056-.604v-.714l-.001.002z\" fill=\"#858599\" fill-opacity=\".5\"></path><path d=\"M3.607 5.108l-.083.63-.22.441-.274.412-.688.412.825.412.907.357.934.193.412.028.99-.688 1.043-.934-.357-.11-1.29-.137-.963-.358-.687-.356-.55-.302z\" fill=\"#858599\" fill-opacity=\".5\"></path><path d=\"M1.521 12.399c-.29 0-.596-.018-.917-.051L0 12.278l.298-.19.159-.173c.022-.033.085-.144.19-.377v-.002c.17-.365.228-.975.177-1.813l-.036-.564.435.36c.454.376 1.024.466 1.74.272.64-.182 1.337-.78 2.068-1.774.673-.968 1.64-1.624 2.88-1.952l.116-.031.783.61-.704-.05a2.182 2.182 0 00-.191.206l-.014.017-.018.016c-.404.718-.982 1.426-1.56 2.201l-.008.014c-.089.156-.18.317-.279.477v.009l-.032.051c-.592.962-1.243 1.683-1.935 2.145-.635.445-1.49.67-2.548.67v-.001zm-.5-.505c1.194.077 2.124-.112 2.77-.567l.005-.003c.626-.417 1.223-1.078 1.773-1.964a.244.244 0 01.041-.074c.098-.159.19-.321.28-.48v-.001c.392-.75.842-1.417 1.343-1.988-.748.33-1.341.82-1.8 1.481l-.004.006c-.808 1.101-1.572 1.742-2.333 1.958-.673.182-1.263.15-1.764-.095.01.69-.068 1.207-.237 1.573-.026.058-.05.108-.072.153h-.002z\" fill=\"#858599\"></path><path d=\"M1.577 12.399c-.29 0-.596-.018-.917-.051l.05-.486c1.371.145 2.425-.035 3.136-.535l.006-.003c.626-.417 1.222-1.078 1.772-1.963a.277.277 0 01.079-.116l.32.37a.22.22 0 00.072-.141l-.005.058-.03.052c-.592.962-1.243 1.683-1.935 2.145-.636.445-1.49.67-2.548.67zM5.751 7.717a9.381 9.381 0 01-.311.016c-.823.029-1.7-.2-2.615-.682.792-.512 1.013-1.096.982-1.621.189.15.386.281.591.393 1.345.758 2.766.878 5.195.198l-.165-.46c-2.308.637-3.558.532-4.793-.165a3.803 3.803 0 01-.967-.759l-.033-.036-.5-.542.094.697c.014.058.3 1.417-1.01 2.08l-.398.201.383.228c1.073.638 2.114.96 3.094.96l.453-.507v-.001zM11.93 15.21a.405.405 0 01-.366-.253c-.326-.745-.582-1.055-.969-1.525-.39-.474-1.223-1.277-1.36-1.393-.184-.156-.236-.368-.126-.515.055-.072.219-.219.556.005.683.452 2.198 1.812 2.608 2.904.15.397 0 .667-.201.749a.367.367 0 01-.143.028h.001zM14.877 15.23a.37.37 0 01-.146-.03c-.201-.085-.346-.357-.192-.752.424-1.086 1.957-2.427 2.645-2.87.34-.22.502-.072.556.002.109.147.054.358-.131.512-.139.115-.982.905-1.379 1.376-.392.465-.651.772-.988 1.513a.404.404 0 01-.364.25v-.002z\" fill=\"#858599\"></path><path d=\"M16.382 3.316c.01-.566-.265-1.054-.827-1.462-.57-.4-1.252-.602-2.045-.608-.792-.006-1.471.189-2.031.587-.563.401-.85.884-.857 1.445.002.176.017.336.04.486 2.1-.676 3.981-.62 5.64.167.045-.21.072-.414.08-.616v.001z\" fill=\"#858599\" fill-opacity=\".5\"></path><path d=\"M7.6 14.716l-.01-.024a1.824 1.824 0 01-.072-.192l-.059-.189-.388.013-.03.326c.002.013.009.044.016.1v.011c.003.02.004.036.008.052a.555.555 0 01-.164.431c-.112.12-.258.172-.45.164-.24-.01-.32-.105-.358-.176-.105-.19-.112-.291-.107-.336.015-.123.04-.254.077-.385.055-.206.013-.444-.126-.708l-.143-.272a1.787 1.787 0 01-.14-.384.974.974 0 01.022-.458.641.641 0 01.264-.374.695.695 0 01.496-.1l.015.002h.015c.192 0 .349.02.469.051a2.208 2.208 0 01-.027-.58 1.5 1.5 0 00-.38-.107H6.52l-.095-.008a1.369 1.369 0 00-.826.189c-.272.16-.456.394-.544.7a1.691 1.691 0 00-.03.815c.008.041.017.09.033.136.043.135.113.285.21.446.148.243.193.323.205.35l.005.009c.018.033.022.084.01.15l-.005.023a7.4 7.4 0 01-.034.172c-.115.298-.127.574-.036.815a.964.964 0 00.486.558c.134.066.288.108.46.125.094.01.192.01.294.005a.957.957 0 00.784-.454 1.13 1.13 0 00.17-.87l-.004-.026H7.6zM21.925 12.059a1.165 1.165 0 00-.556-.697h-.001a1.325 1.325 0 00-.797-.175l-.031.003-.093.011h-.008a1.553 1.553 0 00-.528.197 1.959 1.959 0 01-.016.563l.1-.04c.128-.053.302-.095.532-.13l.013-.002a.567.567 0 01.474.103c.155.113.26.254.32.428.05.164.057.305.022.43a2.77 2.77 0 01-.144.41 9.169 9.169 0 01-.191.383.908.908 0 00-.102.57c.024.176.05.322.078.446a.608.608 0 01-.036.329l-.003.006c-.037.117-.235.18-.35.208-.263.063-.381-.033-.451-.12a.78.78 0 01-.173-.51l.004-.053a.806.806 0 01.014-.093l-.008-.337-.431.01-.046.185a1.285 1.285 0 01-.064.188l-.011.027-.005.029c-.05.307.013.598.187.868l.004.006c.19.274.463.426.787.437.087.005.17.002.25-.004.192-.018.363-.069.509-.15a.992.992 0 00.459-.567c.085-.252.068-.527-.05-.816l-.03-.171-.002-.013a.306.306 0 01.015-.18c.045-.108.106-.233.181-.375.098-.173.162-.32.196-.444a.665.665 0 00.033-.152 1.75 1.75 0 00-.053-.806l.002-.002zM16.59 3.853c.033-.185.053-.359.06-.533.012-.648-.301-1.209-.93-1.667-.609-.427-1.344-.646-2.184-.653-.843-.008-1.575.207-2.176.633-.628.45-.951 1.002-.96 1.643v.006c.002.128.01.256.026.39a.38.38 0 00-.095.23v.01c0 .216.032.433.097.643l.001.006c.09.265.245.518.46.75l.063.068.567.063c.485.282 1.132.433 1.928.447h.103c.587 0 1.1-.072 1.527-.213l.011-.004c.16-.063.316-.138.465-.224.452.043.791-.18.965-.633l.043-.046-.002-.065c.067-.205.184-.608.03-.851h.001zM11.643 2.03c.514-.365 1.149-.547 1.888-.542.74.006 1.38.196 1.903.562.497.361.735.774.727 1.255-.004.089-.01.18-.023.274a6.882 6.882 0 00-2.685-.527c-.816 0-1.67.13-2.558.39a4.038 4.038 0 01-.006-.165c.006-.482.253-.89.754-1.247zm4.513 2.293l-.165.357s-.215.311-.45.272l-.092-.015-.078.049a2.724 2.724 0 01-.454.226c-.397.13-.89.192-1.462.184-.708-.014-1.276-.14-1.688-.38l-.037-.021-.048-.03-.491-.054c-.094-.11-.226-.34-.226-.34l-.135-.392-.008-.204c1.988-.626 3.79-.574 5.355.155.002.029-.02.193-.02.193zm.147.364v-.004l.003.004h-.003z\" fill=\"#858599\"></path></symbol><symbol id=\"brand-icon-doubao\" viewBox=\"0 0 24 24\"><path d=\"M5.31 15.756c.172-3.75 1.883-5.999 2.549-6.739-3.26 2.058-5.425 5.658-6.358 8.308v1.12C1.501 21.513 4.226 24 7.59 24a6.59 6.59 0 002.2-.375c.353-.12.7-.248 1.039-.378.913-.899 1.65-1.91 2.243-2.992-4.877 2.431-7.974.072-7.763-4.5l.002.001z\" fill=\"#1E37FC\"></path><path d=\"M22.57 10.283c-1.212-.901-4.109-2.404-7.397-2.8.295 3.792.093 8.766-2.1 12.773a12.782 12.782 0 01-2.244 2.992c3.764-1.448 6.746-3.457 8.596-5.219 2.82-2.683 3.353-5.178 3.361-6.66a2.737 2.737 0 00-.216-1.084v-.002z\" fill=\"#37E1BE\"></path><path d=\"M14.303 1.867C12.955.7 11.248 0 9.39 0 7.532 0 5.883.677 4.545 1.807 2.791 3.29 1.627 5.557 1.5 8.125v9.201c.932-2.65 3.097-6.25 6.357-8.307.5-.318 1.025-.595 1.569-.829 1.883-.801 3.878-.932 5.746-.706-.222-2.83-.718-5.002-.87-5.617h.001z\" fill=\"#A569FF\"></path><path d=\"M17.305 4.961a199.47 199.47 0 01-1.08-1.094c-.202-.213-.398-.419-.586-.622l-1.333-1.378c.151.615.648 2.786.869 5.617 3.288.395 6.185 1.898 7.396 2.8-1.306-1.275-3.475-3.487-5.266-5.323z\" fill=\"#1E37FC\"></path></symbol><symbol id=\"brand-icon-glm\" viewBox=\"0 0 24 24\" fill-rule=\"nonzero\"><path d=\"M11.991 23.503a.24.24 0 00-.244.248.24.24 0 00.244.249.24.24 0 00.245-.249.24.24 0 00-.22-.247l-.025-.001zM9.671 5.365a1.697 1.697 0 011.099 2.132l-.071.172-.016.04-.018.054c-.07.16-.104.32-.104.498-.035.71.47 1.279 1.186 1.314h.366c1.309.053 2.338 1.173 2.286 2.523-.052 1.332-1.152 2.38-2.478 2.327h-.174c-.715.018-1.274.64-1.239 1.368 0 .124.018.23.053.337.209.373.54.658.96.8.75.23 1.517-.125 1.9-.782l.018-.035c.402-.64 1.17-.96 1.92-.711.854.284 1.378 1.226 1.099 2.167a1.661 1.661 0 01-2.077 1.102 1.711 1.711 0 01-.907-.711l-.017-.035c-.2-.323-.463-.58-.851-.711l-.056-.018a1.646 1.646 0 00-1.954.746 1.66 1.66 0 01-1.065.764 1.677 1.677 0 01-1.989-1.279c-.209-.906.332-1.83 1.257-2.043a1.51 1.51 0 01.296-.035h.018c.68-.071 1.151-.622 1.116-1.333a1.307 1.307 0 00-.227-.693 2.515 2.515 0 01-.366-1.403 2.39 2.39 0 01.366-1.208c.14-.195.21-.444.227-.693.018-.71-.506-1.261-1.186-1.332l-.07-.018a1.43 1.43 0 01-.299-.07l-.05-.019a1.7 1.7 0 01-1.047-2.114 1.68 1.68 0 012.094-1.101zm-5.575 10.11c.26-.264.639-.367.994-.27.355.096.633.379.728.74.095.362-.007.748-.267 1.013-.402.41-1.053.41-1.455 0a1.062 1.062 0 010-1.482zm14.845-.294c.359-.09.738.024.992.297.254.274.344.665.237 1.025-.107.36-.396.634-.756.718-.551.128-1.1-.22-1.23-.781a1.05 1.05 0 01.757-1.26zm-.064-4.39c.314.32.49.753.49 1.206 0 .452-.176.886-.49 1.206-.315.32-.74.5-1.185.5-.444 0-.87-.18-1.184-.5a1.727 1.727 0 010-2.412 1.654 1.654 0 012.369 0zm-11.243.163c.364.484.447 1.128.218 1.691a1.665 1.665 0 01-2.188.923c-.855-.36-1.26-1.358-.907-2.228a1.68 1.68 0 011.33-1.038c.593-.08 1.183.169 1.547.652zm11.545-4.221c.368 0 .708.2.892.524.184.324.184.724 0 1.048a1.026 1.026 0 01-.892.524c-.568 0-1.03-.47-1.03-1.048 0-.579.462-1.048 1.03-1.048zm-14.358 0c.368 0 .707.2.891.524.184.324.184.724 0 1.048a1.026 1.026 0 01-.891.524c-.569 0-1.03-.47-1.03-1.048 0-.579.461-1.048 1.03-1.048zm10.031-1.475c.925 0 1.675.764 1.675 1.706s-.75 1.705-1.675 1.705-1.674-.763-1.674-1.705c0-.942.75-1.706 1.674-1.706zm-2.626-.684c.362-.082.653-.356.761-.718a1.062 1.062 0 00-.238-1.028 1.017 1.017 0 00-.996-.294c-.547.14-.881.7-.752 1.257.13.558.675.907 1.225.783zm0 16.876c.359-.087.644-.36.75-.72a1.062 1.062 0 00-.237-1.019 1.018 1.018 0 00-.985-.301 1.037 1.037 0 00-.762.717c-.108.361-.017.754.239 1.028.245.263.606.377.953.305l.043-.01zM17.19 3.5a.631.631 0 00.628-.64c0-.355-.279-.64-.628-.64a.631.631 0 00-.628.64c0 .355.28.64.628.64zm-10.38 0a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64a.631.631 0 00-.628.64c0 .355.279.64.628.64zm-5.182 7.852a.631.631 0 00-.628.64c0 .354.28.639.628.639a.63.63 0 00.627-.606l.001-.034a.62.62 0 00-.628-.64zm5.182 9.13a.631.631 0 00-.628.64c0 .355.279.64.628.64a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64zm10.38.018a.631.631 0 00-.628.64c0 .355.28.64.628.64a.631.631 0 00.628-.64c0-.355-.279-.64-.628-.64zm5.182-9.148a.631.631 0 00-.628.64c0 .354.279.639.628.639a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64zm-.384-4.992a.24.24 0 00.244-.249.24.24 0 00-.244-.249.24.24 0 00-.244.249c0 .142.122.249.244.249zM11.991.497a.24.24 0 00.245-.248A.24.24 0 0011.99 0a.24.24 0 00-.244.249c0 .133.108.236.223.247l.021.001zM2.011 6.36a.24.24 0 00.245-.249.24.24 0 00-.244-.249.24.24 0 00-.244.249.24.24 0 00.244.249zm0 11.263a.24.24 0 00-.243.248.24.24 0 00.244.249.24.24 0 00.244-.249.252.252 0 00-.244-.248zm19.995-.018a.24.24 0 00-.245.248.24.24 0 00.245.25.24.24 0 00.244-.25.252.252 0 00-.244-.248z\" fill=\"#3859FF\" fill-rule=\"nonzero\"></path></symbol></svg>";

  function ensureBrandSprite() {
    if (!document.getElementById("obenchBrandSprite")) {
      document.body.insertAdjacentHTML("afterbegin", BRAND_SPRITE);
    }
  }

  function resolveBrand(modelName) {
    const n = String(modelName || "").toLowerCase();
    if (n.startsWith("gpt-")) return { key: "openai", label: "OpenAI" };
    if (n.startsWith("claude")) return { key: "claude", label: "Anthropic" };
    if (n.startsWith("gemini")) return { key: "gemini", label: "Google" };
    if (n.startsWith("qwen")) return { key: "qwen", label: "Qwen" };
    if (n.startsWith("kimi")) return { key: "kimi", label: "Moonshot AI" };
    if (n.startsWith("hy4") || n.includes("hunyuan")) return { key: "hunyuan", label: "Tencent Hunyuan" };
    if (n.startsWith("deepseek")) return { key: "deepseek", label: "DeepSeek" };
    if (n.startsWith("molmo")) return { key: "molmo", label: "AllenAI" };
    if (n.startsWith("internvl")) return { key: "internvl", label: "OpenGVLab" };
    if (n.startsWith("doubao")) return { key: "doubao", label: "ByteDance Doubao" };
    if (n.startsWith("glm")) return { key: "glm", label: "Zhipu AI" };
    return null;
  }

  function initFrontierChart() {
    const svg = $("#frontierSvg");
    const kpiEl = $("#frontierKpis");
    if (!svg || !DATA.leaderboard || !DATA.releaseQuarters) return;
    ensureBrandSprite();

    const svgNS = "http://www.w3.org/2000/svg";
    function svgEl(tag, attrs, parent) {
      const node = document.createElementNS(svgNS, tag);
      for (const [key, val] of Object.entries(attrs || {})) {
        node.setAttribute(key, String(val));
      }
      if (parent) parent.appendChild(node);
      return node;
    }

    const METRIC_META = {
      oscore: { label: "O-Score", short: "O-Score" },
      basic: { label: "Basic Tasks Mean", short: "Basic" },
      adv: { label: "Advanced Gestalt Mean", short: "Advanced" }
    };

    const FRONTIER_COLOR = "#C9553D";
    const quarters = DATA.releaseQuarters;
    const quarterIndex = new Map(quarters.map((qLabel, idx) => [qLabel, idx]));

    let activeMetric = "oscore";

    const width = 560;
    const height = 356;
    const padLeft = 36;
    const padRight = 16;
    const padTop = 28;
    const padBottom = 44;
    const plotW = width - padLeft - padRight;
    const plotH = height - padTop - padBottom;
    const colW = plotW / quarters.length;

    function quarterCenterX(qIdx) {
      return padLeft + (qIdx + 0.5) * colW;
    }

    function computeUnifiedFrontier(models, metricKey) {
      const byQuarter = new Map();
      models.forEach((row) => {
        const qIdx = quarterIndex.get(row.releaseQuarter);
        if (qIdx === undefined) return;
        const prev = byQuarter.get(qIdx);
        if (!prev || row[metricKey] > prev[metricKey]) {
          byQuarter.set(qIdx, row);
        }
      });

      const milestones = [];
      let bestSoFar = -Infinity;
      let prevMilestone = null;
      for (let qIdx = 0; qIdx < quarters.length; qIdx++) {
        const bestInQuarter = byQuarter.get(qIdx);
        if (!bestInQuarter) continue;
        const score = bestInQuarter[metricKey];
        if (score > bestSoFar) {
          const delta = prevMilestone ? score - prevMilestone.score : null;
          const prevModel = prevMilestone ? prevMilestone.row.model : null;
          const entry = { row: bestInQuarter, qIdx, score, delta, prevModel };
          milestones.push(entry);
          bestSoFar = score;
          prevMilestone = entry;
        }
      }
      return milestones;
    }

    function buildTooltipHtml(item, metricKey) {
      const row = item.row;
      const metricInfo = METRIC_META[metricKey] || { short: metricKey };
      const brand = resolveBrand(row.model);
      const brandBadge = brand
        ? `<span class="tooltip-brand"><svg viewBox="0 0 24 24"><use href="#brand-icon-${brand.key}"></use></svg></span>`
        : "";
      return `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:7px;">
          <span style="display:inline-flex;align-items:center;gap:7px;">${brandBadge}<strong style="font-size:13px;">${row.model}</strong></span>
          <span style="padding:1px 7px;border-radius:99px;background:rgba(201,85,61,0.28);color:#ffd5ca;font-family:JetBrains Mono,monospace;font-size:10px;font-weight:600;">${row.releaseQuarter}</span>
        </div>
        <div style="display:flex;align-items:baseline;justify-content:space-between;gap:14px;padding:4px 0 6px;border-top:1px solid rgba(250,248,243,0.12);border-bottom:1px solid rgba(250,248,243,0.12);margin-bottom:6px;">
          <span style="color:#d6d0c4;font-size:11.5px;">${metricInfo.short}</span>
          <strong style="font-family:JetBrains Mono,monospace;font-size:14.5px;color:#faf8f3;">${row[metricKey].toFixed(1)}%</strong>
        </div>
        <div style="display:grid;grid-template-columns:repeat(5,auto);gap:8px;font-family:JetBrains Mono,monospace;font-size:10.5px;color:#c8c2b6;text-align:center;">
          <div><div style="color:#A89B90;font-size:9.5px;">BRI</div>${row.bri.toFixed(1)}</div>
          <div><div style="color:#A89B90;font-size:9.5px;">OI</div>${row.oi.toFixed(1)}</div>
          <div><div style="color:#A89B90;font-size:9.5px;">GD</div>${row.gd.toFixed(1)}</div>
          <div><div style="color:#A89B90;font-size:9.5px;">GR</div>${row.gr.toFixed(1)}</div>
          <div><div style="color:#A89B90;font-size:9.5px;">ORE</div>${row.ore.toFixed(1)}</div>
        </div>
      `;
    }

    function render() {
      svg.innerHTML = "";
      const models = DATA.leaderboard.filter((row) => !row.isBaseline && quarterIndex.has(row.releaseQuarter));
      const milestones = computeUnifiedFrontier(models, activeMetric);
      if (!milestones.length) return;

      const firstMs = milestones[0];
      const latestMs = milestones[milestones.length - 1];

      if (kpiEl) {
        kpiEl.innerHTML =
          `<span class="frontier-kpi"><span class="frontier-kpi-label">Latest SOTA</span><span class="frontier-kpi-val kpi-prop">${latestMs.score.toFixed(1)}%</span></span>` +
          `<span class="frontier-kpi"><span class="frontier-kpi-label">${latestMs.row.model}</span></span>`;
      }

      const msScores = milestones.map((item) => item.score);
      const rawMin = Math.min(...msScores);
      const rawMax = Math.max(...msScores);
      const yMin = Math.max(0, Math.floor((rawMin - 7) / 10) * 10);
      const yMax = Math.min(100, Math.ceil((rawMax + 6) / 10) * 10);
      const ySpan = Math.max(20, yMax - yMin);
      const tickStep = ySpan > 50 ? 15 : 10;

      function yPos(val) {
        const frac = (val - yMin) / ySpan;
        return padTop + plotH * (1 - frac);
      }

      const defs = svgEl("defs", {}, svg);
      const grad = svgEl("linearGradient", { id: "frontierAreaGrad", x1: "0", y1: "0", x2: "0", y2: "1" }, defs);
      svgEl("stop", { offset: "0%", "stop-color": FRONTIER_COLOR, "stop-opacity": "0.14" }, grad);
      svgEl("stop", { offset: "100%", "stop-color": FRONTIER_COLOR, "stop-opacity": "0.0" }, grad);

      const bgGroup = svgEl("g", {}, svg);

      // Subtle alternating quarter columns + year dividers
      const yearBounds = new Map();
      quarters.forEach((qLabel, qIdx) => {
        const colLeft = padLeft + qIdx * colW;
        if (qIdx % 2 === 1) {
          svgEl(
            "rect",
            {
              x: colLeft.toFixed(1),
              y: padTop,
              width: colW.toFixed(1),
              height: plotH,
              fill: "rgba(43, 33, 27, 0.022)"
            },
            bgGroup
          );
        }

        const [yearStr, qPart] = qLabel.split(" ");
        if (!yearBounds.has(yearStr)) {
          yearBounds.set(yearStr, { start: qIdx, end: qIdx });
        } else {
          yearBounds.get(yearStr).end = qIdx;
        }

        if (qIdx > 0 && qPart === "Q1") {
          svgEl(
            "line",
            {
              x1: colLeft.toFixed(1),
              y1: padTop,
              x2: colLeft.toFixed(1),
              y2: (padTop + plotH + 15).toFixed(1),
              stroke: "rgba(43, 33, 27, 0.12)",
              "stroke-width": 1,
              "stroke-dasharray": "2.5 2.5"
            },
            bgGroup
          );
        }

        const qText = svgEl(
          "text",
          {
            x: quarterCenterX(qIdx).toFixed(1),
            y: (padTop + plotH + 14).toFixed(1),
            "text-anchor": "middle",
            fill: "#7D7065",
            "font-size": "9.2",
            "font-family": "JetBrains Mono, monospace"
          },
          bgGroup
        );
        qText.textContent = qPart;
      });

      yearBounds.forEach((span, yearStr) => {
        const midX = padLeft + ((span.start + span.end + 1) / 2) * colW;
        const yText = svgEl(
          "text",
          {
            x: midX.toFixed(1),
            y: (padTop + plotH + 31).toFixed(1),
            "text-anchor": "middle",
            fill: "#2B211B",
            "font-size": "11.2",
            "font-weight": "700",
            "font-family": "BentonSansCond, \"Source Sans 3\", sans-serif",
            "letter-spacing": "0.04em"
          },
          bgGroup
        );
        yText.textContent = yearStr;
      });

      // Horizontal gridlines & Y ticks
      const firstTick = Math.ceil(yMin / tickStep) * tickStep;
      for (let tick = firstTick; tick <= yMax; tick += tickStep) {
        const ty = yPos(tick);
        svgEl(
          "line",
          {
            x1: padLeft,
            y1: ty.toFixed(1),
            x2: padLeft + plotW,
            y2: ty.toFixed(1),
            stroke: tick === yMin ? "rgba(43, 33, 27, 0.16)" : "rgba(43, 33, 27, 0.08)",
            "stroke-width": tick === yMin ? 1.1 : 0.9
          },
          bgGroup
        );
        const lbl = svgEl(
          "text",
          {
            x: padLeft - 7,
            y: (ty + 3).toFixed(1),
            "text-anchor": "end",
            fill: "#8A7C71",
            "font-size": "9.2",
            "font-family": "JetBrains Mono, monospace"
          },
          bgGroup
        );
        lbl.textContent = String(tick);
      }

      svgEl(
        "line",
        {
          x1: padLeft,
          y1: (padTop + plotH).toFixed(1),
          x2: padLeft + plotW,
          y2: (padTop + plotH).toFixed(1),
          stroke: "rgba(43, 33, 27, 0.16)",
          "stroke-width": 1.1
        },
        bgGroup
      );

      // Hover vertical crosshair
      const hoverGuide = svgEl(
        "line",
        {
          x1: 0,
          y1: padTop,
          x2: 0,
          y2: padTop + plotH,
          stroke: "rgba(201, 85, 61, 0.28)",
          "stroke-width": 1,
          "stroke-dasharray": "3 3",
          opacity: 0,
          "pointer-events": "none"
        },
        bgGroup
      );

      // Unified stepped Pareto frontier path + area fill
      const rightEdgeX = quarterCenterX(quarters.length - 1) + colW * 0.36;
      const firstX = quarterCenterX(firstMs.qIdx);
      const firstY = yPos(firstMs.score);
      let pathD = `M ${firstX.toFixed(1)} ${firstY.toFixed(1)}`;
      let prevY = firstY;
      for (let idx = 1; idx < milestones.length; idx++) {
        const mx = quarterCenterX(milestones[idx].qIdx);
        const my = yPos(milestones[idx].score);
        pathD += ` L ${mx.toFixed(1)} ${prevY.toFixed(1)} L ${mx.toFixed(1)} ${my.toFixed(1)}`;
        prevY = my;
      }
      pathD += ` L ${rightEdgeX.toFixed(1)} ${prevY.toFixed(1)}`;

      const bottomY = (padTop + plotH).toFixed(1);
      const areaD = `${pathD} L ${rightEdgeX.toFixed(1)} ${bottomY} L ${firstX.toFixed(1)} ${bottomY} Z`;
      svgEl("path", { d: areaD, fill: "url(#frontierAreaGrad)" }, svg);

      const dropGroup = svgEl("g", { "pointer-events": "none" }, svg);
      milestones.forEach((item) => {
        const mx = quarterCenterX(item.qIdx);
        const my = yPos(item.score);
        svgEl(
          "line",
          {
            x1: mx.toFixed(1),
            y1: my.toFixed(1),
            x2: mx.toFixed(1),
            y2: bottomY,
            stroke: "rgba(201, 85, 61, 0.14)",
            "stroke-width": 0.9,
            "stroke-dasharray": "2 3"
          },
          dropGroup
        );
      });

      svgEl(
        "path",
        {
          d: pathD,
          stroke: FRONTIER_COLOR,
          "stroke-width": 2.35,
          class: "frontier-line"
        },
        svg
      );

      // Milestone dots
      const dotGroup = svgEl("g", {}, svg);
      milestones.forEach((item) => {
        const mx = quarterCenterX(item.qIdx);
        const my = yPos(item.score);
        const grp = svgEl(
          "g",
          {
            class: "frontier-dot",
            tabindex: "0",
            role: "img",
            "aria-label": `${item.row.model}: ${item.score.toFixed(1)}% (${item.row.releaseQuarter})`
          },
          dotGroup
        );

        const brand = resolveBrand(item.row.model);
        svgEl("circle", { cx: mx.toFixed(1), cy: my.toFixed(1), r: 13.5, fill: FRONTIER_COLOR, opacity: 0.13 }, grp);
        svgEl(
          "circle",
          {
            cx: mx.toFixed(1),
            cy: my.toFixed(1),
            r: 10.5,
            fill: "#fdfcf9",
            stroke: FRONTIER_COLOR,
            "stroke-width": 1.65
          },
          grp
        );
        if (brand) {
          const iconSize = 13;
          const useNode = svgEl(
            "use",
            {
              href: `#brand-icon-${brand.key}`,
              x: (mx - iconSize / 2).toFixed(1),
              y: (my - iconSize / 2).toFixed(1),
              width: iconSize,
              height: iconSize,
              color: "#2B211B"
            },
            grp
          );
          useNode.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", `#brand-icon-${brand.key}`);
        } else {
          svgEl("circle", { cx: mx.toFixed(1), cy: my.toFixed(1), r: 4.5, fill: FRONTIER_COLOR }, grp);
        }

        const html = buildTooltipHtml(item, activeMetric);
        grp.addEventListener("mouseenter", (evt) => {
          hoverGuide.setAttribute("x1", mx.toFixed(1));
          hoverGuide.setAttribute("x2", mx.toFixed(1));
          hoverGuide.setAttribute("opacity", "1");
          showTooltip(html, evt.clientX, evt.clientY);
        });
        grp.addEventListener("mousemove", (evt) => {
          showTooltip(html, evt.clientX, evt.clientY);
        });
        grp.addEventListener("mouseleave", () => {
          hoverGuide.setAttribute("opacity", "0");
          hideTooltip();
        });
        grp.addEventListener("focus", () => {
          const rect = grp.getBoundingClientRect();
          hoverGuide.setAttribute("x1", mx.toFixed(1));
          hoverGuide.setAttribute("x2", mx.toFixed(1));
          hoverGuide.setAttribute("opacity", "1");
          showTooltip(html, rect.left + rect.width / 2, rect.top);
        });
        grp.addEventListener("blur", () => {
          hoverGuide.setAttribute("opacity", "0");
          hideTooltip();
        });
      });

      // Collision-free editorial callouts (Model + Score)
      const labelItems = milestones.map((item, idx) => {
        const dotX = quarterCenterX(item.qIdx);
        const dotY = yPos(item.score);
        const nameText = item.row.model;
        const scoreText = `${item.score.toFixed(1)}%`;
        const estW = Math.max(nameText.length * 6.0, scoreText.length * 5.9) + 8;
        const estH = 24;

        let anchor = "middle";
        let lx = dotX;
        if (item.qIdx === 0) {
          anchor = "start";
          lx = dotX - 4;
        } else if (item.qIdx >= quarters.length - 1) {
          anchor = "end";
          lx = dotX + 5;
        }

        const halfW = estW / 2;
        if (anchor === "middle") {
          lx = Math.max(padLeft + halfW + 3, Math.min(padLeft + plotW - halfW - 3, lx));
        } else if (anchor === "start") {
          lx = Math.min(padLeft + plotW - estW - 3, lx);
        } else {
          lx = Math.max(padLeft + estW + 3, lx);
        }

        let placeBelow = dotY < padTop + 34;
        if (!placeBelow && idx > 0) {
          const prev = milestones[idx - 1];
          const nearX = item.qIdx - prev.qIdx <= 1;
          const nearY = Math.abs(yPos(prev.score) - dotY) < 28;
          if (nearX && nearY && idx % 2 === 1) {
            placeBelow = true;
          }
        }

        const ly = placeBelow ? dotY + 34 : dotY - 17;
        return { dotX, dotY, lx, ly, anchor, estW, estH, nameText, scoreText };
      });

      function labelBox(lbl) {
        const x1 = lbl.anchor === "start" ? lbl.lx : lbl.anchor === "end" ? lbl.lx - lbl.estW : lbl.lx - lbl.estW / 2;
        const x2 = x1 + lbl.estW;
        return { x1, y1: lbl.ly - lbl.estH + 3, x2, y2: lbl.ly + 3 };
      }

      const minLabelY = padTop + 20;
      const maxLabelY = padTop + plotH - 6;
      for (let iter = 0; iter < 56; iter++) {
        for (let idxA = 0; idxA < labelItems.length; idxA++) {
          const itemA = labelItems[idxA];
          for (let idxB = idxA + 1; idxB < labelItems.length; idxB++) {
            const itemB = labelItems[idxB];
            const boxA = labelBox(itemA);
            const boxB = labelBox(itemB);
            const xOverlap = boxA.x1 < boxB.x2 + 6 && boxA.x2 > boxB.x1 - 6;
            const yOverlap = boxA.y1 < boxB.y2 + 3 && boxA.y2 > boxB.y1 - 3;
            if (xOverlap && yOverlap) {
              const upper = itemA.ly < itemB.ly || (itemA.ly === itemB.ly && itemA.dotY <= itemB.dotY) ? itemA : itemB;
              const lower = upper === itemA ? itemB : itemA;
              const overlapY = labelBox(upper).y2 + 3 - labelBox(lower).y1;
              if (overlapY > 0) {
                const halfShift = overlapY / 2 + 1;
                if (upper.ly - halfShift < minLabelY) {
                  upper.ly = minLabelY;
                  lower.ly = Math.min(maxLabelY, labelBox(upper).y2 + lower.estH + 2);
                } else if (lower.ly + halfShift > maxLabelY) {
                  lower.ly = maxLabelY;
                  upper.ly = Math.max(minLabelY, labelBox(lower).y1 - 4);
                } else {
                  upper.ly -= halfShift;
                  lower.ly += halfShift;
                }
              }
            }
          }
          itemA.ly = Math.max(minLabelY, Math.min(maxLabelY, itemA.ly));
        }
      }

      const labelGroup = svgEl("g", { "pointer-events": "none" }, svg);
      labelItems.forEach((lbl) => {
        const box = labelBox(lbl);
        const distAbove = lbl.dotY - box.y2;
        const distBelow = box.y1 - lbl.dotY;
        if (distAbove > 17 || distBelow > 16) {
          const tipY = distBelow > 16 ? box.y1 - 1 : box.y2 + 2;
          const startY = distBelow > 16 ? lbl.dotY + 11 : lbl.dotY - 11;
          svgEl(
            "line",
            {
              x1: lbl.dotX.toFixed(1),
              y1: startY.toFixed(1),
              x2: lbl.dotX.toFixed(1),
              y2: tipY.toFixed(1),
              stroke: FRONTIER_COLOR,
              "stroke-width": 0.9,
              "stroke-opacity": 0.35
            },
            labelGroup
          );
        }

        const nameNode = svgEl(
          "text",
          {
            x: lbl.lx.toFixed(1),
            y: (lbl.ly - 12).toFixed(1),
            "text-anchor": lbl.anchor,
            fill: "#2B211B",
            "font-size": "11.6",
            "font-weight": "600",
            "font-family": "\"Source Sans 3\", sans-serif",
            "paint-order": "stroke",
            stroke: "#fdfcf9",
            "stroke-width": "3.4",
            "stroke-linejoin": "round",
            "data-frontier-label": "1"
          },
          labelGroup
        );
        nameNode.textContent = lbl.nameText;

        const scoreNode = svgEl(
          "text",
          {
            x: lbl.lx.toFixed(1),
            y: lbl.ly.toFixed(1),
            "text-anchor": lbl.anchor,
            fill: FRONTIER_COLOR,
            "font-size": "9.5",
            "font-weight": "600",
            "font-family": "JetBrains Mono, monospace",
            "paint-order": "stroke",
            stroke: "#fdfcf9",
            "stroke-width": "3.2",
            "stroke-linejoin": "round"
          },
          labelGroup
        );
        scoreNode.textContent = lbl.scoreText;
      });
    }

    render();
  }

  /* ------------------------------------------------------------------------
     5. Unified Leaderboard (Proprietary vs. Open-Source, No Per-Column Bold)
     ------------------------------------------------------------------------ */
  function initLeaderboard() {
    const tbody = $("#lbBody");
    const searchInput = $("#lbSearch");
    const filterBtns = $$(".filter-pill");
    const sortHeaders = $$(".lb-table thead th[data-sort]");
    if (!tbody) return;
    ensureBrandSprite();

    let activeGroup = "all";
    let searchTerm = "";
    let sortKey = "oscore";
    let sortDir = "desc";
    const expandedModels = new Set();


    function chipClass(row) {
      if (row.isHuman) return "chip-human";
      if (row.group === "proprietary") return "chip-prop";
      return "chip-open";
    }

    function render() {
      const humanRow = DATA.leaderboard.find((r) => r.isHuman);
      const models = DATA.leaderboard.filter((r) => {
        if (r.isBaseline) return false;
        if (activeGroup !== "all" && r.group !== activeGroup) return false;
        if (searchTerm && !r.model.toLowerCase().includes(searchTerm)) return false;
        return true;
      });

      models.sort((a, b) => {
        const av = a[sortKey];
        const bv = b[sortKey];
        if (typeof av === "string") {
          return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
        }
        return sortDir === "asc" ? av - bv : bv - av;
      });

      const rowsToRender = humanRow ? [humanRow, ...models] : models;

      tbody.innerHTML = "";
      let rank = 0;

      rowsToRender.forEach((r) => {
        const hasAlt = Boolean(r.altEval);
        const isOpen = hasAlt && expandedModels.has(r.model);
        const tr = document.createElement("tr");
        if (r.isHuman) tr.classList.add("row-human");
        if (hasAlt) {
          tr.classList.add("row-expandable");
          if (isOpen) tr.classList.add("is-expanded");
          tr.setAttribute("tabindex", "0");
          tr.setAttribute("aria-expanded", String(isOpen));
          tr.title = "Click to compare score without the \"N\" refusal clause";
        }

        const rankStr = r.isBaseline ? "—" : String(++rank);
        const fmt = (col) => r[col].toFixed(1);

        const brand = resolveBrand(r.model);
        const logoHtml = brand
          ? `<span class="brand-badge brand-${brand.key}" title="${brand.label}" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#brand-icon-${brand.key}"></use></svg></span>`
          : "";

        const altToggleHtml = hasAlt
          ? `<button type="button" class="alt-eval-toggle" aria-expanded="${isOpen}"><span>${r.altEval.pillLabel || 'w/o "N"'}</span><svg class="alt-chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.25 6 7.75l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`
          : "";

        tr.innerHTML = `
          <td class="rank-cell">${rankStr}</td>
          <td>
            <div class="model-cell">
              ${logoHtml}
              <span>${r.model}</span>
              <span class="group-chip ${chipClass(r)}">${r.groupLabel}</span>
              ${altToggleHtml}
            </div>
          </td>
          <td>${fmt("bri")}</td>
          <td>${fmt("oi")}</td>
          <td>${fmt("gd")}</td>
          <td>${fmt("gr")}</td>
          <td>${fmt("ore")}</td>
          <td>${fmt("basic")}</td>
          <td>${fmt("adv")}</td>
          <td>
            <div class="oscore-cell">
              <div class="oscore-bar-bg">
                <div class="oscore-bar-fill" style="width:${Math.min(100, r.oscore).toFixed(1)}%"></div>
              </div>
              <span class="oscore-val">${r.oscore.toFixed(1)}</span>
            </div>
          </td>
        `;

        if (hasAlt) {
          const toggle = () => {
            if (expandedModels.has(r.model)) {
              expandedModels.delete(r.model);
            } else {
              expandedModels.add(r.model);
            }
            render();
          };
          tr.addEventListener("click", toggle);
          tr.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              toggle();
            }
          });
        }

        tbody.appendChild(tr);

        if (isOpen) {
          const alt = r.altEval;
          const deltaCls = (col) => (alt[col] - r[col] >= 1.0 ? ' class="alt-up"' : "");
          const trAlt = document.createElement("tr");
          trAlt.className = "row-alt-scores";
          trAlt.innerHTML = `
            <td class="rank-cell alt-branch" aria-hidden="true">↳</td>
            <td>
              <div class="alt-model-cell">
                <span class="alt-tag">${alt.rowLabel || 'w/o "N" refusal clause'}</span>
              </div>
            </td>
            <td${deltaCls("bri")}>${alt.bri.toFixed(1)}</td>
            <td${deltaCls("oi")}>${alt.oi.toFixed(1)}</td>
            <td${deltaCls("gd")}>${alt.gd.toFixed(1)}</td>
            <td${deltaCls("gr")}>${alt.gr.toFixed(1)}</td>
            <td${deltaCls("ore")}>${alt.ore.toFixed(1)}</td>
            <td${deltaCls("basic")}>${alt.basic.toFixed(1)}</td>
            <td${deltaCls("adv")}>${alt.adv.toFixed(1)}</td>
            <td>
              <div class="oscore-cell">
                <div class="oscore-bar-bg">
                  <div class="oscore-bar-fill alt-bar-fill" style="width:${Math.min(100, alt.oscore).toFixed(1)}%"></div>
                </div>
                <span class="oscore-val alt-up">${alt.oscore.toFixed(1)}</span>
              </div>
            </td>
          `;
          tbody.appendChild(trAlt);

          if (alt.note) {
            const trNote = document.createElement("tr");
            trNote.className = "row-alt-note";
            trNote.innerHTML = `
              <td colspan="10">
                <div class="alt-note-box">
                  <span class="alt-note-label">Prompt sensitivity note</span>
                  <span class="alt-note-text">${alt.note}</span>
                </div>
              </td>
            `;
            tbody.appendChild(trNote);
          }
        }
      });

      sortHeaders.forEach((th) => {
        const isSorted = th.dataset.sort === sortKey;
        th.classList.toggle("sorted", isSorted);
        const ind = $(".sort-ind", th);
        if (ind) ind.textContent = isSorted ? (sortDir === "desc" ? "↓" : "↑") : "↕";
      });
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeGroup = btn.dataset.group;
        filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
        render();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchTerm = searchInput.value.trim().toLowerCase();
        render();
      });
    }

    sortHeaders.forEach((th) => {
      th.addEventListener("click", () => {
        const key = th.dataset.sort;
        if (sortKey === key) {
          sortDir = sortDir === "desc" ? "asc" : "desc";
        } else {
          sortKey = key;
          sortDir = key === "model" ? "asc" : "desc";
        }
        render();
      });
    });

    render();
  }

  /* ------------------------------------------------------------------------
     6. BibTeX Copy Button
     ------------------------------------------------------------------------ */
  function initCopyBib() {
    const btn = $("#copyBibBtn");
    const pre = $("#bibtexText");
    if (!btn || !pre) return;

    btn.addEventListener("click", () => {
      const text = pre.textContent;
      const done = () => {
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = "Copy BibTeX";
        }, 1800);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
      } else {
        fallbackCopy(text, done);
      }
    });

    function fallbackCopy(text, cb) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch (_) {}
      document.body.removeChild(ta);
      cb();
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initScrollAndNav();
    initHeroOpticalCanvas();
    initFig2Showcase();
    initFrontierChart();
    initLeaderboard();
    initCopyBib();
  });
})();
