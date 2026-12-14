/* ==========================================================================
   SPADA UNS Mobile — State Persistence (localStorage) & Reset Engine
   ========================================================================== */

(function () {
  const STORAGE_KEY = "spada_uns_mobile_proto_v5";

  function createInitialState() {
    const initialTaskReceipts = {};
    window.SPADA_DATA.tasks.forEach((t) => {
      if (t.defaultSubmitted && t.defaultReceipt) {
        initialTaskReceipts[t.id] = { ...t.defaultReceipt };
      }
    });

    return {
      loggedIn: false,
      // Hanya Interaksi Manusia & Komputer (Kelas A) yang sudah di-enroll di awal
      enrolledCourseIds: ["imk-a"],
      openedMaterialIds: ["imk-m1-pdf"],
      taskReceipts: initialTaskReceipts,
      quiz: {
        started: false,
        submitted: false,
        currentIndex: 0,
        remainingSeconds: window.SPADA_DATA.quiz.durationSeconds,
        endsAt: null,
        answers: {},
        submittedAt: null,
        durationUsedText: null
      },
      settings: {
        deadlineReminder: true,
        darkMode: false,
        largeText: false
      },
      telemetry: {
        t1Done: false,
        t2Done: false,
        t3ErrorSeen: false,
        t3Done: false,
        t4DrawerUsed: false,
        t4Done: false,
        enrolDone: false,
        searchMaterialDone: false
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      const parsed = JSON.parse(raw);
      const base = createInitialState();
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return base;
      const data = window.SPADA_DATA;
      const boolean = (value, fallback) => typeof value === "boolean" ? value : fallback;
      const ids = (value, allowed, fallback) => Array.isArray(value)
        ? [...new Set(value.filter((id) => allowed.includes(id)))] : fallback;
      base.loggedIn = boolean(parsed.loggedIn, base.loggedIn);
      base.enrolledCourseIds = ids(parsed.enrolledCourseIds, data.courses.map((c) => c.id), base.enrolledCourseIds);
      base.openedMaterialIds = ids(parsed.openedMaterialIds, [
        ...data.courses.flatMap((c) => c.meetings.flatMap((m) => m.materials.map((mat) => mat.id))),
        ...(data.openMaterials || []).map((mat) => mat.id)
      ], base.openedMaterialIds);
      for (const group of ["settings", "telemetry"]) {
        Object.keys(base[group]).forEach((key) => {
          base[group][key] = boolean(parsed[group]?.[key], base[group][key]);
        });
      }
      if (parsed.taskReceipts && typeof parsed.taskReceipts === "object" && !Array.isArray(parsed.taskReceipts)) {
        base.taskReceipts = {};
        data.tasks.forEach((task) => {
          const receipt = parsed.taskReceipts[task.id];
          if (receipt && ["fileName", "sizeText", "submittedAt"].every((key) => typeof receipt[key] === "string") &&
              typeof receipt.graded === "boolean" && (!receipt.graded || Number.isFinite(receipt.score))) {
            base.taskReceipts[task.id] = {
              fileName: receipt.fileName, sizeText: receipt.sizeText, submittedAt: receipt.submittedAt,
              graded: receipt.graded, gradeStatus: receipt.graded ? `Dinilai · ${receipt.score}` : "Menunggu dinilai",
              ...(receipt.graded ? { score: receipt.score } : {})
            };
          } else if (task.defaultSubmitted && task.defaultReceipt) {
            base.taskReceipts[task.id] = { ...task.defaultReceipt };
          }
        });
      }
      const quiz = parsed.quiz || {};
      base.quiz.started = boolean(quiz.started, false);
      base.quiz.submitted = boolean(quiz.submitted, false) && base.quiz.started;
      if (Number.isInteger(quiz.currentIndex)) base.quiz.currentIndex = Math.max(0, Math.min(data.quiz.questions.length - 1, quiz.currentIndex));
      if (Number.isFinite(quiz.remainingSeconds)) base.quiz.remainingSeconds = Math.max(0, Math.min(data.quiz.durationSeconds, Math.floor(quiz.remainingSeconds)));
      data.quiz.questions.forEach((q) => {
        const answer = quiz.answers?.[q.id];
        if (typeof answer === "string" && (q.type === "essay" || q.options.some((opt) => opt.key === answer))) {
          base.quiz.answers[q.id] = answer;
        }
      });
      for (const key of ["submittedAt", "durationUsedText"]) {
        if (typeof quiz[key] === "string") base.quiz[key] = quiz[key];
      }
      if (base.quiz.started && !base.quiz.submitted) {
        // Migrate legacy attempts once using their last saved remaining time.
        base.quiz.endsAt = Number.isFinite(quiz.endsAt) && quiz.endsAt > 0
          ? Math.min(quiz.endsAt, Date.now() + base.quiz.remainingSeconds * 1000)
          : Date.now() + base.quiz.remainingSeconds * 1000;
        base.quiz.remainingSeconds = Math.max(0, Math.ceil((base.quiz.endsAt - Date.now()) / 1000));
        saveState(base);
      }
      return base;
    } catch (err) {
      return createInitialState();
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      // Ignore storage errors
    }
  }

  function resetState() {
    const fresh = createInitialState();
    saveState(fresh);
    return fresh;
  }

  function formatNowWIB() {
    const parts = new Intl.DateTimeFormat("id-ID", {
      timeZone: "Asia/Jakarta", day: "numeric", month: "long", year: "numeric",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).formatToParts(new Date());
    const value = (type) => parts.find((part) => part.type === type).value;
    return `${value("day")} ${value("month")} ${value("year")} · ${value("hour")}:${value("minute")} WIB`;
  }

  function formatTimer(seconds) {
    const safe = Math.max(0, Math.floor(seconds));
    const mm = String(Math.floor(safe / 60)).padStart(2, "0");
    const ss = String(safe % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function formatDurationWords(secondsUsed) {
    const safe = Math.max(1, Math.floor(secondsUsed));
    const mm = String(Math.floor(safe / 60)).padStart(2, "0");
    const ss = String(safe % 60).padStart(2, "0");
    return `${mm} menit ${ss} detik`;
  }

  window.SPADA_STATE = {
    createInitialState,
    loadState,
    saveState,
    resetState,
    formatNowWIB,
    formatTimer,
    formatDurationWords
  };
})();
