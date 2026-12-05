// =========================================================
// 1. Chapter Metadata & Window Switcher Manager
// =========================================================
const CHAPTER_META = {
  ch4: {
    docTitle: "บทที่ 4 สมดุลกล (สสวท.) — เว็บแอปทบทวนฟิสิกส์พร้อมเฉลยละเอียด",
    badge: "ฟิสิกส์ ม.4 เล่ม 2 (หลักสูตร สสวท.) • สรุปเนื้อหา & เฉลยแบบฝึกหัด 20 ข้อ",
    title: "บทที่ 4 สมดุลกล (Mechanical Equilibrium)",
    desc: "สรุปเนื้อหาตามหลักสูตรแกนกลาง สสวท. (ฉบับปรับปรุง พ.ศ. 2560) ตั้งแต่สมดุลกล ศูนย์กลางมวลและศูนย์ถ่วง สมดุลต่อการเลื่อนที่ สมดุลต่อการหมุน โมเมนต์ของแรงคู่ควบ และเสถียรภาพของวัตถุ พร้อมสื่อจำลองโต้ตอบได้ และแบบฝึกหัด 20 ข้อพร้อมเฉลยละเอียด",
    shortBtnLabel: "บทที่ 4: สมดุลกล",
    nav: [
      { href: "#sec4-intro", label: "4.1 สมดุลกล" },
      { href: "#sec4-cm-cg", label: "4.2 ศูนย์กลางมวลและศูนย์ถ่วง" },
      { href: "#sec4-trans", label: "4.3 สมดุลต่อการเลื่อนที่" },
      { href: "#sec4-rot", label: "4.4 สมดุลต่อการหมุนและแรงคู่ควบ" },
      { href: "#sec4-stability", label: "4.5 เสถียรภาพของวัตถุ" },
      { href: "#sec4-exercises", label: "แบบฝึกหัดบทที่ 4 (20 ข้อ)" }
    ]
  },
  ch5: {
    docTitle: "บทที่ 5 งานและพลังงาน — เว็บแอปทบทวนฟิสิกส์พร้อมเฉลยละเอียด",
    badge: "ฟิสิกส์พื้นฐาน • สรุปเนื้อหา & เฉลยแบบฝึกหัด 20 ข้อ",
    title: "บทที่ 5 งานและพลังงาน (Work and Energy)",
    desc: "เอกสารฉบับนี้จัดทำขึ้นเพื่อปูพื้นฐานความเข้าใจในวิชาฟิสิกส์ เรื่อง งานและพลังงาน (Work and Energy) โดยสรุปหลักการสำคัญ สูตรการคำนวณ พร้อมภาพประกอบโต้ตอบได้ และเฉลยแบบฝึกหัดอย่างละเอียดทุกข้อ เพื่อให้ง่ายต่อการทบทวน",
    shortBtnLabel: "บทที่ 5: งานและพลังงาน",
    nav: [
      { href: "#sec5-work", label: "1. งาน (Work: W)" },
      { href: "#sec5-power", label: "2. กำลัง (Power: P)" },
      { href: "#sec5-energy", label: "3. พลังงานกล (Mechanical Energy)" },
      { href: "#sec5-conservation", label: "4. กฎการอนุรักษ์พลังงานกล" },
      { href: "#sec5-theorem", label: "5. ทฤษฎีบทงานและพลังงานจลน์" },
      { href: "#sec5-exercises", label: "แบบฝึกหัดบทที่ 5 (20 ข้อ)" }
    ]
  },
  ch6: {
    docTitle: "บทที่ 6 โมเมนตัมและการชน (สสวท.) — เว็บแอปทบทวนฟิสิกส์พร้อมเฉลยละเอียด",
    badge: "ฟิสิกส์ ม.4 เล่ม 2 (หลักสูตร สสวท.) • สรุปเนื้อหา & เฉลยแบบฝึกหัด 20 ข้อ",
    title: "บทที่ 6 โมเมนตัมและการชน (Momentum and Collisions)",
    desc: "สรุปเนื้อหาตามหลักสูตรแกนกลาง สสวท. (ฉบับปรับปรุง พ.ศ. 2560) ตั้งแต่โมเมนตัม การดลและแรงดล กฎการอนุรักษ์โมเมนตัม การชนและการดีดตัวแยกจากกัน พร้อมสื่อจำลองโต้ตอบได้ และแบบฝึกหัดคำนวณ 20 ข้อพร้อมเฉลยละเอียด",
    shortBtnLabel: "บทที่ 6: โมเมนตัมและการชน",
    nav: [
      { href: "#sec6-momentum", label: "6.1 โมเมนตัม (p = mv)" },
      { href: "#sec6-force", label: "6.2 แรงและการเปลี่ยนโมเมนตัม" },
      { href: "#sec6-impulse", label: "6.3 การดลและแรงดล" },
      { href: "#sec6-conservation", label: "6.4 กฎการอนุรักษ์โมเมนตัม" },
      { href: "#sec6-collisions", label: "6.5 การชนและการดีดตัว" },
      { href: "#sec6-exercises", label: "แบบฝึกหัดบทที่ 6 (20 ข้อ)" }
    ]
  },
  ch7: {
    docTitle: "บทที่ 7 การเคลื่อนที่แนวโค้ง (สสวท.) — เว็บแอปทบทวนฟิสิกส์พร้อมเฉลยละเอียด",
    badge: "ฟิสิกส์ ม.4 เล่ม 2 (หลักสูตร สสวท.) • สรุปเนื้อหา & เฉลยแบบฝึกหัด 20 ข้อ",
    title: "บทที่ 7 การเคลื่อนที่แนวโค้ง (Curved Motion)",
    desc: "สรุปเนื้อหาตามหลักสูตรแกนกลาง สสวท. (ฉบับปรับปรุง พ.ศ. 2560) ครบทั้งการเคลื่อนที่แบบโพรเจกไทล์ การเคลื่อนที่แบบวงกลมสม่ำเสมอ แรงสู่ศูนย์กลาง ถนนโค้ง วงกลมแนวดิ่ง และดาวเทียม พร้อมสื่อจำลองโต้ตอบได้และแบบฝึกหัด 20 ข้อพร้อมเฉลยละเอียด",
    shortBtnLabel: "บทที่ 7: การเคลื่อนที่แนวโค้ง",
    nav: [
      { href: "#sec7-projectile", label: "7.1 การเคลื่อนที่แบบโพรเจกไทล์" },
      { href: "#sec7-circular-basic", label: "7.2 การเคลื่อนที่แบบวงกลมสม่ำเสมอ" },
      { href: "#sec7-circular-app", label: "7.3 ถนนโค้งและลูกตุ้มกรวย" },
      { href: "#sec7-vertical-orbit", label: "7.4 วงกลมแนวดิ่งและดาวเทียม" },
      { href: "#sec7-exercises", label: "แบบฝึกหัดบทที่ 7 (20 ข้อ)" }
    ]
  }
};

window.ACTIVE_CHAPTER = "ch7";

function resolveInitialChapter() {
  try {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("chapter");
    if (q === "ch4" || q === "ch5" || q === "ch6" || q === "ch7") return q;
  } catch (err) {
    // Ignore URLSearchParams issues on restricted environments
  }
  const hash = window.location.hash;
  if (hash === "#ch4" || hash.startsWith("#sec4-")) return "ch4";
  if (hash === "#ch5" || hash.startsWith("#sec5-")) return "ch5";
  if (hash === "#ch6" || hash.startsWith("#sec6-")) return "ch6";
  return "ch7";
}

function setActiveChapter(chapterKey, options = {}) {
  const ch = CHAPTER_META[chapterKey] ? chapterKey : "ch7";
  window.ACTIVE_CHAPTER = ch;
  const meta = CHAPTER_META[ch];

  document.title = meta.docTitle;
  document.getElementById("header-badge").textContent = meta.badge;
  document.getElementById("header-title").textContent = meta.title;
  document.getElementById("header-desc").textContent = meta.desc;

  // Toggle chapter pill groups
  document.querySelectorAll(".chapter-pill-group").forEach((grp) => {
    grp.classList.toggle("active", grp.dataset.chapterGroup === ch);
  });

  // Toggle chapter views
  document.querySelectorAll(".chapter-view").forEach((view) => {
    view.classList.toggle("hidden", view.dataset.chapterView !== ch);
  });

  // Populate sidebar Table of Contents
  const navEl = document.getElementById("sidebar-nav");
  navEl.innerHTML = meta.nav
    .map((item, idx) => `<li><a href="${item.href}"${idx === 0 ? ' class="active"' : ""}>${item.label}</a></li>`)
    .join("");

  navEl.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navEl.querySelectorAll("a").forEach((a) => a.classList.remove("active"));
      link.classList.add("active");
    });
  });

  // Populate quick-switch buttons for the other chapters in sidebar
  const otherContainer = document.getElementById("sidebar-other-chapters");
  const otherKeys = ["ch4", "ch5", "ch6", "ch7"].filter((k) => k !== ch);
  otherContainer.innerHTML = otherKeys
    .map((k) => `<button class="btn btn-outline-blue btn-sm sidebar-ch-btn" data-target-chapter="${k}" type="button">ไป${CHAPTER_META[k].shortBtnLabel}</button>`)
    .join("");

  otherContainer.querySelectorAll(".sidebar-ch-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveChapter(btn.dataset.targetChapter, { scrollToTop: true });
    });
  });

  // Update URL query safely (works on http:// and file://)
  if (!options.skipUrlUpdate) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("chapter", ch);
      if (options.targetId) {
        url.hash = options.targetId;
      } else {
        url.hash = "";
      }
      window.history.replaceState({}, "", url.toString());
    } catch (err) {
      // Ignore replaceState failure if restricted
    }
  }

  if (options.targetId) {
    requestAnimationFrame(() => {
      const el = document.getElementById(options.targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        highlightTargetSection(options.targetId);
      }
    });
  } else if (options.scrollToTop) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (typeof window.refreshQuickJump === "function") {
    window.refreshQuickJump();
  }
}

function highlightTargetSection(targetId) {
  const el = document.getElementById(targetId);
  if (!el) return;
  el.classList.remove("card-highlight");
  void el.offsetWidth;
  el.classList.add("card-highlight");
  setTimeout(() => {
    el.classList.remove("card-highlight");
  }, 1300);
}

(function initChapterManager() {
  const initial = resolveInitialChapter();
  setActiveChapter(initial, { skipUrlUpdate: true });

  document.querySelectorAll(".chapter-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveChapter(btn.dataset.chapter, { scrollToTop: true });
    });
  });

  const jumpCh5Btn = document.getElementById("btn-jump-ch5-energy");
  if (jumpCh5Btn) {
    jumpCh5Btn.addEventListener("click", () => {
      setActiveChapter("ch5", { targetId: "sec5-conservation" });
    });
  }

  const jumpCh5FromCh7Btn = document.getElementById("btn-jump-ch5-from-ch7");
  if (jumpCh5FromCh7Btn) {
    jumpCh5FromCh7Btn.addEventListener("click", () => {
      setActiveChapter("ch5", { targetId: "sec5-conservation" });
    });
  }
})();

// =========================================================
// 1B. Chapter 4 Simulator 1: Symmetric String Equilibrium
// =========================================================
(function initStringEquilibriumSimulator() {
  const rangeW = document.getElementById("range-str-w");
  const rangeTheta = document.getElementById("range-str-theta");
  const valW = document.getElementById("val-str-w");
  const valTheta = document.getElementById("val-str-theta");

  const lineLeft = document.getElementById("str-line-left");
  const lineRight = document.getElementById("str-line-right");
  const vecLeft = document.getElementById("str-vec-left");
  const vecRight = document.getElementById("str-vec-right");
  const vecW = document.getElementById("str-vec-w");
  const angleLeft = document.getElementById("str-angle-left");
  const angleRight = document.getElementById("str-angle-right");
  const tLeftLabel = document.getElementById("str-t-left-label");
  const tRightLabel = document.getElementById("str-t-right-label");
  const boxLabel = document.getElementById("str-box-label");

  const calcText = document.getElementById("str-calc-text");
  const resT = document.getElementById("str-res-t");
  const badge = document.getElementById("str-badge");
  const resetBtn = document.getElementById("btn-reset-str");

  function update() {
    const W = Number(rangeW.value);
    const thetaDeg = Number(rangeTheta.value);
    const thetaRad = (thetaDeg * Math.PI) / 180;
    const sinTheta = Math.sin(thetaRad);
    const T = W / (2 * sinTheta);

    valW.textContent = `${W} N`;
    valTheta.textContent = `${thetaDeg}°`;

    // Knot fixed at (320, 125), ceiling at y = 24 (dy = 101)
    const kx = 320;
    const ky = 125;
    const dy = ky - 24;
    const dx = Math.min(240, dy / Math.tan(thetaRad));

    const leftAx = kx - dx;
    const rightAx = kx + dx;
    lineLeft.setAttribute("x1", leftAx.toFixed(1));
    lineRight.setAttribute("x1", rightAx.toFixed(1));

    // Tension vector arrows along strings (length proportional to T, clamped cleanly)
    const vecLen = Math.min(115, Math.max(42, 35 + (T / 250) * 75));
    const vx = vecLen * Math.cos(thetaRad);
    const vy = vecLen * Math.sin(thetaRad);
    vecLeft.setAttribute("x2", (kx - vx).toFixed(1));
    vecLeft.setAttribute("y2", (ky - vy).toFixed(1));
    vecRight.setAttribute("x2", (kx + vx).toFixed(1));
    vecRight.setAttribute("y2", (ky - vy).toFixed(1));

    angleLeft.setAttribute("x", (leftAx + 18).toFixed(1));
    angleLeft.textContent = `θ = ${thetaDeg}°`;
    angleRight.setAttribute("x", (rightAx - 64).toFixed(1));
    angleRight.textContent = `θ = ${thetaDeg}°`;

    tLeftLabel.setAttribute("x", (kx - vx - 8).toFixed(1));
    tLeftLabel.setAttribute("y", (ky - vy + 4).toFixed(1));
    tLeftLabel.textContent = `T = ${T.toFixed(1)} N`;

    tRightLabel.setAttribute("x", (kx + vx + 8).toFixed(1));
    tRightLabel.setAttribute("y", (ky - vy + 4).toFixed(1));
    tRightLabel.textContent = `T = ${T.toFixed(1)} N`;

    boxLabel.textContent = `W = ${W} N`;
    const wLen = 20 + (W / 200) * 18;
    vecW.setAttribute("y2", (192 + wLen).toFixed(1));

    calcText.textContent = `T = ${W} / (2 × sin ${thetaDeg}°) = ${W} / ${(2 * sinTheta).toFixed(3)}`;
    resT.textContent = `${T.toFixed(1)} N`;

    if (thetaDeg < 30) {
      badge.textContent = "มุมแคบมาก! แรงตึงเชือกสูงกว่าน้ำหนัก (T > W)";
      badge.style.background = "#fee2e2";
      badge.style.color = "#b91c1c";
    } else if (thetaDeg === 30) {
      badge.textContent = "มุม 30°: แรงตึงเชือกแต่ละเส้นเท่ากับน้ำหนัก (T = W)";
      badge.style.background = "#fef3c7";
      badge.style.color = "#b45309";
    } else {
      badge.textContent = "มุมชันขึ้น: แรงตึงเชือกลดลง (T < W)";
      badge.style.background = "#dcfce7";
      badge.style.color = "#15803d";
    }
  }

  rangeW.addEventListener("input", update);
  rangeTheta.addEventListener("input", update);
  resetBtn.addEventListener("click", () => {
    rangeW.value = 100;
    rangeTheta.value = 30;
    update();
  });

  update();
})();

// =========================================================
// 1C. Chapter 4 Simulator 2: Seesaw & Moment Equilibrium
// =========================================================
(function initBeamMomentSimulator() {
  const rangeF1 = document.getElementById("range-beam-f1");
  const rangeL1 = document.getElementById("range-beam-l1");
  const rangeF2 = document.getElementById("range-beam-f2");
  const rangeL2 = document.getElementById("range-beam-l2");
  const valF1 = document.getElementById("val-beam-f1");
  const valL1 = document.getElementById("val-beam-l1");
  const valF2 = document.getElementById("val-beam-f2");
  const valL2 = document.getElementById("val-beam-l2");

  const armGroup = document.getElementById("beam-arm-group");
  const nLabel = document.getElementById("beam-n-label");
  const w1Box = document.getElementById("beam-w1-box");
  const w1Text = document.getElementById("beam-w1-text");
  const w1Arrow = document.getElementById("beam-w1-arrow");
  const l1Text = document.getElementById("beam-l1-text");
  const w2Box = document.getElementById("beam-w2-box");
  const w2Text = document.getElementById("beam-w2-text");
  const w2Arrow = document.getElementById("beam-w2-arrow");
  const l2Text = document.getElementById("beam-l2-text");

  const statusText = document.getElementById("beam-status-text");
  const mccwVal = document.getElementById("beam-mccw-val");
  const mccwBar = document.getElementById("beam-mccw-bar");
  const mcwVal = document.getElementById("beam-mcw-val");
  const mcwBar = document.getElementById("beam-mcw-bar");
  const balanceBtn = document.getElementById("btn-beam-balance");
  const resetBtn = document.getElementById("btn-beam-reset");

  function update() {
    const f1 = Number(rangeF1.value);
    const l1 = Number(rangeL1.value);
    const f2 = Number(rangeF2.value);
    const l2 = Number(rangeL2.value);

    valF1.textContent = `${f1} N`;
    valL1.textContent = `${l1.toFixed(1)} m`;
    valF2.textContent = `${f2} N`;
    valL2.textContent = `${l2.toFixed(1)} m`;

    const mCcw = f1 * l1;
    const mCw = f2 * l2;
    const diff = mCw - mCcw; // >0 tilts clockwise (right down), <0 tilts counterclockwise (left down)

    nLabel.textContent = `N = ${f1 + f2} N`;

    // Position weights along beam (pivot at x=320, max 4.0m -> 210 px each side)
    const pxPerM = 52;
    const x1 = 320 - l1 * pxPerM;
    const x2 = 320 + l2 * pxPerM;

    w1Box.setAttribute("x", (x1 - 20).toFixed(1));
    w1Text.setAttribute("x", x1.toFixed(1));
    w1Text.textContent = `${f1} N`;
    w1Arrow.setAttribute("x1", x1.toFixed(1));
    w1Arrow.setAttribute("x2", x1.toFixed(1));
    w1Arrow.setAttribute("y2", (134 + (f1 / 100) * 32).toFixed(1));
    l1Text.setAttribute("x", ((320 + x1) / 2).toFixed(1));
    l1Text.textContent = `ℓ₁=${l1.toFixed(1)}m`;

    w2Box.setAttribute("x", (x2 - 20).toFixed(1));
    w2Text.setAttribute("x", x2.toFixed(1));
    w2Text.textContent = `${f2} N`;
    w2Arrow.setAttribute("x1", x2.toFixed(1));
    w2Arrow.setAttribute("x2", x2.toFixed(1));
    w2Arrow.setAttribute("y2", (134 + (f2 / 100) * 32).toFixed(1));
    l2Text.setAttribute("x", ((320 + x2) / 2).toFixed(1));
    l2Text.textContent = `ℓ₂=${l2.toFixed(1)}m`;

    // Visual tilt angle clamped to +/- 14 deg
    const tiltDeg = Math.abs(diff) < 0.05 ? 0 : Math.max(-14, Math.min(14, (diff / 200) * 14));
    armGroup.setAttribute("transform", `rotate(${tiltDeg.toFixed(2)}, 320, 120)`);

    mccwVal.textContent = `${mCcw.toFixed(1)} N·m`;
    mcwVal.textContent = `${mCw.toFixed(1)} N·m`;
    mccwBar.style.width = `${Math.min(100, (mCcw / 400) * 100).toFixed(1)}%`;
    mcwBar.style.width = `${Math.min(100, (mCw / 400) * 100).toFixed(1)}%`;

    if (Math.abs(diff) < 0.05) {
      statusText.textContent = "สมดุลต่อการหมุน! (Mทวน = Mตาม)";
      statusText.setAttribute("fill", "#15803d");
    } else if (diff < 0) {
      statusText.textContent = `เอียงซ้าย! Mทวน มากกว่า Mตาม อยู่ ${Math.abs(diff).toFixed(1)} N·m`;
      statusText.setAttribute("fill", "#1d4ed8");
    } else {
      statusText.textContent = `เอียงขวา! Mตาม มากกว่า Mทวน อยู่ ${Math.abs(diff).toFixed(1)} N·m`;
      statusText.setAttribute("fill", "#dc2626");
    }
  }

  balanceBtn.addEventListener("click", () => {
    const f1 = Number(rangeF1.value);
    const l1 = Number(rangeL1.value);
    const targetM = f1 * l1;

    // Try finding exact step match on F2 (multiples of 5) and l2 (steps of 0.1 in 0.5..4.0)
    const curF2 = Number(rangeF2.value);
    const candidates = [curF2];
    for (let f = 10; f <= 100; f += 5) {
      if (f !== curF2) candidates.push(f);
    }

    let matched = false;
    for (const candF2 of candidates) {
      const rawL2 = targetM / candF2;
      const snappedL2 = Math.round(rawL2 * 10) / 10;
      if (snappedL2 >= 0.5 && snappedL2 <= 4.0 && Math.abs(candF2 * snappedL2 - targetM) < 0.05) {
        rangeF2.value = candF2;
        rangeL2.value = snappedL2.toFixed(1);
        matched = true;
        break;
      }
    }

    if (!matched) {
      rangeF2.value = f1;
      rangeL2.value = l1.toFixed(1);
    }
    update();
  });

  [rangeF1, rangeL1, rangeF2, rangeL2].forEach((el) => el.addEventListener("input", update));
  resetBtn.addEventListener("click", () => {
    rangeF1.value = 60;
    rangeL1.value = 2.0;
    rangeF2.value = 40;
    rangeL2.value = 3.0;
    update();
  });

  update();
})();

// =========================================================
// 1D. Chapter 4 Simulator 3: Stability & Tipping Angle
// =========================================================
(function initStabilitySimulator() {
  const rangeB = document.getElementById("range-stab-b");
  const rangeH = document.getElementById("range-stab-h");
  const rangeAlpha = document.getElementById("range-stab-alpha");
  const valB = document.getElementById("val-stab-b");
  const valH = document.getElementById("val-stab-h");
  const valAlpha = document.getElementById("val-stab-alpha");

  const ramp = document.getElementById("stab-ramp");
  const box = document.getElementById("stab-box");
  const pivot = document.getElementById("stab-pivot");
  const plumb = document.getElementById("stab-plumb");
  const cgDot = document.getElementById("stab-cg-dot");
  const cgLabel = document.getElementById("stab-cg-label");
  const svgStatus = document.getElementById("stab-svg-status");

  const critVal = document.getElementById("stab-crit-val");
  const resBadge = document.getElementById("stab-res-badge");
  const resetBtn = document.getElementById("btn-reset-stab");

  function update() {
    const b = Number(rangeB.value);
    const h = Number(rangeH.value);
    const alphaDeg = Number(rangeAlpha.value);
    const alphaRad = (alphaDeg * Math.PI) / 180;

    valB.textContent = `${b.toFixed(1)} m`;
    valH.textContent = `${h.toFixed(1)} m`;
    valAlpha.textContent = `${alphaDeg}°`;

    const critDeg = (Math.atan(b / h) * 180) / Math.PI;
    critVal.textContent = `${critDeg.toFixed(1)}°`;

    // Scale 1m = 16 px; downhill corner pivot fixed at (390, 210)
    const scale = 16;
    const bPx = b * scale;
    const hPx = h * scale;
    const px = 390;
    const py = 210;

    const cosA = Math.cos(alphaRad);
    const sinA = Math.sin(alphaRad);

    // Ramp extending up-left and slightly right of pivot
    const rampLeftLen = 220;
    const rampRightLen = 50;
    ramp.setAttribute("x1", (px - rampLeftLen * cosA).toFixed(1));
    ramp.setAttribute("y1", (py - rampLeftLen * sinA).toFixed(1));
    ramp.setAttribute("x2", (px + rampRightLen * cosA).toFixed(1));
    ramp.setAttribute("y2", (py + rampRightLen * sinA).toFixed(1));

    // Box corners on tilted ramp
    const pBrX = px;
    const pBrY = py;
    const pBlX = px - bPx * cosA;
    const pBlY = py - bPx * sinA;
    const pTrX = px + hPx * sinA;
    const pTrY = py - hPx * cosA;
    const pTlX = pBlX + hPx * sinA;
    const pTlY = pBlY - hPx * cosA;

    box.setAttribute(
      "points",
      `${pBlX.toFixed(1)},${pBlY.toFixed(1)} ${pBrX.toFixed(1)},${pBrY.toFixed(1)} ${pTrX.toFixed(1)},${pTrY.toFixed(1)} ${pTlX.toFixed(1)},${pTlY.toFixed(1)}`
    );
    pivot.setAttribute("cx", px);
    pivot.setAttribute("cy", py);

    // Center of Gravity
    const cgX = px - (bPx / 2) * cosA + (hPx / 2) * sinA;
    const cgY = py - (bPx / 2) * sinA - (hPx / 2) * cosA;

    cgDot.setAttribute("cx", cgX.toFixed(1));
    cgDot.setAttribute("cy", cgY.toFixed(1));
    cgLabel.setAttribute("x", (cgX + 10).toFixed(1));
    cgLabel.setAttribute("y", (cgY - 6).toFixed(1));

    // Vertical gravity line intersects ramp if cgX <= px, else extends past downhill corner
    const hitY = cgX <= px
      ? py - (px - cgX) * Math.tan(alphaRad)
      : Math.min(238, py + (cgX - px) * Math.tan(alphaRad) + 18);

    plumb.setAttribute("x1", cgX.toFixed(1));
    plumb.setAttribute("y1", cgY.toFixed(1));
    plumb.setAttribute("x2", cgX.toFixed(1));
    plumb.setAttribute("y2", hitY.toFixed(1));

    const tipsOver = cgX > px + 0.01;
    if (tipsOver) {
      box.setAttribute("fill", "rgba(220,38,38,0.18)");
      box.setAttribute("stroke", "#b91c1c");
      svgStatus.textContent = "แนว C.G. ตกออกนอกขอบฐาน → วัตถุพลิกล้ม!";
      svgStatus.setAttribute("fill", "#b91c1c");
      resBadge.textContent = `ล้มคว่ำ! (${alphaDeg}° > ${critDeg.toFixed(1)}°)`;
      resBadge.style.background = "#fee2e2";
      resBadge.style.color = "#b91c1c";
    } else {
      box.setAttribute("fill", "rgba(37,99,235,0.20)");
      box.setAttribute("stroke", "#1e3a8a");
      svgStatus.textContent = "แนว C.G. ตกอยู่ในฐาน → ยังไม่ล้ม (เสถียร)";
      svgStatus.setAttribute("fill", "#15803d");
      resBadge.textContent = `สมดุลไม่ล้ม (${alphaDeg}° ≤ ${critDeg.toFixed(1)}°)`;
      resBadge.style.background = "#dcfce7";
      resBadge.style.color = "#15803d";
    }
  }

  [rangeB, rangeH, rangeAlpha].forEach((el) => el.addEventListener("input", update));
  resetBtn.addEventListener("click", () => {
    rangeB.value = 4.0;
    rangeH.value = 6.0;
    rangeAlpha.value = 15;
    update();
  });

  update();
})();

// =========================================================
// 2. Chapter 6 Simulator 1: Momentum Vector (p = mv)
// =========================================================
(function initMomentumSimulator() {
  const rangeM = document.getElementById("range-mom-m");
  const rangeV = document.getElementById("range-mom-v");
  const valM = document.getElementById("val-mom-m");
  const valV = document.getElementById("val-mom-v");

  const box = document.getElementById("mom-box");
  const boxLabel = document.getElementById("mom-box-label");
  const vLine = document.getElementById("mom-v-line");
  const vLabel = document.getElementById("mom-v-label");
  const pLine = document.getElementById("mom-p-line");
  const pLabel = document.getElementById("mom-p-label");

  const calcText = document.getElementById("mom-calc-text");
  const resultVal = document.getElementById("mom-result-val");
  const dirBadge = document.getElementById("mom-dir-badge");
  const resetBtn = document.getElementById("btn-reset-mom");

  function formatSigned(num) {
    if (num > 0) return `+${num}`;
    return `${num}`;
  }

  function update() {
    const m = Number(rangeM.value);
    const v = Number(rangeV.value);
    const p = m * v;

    valM.textContent = `${m} kg`;
    valV.textContent = `${formatSigned(v)} m/s`;

    // Scale box proportionally to mass
    const boxW = 66 + ((m - 1) / 19) * 58;
    const boxH = 48 + ((m - 1) / 19) * 28;
    const cx = 320;
    const boxX = cx - boxW / 2;
    const boxY = 165 - boxH - 2;
    box.setAttribute("x", boxX.toFixed(1));
    box.setAttribute("y", boxY.toFixed(1));
    box.setAttribute("width", boxW.toFixed(1));
    box.setAttribute("height", boxH.toFixed(1));
    boxLabel.setAttribute("y", (boxY + boxH / 2 + 5).toFixed(1));
    boxLabel.textContent = `${m} kg`;

    // Velocity arrow
    const vY = boxY - 18;
    const pY = boxY - 46;
    if (v === 0) {
      vLine.setAttribute("opacity", "0");
      pLine.setAttribute("opacity", "0");
      vLabel.setAttribute("x", cx);
      vLabel.setAttribute("y", vY - 8);
      vLabel.textContent = "v = 0 m/s (อยู่นิ่ง)";
      pLabel.setAttribute("x", cx);
      pLabel.setAttribute("y", pY - 8);
      pLabel.textContent = "p = 0 kg·m/s";
    } else {
      const sign = v > 0 ? 1 : -1;
      const vLen = 36 + (Math.abs(v) / 20) * 110;
      const pLen = 40 + (Math.abs(p) / 400) * 195;

      vLine.setAttribute("opacity", "1");
      vLine.setAttribute("x1", cx);
      vLine.setAttribute("y1", vY);
      vLine.setAttribute("x2", (cx + sign * vLen).toFixed(1));
      vLine.setAttribute("y2", vY);
      vLabel.setAttribute("x", (cx + (sign * vLen) / 2).toFixed(1));
      vLabel.setAttribute("y", vY - 9);
      vLabel.textContent = `v = ${formatSigned(v)} m/s`;

      pLine.setAttribute("opacity", "1");
      pLine.setAttribute("x1", cx);
      pLine.setAttribute("y1", pY);
      pLine.setAttribute("x2", (cx + sign * pLen).toFixed(1));
      pLine.setAttribute("y2", pY);
      pLabel.setAttribute("x", (cx + (sign * pLen) / 2).toFixed(1));
      pLabel.setAttribute("y", pY - 9);
      pLabel.textContent = `p = ${formatSigned(p)} kg·m/s`;
    }

    calcText.textContent = `p = ${m} × (${formatSigned(v)})`;
    resultVal.textContent = `${formatSigned(p)} kg·m/s`;

    if (p > 0) {
      dirBadge.textContent = "ทิศไปทางขวา (+)";
      dirBadge.style.background = "#dcfce7";
      dirBadge.style.color = "#15803d";
      resultVal.style.color = "#15803d";
    } else if (p < 0) {
      dirBadge.textContent = "ทิศไปทางซ้าย (−)";
      dirBadge.style.background = "#fee2e2";
      dirBadge.style.color = "#b91c1c";
      resultVal.style.color = "#b91c1c";
    } else {
      dirBadge.textContent = "หยุดนิ่ง (p = 0)";
      dirBadge.style.background = "#fef3c7";
      dirBadge.style.color = "#b45309";
      resultVal.style.color = "#b45309";
    }
  }

  rangeM.addEventListener("input", update);
  rangeV.addEventListener("input", update);
  resetBtn.addEventListener("click", () => {
    rangeM.value = 5;
    rangeV.value = 10;
    update();
  });

  update();
})();

// =========================================================
// 3. Chapter 6 Simulator 2: Impulse & F-t Graph
// =========================================================
(function initImpulseSimulator() {
  const rangeM = document.getElementById("range-imp-m");
  const rangeU = document.getElementById("range-imp-u");
  const rangeDt = document.getElementById("range-imp-dt");
  const valM = document.getElementById("val-imp-m");
  const valU = document.getElementById("val-imp-u");
  const valDt = document.getElementById("val-imp-dt");

  const poly = document.getElementById("imp-poly");
  const fmaxGuide = document.getElementById("imp-fmax-guide");
  const fmaxTick = document.getElementById("imp-fmax-tick");
  const dtTick = document.getElementById("imp-dt-tick");
  const areaLabel = document.getElementById("imp-area-label");

  const resI = document.getElementById("imp-res-I");
  const resFavg = document.getElementById("imp-res-favg");
  const resFmax = document.getElementById("imp-res-fmax");
  const safetyBadge = document.getElementById("imp-safety-badge");
  const resetBtn = document.getElementById("btn-reset-imp");

  function update() {
    const m = Number(rangeM.value);
    const u = Number(rangeU.value);
    const dt = Number(rangeDt.value);

    valM.textContent = `${m} kg`;
    valU.textContent = `${u} m/s`;
    valDt.textContent = `${dt.toFixed(2)} s`;

    const I = m * u;
    const favg = I / dt;
    const fmax = 2 * favg; // For symmetric triangular pulse: Area = 0.5 * dt * F_max

    resI.textContent = `${I.toLocaleString("th-TH")} N·s`;
    resFavg.textContent = `${Math.round(favg).toLocaleString("th-TH")} N`;
    resFmax.textContent = `${Math.round(fmax).toLocaleString("th-TH")} N`;

    // SVG plot bounds: origin (70, 185), max width 480 px (for dt=1.00s), max height 150 px
    const ox = 70;
    const oy = 185;
    const widthPx = Math.max(28, dt * 480);
    const peakX = ox + widthPx / 2;
    const endX = ox + widthPx;

    // Scale height relative to a reference force of 3000 N (clamp neatly inside SVG)
    const maxRefF = 3000;
    const heightPx = Math.min(152, Math.max(12, (fmax / maxRefF) * 152));
    const peakY = oy - heightPx;

    poly.setAttribute("points", `${ox},${oy} ${peakX.toFixed(1)},${peakY.toFixed(1)} ${endX.toFixed(1)},${oy}`);
    fmaxGuide.setAttribute("y1", peakY.toFixed(1));
    fmaxGuide.setAttribute("x2", peakX.toFixed(1));
    fmaxGuide.setAttribute("y2", peakY.toFixed(1));

    fmaxTick.setAttribute("y", (peakY + 4).toFixed(1));
    fmaxTick.textContent = `${Math.round(fmax).toLocaleString("th-TH")} N`;

    dtTick.setAttribute("x", endX.toFixed(1));
    dtTick.textContent = `Δt = ${dt.toFixed(2)} s`;

    const labelX = Math.max(150, peakX);
    const labelY = Math.min(oy - 14, peakY + heightPx * 0.65);
    areaLabel.setAttribute("x", labelX.toFixed(1));
    areaLabel.setAttribute("y", labelY.toFixed(1));
    areaLabel.textContent = `I = พื้นที่ = ${I.toLocaleString("th-TH")} N·s`;

    // Impact level badge & polygon tint
    if (favg >= 1200) {
      safetyBadge.textContent = "แรงกระแทกสูงมาก (อันตราย)";
      safetyBadge.style.background = "#fee2e2";
      safetyBadge.style.color = "#b91c1c";
      poly.setAttribute("fill", "rgba(220,38,38,0.20)");
      poly.setAttribute("stroke", "#dc2626");
    } else if (favg >= 400) {
      safetyBadge.textContent = "แรงกระแทกปานกลาง";
      safetyBadge.style.background = "#fef3c7";
      safetyBadge.style.color = "#b45309";
      poly.setAttribute("fill", "rgba(217,119,6,0.18)");
      poly.setAttribute("stroke", "#d97706");
    } else {
      safetyBadge.textContent = "แรงกระแทกต่ำ (ปลอดภัยขึ้น)";
      safetyBadge.style.background = "#dcfce7";
      safetyBadge.style.color = "#15803d";
      poly.setAttribute("fill", "rgba(22,163,74,0.18)");
      poly.setAttribute("stroke", "#16a34a");
    }
  }

  rangeM.addEventListener("input", update);
  rangeU.addEventListener("input", update);
  rangeDt.addEventListener("input", update);
  resetBtn.addEventListener("click", () => {
    rangeM.value = 5;
    rangeU.value = 20;
    rangeDt.value = 0.25;
    update();
  });

  update();
})();

// =========================================================
// 4. Chapter 6 Simulator 3: 1D Collision Simulator
// =========================================================
(function initCollisionSimulator() {
  const rangeM1 = document.getElementById("range-col-m1");
  const rangeU1 = document.getElementById("range-col-u1");
  const rangeM2 = document.getElementById("range-col-m2");
  const rangeU2 = document.getElementById("range-col-u2");
  const valM1 = document.getElementById("val-col-m1");
  const valU1 = document.getElementById("val-col-u1");
  const valM2 = document.getElementById("val-col-m2");
  const valU2 = document.getElementById("val-col-u2");

  const modeBtns = document.querySelectorAll(".col-mode-btn");
  const presetBtns = document.querySelectorAll(".col-preset-btn");
  const playBtn = document.getElementById("btn-col-play");
  const resetBtn = document.getElementById("btn-col-reset");

  const phaseBadge = document.getElementById("col-phase-badge");
  const cart1Group = document.getElementById("col-cart1-group");
  const cart2Group = document.getElementById("col-cart2-group");
  const cart1Rect = document.getElementById("col-cart1-rect");
  const cart2Rect = document.getElementById("col-cart2-rect");
  const cart1Text = document.getElementById("col-cart1-text");
  const cart2Text = document.getElementById("col-cart2-text");
  const v1Line = document.getElementById("col-v1-line");
  const v1Label = document.getElementById("col-v1-label");
  const v2Line = document.getElementById("col-v2-line");
  const v2Label = document.getElementById("col-v2-label");

  const resVel = document.getElementById("col-res-vel");
  const resStatus = document.getElementById("col-res-status");
  const momText = document.getElementById("col-mom-text");
  const momBar = document.getElementById("col-mom-bar");
  const ekText = document.getElementById("col-ek-text");
  const ekBar = document.getElementById("col-ek-bar");

  let mode = "elastic"; // "elastic" | "inelastic"
  let playing = false;
  let collided = false;
  let lastTs = null;

  // Cart positions represent left-edge X inside SVG (track 20..620)
  const CART1_START_X = 120;
  const CART2_START_X = 410;
  let x1 = CART1_START_X;
  let x2 = CART2_START_X;
  const cartW = 76;
  const pxPerMeterPerSec = 18;

  function fmtSigned(num, decimals = 1) {
    const rounded = Math.abs(num) < 1e-6 ? 0 : num;
    const str = rounded.toFixed(decimals);
    return rounded > 0 ? `+${str}` : str;
  }

  function computePhysics() {
    const m1 = Number(rangeM1.value);
    const u1 = Number(rangeU1.value);
    const m2 = Number(rangeM2.value);
    const u2 = Number(rangeU2.value);

    const willCollide = u1 > u2;
    let v1 = u1;
    let v2 = u2;

    if (willCollide) {
      if (mode === "elastic") {
        v1 = ((m1 - m2) * u1 + 2 * m2 * u2) / (m1 + m2);
        v2 = ((m2 - m1) * u2 + 2 * m1 * u1) / (m1 + m2);
      } else {
        const vCommon = (m1 * u1 + m2 * u2) / (m1 + m2);
        v1 = vCommon;
        v2 = vCommon;
      }
    }

    const pBefore = m1 * u1 + m2 * u2;
    const pAfter = m1 * v1 + m2 * v2;
    const ekBefore = 0.5 * m1 * u1 * u1 + 0.5 * m2 * u2 * u2;
    const ekAfter = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;

    return { m1, u1, m2, u2, willCollide, v1, v2, pBefore, pAfter, ekBefore, ekAfter };
  }

  function updateArrow(lineEl, labelEl, centerX, vel, prefix) {
    const rounded = Math.abs(vel) < 1e-4 ? 0 : vel;
    labelEl.setAttribute("x", centerX.toFixed(1));
    labelEl.textContent = `${prefix} = ${fmtSigned(rounded, 1)} m/s`;

    if (rounded === 0) {
      lineEl.setAttribute("opacity", "0");
    } else {
      const sign = rounded > 0 ? 1 : -1;
      const len = Math.min(82, 24 + Math.abs(rounded) * 5.5);
      lineEl.setAttribute("opacity", "1");
      lineEl.setAttribute("x1", centerX.toFixed(1));
      lineEl.setAttribute("x2", (centerX + sign * len).toFixed(1));
    }
  }

  function renderPositions(phys) {
    // Move groups using transform relative to their base SVG rects (cart1 base x=110, cart2 base x=380)
    const dx1 = x1 - 110;
    const dx2 = x2 - 380;
    cart1Group.setAttribute("transform", `translate(${dx1.toFixed(1)}, 0)`);
    cart2Group.setAttribute("transform", `translate(${dx2.toFixed(1)}, 0)`);

    // Keep cart widths consistent at 76px for clean collision boundary
    cart1Rect.setAttribute("width", cartW);
    cart2Rect.setAttribute("width", cartW);
    cart1Text.textContent = `m₁=${phys.m1}kg`;
    cart2Text.textContent = `m₂=${phys.m2}kg`;

    const curV1 = collided ? phys.v1 : phys.u1;
    const curV2 = collided ? phys.v2 : phys.u2;
    const prefix1 = collided ? "v₁" : "u₁";
    const prefix2 = collided ? "v₂" : "u₂";

    updateArrow(v1Line, v1Label, 148, curV1, prefix1);
    updateArrow(v2Line, v2Label, 418, curV2, prefix2);

    if (!phys.willCollide) {
      phaseBadge.textContent = "สถานะ: วัตถุเคลื่อนที่ห่างออกจากกัน (u₁ ≤ u₂ จึงไม่เกิดการชน)";
      phaseBadge.setAttribute("fill", "#b45309");
    } else if (collided) {
      phaseBadge.textContent = mode === "elastic"
        ? "สถานะ: หลังชนแบบยืดหยุ่น (พลังงานจลน์รวมคงที่)"
        : "สถานะ: หลังชนติดกันไป (พลังงานจลน์ลดลง)";
      phaseBadge.setAttribute("fill", "#15803d");
    } else {
      phaseBadge.textContent = playing ? "สถานะ: กำลังเคลื่อนที่เข้าชนกัน..." : "สถานะ: พร้อมจำลอง (ก่อนชน)";
      phaseBadge.setAttribute("fill", "#1e3a8a");
    }
  }

  function updateReadout() {
    const phys = computePhysics();
    valM1.textContent = `${phys.m1} kg`;
    valU1.textContent = `${fmtSigned(phys.u1, 0)} m/s`;
    valM2.textContent = `${phys.m2} kg`;
    valU2.textContent = `${fmtSigned(phys.u2, 0)} m/s`;

    if (!phys.willCollide) {
      resVel.textContent = "ไม่เกิดการชน (u₁ ≤ u₂)";
      resVel.style.color = "#b45309";
      resStatus.textContent = "ลองปรับ u₁ ให้มากกว่า u₂ เพื่อสังเกตการชน";
    } else {
      resVel.textContent = `v₁ = ${fmtSigned(phys.v1, 2)} m/s, v₂ = ${fmtSigned(phys.v2, 2)} m/s`;
      resVel.style.color = "#1e3a8a";
      resStatus.textContent = mode === "elastic"
        ? "การชนแบบยืดหยุ่น: ทั้งโมเมนตัมและพลังงานจลน์คงที่"
        : "ชนแล้วติดกันไป: โมเมนตัมคงที่ แต่สูญเสียพลังงานจลน์มากที่สุด";
    }

    momText.textContent = `${phys.pBefore.toFixed(1)} → ${phys.pAfter.toFixed(1)} kg·m/s`;
    momBar.style.width = "100%";

    if (phys.ekBefore < 1e-6) {
      ekText.textContent = "0.0 → 0.0 J";
      ekBar.style.width = "0%";
      ekBar.className = "bar-fill bar-ek";
    } else {
      const pct = Math.round((phys.ekAfter / phys.ekBefore) * 100);
      const lost = Math.max(0, phys.ekBefore - phys.ekAfter);
      ekText.textContent = lost < 0.05
        ? `${phys.ekBefore.toFixed(1)} → ${phys.ekAfter.toFixed(1)} J (คงที่ 100%)`
        : `${phys.ekBefore.toFixed(1)} → ${phys.ekAfter.toFixed(1)} J (เหลือ ${pct}%, เสียไป ${lost.toFixed(1)} J)`;
      ekBar.style.width = `${pct}%`;
      ekBar.className = lost < 0.05 ? "bar-fill bar-ek" : "bar-fill bar-amber";
    }

    renderPositions(phys);
  }

  function resetSimulation(keepMode = true) {
    playing = false;
    collided = false;
    lastTs = null;
    x1 = CART1_START_X;
    x2 = CART2_START_X;
    playBtn.textContent = "เริ่มจำลอง";
    if (!keepMode) mode = "elastic";
    updateReadout();
  }

  function step(ts) {
    if (playing && window.ACTIVE_CHAPTER === "ch6") {
      if (lastTs !== null) {
        const dt = Math.min(0.05, (ts - lastTs) / 1000);
        const phys = computePhysics();

        if (!collided) {
          x1 += phys.u1 * pxPerMeterPerSec * dt;
          x2 += phys.u2 * pxPerMeterPerSec * dt;

          // Detect contact between Cart 1 right edge and Cart 2 left edge
          if (phys.willCollide && x1 + cartW >= x2) {
            const contactMid = (x1 + cartW + x2) / 2;
            x1 = contactMid - cartW;
            x2 = contactMid;
            collided = true;
          }
        } else {
          x1 += phys.v1 * pxPerMeterPerSec * dt;
          x2 += phys.v2 * pxPerMeterPerSec * dt;
        }

        // Stop neatly at track bumpers (24 .. 616)
        if (x1 <= 24 || x2 + cartW >= 616 || (x1 + cartW < 20) || (x2 > 620)) {
          x1 = Math.max(24, Math.min(616 - cartW * 2, x1));
          x2 = Math.max(x1 + cartW, Math.min(616 - cartW, x2));
          playing = false;
          playBtn.textContent = "เล่นอีกครั้ง";
        }

        renderPositions(phys);
      }
      lastTs = ts;
    } else {
      lastTs = ts;
    }
    requestAnimationFrame(step);
  }

  [rangeM1, rangeU1, rangeM2, rangeU2].forEach((el) => {
    el.addEventListener("input", () => resetSimulation(true));
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      modeBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      mode = btn.dataset.colMode;
      resetSimulation(true);
    });
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = btn.dataset.preset;
      if (preset === "equal-rest") {
        mode = "elastic";
        rangeM1.value = 4;
        rangeU1.value = 6;
        rangeM2.value = 4;
        rangeU2.value = 0;
      } else if (preset === "head-on") {
        mode = "elastic";
        rangeM1.value = 3;
        rangeU1.value = 6;
        rangeM2.value = 5;
        rangeU2.value = -4;
      } else if (preset === "stick") {
        mode = "inelastic";
        rangeM1.value = 2;
        rangeU1.value = 8;
        rangeM2.value = 6;
        rangeU2.value = 0;
      }
      modeBtns.forEach((b) => b.classList.toggle("active", b.dataset.colMode === mode));
      resetSimulation(true);
    });
  });

  playBtn.addEventListener("click", () => {
    if (playBtn.textContent === "เล่นอีกครั้ง") {
      resetSimulation(true);
    }
    playing = !playing;
    lastTs = null;
    playBtn.textContent = playing ? "หยุดชั่วคราว" : "เล่นต่อ";
    renderPositions(computePhysics());
  });

  resetBtn.addEventListener("click", () => resetSimulation(true));

  updateReadout();
  requestAnimationFrame(step);
})();

// =========================================================
// 5. Chapter 5 Simulator 1: Interactive Work Vector Simulator
// =========================================================
(function initWorkSimulator() {
  const rangeF = document.getElementById("range-F");
  const rangeS = document.getElementById("range-s");
  const rangeTheta = document.getElementById("range-theta");
  const valF = document.getElementById("val-F");
  const valS = document.getElementById("val-s");
  const valTheta = document.getElementById("val-theta");

  const fLine = document.getElementById("work-f-line");
  const fLabel = document.getElementById("work-f-label");
  const fxLine = document.getElementById("work-fx-line");
  const fxLabel = document.getElementById("work-fx-label");
  const arc = document.getElementById("work-arc");
  const thetaLabel = document.getElementById("work-theta-label");

  const calcText = document.getElementById("work-calc-text");
  const resultVal = document.getElementById("work-result-val");
  const signBadge = document.getElementById("work-sign-badge");
  const resetBtn = document.getElementById("btn-reset-work");

  function update() {
    const F = Number(rangeF.value);
    const s = Number(rangeS.value);
    const thetaDeg = Number(rangeTheta.value);
    const thetaRad = (thetaDeg * Math.PI) / 180;

    valF.textContent = `${F} N`;
    valS.textContent = `${s} m`;
    valTheta.textContent = `${thetaDeg}°`;

    const ox = 280;
    const oy = 95;
    const arrowLen = 70 + (F / 200) * 65;

    const fx = ox + arrowLen * Math.cos(thetaRad);
    const fy = oy - arrowLen * Math.sin(thetaRad);

    fLine.setAttribute("x2", fx.toFixed(1));
    fLine.setAttribute("y2", fy.toFixed(1));

    const labelOffsetX = Math.cos(thetaRad) >= 0 ? 8 : -58;
    const labelOffsetY = thetaDeg > 15 ? -8 : -12;
    fLabel.setAttribute("x", (fx + labelOffsetX).toFixed(1));
    fLabel.setAttribute("y", (fy + labelOffsetY).toFixed(1));

    const cosVal = Math.cos(thetaRad);
    const fxEnd = ox + arrowLen * cosVal;
    if (Math.abs(cosVal) < 0.03) {
      fxLine.setAttribute("opacity", "0");
      fxLabel.setAttribute("opacity", "0");
    } else {
      fxLine.setAttribute("opacity", "1");
      fxLabel.setAttribute("opacity", "1");
      fxLine.setAttribute("x2", fxEnd.toFixed(1));
      fxLabel.setAttribute("x", ((ox + fxEnd) / 2).toFixed(1));
    }

    if (thetaDeg === 0) {
      arc.setAttribute("d", "");
      thetaLabel.setAttribute("opacity", "0");
    } else {
      const r = 45;
      const ax = ox + r * Math.cos(thetaRad);
      const ay = oy - r * Math.sin(thetaRad);
      const largeArc = thetaDeg > 180 ? 1 : 0;
      arc.setAttribute("d", `M ${ox + r} ${oy} A ${r} ${r} 0 ${largeArc} 0 ${ax.toFixed(1)} ${ay.toFixed(1)}`);
      thetaLabel.setAttribute("opacity", "1");
      const midRad = thetaRad / 2;
      thetaLabel.setAttribute("x", (ox + (r + 14) * Math.cos(midRad)).toFixed(1));
      thetaLabel.setAttribute("y", (oy - (r + 14) * Math.sin(midRad) + 4).toFixed(1));
    }

    const W = F * s * cosVal;
    const roundedW = Math.abs(W) < 1e-6 ? 0 : Number(W.toFixed(2));
    calcText.textContent = `W = ${F} × ${s} × cos(${thetaDeg}°) = ${F} × ${s} × (${cosVal.toFixed(3)})`;
    resultVal.textContent = `${roundedW.toLocaleString("th-TH")} J`;

    if (roundedW > 0) {
      signBadge.textContent = "งานเป็นบวก (+)";
      signBadge.style.background = "#dcfce7";
      signBadge.style.color = "#15803d";
      resultVal.style.color = "#15803d";
    } else if (roundedW < 0) {
      signBadge.textContent = "งานเป็นลบ (-)";
      signBadge.style.background = "#fee2e2";
      signBadge.style.color = "#b91c1c";
      resultVal.style.color = "#b91c1c";
    } else {
      signBadge.textContent = "งานเป็นศูนย์ (0)";
      signBadge.style.background = "#fef3c7";
      signBadge.style.color = "#b45309";
      resultVal.style.color = "#b45309";
    }
  }

  rangeF.addEventListener("input", update);
  rangeS.addEventListener("input", update);
  rangeTheta.addEventListener("input", update);
  resetBtn.addEventListener("click", () => {
    rangeF.value = 50;
    rangeS.value = 10;
    rangeTheta.value = 30;
    update();
  });

  update();
})();

// =========================================================
// 6. Chapter 5 Simulator 2: Animated Pendulum Simulator
// =========================================================
(function initPendulum() {
  const rod = document.getElementById("pendulum-rod");
  const bob = document.getElementById("pendulum-bob");
  const epBar = document.getElementById("pendulum-ep-bar");
  const ekBar = document.getElementById("pendulum-ek-bar");
  const epPct = document.getElementById("pendulum-ep-pct");
  const ekPct = document.getElementById("pendulum-ek-pct");
  const toggleBtn = document.getElementById("btn-pendulum-toggle");

  const pivotX = 300;
  const pivotY = 20;
  const length = 170;
  const maxAngle = (46 * Math.PI) / 180;

  let running = true;
  let t = 0;
  let lastTs = null;

  function frame(ts) {
    if (lastTs !== null && running && window.ACTIVE_CHAPTER === "ch5") {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      t += dt * 2.1;
    }
    lastTs = ts;

    const angle = maxAngle * Math.sin(t);
    const x = pivotX + length * Math.sin(angle);
    const y = pivotY + length * Math.cos(angle);

    rod.setAttribute("x2", x.toFixed(1));
    rod.setAttribute("y2", y.toFixed(1));
    bob.setAttribute("cx", x.toFixed(1));
    bob.setAttribute("cy", y.toFixed(1));

    const maxH = 1 - Math.cos(maxAngle);
    const curH = 1 - Math.cos(angle);
    const epRatio = Math.min(1, Math.max(0, curH / maxH));
    const epPercent = Math.round(epRatio * 100);
    const ekPercent = 100 - epPercent;

    epBar.style.width = `${epPercent}%`;
    ekBar.style.width = `${ekPercent}%`;
    epPct.textContent = `${epPercent}%`;
    ekPct.textContent = `${ekPercent}%`;

    const r = Math.round(37 + (220 - 37) * epRatio);
    const g = Math.round(99 + (38 - 99) * epRatio);
    const b = Math.round(235 + (38 - 235) * epRatio);
    bob.setAttribute("fill", `rgb(${r},${g},${b})`);

    requestAnimationFrame(frame);
  }

  toggleBtn.addEventListener("click", () => {
    running = !running;
    toggleBtn.textContent = running ? "หยุดชั่วคราว" : "เล่นต่อ";
  });

  requestAnimationFrame(frame);
})();

// =========================================================
// 7. Unified Exercises Renderer (Chapter 6 & Chapter 5)
// =========================================================
(function initAllExercises() {
  const showAllBtn = document.getElementById("btn-show-all");
  const hideAllBtn = document.getElementById("btn-hide-all");
  const printBtn = document.getElementById("btn-print");

  const controllers = {};

  function createChapterExerciseController(chapterKey, dataset, listId, filterContainerSelector) {
    const listEl = document.getElementById(listId);
    const filterTabs = document.querySelectorAll(`${filterContainerSelector} .filter-tab`);
    let currentFilter = "all";
    let defaultExpanded = true;

    function render() {
      const filtered = dataset.filter((ex) => currentFilter === "all" || ex.category === currentFilter);
      listEl.innerHTML = "";

      filtered.forEach((ex) => {
        const card = document.createElement("article");
        card.className = "exercise-card";

        const stepsHtml = ex.steps.map((st, idx) => `<div class="sol-step">${idx + 1}. ${st}</div>`).join("");

        card.innerHTML = `
          <div class="exercise-top">
            <span class="ex-num">ข้อที่ ${ex.id}</span>
            <span class="ex-topic">${ex.topicLabel}</span>
          </div>
          <p class="ex-question">${ex.question}</p>
          <div class="ex-practice">
            <input type="number" step="any" placeholder="ลองใส่คำตอบ (${ex.unit})" aria-label="คำตอบบท ${chapterKey} ข้อ ${ex.id}" />
            <button class="btn btn-sm check-btn" type="button">ตรวจคำตอบ</button>
            <button class="btn btn-sm toggle-sol-btn" type="button">${defaultExpanded ? "ซ่อนเฉลย" : "ดูเฉลยละเอียด"}</button>
            <span class="check-feedback"></span>
          </div>
          <div class="solution-box ${defaultExpanded ? "" : "hidden"}">
            <div class="sol-header">
              <span>เฉลยละเอียด ข้อที่ ${ex.id}</span>
            </div>
            <div class="sol-step"><strong>สิ่งที่โจทย์กำหนด:</strong> ${ex.given}</div>
            <div class="sol-step"><strong>สูตรที่ใช้:</strong> <span class="math">${ex.formula}</span></div>
            <div class="sol-step"><strong>วิธีทำ:</strong></div>
            ${stepsHtml}
            ${ex.extraSvg || ""}
            <div class="sol-answer">คำตอบ: ${ex.finalAnswer}</div>
          </div>
        `;

        const input = card.querySelector("input");
        const checkBtn = card.querySelector(".check-btn");
        const feedback = card.querySelector(".check-feedback");
        const toggleBtn = card.querySelector(".toggle-sol-btn");
        const solBox = card.querySelector(".solution-box");

        function checkAnswer() {
          const raw = input.value.trim();
          if (raw === "") {
            feedback.textContent = "กรุณากรอกตัวเลขก่อนตรวจ";
            feedback.className = "check-feedback err";
            return;
          }
          const val = Number(raw);
          if (Math.abs(val - ex.answer) < 1e-4) {
            feedback.textContent = `ถูกต้อง! (${ex.finalAnswer})`;
            feedback.className = "check-feedback ok";
          } else {
            feedback.textContent = "ยังไม่ถูกต้อง ลองดูเฉลยด้านล่างได้เลย";
            feedback.className = "check-feedback err";
          }
        }

        checkBtn.addEventListener("click", checkAnswer);
        input.addEventListener("keydown", (e) => {
          if (e.key === "Enter") checkAnswer();
        });

        toggleBtn.addEventListener("click", () => {
          const isHidden = solBox.classList.toggle("hidden");
          toggleBtn.textContent = isHidden ? "ดูเฉลยละเอียด" : "ซ่อนเฉลย";
        });

        listEl.appendChild(card);
      });
    }

    filterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        filterTabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        currentFilter = tab.dataset.filter;
        render();
      });
    });

    render();

    return {
      setExpanded(expand) {
        defaultExpanded = expand;
        listEl.querySelectorAll(".solution-box").forEach((b) => b.classList.toggle("hidden", !expand));
        listEl.querySelectorAll(".toggle-sol-btn").forEach((btn) => {
          btn.textContent = expand ? "ซ่อนเฉลย" : "ดูเฉลยละเอียด";
        });
      }
    };
  }

  controllers.ch4 = createChapterExerciseController("ch4", EXERCISES_CH4, "exercise-list-ch4", '[data-chapter-filter="ch4"]');
  controllers.ch5 = createChapterExerciseController("ch5", EXERCISES_CH5, "exercise-list-ch5", '[data-chapter-filter="ch5"]');
  controllers.ch6 = createChapterExerciseController("ch6", EXERCISES_CH6, "exercise-list-ch6", '[data-chapter-filter="ch6"]');
  controllers.ch7 = createChapterExerciseController("ch7", EXERCISES_CH7, "exercise-list-ch7", '[data-chapter-filter="ch7"]');

  showAllBtn.addEventListener("click", () => {
    const activeCtrl = controllers[window.ACTIVE_CHAPTER];
    if (activeCtrl) activeCtrl.setExpanded(true);
  });

  hideAllBtn.addEventListener("click", () => {
    const activeCtrl = controllers[window.ACTIVE_CHAPTER];
    if (activeCtrl) activeCtrl.setExpanded(false);
  });

  printBtn.addEventListener("click", () => {
    window.print();
  });
})();

// =========================================================
// 8. Chapter 7 Simulator 1: Projectile Motion Animation
// =========================================================
(function initProjectileSimulator() {
  const rangeU = document.getElementById("range-proj-u");
  const rangeTheta = document.getElementById("range-proj-theta");
  const rangeH = document.getElementById("range-proj-h");
  const valU = document.getElementById("val-proj-u");
  const valTheta = document.getElementById("val-proj-theta");
  const valH = document.getElementById("val-proj-h");

  const cliff = document.getElementById("proj-cliff");
  const pathEl = document.getElementById("proj-path");
  const peakDot = document.getElementById("proj-peak-dot");
  const peakLabel = document.getElementById("proj-peak-label");
  const vxLine = document.getElementById("proj-vx-line");
  const vyLine = document.getElementById("proj-vy-line");
  const ball = document.getElementById("proj-ball");
  const svgInfo = document.getElementById("proj-svg-info");

  const resT = document.getElementById("proj-res-t");
  const resH = document.getElementById("proj-res-h");
  const resR = document.getElementById("proj-res-r");
  const playBtn = document.getElementById("btn-proj-play");
  const resetBtn = document.getElementById("btn-proj-reset");
  const presetBtns = document.querySelectorAll(".proj-preset-btn");

  const g = 10;
  const originX = 65;
  const groundY = 210;
  const plotW = 530;
  const plotH = 165;

  let playing = false;
  let simTime = 0;
  let lastTs = null;

  function computeParams() {
    const u = Number(rangeU.value);
    const thetaDeg = Number(rangeTheta.value);
    const h0 = Number(rangeH.value);
    const thetaRad = (thetaDeg * Math.PI) / 180;
    const ux = u * Math.cos(thetaRad);
    const uy = u * Math.sin(thetaRad);

    const T = (uy + Math.sqrt(uy * uy + 2 * g * h0)) / g;
    const tPeak = uy > 0 ? uy / g : 0;
    const hMax = h0 + (uy * uy) / (2 * g);
    const R = ux * T;

    // Unified scale factor so trajectory fits comfortably inside SVG
    const maxRangeRef = Math.max(20, R * 1.05);
    const maxHeightRef = Math.max(12, hMax * 1.12);
    const scale = Math.min(plotW / maxRangeRef, plotH / maxHeightRef);

    return { u, thetaDeg, h0, ux, uy, T, tPeak, hMax, R, scale };
  }

  function toSvg(x, y, scale) {
    return {
      sx: originX + x * scale,
      sy: groundY - y * scale
    };
  }

  function drawStaticPath(p) {
    const cliffTop = groundY - p.h0 * p.scale;
    cliff.setAttribute("y", cliffTop.toFixed(1));
    cliff.setAttribute("height", Math.max(0, groundY - cliffTop).toFixed(1));

    const steps = 48;
    const pts = [];
    if (p.T <= 1e-6) {
      pts.push(`M ${originX} ${groundY}`);
    } else {
      for (let i = 0; i <= steps; i++) {
        const ti = (p.T * i) / steps;
        const xi = p.ux * ti;
        const yi = Math.max(0, p.h0 + p.uy * ti - 0.5 * g * ti * ti);
        const pt = toSvg(xi, yi, p.scale);
        pts.push(`${i === 0 ? "M" : "L"} ${pt.sx.toFixed(1)} ${pt.sy.toFixed(1)}`);
      }
    }
    pathEl.setAttribute("d", pts.join(" "));

    if (p.uy > 0.1) {
      const peakPt = toSvg(p.ux * p.tPeak, p.hMax, p.scale);
      peakDot.setAttribute("cx", peakPt.sx.toFixed(1));
      peakDot.setAttribute("cy", peakPt.sy.toFixed(1));
      peakDot.setAttribute("opacity", "1");
      peakLabel.setAttribute("x", peakPt.sx.toFixed(1));
      peakLabel.setAttribute("y", (peakPt.sy - 10).toFixed(1));
      peakLabel.setAttribute("opacity", "1");
    } else {
      peakDot.setAttribute("opacity", "0");
      peakLabel.setAttribute("opacity", "0");
    }
  }

  function renderAtTime(p, t) {
    const tc = Math.min(p.T, Math.max(0, t));
    const x = p.ux * tc;
    const y = Math.max(0, p.h0 + p.uy * tc - 0.5 * g * tc * tc);
    const vx = p.ux;
    const vy = p.uy - g * tc;

    const pt = toSvg(x, y, p.scale);
    ball.setAttribute("cx", pt.sx.toFixed(1));
    ball.setAttribute("cy", pt.sy.toFixed(1));

    const vScale = 1.4;
    vxLine.setAttribute("x1", pt.sx.toFixed(1));
    vxLine.setAttribute("y1", pt.sy.toFixed(1));
    vxLine.setAttribute("x2", (pt.sx + vx * vScale).toFixed(1));
    vxLine.setAttribute("y2", pt.sy.toFixed(1));
    vxLine.setAttribute("opacity", Math.abs(vx) > 0.5 ? "1" : "0");

    vyLine.setAttribute("x1", pt.sx.toFixed(1));
    vyLine.setAttribute("y1", pt.sy.toFixed(1));
    vyLine.setAttribute("x2", pt.sx.toFixed(1));
    vyLine.setAttribute("y2", (pt.sy - vy * vScale).toFixed(1));
    vyLine.setAttribute("opacity", Math.abs(vy) > 0.8 ? "1" : "0");

    const vySign = vy >= 0 ? "+" : "";
    svgInfo.textContent = `t = ${tc.toFixed(2)} s | vₓ = ${vx.toFixed(1)} m/s, vᵧ = ${vySign}${vy.toFixed(1)} m/s`;
  }

  function refreshAll() {
    const p = computeParams();
    valU.textContent = `${p.u} m/s`;
    valTheta.textContent = `${p.thetaDeg}°`;
    valH.textContent = `${p.h0} m`;

    resT.textContent = `${p.T.toFixed(2)} s`;
    resH.textContent = `${p.hMax.toFixed(1)} m`;
    resR.textContent = `${p.R.toFixed(1)} m`;

    drawStaticPath(p);
    renderAtTime(p, simTime);
  }

  function step(ts) {
    if (playing && window.ACTIVE_CHAPTER === "ch7") {
      if (lastTs !== null) {
        const dt = Math.min(0.05, (ts - lastTs) / 1000);
        const p = computeParams();
        simTime += dt;
        if (simTime >= p.T) {
          simTime = p.T;
          playing = false;
          playBtn.textContent = "ยิงอีกครั้ง";
        }
        renderAtTime(p, simTime);
      }
      lastTs = ts;
    } else {
      lastTs = ts;
    }
    requestAnimationFrame(step);
  }

  [rangeU, rangeTheta, rangeH].forEach((el) => {
    el.addEventListener("input", () => {
      playing = false;
      simTime = 0;
      lastTs = null;
      playBtn.textContent = "ยิง / เล่น";
      refreshAll();
    });
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      presetBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const pr = btn.dataset.projPreset;
      if (pr === "max-range") {
        rangeU.value = 25;
        rangeTheta.value = 45;
        rangeH.value = 0;
      } else if (pr === "low-angle") {
        rangeU.value = 25;
        rangeTheta.value = 30;
        rangeH.value = 0;
      } else if (pr === "cliff") {
        rangeU.value = 20;
        rangeTheta.value = 0;
        rangeH.value = 30;
      }
      playing = false;
      simTime = 0;
      lastTs = null;
      playBtn.textContent = "ยิง / เล่น";
      refreshAll();
    });
  });

  playBtn.addEventListener("click", () => {
    const p = computeParams();
    if (p.T <= 1e-6) return;
    if (simTime >= p.T || playBtn.textContent === "ยิงอีกครั้ง") {
      simTime = 0;
    }
    playing = !playing;
    lastTs = null;
    playBtn.textContent = playing ? "หยุดชั่วคราว" : "เล่นต่อ";
  });

  resetBtn.addEventListener("click", () => {
    playing = false;
    simTime = 0;
    lastTs = null;
    playBtn.textContent = "ยิง / เล่น";
    refreshAll();
  });

  refreshAll();
  requestAnimationFrame(step);
})();

// =========================================================
// 9. Chapter 7 Simulator 2: Uniform Circular Motion
// =========================================================
(function initCircularMotionSimulator() {
  const rangeM = document.getElementById("range-circ-m");
  const rangeV = document.getElementById("range-circ-v");
  const rangeR = document.getElementById("range-circ-r");
  const valM = document.getElementById("val-circ-m");
  const valV = document.getElementById("val-circ-v");
  const valR = document.getElementById("val-circ-r");

  const orbit = document.getElementById("circ-orbit");
  const radLine = document.getElementById("circ-rad-line");
  const fcLine = document.getElementById("circ-fc-line");
  const vLine = document.getElementById("circ-v-line");
  const ball = document.getElementById("circ-ball");
  const vLabel = document.getElementById("circ-v-label");
  const fcLabel = document.getElementById("circ-fc-label");

  const resOmega = document.getElementById("circ-res-omega");
  const resT = document.getElementById("circ-res-T");
  const resAc = document.getElementById("circ-res-ac");
  const resFc = document.getElementById("circ-res-fc");
  const toggleBtn = document.getElementById("btn-circ-toggle");
  const resetBtn = document.getElementById("btn-circ-reset");

  const cx = 320;
  const cy = 122;
  let running = true;
  let phi = 0;
  let lastTs = null;

  function updateReadout() {
    const m = Number(rangeM.value);
    const v = Number(rangeV.value);
    const r = Number(rangeR.value);

    const omega = v / r;
    const T = (2 * Math.PI * r) / v;
    const ac = (v * v) / r;
    const fc = m * ac;

    valM.textContent = `${m} kg`;
    valV.textContent = `${v} m/s`;
    valR.textContent = `${r} m`;

    resOmega.textContent = `${omega.toFixed(2)} rad/s`;
    resT.textContent = `${T.toFixed(2)} s`;
    resAc.textContent = `${ac.toFixed(1)} m/s²`;
    resFc.textContent = `${fc.toFixed(1)} N`;

    const rPx = 38 + ((r - 1) / 9) * 52;
    orbit.setAttribute("r", rPx.toFixed(1));
    return { m, v, r, omega, fc, rPx };
  }

  function frame(ts) {
    const st = updateReadout();
    if (lastTs !== null && running && window.ACTIVE_CHAPTER === "ch7") {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      // Visual angular speed capped neatly for smooth viewing
      phi -= Math.min(4.5, st.omega) * dt;
    }
    lastTs = ts;

    const bx = cx + st.rPx * Math.cos(phi);
    const by = cy + st.rPx * Math.sin(phi);
    ball.setAttribute("cx", bx.toFixed(1));
    ball.setAttribute("cy", by.toFixed(1));
    radLine.setAttribute("x2", bx.toFixed(1));
    radLine.setAttribute("y2", by.toFixed(1));

    // Inward unit vector (-cos(phi), -sin(phi))
    const fcLen = Math.min(st.rPx - 8, Math.max(22, 18 + (st.fc / 200) * 44));
    const fcx = bx - fcLen * Math.cos(phi);
    const fcy = by - fcLen * Math.sin(phi);
    fcLine.setAttribute("x1", bx.toFixed(1));
    fcLine.setAttribute("y1", by.toFixed(1));
    fcLine.setAttribute("x2", fcx.toFixed(1));
    fcLine.setAttribute("y2", fcy.toFixed(1));

    // Counterclockwise tangent unit vector (sin(phi), -cos(phi))
    const vLen = Math.min(72, 24 + (st.v / 20) * 44);
    const vx = bx + vLen * Math.sin(phi);
    const vy = by - vLen * Math.cos(phi);
    vLine.setAttribute("x1", bx.toFixed(1));
    vLine.setAttribute("y1", by.toFixed(1));
    vLine.setAttribute("x2", vx.toFixed(1));
    vLine.setAttribute("y2", vy.toFixed(1));

    vLabel.setAttribute("x", (vx + 8 * Math.sin(phi)).toFixed(1));
    vLabel.setAttribute("y", (vy - 8 * Math.cos(phi) + 4).toFixed(1));
    fcLabel.setAttribute("x", (fcx - 12 * Math.cos(phi)).toFixed(1));
    fcLabel.setAttribute("y", (fcy - 12 * Math.sin(phi) + 4).toFixed(1));

    requestAnimationFrame(frame);
  }

  toggleBtn.addEventListener("click", () => {
    running = !running;
    toggleBtn.textContent = running ? "หยุดชั่วคราว" : "เล่นต่อ";
  });

  resetBtn.addEventListener("click", () => {
    rangeM.value = 2;
    rangeV.value = 8;
    rangeR.value = 4;
    updateReadout();
  });

  requestAnimationFrame(frame);
})();

// =========================================================
// 10. Chapter 7 Simulator 3: Road Curve Safety Tester
// =========================================================
(function initRoadCurveSimulator() {
  const rangeV = document.getElementById("range-curve-v");
  const rangeR = document.getElementById("range-curve-r");
  const rangeMu = document.getElementById("range-curve-mu");
  const valV = document.getElementById("val-curve-v");
  const valR = document.getElementById("val-curve-r");
  const valMu = document.getElementById("val-curve-mu");

  const fcLine = document.getElementById("curve-fc-line");
  const car = document.getElementById("curve-car");
  const carLabel = document.getElementById("curve-car-label");
  const svgStatus = document.getElementById("curve-svg-status");

  const resVmax = document.getElementById("curve-res-vmax");
  const resBadge = document.getElementById("curve-res-badge");
  const gripPct = document.getElementById("curve-grip-pct");
  const gripBar = document.getElementById("curve-grip-bar");
  const resetBtn = document.getElementById("btn-curve-reset");
  const presetBtns = document.querySelectorAll(".curve-preset-btn");

  const g = 10;

  function update() {
    const v = Number(rangeV.value);
    const r = Number(rangeR.value);
    const mu = Number(rangeMu.value);

    valV.textContent = `${v} m/s`;
    valR.textContent = `${r} m`;
    valMu.textContent = mu.toFixed(1);

    const vMax = Math.sqrt(mu * g * r);
    const acReq = (v * v) / r;
    const acMax = mu * g;
    const ratioPct = Math.round((acReq / acMax) * 100);

    resVmax.textContent = `${vMax.toFixed(1)} m/s`;
    carLabel.textContent = `${v} m/s`;

    const clampedBar = Math.min(100, ratioPct);
    gripBar.style.width = `${clampedBar}%`;
    gripPct.textContent = `${ratioPct}%`;

    if (ratioPct > 100) {
      car.setAttribute("fill", "#dc2626");
      car.setAttribute("y", "35");
      carLabel.setAttribute("y", "53");
      fcLine.setAttribute("stroke", "#dc2626");
      svgStatus.textContent = "อันตราย! เร็วเกินขีดจำกัด (v > v_max) รถไถลหลุดโค้งออกด้านนอก";
      svgStatus.setAttribute("fill", "#b91c1c");
      resBadge.textContent = `หลุดโค้ง! (ใช้แรง ${ratioPct}% > 100%)`;
      resBadge.style.background = "#fee2e2";
      resBadge.style.color = "#b91c1c";
      gripBar.className = "bar-fill bar-ep";
    } else if (ratioPct >= 75) {
      car.setAttribute("fill", "#d97706");
      car.setAttribute("y", "49");
      carLabel.setAttribute("y", "67");
      fcLine.setAttribute("stroke", "#d97706");
      svgStatus.textContent = "ใกล้ขีดจำกัด! แรงเสียดทานใกล้เต็มพิกัด ควรชะลอความเร็ว";
      svgStatus.setAttribute("fill", "#b45309");
      resBadge.textContent = `เฝ้าระวัง (ใช้แรงยึดเกาะ ${ratioPct}%)`;
      resBadge.style.background = "#fef3c7";
      resBadge.style.color = "#b45309";
      gripBar.className = "bar-fill bar-amber";
    } else {
      car.setAttribute("fill", "#2563eb");
      car.setAttribute("y", "49");
      carLabel.setAttribute("y", "67");
      fcLine.setAttribute("stroke", "#16a34a");
      svgStatus.textContent = "เข้าโค้งได้อย่างปลอดภัย (แรงเสียดทานเพียงพอ)";
      svgStatus.setAttribute("fill", "#15803d");
      resBadge.textContent = `ปลอดภัย (ใช้แรงยึดเกาะ ${ratioPct}%)`;
      resBadge.style.background = "#dcfce7";
      resBadge.style.color = "#15803d";
      gripBar.className = "bar-fill bar-green";
    }
  }

  [rangeV, rangeR, rangeMu].forEach((el) => el.addEventListener("input", update));

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      presetBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      rangeMu.value = btn.dataset.curveMu;
      update();
    });
  });

  resetBtn.addEventListener("click", () => {
    rangeV.value = 20;
    rangeR.value = 80;
    rangeMu.value = 0.8;
    presetBtns.forEach((b) => b.classList.toggle("active", b.dataset.curveMu === "0.8"));
    update();
  });

  update();
})();

// =========================================================
// 11. Floating Quick-Jump Pop-up Bar
// =========================================================
(function initQuickJumpPopup() {
  const widget = document.getElementById("quick-jump-widget");
  const popup = document.getElementById("quick-jump-popup");
  const toggleBtn = document.getElementById("btn-quick-jump-toggle");
  const closeBtn = document.getElementById("btn-quick-jump-close");
  const searchInput = document.getElementById("quick-jump-search");
  const listEl = document.getElementById("quick-jump-list");
  const topBtn = document.getElementById("btn-quick-jump-top");
  const scopeTabs = document.querySelectorAll(".qj-tab");

  if (!widget || !popup || !toggleBtn || !listEl) return;

  const CH_SHORT = { ch4: "บท 4", ch5: "บท 5", ch6: "บท 6", ch7: "บท 7" };
  let activeScope = "current";

  function getAllTopics() {
    const all = [];
    ["ch4", "ch5", "ch6", "ch7"].forEach((chKey) => {
      const meta = CHAPTER_META[chKey];
      if (!meta) return;
      meta.nav.forEach((item) => {
        all.push({
          chapter: chKey,
          chapterTitle: meta.shortBtnLabel,
          targetId: item.href.replace(/^#/, ""),
          label: item.label
        });
      });
    });
    return all;
  }

  function renderList() {
    const query = searchInput.value.trim().toLowerCase();
    const allTopics = getAllTopics();

    const filtered = allTopics.filter((item) => {
      if (query) {
        return (
          item.label.toLowerCase().includes(query) ||
          item.chapterTitle.toLowerCase().includes(query)
        );
      }
      const targetCh = activeScope === "current" ? window.ACTIVE_CHAPTER : activeScope;
      return item.chapter === targetCh;
    });

    if (filtered.length === 0) {
      listEl.innerHTML = "";
      const emptyEl = document.createElement("div");
      emptyEl.className = "qj-empty";
      emptyEl.textContent = `ไม่พบหัวข้อที่ตรงกับ "${searchInput.value.trim()}"`;
      listEl.appendChild(emptyEl);
      return;
    }

    const showBadge = Boolean(query) || (activeScope !== "current" && activeScope !== window.ACTIVE_CHAPTER);
    listEl.innerHTML = filtered
      .map(
        (item) => `
          <button class="qj-item" type="button" data-qj-ch="${item.chapter}" data-qj-target="${item.targetId}">
            <span class="qj-item-main">
              ${showBadge ? `<span class="qj-ch-badge">${CH_SHORT[item.chapter]}</span>` : ""}
              <span class="qj-item-label">${item.label}</span>
            </span>
            <span class="qj-item-arrow">&rarr;</span>
          </button>
        `
      )
      .join("");

    listEl.querySelectorAll(".qj-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ch = btn.dataset.qjCh;
        const targetId = btn.dataset.qjTarget;
        closePopup();

        if (ch === window.ACTIVE_CHAPTER) {
          const targetEl = document.getElementById(targetId);
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
            highlightTargetSection(targetId);
          }
          const navEl = document.getElementById("sidebar-nav");
          if (navEl) {
            navEl.querySelectorAll("a").forEach((a) => {
              a.classList.toggle("active", a.getAttribute("href") === `#${targetId}`);
            });
          }
          try {
            const url = new URL(window.location.href);
            url.searchParams.set("chapter", ch);
            url.hash = targetId;
            window.history.replaceState({}, "", url.toString());
          } catch (err) {
            // Ignore replaceState restriction
          }
        } else {
          setActiveChapter(ch, { targetId });
        }
      });
    });
  }

  function openPopup() {
    popup.classList.remove("hidden");
    toggleBtn.setAttribute("aria-expanded", "true");
    renderList();
    requestAnimationFrame(() => searchInput.focus());
  }

  function closePopup() {
    popup.classList.add("hidden");
    toggleBtn.setAttribute("aria-expanded", "false");
  }

  window.refreshQuickJump = function () {
    if (!popup.classList.contains("hidden")) {
      renderList();
    }
  };

  toggleBtn.addEventListener("click", () => {
    if (popup.classList.contains("hidden")) {
      openPopup();
    } else {
      closePopup();
    }
  });

  closeBtn.addEventListener("click", closePopup);

  searchInput.addEventListener("input", renderList);

  scopeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      scopeTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      activeScope = tab.dataset.qjScope;
      searchInput.value = "";
      renderList();
    });
  });

  topBtn.addEventListener("click", () => {
    closePopup();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.addEventListener("click", (e) => {
    if (!popup.classList.contains("hidden") && !widget.contains(e.target)) {
      closePopup();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !popup.classList.contains("hidden")) {
      closePopup();
    }
  });
})();
