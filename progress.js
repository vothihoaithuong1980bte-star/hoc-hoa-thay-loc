/**
 * Theo dõi tiến độ — localStorage + Supabase (khi đã cấu hình)
 * HS: mã lớp + họ tên
 * GV: trang theo-doi.html + PIN
 */
(function (global) {
  const STORE_KEY = "hoc-hoa-thay-loc.progress.v1";
  const STUDENT_KEY = "hoc-hoa-thay-loc.student";
  const CLASS_KEY = "hoc-hoa-thay-loc.class";

  const SECTION_LABELS = {
    "hoa10-bai00": {
      muctieu: "Mục tiêu",
      doituong: "Đối tượng nghiên cứu",
      vaitro: "Vai trò hóa học",
      nghenghiep: "Nghề nghiệp",
      phuongphap: "Phương pháp học",
      quytrinh: "Quy trình nghiên cứu",
      mohinh: "Phương pháp mô hình",
      vidu: "Ví dụ",
      luyentap: "Luyện tập",
      quiz: "Trắc nghiệm",
      ghinho: "Ghi nhớ",
    },
    "hoa10-bai01": {
      muctieu: "Mục tiêu",
      lichsu: "Lịch sử phát hiện",
      cautao: "Cấu tạo nguyên tử",
      bangso: "Bảng số liệu",
      kichthuoc: "Kích thước & khối lượng",
      za: "Số hiệu Z và số khối A",
      minhhoa: "Minh họa",
      vidu: "Ví dụ",
      luyentap: "Luyện tập",
      quiz: "Trắc nghiệm",
      ghinho: "Ghi nhớ",
    },
    "hoa10-bai02": {
      muctieu: "Mục tiêu",
      nguyento: "Nguyên tố hoá học",
      kihieu: "Kí hiệu nguyên tử",
      dongvi: "Đồng vị",
      nguyentukhoi: "Nguyên tử khối",
      vidu: "Ví dụ",
      luyentap: "Luyện tập",
      quiz: "Trắc nghiệm",
      ghinho: "Ghi nhớ",
    },
    "hoa10-bai03": {
      muctieu: "Mục tiêu",
      chuyendong: "Chuyển động electron",
      orbital: "Orbital & ô orbital",
      lop: "Lớp & phân lớp",
      cauhinh: "Cấu hình electron",
      ngoaicung: "Lớp ngoài cùng",
      vidu: "Ví dụ",
      luyentap: "Luyện tập",
      quiz: "Trắc nghiệm",
      ghinho: "Ghi nhớ",
    },
    "hoa10-bai05": {
      muctieu: "Mục tiêu",
      lichsu: "Lịch sử BTH",
      nguyentac: "Nguyên tắc sắp xếp",
      cautao: "Ô – Chu kì – Nhóm",
      phanloai: "Phân loại nguyên tố",
      vidu: "Ví dụ",
      luyentap: "Luyện tập",
      quiz: "Trắc nghiệm",
      ghinho: "Ghi nhớ",
    },
    "hoa10-bai06": {
      muctieu: "Mục tiêu",
      cauhinh: "Cấu hình e nhóm A",
      bankinh: "Bán kính nguyên tử",
      doamdien: "Độ âm điện",
      kimloai: "Tính kim loại & phi kim",
      vidu: "Ví dụ",
      luyentap: "Luyện tập",
      quiz: "Trắc nghiệm",
      ghinho: "Ghi nhớ",
    },
  };

  const LESSON_TITLES = {
    "hoa10-bai00": "Mở đầu – Đối tượng & phương pháp học Hóa",
    "hoa10-bai01": "Bài 1. Thành phần của nguyên tử",
    "hoa10-bai02": "Bài 2. Nguyên tố hoá học",
    "hoa10-bai03": "Bài 3. Cấu trúc lớp vỏ electron nguyên tử",
    "hoa10-bai05": "Bài 5. Cấu tạo bảng tuần hoàn các nguyên tố hoá học",
    "hoa10-bai06": "Bài 6. Xu hướng biến đổi tính chất trong chu kì và nhóm",
    "hoa10-game-match": "Game: Ghép thẻ khái niệm",
    "hoa10-game-atom": "Game: Sắp hạt vào nguyên tử",
    "hoa10-game-symbol": "Game: Kí hiệu & đồng vị (Bài 2)",
    "hoa10-game-avgmass": "Game: Nguyên tử khối trung bình (Bài 2)",
    "hoa10-game-orbital": "Game: Orbital & nguyên lí (Bài 3)",
    "hoa10-game-config": "Game: Cấu hình electron (Bài 3)",
    "hoa10-game-period": "Game: Chu kì & nhóm (Bài 5)",
    "hoa10-game-classify": "Game: Phân loại nguyên tố (Bài 5)",
    "hoa10-game-trend": "Game: Ghép xu hướng tính chất (Bài 6)",
    "hoa10-game-periodprop": "Game: Tính chất theo chu kì/nhóm (Bài 6)",
  };

  const PART_LABELS = {
    mc: "Phần I – Trắc nghiệm",
    tf: "Phần II – Đúng/Sai",
    short: "Phần III – Trả lời ngắn",
    game: "Hoàn thành game",
    open: "Đã mở game",
  };

  function cfg() {
    return global.HocHoaConfig || {};
  }

  /** Cache danh sách lớp: ưu tiên bảng class_list (Supabase), không thì config.js */
  var classCache = null; // [{code,name}]
  var classCacheAt = 0;

  function classesFromConfig() {
    const c = cfg();
    const list = Array.isArray(c.CLASSES) ? c.CLASSES : [];
    const out = list
      .map(function (x) {
        return {
          code: String((x && x.code) || "").trim().toUpperCase(),
          name: String((x && x.name) || "").trim(),
        };
      })
      .filter(function (x) { return !!x.code; });
    if (out.length) return out;
    const one = String(c.CLASS_CODE || "H10-26").trim().toUpperCase();
    return one ? [{ code: one, name: c.CLASS_NAME || one }] : [{ code: "H10-26", name: "Hóa 10" }];
  }

  function allowedClassCodes() {
    if (classCache && classCache.length) {
      return classCache.map(function (x) { return x.code; });
    }
    return classesFromConfig().map(function (x) { return x.code; });
  }

  function expectedClassCode() {
    return allowedClassCodes()[0];
  }

  function classNameOf(code) {
    const want = String(code || "").trim().toUpperCase();
    const src = classCache && classCache.length ? classCache : classesFromConfig();
    for (let i = 0; i < src.length; i++) {
      if (src[i].code === want) return src[i].name || want;
    }
    return cfg().CLASS_NAME || want;
  }

  function isAllowedClass(code) {
    const want = String(code || "").trim().toUpperCase();
    return allowedClassCodes().indexOf(want) !== -1;
  }

  function invalidateClassCache() {
    classCache = null;
    classCacheAt = 0;
  }

  async function refreshClassList() {
    const sb = getSb();
    if (!sb) {
      classCache = classesFromConfig();
      return classCache;
    }
    try {
      const { data, error } = await sb
        .from("class_list")
        .select("code,name,active")
        .eq("active", true)
        .order("code");
      if (error || !data || !data.length) {
        classCache = classesFromConfig();
        return classCache;
      }
      classCache = data.map(function (r) {
        return {
          code: String(r.code || "").trim().toUpperCase(),
          name: String(r.name || "").trim(),
        };
      }).filter(function (x) { return !!x.code; });
      classCacheAt = Date.now();
      return classCache;
    } catch (e) {
      classCache = classesFromConfig();
      return classCache;
    }
  }

  function cloudEnabled() {
    const c = cfg();
    return !!(c.SUPABASE_URL && c.SUPABASE_ANON_KEY && global.supabase);
  }

  function getSb() {
    if (!cloudEnabled()) return null;
    if (global.__hocHoaSb) return global.__hocHoaSb;
    const c = cfg();
    global.__hocHoaSb = global.supabase.createClient(c.SUPABASE_URL, c.SUPABASE_ANON_KEY);
    return global.__hocHoaSb;
  }

  function loadAll() {
    try {
      return JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveAll(data) {
    localStorage.setItem(STORE_KEY, JSON.stringify(data));
  }

  function getClassCode() {
    return (localStorage.getItem(CLASS_KEY) || "").trim().toUpperCase();
  }

  function getStudentName() {
    return (localStorage.getItem(STUDENT_KEY) || "").trim();
  }

  function isLoggedIn() {
    const code = getClassCode();
    const name = getStudentName();
    // Đã có mã + tên trong máy = đang trong phiên học.
    // Không chặn lại chỉ vì danh sách lớp Cloud chưa tải xong (gây vòng lặp Vào lớp).
    return !!(code && name);
  }

  function login(classCode, studentName) {
    const code = String(classCode || "").trim().toUpperCase();
    const name = String(studentName || "").trim();
    if (!code || !name) return { ok: false, error: "Nhập đủ mã lớp và họ tên." };
    if (!isAllowedClass(code)) {
      return { ok: false, error: "Mã lớp không đúng. Hãy hỏi lại thầy (mỗi lớp một mã riêng)." };
    }
    localStorage.setItem(CLASS_KEY, code);
    localStorage.setItem(STUDENT_KEY, name);
    const all = loadAll();
    if (!all[name]) {
      all[name] = { lessons: {}, lastActive: new Date().toISOString() };
      saveAll(all);
    }
    pushCloud(name).catch(function () {});
    return { ok: true, classCode: code, studentName: name };
  }

  function logout() {
    localStorage.removeItem(CLASS_KEY);
    localStorage.removeItem(STUDENT_KEY);
  }

  function setStudentName(name) {
    const n = String(name || "").trim();
    if (!n) return null;
    if (!getClassCode()) {
      localStorage.setItem(CLASS_KEY, expectedClassCode());
    }
    localStorage.setItem(STUDENT_KEY, n);
    const all = loadAll();
    if (!all[n]) {
      all[n] = { lessons: {}, lastActive: new Date().toISOString() };
      saveAll(all);
    }
    pushCloud(n).catch(function () {});
    return n;
  }

  function ensureStudent() {
    if (isLoggedIn()) return getStudentName();
    const input = window.prompt("Nhập họ tên học sinh:", getStudentName() || "");
    if (!input || !input.trim()) return null;
    if (!getClassCode()) localStorage.setItem(CLASS_KEY, expectedClassCode());
    return setStudentName(input.trim());
  }

  function requireLoginRedirect() {
    if (isLoggedIn()) {
      // Làm mới danh sách lớp nền (không chặn HS)
      refreshClassList().catch(function () {});
      return true;
    }
    const here = location.pathname.split("/").pop() || "index.html";
    if (here === "vao-lop.html") return false;
    location.href = "vao-lop.html?next=" + encodeURIComponent(here + location.search + location.hash);
    return false;
  }

  function touchLesson(student, lessonId) {
    const all = loadAll();
    if (!all[student]) all[student] = { lessons: {}, lastActive: null };
    if (!all[student].lessons[lessonId]) {
      all[student].lessons[lessonId] = {
        openedAt: new Date().toISOString(),
        lastActive: new Date().toISOString(),
        dwellMs: 0,
        sections: [],
        quiz: null,
        quizParts: {},
      };
    }
    all[student].lessons[lessonId].lastActive = new Date().toISOString();
    all[student].lastActive = new Date().toISOString();
    saveAll(all);
    schedulePush(student);
    return all[student].lessons[lessonId];
  }

  function markSection(student, lessonId, sectionId) {
    if (!sectionId) return;
    const all = loadAll();
    const lesson = touchLesson(student, lessonId);
    if (!lesson.sections.includes(sectionId)) {
      lesson.sections.push(sectionId);
      all[student].lessons[lessonId] = lesson;
      all[student].lastActive = new Date().toISOString();
      saveAll(all);
      schedulePush(student);
    }
  }

  function addDwell(student, lessonId, deltaMs) {
    const d = Math.max(0, Math.min(Number(deltaMs) || 0, 30000));
    if (!d) return;
    const all = loadAll();
    const lesson = touchLesson(student, lessonId);
    lesson.dwellMs = (lesson.dwellMs || 0) + d;
    all[student].lessons[lessonId] = lesson;
    all[student].lastActive = new Date().toISOString();
    saveAll(all);
    schedulePush(student);
  }

  function saveQuiz(student, lessonId, score, total, part) {
    const all = loadAll();
    const lesson = touchLesson(student, lessonId);
    const at = new Date().toISOString();
    lesson.quiz = {
      score: Number(score),
      total: Number(total),
      at: at,
      part: part || null,
    };
    if (part) {
      if (!lesson.quizParts) lesson.quizParts = {};
      lesson.quizParts[part] = {
        score: Number(score),
        total: Number(total),
        at: at,
      };
    }
    all[student].lessons[lessonId] = lesson;
    all[student].lastActive = at;
    saveAll(all);
    schedulePush(student);
  }

  function getStudentProgress(name) {
    const all = loadAll();
    return all[name] || null;
  }

  function listStudents() {
    const all = loadAll();
    return Object.keys(all)
      .map(function (name) {
        return {
          name: name,
          lastActive: all[name].lastActive,
          lessons: all[name].lessons || {},
        };
      })
      .sort(function (a, b) {
        return String(b.lastActive || "").localeCompare(String(a.lastActive || ""));
      });
  }

  /* ---------- Cloud sync ---------- */
  var pushTimer = null;
  function schedulePush(student) {
    clearTimeout(pushTimer);
    pushTimer = setTimeout(function () {
      pushCloud(student).then(function (r) {
        if (r && !r.ok) console.warn("[HocHoa] schedulePush:", r.error);
      }).catch(function (e) {
        console.warn("[HocHoa] schedulePush exception:", e);
      });
    }, 400);
  }

  async function pushCloud(studentName) {
    const sb = getSb();
    if (!studentName) return { ok: false, error: "no-name" };
    if (!sb) return { ok: false, error: "no-cloud" };
    const code = getClassCode() || expectedClassCode();
    const prog = getStudentProgress(studentName) || { lessons: {}, lastActive: new Date().toISOString() };
    if (!prog.lastActive) prog.lastActive = new Date().toISOString();
    // ensure local has lastActive
    const all = loadAll();
    if (all[studentName]) {
      all[studentName].lastActive = prog.lastActive;
      saveAll(all);
    }
    const row = {
      class_code: code,
      student_name: studentName,
      progress: prog,
      last_active: prog.lastActive,
    };
    const { data, error } = await sb
      .from("student_progress")
      .upsert(row, { onConflict: "class_code,student_name" })
      .select();
    if (error) {
      console.error("[HocHoa] sync lỗi:", error);
      return { ok: false, error: error.message || String(error) };
    }
    return { ok: true, data: data };
  }

  async function syncStudent(studentName) {
    const name = studentName || getStudentName();
    if (!name) return { ok: false, error: "no-name" };
    return pushCloud(name);
  }

  async function pullCloudForStudent(studentName) {
    const sb = getSb();
    if (!sb || !studentName) return null;
    const code = getClassCode() || expectedClassCode();
    const { data, error } = await sb
      .from("student_progress")
      .select("progress,last_active")
      .eq("class_code", code)
      .eq("student_name", studentName)
      .maybeSingle();
    if (error || !data) return null;
    const all = loadAll();
    all[studentName] = data.progress || { lessons: {}, lastActive: data.last_active };
    saveAll(all);
    return all[studentName];
  }

  async function listStudentsCloud(classCodeFilter) {
    const sb = getSb();
    if (!sb) return listStudents();
    const codes = classCodeFilter
      ? [String(classCodeFilter).trim().toUpperCase()]
      : allowedClassCodes();
    let query = sb
      .from("student_progress")
      .select("student_name,progress,last_active,class_code")
      .order("last_active", { ascending: false });
    if (codes.length === 1) {
      query = query.eq("class_code", codes[0]);
    } else if (codes.length > 1) {
      query = query.in("class_code", codes);
    }
    const { data, error } = await query;
    if (error || !data) {
      console.warn("[HocHoa] đọc cloud lỗi:", error && error.message);
      return listStudents();
    }
    // Đồng bộ local cache
    const all = loadAll();
    data.forEach(function (row) {
      all[row.student_name] = row.progress || { lessons: {}, lastActive: row.last_active };
      if (row.last_active) all[row.student_name].lastActive = row.last_active;
    });
    saveAll(all);
    return data.map(function (row) {
      return {
        name: row.student_name,
        classCode: row.class_code || "",
        lastActive: row.last_active,
        lessons: (row.progress && row.progress.lessons) || {},
      };
    });
  }

  async function deleteStudent(studentName, classCode) {
    const name = String(studentName || "").trim();
    if (!name) return { ok: false, error: "no-name" };
    const code = String(classCode || "").trim().toUpperCase();

    // local
    const all = loadAll();
    if (all[name]) {
      delete all[name];
      saveAll(all);
    }
    if (getStudentName() === name) {
      localStorage.removeItem(STUDENT_KEY);
    }

    const sb = getSb();
    if (!sb) return { ok: true, localOnly: true };
    // Xóa theo tên; nếu có mã lớp thì lọc thêm (tránh xóa nhầm lớp khác trùng tên)
    let q = sb.from("student_progress").delete().eq("student_name", name);
    if (code) q = q.eq("class_code", code);
    const { error, data } = await q.select();
    if (error) {
      console.error("[HocHoa] xóa HS:", error);
      return { ok: false, error: error.message };
    }
    return { ok: true, deleted: (data && data.length) || 0 };
  }

  async function deleteStudentsByClass(classCode) {
    const code = String(classCode || "").trim().toUpperCase();
    if (!code) return { ok: false, error: "no-class" };

    // local: cannot know class of local-only entries reliably — clear all local cache
    saveAll({});

    const sb = getSb();
    if (!sb) return { ok: true, localOnly: true };
    const { error } = await sb.from("student_progress").delete().eq("class_code", code);
    if (error) {
      console.error("[HocHoa] xóa lớp:", error);
      return { ok: false, error: error.message };
    }
    return { ok: true };
  }

    function sectionLabel(lessonId, sectionId) {
    return (SECTION_LABELS[lessonId] && SECTION_LABELS[lessonId][sectionId]) || sectionId;
  }

  function lessonTitle(lessonId) {
    return LESSON_TITLES[lessonId] || lessonId;
  }

  function partLabel(part) {
    return PART_LABELS[part] || part;
  }

  function formatDuration(ms) {
    const s = Math.round((ms || 0) / 1000);
    if (s < 60) return s + " giây";
    const m = Math.floor(s / 60);
    const r = s % 60;
    return r ? m + " phút " + r + " giây" : m + " phút";
  }

  function formatRelative(iso) {
    if (!iso) return "—";
    const t = new Date(iso).getTime();
    if (Number.isNaN(t)) return "—";
    const min = Math.floor((Date.now() - t) / 60000);
    if (min < 1) return "Vừa xong";
    if (min < 60) return min + " phút trước";
    const h = Math.floor(min / 60);
    if (h < 24) return h + " giờ trước";
    return Math.floor(h / 24) + " ngày trước";
  }

  function trackLessonPage(lessonId) {
    const student = ensureStudent();
    if (!student) return null;
    touchLesson(student, lessonId);

    const VIEW_MS = 2000;
    const seen = new Set();
    const pending = new Map();
    let last = Date.now();

    function clearPending(id) {
      const t = pending.get(id);
      if (t) {
        clearTimeout(t);
        pending.delete(id);
      }
    }

    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          const id = e.target && e.target.id;
          if (!id || seen.has(id)) return;
          if (e.isIntersecting && e.intersectionRatio >= 0.45) {
            if (pending.has(id)) return;
            const timerId = setTimeout(function () {
              pending.delete(id);
              if (seen.has(id)) return;
              const rect = e.target.getBoundingClientRect();
              const vh = window.innerHeight || document.documentElement.clientHeight;
              const visible = rect.bottom > 0 && rect.top < vh;
              const height = Math.max(rect.height, 1);
              const overlap = Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
              const ratio = overlap / height;
              if (visible && ratio >= 0.35) {
                seen.add(id);
                markSection(student, lessonId, id);
              }
            }, VIEW_MS);
            pending.set(id, timerId);
          } else {
            clearPending(id);
          }
        });
      },
      { threshold: [0, 0.45, 0.6, 1] }
    );

    document.querySelectorAll("main section.card[id]").forEach(function (el) {
      io.observe(el);
    });

    const tick = function () {
      const now = Date.now();
      const delta = Math.min(now - last, 20000);
      last = now;
      if (document.visibilityState === "visible") {
        addDwell(student, lessonId, delta);
      }
    };
    setInterval(tick, 8000);
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") tick();
    });
    window.addEventListener("beforeunload", tick);

    return {
      student: student,
      saveQuiz: function (score, total) {
        return saveQuiz(student, lessonId, score, total);
      },
    };
  }

  function paintLessonCards() {
    const name = getStudentName();
    const prog = name ? getStudentProgress(name) : null;
    document.querySelectorAll("[data-lesson-id]").forEach(function (card) {
      const id = card.getAttribute("data-lesson-id");
      const slot = card.querySelector("[data-progress-slot]");
      if (!slot) return;
      const lesson = prog && prog.lessons ? prog.lessons[id] : null;
      if (!lesson) {
        slot.textContent = "Chưa học";
        slot.className = "lesson-progress-tag is-empty";
        return;
      }
      const n = (lesson.sections || []).length;
      const quiz = lesson.quiz ? " · TN " + lesson.quiz.score + "/" + lesson.quiz.total : "";
      slot.textContent = "Đã xem " + n + " mục" + quiz;
      slot.className = "lesson-progress-tag is-done";
    });
  }

  function markLessonOpen(lessonId) {
    const student = ensureStudent();
    if (!student) return { ok: false };
    touchLesson(student, lessonId);
    schedulePush(student);
    return { ok: true, student: student };
  }

  function recordQuiz(lessonId, score, total, part) {
    const student = ensureStudent();
    if (!student) return { ok: false, reason: "no-student" };
    saveQuiz(student, lessonId, score, total, part || null);
    return { ok: true, student: student, lessonId: lessonId };
  }

  function cloudStatus() {
    return cloudEnabled() ? "cloud" : "local";
  }

  global.HocHoaProgress = {
    getStudentName: getStudentName,
    setStudentName: setStudentName,
    ensureStudent: ensureStudent,
    getClassCode: getClassCode,
    expectedClassCode: expectedClassCode,
    allowedClassCodes: allowedClassCodes,
    refreshClassList: refreshClassList,
    invalidateClassCache: invalidateClassCache,
    classNameOf: classNameOf,
    isAllowedClass: isAllowedClass,
    isLoggedIn: isLoggedIn,
    login: login,
    logout: logout,
    requireLoginRedirect: requireLoginRedirect,
    listStudents: listStudents,
    listStudentsCloud: listStudentsCloud,
    deleteStudent: deleteStudent,
    deleteStudentsByClass: deleteStudentsByClass,
    getStudentProgress: getStudentProgress,
    loadAll: loadAll,
    saveAll: saveAll,
    pushCloud: pushCloud,
    syncStudent: syncStudent,
    pullCloudForStudent: pullCloudForStudent,
    sectionLabel: sectionLabel,
    lessonTitle: lessonTitle,
    partLabel: partLabel,
    formatDuration: formatDuration,
    formatRelative: formatRelative,
    trackLessonPage: trackLessonPage,
    paintLessonCards: paintLessonCards,
    markLessonOpen: markLessonOpen,
    recordQuiz: recordQuiz,
    cloudStatus: cloudStatus,
    cloudEnabled: cloudEnabled,
    LESSON_TITLES: LESSON_TITLES,
    SECTION_LABELS: SECTION_LABELS,
    PART_LABELS: PART_LABELS,
  };
})(window);
