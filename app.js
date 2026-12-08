// PhysSheet Studio — Unified Multi-Chapter Controller (บทที่ 4–7 สสวท.), Quick-Jump Popup & Local PDF Export
window.ACTIVE_CHAPTER = "ch4";

(function () {
  const CHAPTER_META = {
    ch4: {
      id: "ch4",
      number: 4,
      shortName: "บทที่ 4: สมดุลกล",
      pageTitle: "PhysSheet Studio — ฟิสิกส์ ม.4 บทที่ 4 สมดุลกล (สสวท.)",
      brandSub: "ฟิสิกส์ ม.4 • บทที่ 4 สมดุลกล",
      pdfFilenamePrefix: "ฟิสิกส์_ม4_บทที่4_สมดุลกล",
      listId: "exercise-list-ch4",
      filterSelector: '[data-chapter-filter="ch4"]',
      multiStepIds: new Set([11, 13, 18, 19]),
      defaults: {
        docTitle: "เอกสารประกอบการเรียนวิชาฟิสิกส์",
        docOrg: "หลักสูตร สสวท. (ฉบับปรับปรุง พ.ศ. 2560) • เรียงตามลำดับหัวข้อ",
        docSub: "ชั้นมัธยมศึกษาปีที่ 4 เล่ม 2 | บทที่ 4 เรื่อง สมดุลกล"
      },
      topics: [
        { id: "4.1", code: "4.1", shortTitle: "สมดุลกล", subtitle: "สมดุลสถิต สมดุลจลน์ และ 2 เงื่อนไข", domId: "sec4-intro" },
        { id: "4.2", code: "4.2", shortTitle: "ศูนย์กลางมวลและศูนย์ถ่วง", subtitle: "C.M. และ C.G. ของระบบ", domId: "sec4-cm-cg" },
        { id: "4.3", code: "4.3", shortTitle: "สมดุลต่อการเลื่อนที่", subtitle: "แยกแกน X, Y และทฤษฎีของลามี", domId: "sec4-trans" },
        { id: "4.4", code: "4.4", shortTitle: "สมดุลต่อการหมุนและแรงคู่ควบ", subtitle: "โมเมนต์ M = Fℓ และ M_c = Fd", domId: "sec4-rot" },
        { id: "4.5", code: "4.5", shortTitle: "เสถียรภาพของวัตถุ", subtitle: "เสถียร ไม่เสถียร สะเทิน และมุมวิกฤต", domId: "sec4-stability" },
        { id: "4.ex", code: "โจทย์", shortTitle: "แบบฝึกหัดท้ายบทที่ 4", subtitle: "โจทย์คำนวณ 20 ข้อ + เฉลยละเอียด", domId: "sec4-exercises", isExercise: true }
      ]
    },
    ch5: {
      id: "ch5",
      number: 5,
      shortName: "บทที่ 5: งานและพลังงาน",
      pageTitle: "PhysSheet Studio — ฟิสิกส์ ม.4 บทที่ 5 งานและพลังงาน (สสวท.)",
      brandSub: "ฟิสิกส์ ม.4 • บทที่ 5 งานและพลังงาน",
      pdfFilenamePrefix: "ฟิสิกส์_ม4_บทที่5_งานและพลังงาน",
      listId: "exercise-list-ch5",
      filterSelector: '[data-chapter-filter="ch5"]',
      multiStepIds: new Set([16, 17, 19, 20]),
      defaults: {
        docTitle: "เอกสารประกอบการเรียนวิชาฟิสิกส์",
        docOrg: "หลักสูตร สสวท. (ฉบับปรับปรุง พ.ศ. 2560) • เรียงตามลำดับหัวข้อ",
        docSub: "ชั้นมัธยมศึกษาปีที่ 4 เล่ม 2 | บทที่ 5 เรื่อง งานและพลังงาน"
      },
      topics: [
        { id: "5.1", code: "5.1", shortTitle: "งาน (Work: W)", subtitle: "W = Fs cos θ และเงื่อนไขบวก/ศูนย์/ลบ", domId: "sec5-work" },
        { id: "5.2", code: "5.2", shortTitle: "กำลัง (Power: P)", subtitle: "P = W/t และ P = Fv", domId: "sec5-power" },
        { id: "5.3", code: "5.3", shortTitle: "พลังงานกล", subtitle: "พลังงานจลน์ ศักย์โน้มถ่วง ศักย์ยืดหยุ่น", domId: "sec5-energy" },
        { id: "5.4", code: "5.4", shortTitle: "กฎการอนุรักษ์พลังงานกล", subtitle: "E_เริ่มต้น = E_สุดท้าย และการแกว่งลูกตุ้ม", domId: "sec5-conservation" },
        { id: "5.5", code: "5.5", shortTitle: "ทฤษฎีบทงานและพลังงานจลน์", subtitle: "W_net = ΔE_k", domId: "sec5-theorem" },
        { id: "5.ex", code: "โจทย์", shortTitle: "แบบฝึกหัดท้ายบทที่ 5", subtitle: "โจทย์คำนวณ 20 ข้อ + เฉลยละเอียด", domId: "sec5-exercises", isExercise: true }
      ]
    },
    ch6: {
      id: "ch6",
      number: 6,
      shortName: "บทที่ 6: โมเมนตัมและการชน",
      pageTitle: "PhysSheet Studio — ฟิสิกส์ ม.4 บทที่ 6 โมเมนตัมและการชน (สสวท.)",
      brandSub: "ฟิสิกส์ ม.4 • บทที่ 6 โมเมนตัมและการชน",
      pdfFilenamePrefix: "ฟิสิกส์_ม4_บทที่6_โมเมนตัมและการชน",
      listId: "exercise-list-ch6",
      filterSelector: '[data-chapter-filter="ch6"]',
      multiStepIds: new Set([11, 13, 17, 18, 19, 20]),
      defaults: {
        docTitle: "เอกสารประกอบการเรียนวิชาฟิสิกส์",
        docOrg: "หลักสูตร สสวท. (ฉบับปรับปรุง พ.ศ. 2560) • เรียงตามลำดับหัวข้อ",
        docSub: "ชั้นมัธยมศึกษาปีที่ 4 เล่ม 2 | บทที่ 6 เรื่อง โมเมนตัมและการชน"
      },
      topics: [
        { id: "6.1", code: "6.1", shortTitle: "โมเมนตัม (p = mv)", subtitle: "ปริมาณเวกเตอร์และทิศทาง 1 มิติ", domId: "sec6-momentum" },
        { id: "6.2", code: "6.2", shortTitle: "แรงและการเปลี่ยนโมเมนตัม", subtitle: "ΣF = Δp / Δt", domId: "sec6-force" },
        { id: "6.3", code: "6.3", shortTitle: "การดลและแรงดล", subtitle: "พื้นที่ใต้กราฟ F-t และการลดแรงกระแทก", domId: "sec6-impulse" },
        { id: "6.4", code: "6.4", shortTitle: "กฎการอนุรักษ์โมเมนตัม", subtitle: "m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂", domId: "sec6-conservation" },
        { id: "6.5", code: "6.5", shortTitle: "การชนและการดีดตัวแยกจากกัน", subtitle: "ยืดหยุ่น ไม่ยืดหยุ่น ดีดตัว และ 2 มิติ", domId: "sec6-collisions" },
        { id: "6.ex", code: "โจทย์", shortTitle: "แบบฝึกหัดท้ายบทที่ 6", subtitle: "โจทย์คำนวณ 20 ข้อ + เฉลยละเอียด", domId: "sec6-exercises", isExercise: true }
      ]
    },
    ch7: {
      id: "ch7",
      number: 7,
      shortName: "บทที่ 7: การเคลื่อนที่แนวโค้ง",
      pageTitle: "PhysSheet Studio — ฟิสิกส์ ม.4 บทที่ 7 การเคลื่อนที่แนวโค้ง (สสวท.)",
      brandSub: "ฟิสิกส์ ม.4 • บทที่ 7 การเคลื่อนที่แนวโค้ง",
      pdfFilenamePrefix: "ฟิสิกส์_ม4_บทที่7_การเคลื่อนที่แนวโค้ง",
      listId: "exercise-list-ch7",
      filterSelector: '[data-chapter-filter="ch7"]',
      multiStepIds: new Set([6, 8, 16, 18, 19, 20]),
      defaults: {
        docTitle: "เอกสารประกอบการเรียนวิชาฟิสิกส์",
        docOrg: "หลักสูตร สสวท. (ฉบับปรับปรุง พ.ศ. 2560) • เรียงตามลำดับหัวข้อ",
        docSub: "ชั้นมัธยมศึกษาปีที่ 4 เล่ม 2 | บทที่ 7 เรื่อง การเคลื่อนที่แนวโค้ง"
      },
      topics: [
        { id: "7.1", code: "7.1", shortTitle: "การเคลื่อนที่แบบโพรเจกไทล์", subtitle: "ความเป็นอิสระแกน X, Y และวิถีพาราโบลา", domId: "sec7-projectile" },
        { id: "7.2", code: "7.2", shortTitle: "การเคลื่อนที่แบบวงกลมสม่ำเสมอ", subtitle: "v, ω, T, f, a_c และแรงสู่ศูนย์กลาง F_c", domId: "sec7-circular-basic" },
        { id: "7.3", code: "7.3", shortTitle: "ถนนโค้งและลูกตุ้มกรวย", subtitle: "โค้งราบ โค้งยกเอียง และแรงตึงมุม θ", domId: "sec7-circular-app" },
        { id: "7.4", code: "7.4", shortTitle: "วงกลมแนวดิ่งและดาวเทียม", subtitle: "v_min ที่จุดสูงสุด และกฎเคปเลอร์ T² ∝ r³", domId: "sec7-vertical-orbit" },
        { id: "7.ex", code: "โจทย์", shortTitle: "แบบฝึกหัดท้ายบทที่ 7", subtitle: "โจทย์คำนวณ 20 ข้อ + เฉลยละเอียด", domId: "sec7-exercises", isExercise: true }
      ]
    }
  };

  const SET_META = {
    set1: {
      label: "ชุดที่ 1",
      badge: "ชุดที่ 1: พื้นฐาน สสวท.",
      hint: "ชุดพื้นฐาน สสวท. 20 ข้อ พร้อมสื่อกราฟและเฉลยละเอียดทุกข้อ",
      fileTag: "ชุดที่1_พื้นฐาน"
    },
    set2: {
      label: "ชุดที่ 2",
      badge: "ชุดที่ 2: ฝึกเสริมทักษะ",
      hint: "ชุดฝึกเสริมทักษะ 20 ข้อ ตัวเลขและสถานการณ์ใหม่เพื่อฝึกความคล่องแคล่ว",
      fileTag: "ชุดที่2_เสริมทักษะ"
    },
    set3: {
      label: "ชุดที่ 3",
      badge: "ชุดที่ 3: ติวสอบประยุกต์",
      hint: "ชุดติวสอบประยุกต์ 20 ข้อ โจทย์หลายขั้นตอนแนวข้อสอบ ม.4 / A-Level",
      fileTag: "ชุดที่3_ติวสอบ"
    }
  };

  function getChapterDatasets() {
    return {
      ch4: {
        set1: typeof EXERCISES_CH4 !== "undefined" ? EXERCISES_CH4 : [],
        set2: typeof EXERCISES_CH4_SET2 !== "undefined" ? EXERCISES_CH4_SET2 : [],
        set3: typeof EXERCISES_CH4_SET3 !== "undefined" ? EXERCISES_CH4_SET3 : []
      },
      ch5: {
        set1: typeof EXERCISES_CH5 !== "undefined" ? EXERCISES_CH5 : [],
        set2: typeof EXERCISES_CH5_SET2 !== "undefined" ? EXERCISES_CH5_SET2 : [],
        set3: typeof EXERCISES_CH5_SET3 !== "undefined" ? EXERCISES_CH5_SET3 : []
      },
      ch6: {
        set1: typeof EXERCISES_CH6 !== "undefined" ? EXERCISES_CH6 : [],
        set2: typeof EXERCISES_CH6_SET2 !== "undefined" ? EXERCISES_CH6_SET2 : [],
        set3: typeof EXERCISES_CH6_SET3 !== "undefined" ? EXERCISES_CH6_SET3 : []
      },
      ch7: {
        set1: typeof EXERCISES_CH7 !== "undefined" ? EXERCISES_CH7 : [],
        set2: typeof EXERCISES_CH7_SET2 !== "undefined" ? EXERCISES_CH7_SET2 : [],
        set3: typeof EXERCISES_CH7_SET3 !== "undefined" ? EXERCISES_CH7_SET3 : []
      }
    };
  }

  function createChapterState(chId) {
    const meta = CHAPTER_META[chId];
    return {
      activeSet: "set1",
      selectedTopics: meta.topics.map((t) => t.id),
      showNotes: true,
      showSims: true,
      showProblems: true,
      showLines: true,
      showSolutions: false,
      pageBreakTopics: false,
      showStudentBar: true,
      activeFilter: "all",
      docTitle: meta.defaults.docTitle,
      docOrg: meta.defaults.docOrg,
      docSub: meta.defaults.docSub
    };
  }

  const chapterStates = {
    ch4: createChapterState("ch4"),
    ch5: createChapterState("ch5"),
    ch6: createChapterState("ch6"),
    ch7: createChapterState("ch7")
  };

  let activeChapter = "ch4";
  let printMode = false;
  let serverPdfAvailable = false;
  let quickJumpOpen = false;
  let quickJumpViewChapter = "ch4";
  let activeScrollSectionId = "4.1";
  let scrollSpyObserver = null;
  let jumpHighlightTimer = null;

  function getState(chId = activeChapter) {
    return chapterStates[chId] || chapterStates.ch4;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadStateFromQuery() {
    try {
      const params = new URLSearchParams(window.location.search);
      const req = params.get("chapter");
      if (req && CHAPTER_META[req]) {
        activeChapter = req;
      }
      quickJumpViewChapter = activeChapter;
      window.ACTIVE_CHAPTER = activeChapter;

      if (params.get("printMode") === "1") {
        printMode = true;
        document.body.classList.add("print-mode");
      }

      const st = getState();
      const meta = CHAPTER_META[activeChapter];

      if (params.has("set") && SET_META[params.get("set")]) {
        st.activeSet = params.get("set");
      }
      if (params.has("topics")) {
        const validIds = new Set(meta.topics.map((t) => t.id));
        const list = params
          .get("topics")
          .split(",")
          .filter((id) => Boolean(id) && validIds.has(id));
        if (list.length > 0) st.selectedTopics = list;
      }
      if (params.has("notes")) st.showNotes = params.get("notes") === "1";
      if (params.has("sims")) st.showSims = params.get("sims") === "1";
      if (params.has("problems")) st.showProblems = params.get("problems") === "1";
      if (params.has("lines")) st.showLines = params.get("lines") === "1";
      if (params.has("solutions")) st.showSolutions = params.get("solutions") === "1";
      if (params.has("pageBreak")) st.pageBreakTopics = params.get("pageBreak") === "1";
      if (params.has("studentBar")) st.showStudentBar = params.get("studentBar") === "1";
      if (params.has("title")) st.docTitle = params.get("title");
      if (params.has("org")) st.docOrg = params.get("org");
      if (params.has("sub")) st.docSub = params.get("sub");
    } catch (err) {
      // Ignore URLSearchParams issues under restricted file:// contexts
    }
  }

  function renderDocHeader() {
    const slot = document.getElementById("docHeaderSlot");
    if (!slot) return;
    const st = getState();
    const modeLabel = st.showSolutions
      ? "ฉบับเฉลยละเอียดสำหรับผู้สอน"
      : st.showProblems
        ? "ฉบับแบบฝึกหัดสำหรับนักเรียน (ไม่มีเฉลย)"
        : "ฉบับสรุปเนื้อหาและสูตรสำคัญ";
    const modeClass = st.showSolutions ? "teacher" : "student";

    const studentBarHtml = st.showStudentBar
      ? `
        <div class="student-info-bar">
          <div class="student-field grow"><span>ชื่อ–สกุล</span><span class="dotted-fill"></span></div>
          <div class="student-field"><span>ชั้น</span><span class="dotted-fill short"></span></div>
          <div class="student-field"><span>เลขที่</span><span class="dotted-fill short"></span></div>
        </div>
      `
      : "";

    slot.innerHTML = `
      <header class="doc-header-box">
        <div class="doc-header-left">
          <div class="doc-emblem" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1e293b" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="3"/>
              <path d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12"/>
            </svg>
          </div>
          <div>
            <h1 class="doc-title-main">${escapeHtml(st.docTitle)}</h1>
            <p class="doc-title-org">${escapeHtml(st.docOrg)}</p>
          </div>
        </div>
        <div class="doc-header-right">
          <div>${escapeHtml(st.docSub)}</div>
          <span class="doc-mode-ribbon ${modeClass}">${modeLabel}</span>
        </div>
      </header>
      ${studentBarHtml}
    `;
  }

  function renderExercisesForChapter(chId) {
    const meta = CHAPTER_META[chId];
    const st = getState(chId);
    const chSets = getChapterDatasets()[chId] || {};
    const dataset = chSets[st.activeSet] || chSets.set1 || [];
    const listEl = document.getElementById(meta.listId);
    if (!listEl) return;

    const exSection = document.getElementById(`sec${meta.number}-exercises`);
    const exSubtitle = exSection ? exSection.querySelector(".topic-banner .topic-subtitle") : null;
    if (exSubtitle && SET_META[st.activeSet]) {
      exSubtitle.textContent = `${SET_META[st.activeSet].badge} (${dataset.length} ข้อ)`;
    }

    const filtered = dataset.filter((ex) => st.activeFilter === "all" || ex.category === st.activeFilter);
    listEl.innerHTML = "";

    filtered.forEach((ex) => {
      const card = document.createElement("article");
      card.className = "problem-card";

      const isTall = Boolean(ex.tall || meta.multiStepIds.has(ex.id));
      const linesHtml = st.showLines && !st.showSolutions
        ? `<div class="work-space-box${isTall ? " tall" : ""}"><div class="work-space-label">วิธีทำ</div><div class="ws-answer-line">ตอบ ......................................................... (${escapeHtml(ex.unit)})</div></div>`
        : "";

      const blankFigHtml = !st.showSolutions && ex.blankSvg ? ex.blankSvg : "";
      const stepsHtml = ex.steps.map((step, idx) => `<div class="sol-step">${idx + 1}. ${step}</div>`).join("");

      card.innerHTML = `
        <div class="problem-prompt">
          <span class="problem-num">${ex.id}.</span>
          <div><span class="problem-badge">${ex.topicLabel}</span>${ex.question}</div>
        </div>
        ${blankFigHtml}
        <div class="ex-practice no-print">
          <input type="number" step="any" placeholder="ลองใส่คำตอบ (${escapeHtml(ex.unit)})" aria-label="คำตอบ ${chId} ข้อ ${ex.id}" />
          <button class="btn btn-sm check-btn" type="button">ตรวจคำตอบ</button>
          <button class="btn btn-sm toggle-sol-btn" type="button">${st.showSolutions ? "ซ่อนเฉลย" : "ดูเฉลยละเอียด"}</button>
          <span class="check-feedback"></span>
        </div>
        <div class="workspace-slot">${linesHtml}</div>
        <div class="solution-box ${st.showSolutions ? "" : "hidden"}">
          <span class="sol-tag">เฉลยละเอียด ข้อที่ ${ex.id}</span>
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
      const workspaceSlot = card.querySelector(".workspace-slot");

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
        if (workspaceSlot) {
          workspaceSlot.style.display = isHidden ? "" : "none";
        }
      });

      listEl.appendChild(card);
    });
  }

  function applyWorkspaceState() {
    const meta = CHAPTER_META[activeChapter];
    const st = getState();

    window.ACTIVE_CHAPTER = activeChapter;
    document.body.dataset.chapter = activeChapter;
    document.title = meta.pageTitle;

    const brandSub = document.getElementById("brandSub");
    if (brandSub) brandSub.textContent = meta.brandSub;

    document.querySelectorAll(".chapter-view").forEach((view) => {
      view.classList.toggle("hidden", view.dataset.chapterView !== activeChapter);
    });

    document.querySelectorAll("[data-chapter-group]").forEach((grp) => {
      grp.classList.toggle("active", grp.dataset.chapterGroup === activeChapter);
    });

    renderDocHeader();

    const sheet = document.getElementById("worksheetRoot");
    if (sheet) {
      sheet.classList.toggle("hide-notes", !st.showNotes);
      sheet.classList.toggle("hide-sims", !st.showSims);
      sheet.classList.toggle("hide-problems", !st.showProblems);
    }

    const activeView = document.getElementById(`chapter-${activeChapter}`);
    if (activeView) {
      activeView.querySelectorAll(".topic-section").forEach((sec) => {
        const tid = sec.dataset.topicId;
        const isSelected = st.selectedTopics.includes(tid);
        sec.classList.toggle("topic-hidden", !isSelected);
        sec.classList.toggle("force-page-break", Boolean(st.pageBreakTopics && isSelected));
      });
    }

    renderExercisesForChapter(activeChapter);

    const setBadge = document.getElementById("activeSetBadge");
    if (setBadge && SET_META[st.activeSet]) {
      setBadge.textContent = SET_META[st.activeSet].badge;
    }

    const modeBadge = document.getElementById("activeModeBadge");
    if (modeBadge) {
      modeBadge.textContent = st.showSolutions
        ? "ชุดเฉลยครู"
        : st.showProblems
          ? "ชุดนักเรียน"
          : "สรุปสูตร";
    }

    const statsEl = document.getElementById("docStats");
    if (statsEl) {
      const selectedCount = st.selectedTopics.length;
      const exCount = st.showProblems && st.selectedTopics.includes(`${meta.number}.ex`) ? 20 : 0;
      statsEl.textContent = `${selectedCount} หัวข้อ • ${exCount} ข้อคำถาม`;
    }

    const quickSolText = document.getElementById("quickSolText");
    if (quickSolText) {
      quickSolText.textContent = st.showSolutions ? "ซ่อนเฉลย" : "เปิดดูเฉลย";
    }

    setupScrollSpy();
    if (quickJumpOpen) {
      renderQuickJumpList();
    }
  }

  function buildTopicChecklist() {
    const container = document.getElementById("topicChecklist");
    if (!container) return;
    const meta = CHAPTER_META[activeChapter];
    const st = getState();

    container.innerHTML = meta.topics
      .map((t) => {
        const checked = st.selectedTopics.includes(t.id) ? "checked" : "";
        return `
          <div class="topic-item">
            <input type="checkbox" data-topic-id="${t.id}" ${checked} aria-label="เลือกหัวข้อ ${escapeHtml(t.shortTitle)}" />
            <button type="button" class="topic-jump" data-jump-id="${t.id}">${escapeHtml(t.code)} ${escapeHtml(t.shortTitle)}</button>
          </div>
        `;
      })
      .join("");

    container.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener("change", () => {
        const tid = cb.dataset.topicId;
        const cur = getState();
        if (cb.checked && !cur.selectedTopics.includes(tid)) {
          cur.selectedTopics.push(tid);
        } else if (!cb.checked) {
          cur.selectedTopics = cur.selectedTopics.filter((id) => id !== tid);
        }
        applyWorkspaceState();
      });
    });

    container.querySelectorAll(".topic-jump").forEach((btn) => {
      btn.addEventListener("click", () => {
        jumpToTopic(activeChapter, btn.dataset.jumpId, { closePopup: false });
      });
    });
  }

  function syncSidebarControls() {
    const st = getState();
    const setCheck = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.checked = Boolean(val);
    };
    setCheck("optShowNotes", st.showNotes);
    setCheck("optShowSims", st.showSims);
    setCheck("optShowProblems", st.showProblems);
    setCheck("optShowLines", st.showLines);
    setCheck("optShowSolutions", st.showSolutions);
    setCheck("optPageBreak", st.pageBreakTopics);
    setCheck("optStudentBar", st.showStudentBar);

    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.value = val;
    };
    setVal("inputDocTitle", st.docTitle);
    setVal("inputDocOrg", st.docOrg);
    setVal("inputDocSub", st.docSub);

    let activePreset = "";
    if (st.showNotes && st.showProblems && st.showLines && !st.showSolutions && st.showStudentBar) {
      activePreset = "student";
    } else if (st.showNotes && st.showProblems && !st.showLines && st.showSolutions && !st.showStudentBar) {
      activePreset = "teacher";
    } else if (st.showNotes && !st.showProblems && !st.showLines && !st.showSolutions) {
      activePreset = "notes";
    }
    document.querySelectorAll(".sidebar .preset-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.preset === activePreset);
    });

    document.querySelectorAll("#setSwitcher .seg-btn").forEach((btn) => {
      const isActive = btn.dataset.set === st.activeSet;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
    });

    const hintEl = document.getElementById("setHintText");
    if (hintEl && SET_META[st.activeSet]) {
      hintEl.textContent = SET_META[st.activeSet].hint;
    }
  }

  function switchChapter(chapterId, { pushHistory = true, scrollToTop = true } = {}) {
    if (!CHAPTER_META[chapterId]) return;
    activeChapter = chapterId;
    window.ACTIVE_CHAPTER = chapterId;
    quickJumpViewChapter = chapterId;

    if (pushHistory) {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set("chapter", chapterId);
        url.searchParams.set("set", getState(chapterId).activeSet);
        url.hash = "";
        window.history.pushState({ chapter: chapterId }, "", url.toString());
      } catch (err) {
        // Ignore history restriction on file://
      }
    }

    const meta = CHAPTER_META[chapterId];
    activeScrollSectionId = meta.topics[0] ? meta.topics[0].id : "";
    const codeEl = document.getElementById("quickJumpCurrentCode");
    if (codeEl && meta.topics[0]) codeEl.textContent = meta.topics[0].code;

    syncSidebarControls();
    buildTopicChecklist();
    applyWorkspaceState();

    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function setActiveScrollSection(topicId) {
    activeScrollSectionId = topicId;
    const meta = CHAPTER_META[activeChapter];
    const topic = meta.topics.find((t) => t.id === topicId);
    const codeEl = document.getElementById("quickJumpCurrentCode");
    if (codeEl && topic) {
      codeEl.textContent = topic.code;
    }
    if (quickJumpOpen && quickJumpViewChapter === activeChapter) {
      document.querySelectorAll("#quickJumpList .qj-item").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.topicId === topicId);
      });
    }
  }

  function setupScrollSpy() {
    if (scrollSpyObserver) {
      scrollSpyObserver.disconnect();
      scrollSpyObserver = null;
    }
    if (typeof IntersectionObserver === "undefined") return;

    const activeView = document.getElementById(`chapter-${activeChapter}`);
    if (!activeView) return;

    const visibleSections = Array.from(activeView.querySelectorAll(".topic-section:not(.topic-hidden)"));
    if (visibleSections.length === 0) return;

    setActiveScrollSection(visibleSections[0].dataset.topicId);

    scrollSpyObserver = new IntersectionObserver(
      (entries) => {
        const intersecting = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (intersecting.length > 0) {
          setActiveScrollSection(intersecting[0].target.dataset.topicId);
        }
      },
      { rootMargin: "-85px 0px -65% 0px", threshold: 0.01 }
    );

    visibleSections.forEach((sec) => scrollSpyObserver.observe(sec));
  }

  function renderQuickJumpList() {
    const listEl = document.getElementById("quickJumpList");
    const searchEl = document.getElementById("quickJumpSearch");
    const popoutLink = document.getElementById("quickJumpPopoutLink");
    if (!listEl) return;

    const meta = CHAPTER_META[quickJumpViewChapter];
    const st = getState(quickJumpViewChapter);
    const query = (searchEl ? searchEl.value : "").trim().toLowerCase();

    document.querySelectorAll(".qj-ch-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.qjChapter === quickJumpViewChapter);
    });
    if (popoutLink) {
      popoutLink.href = `?chapter=${quickJumpViewChapter}`;
    }

    const filtered = meta.topics.filter((t) => {
      if (!query) return true;
      return `${t.id} ${t.code} ${t.shortTitle} ${t.subtitle}`.toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
      listEl.innerHTML = "";
      const empty = document.createElement("div");
      empty.className = "qj-empty";
      empty.textContent = `ไม่พบหัวข้อที่ตรงกับ "${searchEl.value.trim()}"`;
      listEl.appendChild(empty);
      return;
    }

    listEl.innerHTML = filtered
      .map((t) => {
        const isCurrent = quickJumpViewChapter === activeChapter && t.id === activeScrollSectionId;
        const isSelected = st.selectedTopics.includes(t.id);
        const badgeText = !isSelected ? "ซ่อนอยู่" : t.isExercise ? "20 ข้อ" : "เนื้อหา";
        const cls = `qj-item${isCurrent ? " active" : ""}${isSelected ? "" : " is-hidden-topic"}`;

        return `
          <button type="button" class="${cls}" data-chapter="${quickJumpViewChapter}" data-topic-id="${t.id}" role="listitem">
            <span class="qj-item-code">${escapeHtml(t.code)}</span>
            <span class="qj-item-body">
              <div class="qj-item-title">${escapeHtml(t.shortTitle)}</div>
              <div class="qj-item-sub">${escapeHtml(t.subtitle)}</div>
            </span>
            <span class="qj-item-meta">${escapeHtml(badgeText)}</span>
          </button>
        `;
      })
      .join("");

    listEl.querySelectorAll(".qj-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        jumpToTopic(btn.dataset.chapter, btn.dataset.topicId, { closePopup: true });
      });
    });
  }

  function openQuickJump() {
    const popup = document.getElementById("quickJumpPopup");
    const fab = document.getElementById("btnQuickJumpFab");
    const topBtn = document.getElementById("btnTopQuickJump");
    const searchEl = document.getElementById("quickJumpSearch");
    if (!popup || !fab) return;

    quickJumpOpen = true;
    quickJumpViewChapter = activeChapter;
    if (searchEl) searchEl.value = "";
    renderQuickJumpList();

    popup.classList.add("open");
    popup.setAttribute("aria-hidden", "false");
    fab.classList.add("open");
    fab.setAttribute("aria-expanded", "true");
    if (topBtn) {
      topBtn.classList.add("active");
      topBtn.setAttribute("aria-expanded", "true");
    }

    const activeItem = popup.querySelector(".qj-item.active");
    if (activeItem && typeof activeItem.scrollIntoView === "function") {
      activeItem.scrollIntoView({ block: "nearest" });
    }
    if (searchEl) {
      setTimeout(() => searchEl.focus(), 40);
    }
  }

  function closeQuickJump() {
    const popup = document.getElementById("quickJumpPopup");
    const fab = document.getElementById("btnQuickJumpFab");
    const topBtn = document.getElementById("btnTopQuickJump");
    if (!popup || !fab) return;

    quickJumpOpen = false;
    popup.classList.remove("open");
    popup.setAttribute("aria-hidden", "true");
    fab.classList.remove("open");
    fab.setAttribute("aria-expanded", "false");
    if (topBtn) {
      topBtn.classList.remove("active");
      topBtn.setAttribute("aria-expanded", "false");
    }
  }

  function toggleQuickJump() {
    if (quickJumpOpen) {
      closeQuickJump();
    } else {
      openQuickJump();
    }
  }

  function jumpToTopic(chapterId, topicId, { closePopup = true } = {}) {
    if (chapterId !== activeChapter) {
      switchChapter(chapterId, { pushHistory: true, scrollToTop: false });
    }

    const meta = CHAPTER_META[chapterId];
    const topic = meta.topics.find((t) => t.id === topicId);
    if (!topic) return;

    const st = getState(chapterId);
    if (!st.selectedTopics.includes(topicId)) {
      st.selectedTopics.push(topicId);
      buildTopicChecklist();
      applyWorkspaceState();
      showToast(`เปิดแสดงหัวข้อ ${topic.code} แล้ว`);
    }

    if (topic.isExercise && !st.showProblems) {
      st.showProblems = true;
      syncSidebarControls();
      applyWorkspaceState();
    } else if (!topic.isExercise && !st.showNotes && !st.showSims) {
      st.showNotes = true;
      syncSidebarControls();
      applyWorkspaceState();
    }

    const target = document.getElementById(topic.domId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveScrollSection(topicId);

      document.querySelectorAll(".topic-section.jump-highlight").forEach((el) => {
        el.classList.remove("jump-highlight");
      });
      void target.offsetWidth;
      target.classList.add("jump-highlight");
      clearTimeout(jumpHighlightTimer);
      jumpHighlightTimer = setTimeout(() => {
        target.classList.remove("jump-highlight");
      }, 1600);
    }

    if (closePopup && quickJumpOpen) {
      closeQuickJump();
    }
  }

  function showToast(message, type = "") {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.className = `toast no-print show ${type}`;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3600);
  }

  async function checkServerHealth() {
    const statusEl = document.getElementById("serverStatus");
    try {
      const res = await fetch("/api/health");
      if (!res.ok) throw new Error("not ok");
      const data = await res.json();
      serverPdfAvailable = Boolean(data.pdfEngine);
      if (statusEl) {
        if (serverPdfAvailable) {
          statusEl.textContent = `● Local PDF Engine พร้อมใช้งาน (${data.browserName})`;
          statusEl.classList.add("ok");
        } else {
          statusEl.textContent = "● พร้อม Export ผ่านเบราว์เซอร์ (Print to PDF)";
        }
      }
    } catch {
      serverPdfAvailable = false;
      if (statusEl) {
        statusEl.textContent = "● โหมดไฟล์โลคอล — ใช้ปุ่มพิมพ์ / Save as PDF";
      }
    }
  }

  async function exportPdf() {
    const st = getState();
    const meta = CHAPTER_META[activeChapter];

    if (st.selectedTopics.length === 0) {
      showToast("กรุณาเลือกอย่างน้อย 1 หัวข้อก่อน Export PDF", "error");
      return;
    }

    if (!serverPdfAvailable) {
      window.print();
      return;
    }

    const btn = document.getElementById("btnExportPdf");
    const label = document.getElementById("btnExportLabel");
    if (btn) btn.disabled = true;
    if (label) label.textContent = "กำลังสร้างไฟล์ PDF...";
    showToast("กำลังสร้างไฟล์ A4 PDF กรุณารอสักครู่...");

    try {
      const payload = {
        chapter: activeChapter,
        set: st.activeSet,
        topics: st.selectedTopics,
        notes: st.showNotes,
        sims: st.showSims,
        problems: st.showProblems,
        lines: st.showLines,
        solutions: st.showSolutions,
        pageBreak: st.pageBreakTopics,
        studentBar: st.showStudentBar,
        title: st.docTitle,
        org: st.docOrg,
        sub: st.docSub
      };

      const res = await fetch("/api/export-pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || "Export failed");
      }

      const blob = await res.blob();
      const suffix = st.showSolutions ? "เฉลยครู" : st.showProblems ? "แบบฝึกหัด" : "สรุปสูตร";
      const setTag = SET_META[st.activeSet] ? SET_META[st.activeSet].fileTag : st.activeSet;
      const filename = `${meta.pdfFilenamePrefix}_${setTag}_${suffix}.pdf`;

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);

      showToast("Export PDF สำเร็จ! ดาวน์โหลดไฟล์เรียบร้อยแล้ว", "success");
    } catch (err) {
      console.error("PDF export error:", err);
      showToast("ไม่สามารถสร้าง PDF จากเซิร์ฟเวอร์ได้ กำลังเปิดหน้าต่าง Save as PDF...", "error");
      setTimeout(() => window.print(), 500);
    } finally {
      if (btn) btn.disabled = false;
      if (label) label.textContent = "Export เป็น PDF (.pdf)";
    }
  }

  function bindEvents() {
    document.querySelectorAll(".chapter-tab, .sidebar-chapter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchChapter(btn.dataset.chapter);
      });
    });

    const jumpCh5Btn = document.getElementById("btn-jump-ch5-energy");
    if (jumpCh5Btn) {
      jumpCh5Btn.addEventListener("click", () => {
        jumpToTopic("ch5", "5.4", { closePopup: false });
      });
    }
    const jumpCh5FromCh7Btn = document.getElementById("btn-jump-ch5-from-ch7");
    if (jumpCh5FromCh7Btn) {
      jumpCh5FromCh7Btn.addEventListener("click", () => {
        jumpToTopic("ch5", "5.4", { closePopup: false });
      });
    }

    window.addEventListener("popstate", () => {
      const params = new URLSearchParams(window.location.search);
      const ch = params.get("chapter") || "ch4";
      if (CHAPTER_META[ch]) {
        switchChapter(ch, { pushHistory: false, scrollToTop: false });
      }
    });

    document.querySelectorAll("#setSwitcher .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextSet = btn.dataset.set;
        if (!SET_META[nextSet]) return;
        const st = getState();
        if (st.activeSet === nextSet) return;
        st.activeSet = nextSet;
        try {
          const url = new URL(window.location.href);
          url.searchParams.set("chapter", activeChapter);
          url.searchParams.set("set", nextSet);
          window.history.replaceState({}, "", url.toString());
        } catch (err) {
          // Ignore URL update failure on restricted contexts
        }
        syncSidebarControls();
        applyWorkspaceState();
        showToast(`เปลี่ยนเป็น${SET_META[nextSet].badge}แล้ว`);
      });
    });

    document.querySelectorAll(".sidebar .preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const st = getState();
        const preset = btn.dataset.preset;
        if (preset === "student") {
          st.showNotes = true;
          st.showSims = true;
          st.showProblems = true;
          st.showLines = true;
          st.showSolutions = false;
          st.showStudentBar = true;
        } else if (preset === "teacher") {
          st.showNotes = true;
          st.showSims = true;
          st.showProblems = true;
          st.showLines = false;
          st.showSolutions = true;
          st.showStudentBar = false;
        } else if (preset === "notes") {
          st.showNotes = true;
          st.showSims = true;
          st.showProblems = false;
          st.showLines = false;
          st.showSolutions = false;
          st.showStudentBar = false;
        }
        syncSidebarControls();
        applyWorkspaceState();
      });
    });

    const bindToggle = (id, key) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("change", () => {
        getState()[key] = el.checked;
        syncSidebarControls();
        applyWorkspaceState();
      });
    };

    bindToggle("optShowNotes", "showNotes");
    bindToggle("optShowSims", "showSims");
    bindToggle("optShowProblems", "showProblems");
    bindToggle("optShowLines", "showLines");
    bindToggle("optShowSolutions", "showSolutions");
    bindToggle("optPageBreak", "pageBreakTopics");
    bindToggle("optStudentBar", "showStudentBar");

    document.getElementById("btnSelectAll")?.addEventListener("click", () => {
      getState().selectedTopics = CHAPTER_META[activeChapter].topics.map((t) => t.id);
      buildTopicChecklist();
      applyWorkspaceState();
    });

    document.getElementById("btnSelectNone")?.addEventListener("click", () => {
      getState().selectedTopics = [];
      buildTopicChecklist();
      applyWorkspaceState();
    });

    const bindInput = (id, key) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("input", () => {
        getState()[key] = el.value;
        renderDocHeader();
      });
    };

    bindInput("inputDocTitle", "docTitle");
    bindInput("inputDocOrg", "docOrg");
    bindInput("inputDocSub", "docSub");

    ["ch4", "ch5", "ch6", "ch7"].forEach((chId) => {
      const filterTabs = document.querySelectorAll(`${CHAPTER_META[chId].filterSelector} .filter-tab`);
      filterTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          filterTabs.forEach((t) => t.classList.remove("active"));
          tab.classList.add("active");
          getState(chId).activeFilter = tab.dataset.filter;
          renderExercisesForChapter(chId);
        });
      });
    });

    document.getElementById("btnQuickToggleSol")?.addEventListener("click", () => {
      const st = getState();
      st.showSolutions = !st.showSolutions;
      if (st.showSolutions) {
        st.showProblems = true;
        st.showLines = false;
      } else {
        st.showLines = true;
      }
      syncSidebarControls();
      applyWorkspaceState();
    });

    document.getElementById("btnExportPdf")?.addEventListener("click", exportPdf);
    document.getElementById("btnTopExport")?.addEventListener("click", exportPdf);
    document.getElementById("btnBrowserPrint")?.addEventListener("click", () => window.print());

    document.getElementById("btnQuickJumpFab")?.addEventListener("click", toggleQuickJump);
    document.getElementById("btnTopQuickJump")?.addEventListener("click", toggleQuickJump);
    document.getElementById("btnCloseQuickJump")?.addEventListener("click", closeQuickJump);

    document.querySelectorAll(".qj-ch-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        quickJumpViewChapter = tab.dataset.qjChapter;
        renderQuickJumpList();
      });
    });

    document.getElementById("quickJumpSearch")?.addEventListener("input", renderQuickJumpList);

    document.getElementById("btnScrollTop")?.addEventListener("click", () => {
      closeQuickJump();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.addEventListener("click", (e) => {
      if (!quickJumpOpen) return;
      const widget = document.getElementById("quickJumpWidget");
      const topBtn = document.getElementById("btnTopQuickJump");
      if (widget && widget.contains(e.target)) return;
      if (topBtn && topBtn.contains(e.target)) return;
      closeQuickJump();
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggleQuickJump();
      } else if (e.key === "Escape" && quickJumpOpen) {
        closeQuickJump();
      }
    });
  }

  function init() {
    loadStateFromQuery();
    syncSidebarControls();
    buildTopicChecklist();
    applyWorkspaceState();

    if (!printMode) {
      bindEvents();
      checkServerHealth();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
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

