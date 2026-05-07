/**
 * DermAssist — bilingual (EN / AR) front-end.
 *
 * Prolog query unchanged:
 *   retractall(observed(_)), assertz(observed(<sym>)) ..., diagnose_and_treat(D,T).
 */

// --- i18n --------------------------------------------------------------------
/** @type {Record<string, Record<string, string>>} */
const I18N = {
  en: {
    skip: "Skip to content",
    "logo.alt": "Taibah University",
    pageTitle: "DermAssist — Skin Disease Identification",
    metaAria: "Course information",
    "meta.course": "Course",
    "meta.supervised": "Supervised by",
    "lang.groupAria": "Language",
    "theme.switchToLight": "Switch to light theme",
    "theme.switchToDark": "Switch to dark theme",
    "disclaimer.aria": "Medical disclaimer",
    "disclaimer.strong": "Educational use only.",
    "disclaimer.body":
      "This tool does not replace evaluation by a qualified healthcare professional. Always seek medical advice for diagnosis and treatment.",
    "hero.title": "Skin Disease Identification",
    "hero.subtitle":
      "Select the symptoms you can observe. The system reasons across a medically informed rule base and returns the most likely condition along with first-line care guidance.",
    "panel.symptomsTitle": "Observed symptoms",
    "panel.symptomsSubtitle": "Tap each symptom you can confirm.",
    "panel.liveHint": "Diagnosis updates automatically",
    "panel.resultTitle": "Assessment",
    "btn.reset": "Reset",
    "btn.printAria": "Print this assessment",
    "btn.printTitle": "Print",
    "state.empty.title": "Ready when you are",
    "state.empty.hint":
      "Select the symptoms you observe; the assessment updates as you go.",
    "state.match.eyebrow": "Most likely condition",
    "state.match.careTitle": "Recommended care",
    "state.match.fineprint":
      "Information shown is for educational support; final diagnosis and treatment must come from a clinician.",
    "state.nomatch.title": "No clear match",
    "state.nomatch.hint":
      "The symptom pattern does not match a condition in this rule base. Please consult a healthcare professional.",
    "state.loading.title": "Analyzing symptoms",
    "state.loading.hint": "Reasoning over the rule base…",
    "state.error.title": "Something went wrong",
    "state.error.default":
      "We could not reach the assessment engine. Please refresh the page.",
    "footer.line1": "© 2026 Taibah University",
    "footer.line2": "College of Computer Science and Engineering",
    "status.init": "Initializing assessment engine…",
    "status.ready": "Ready when you are.",
    "status.selectSymptoms": "Select symptoms to begin.",
    "status.updating": "Updating diagnosis…",
    "status.match": "Match found.",
    "status.noMatchYet": "No matching condition yet — try adjusting symptoms.",
    "status.preparingKb": "Preparing the rule base…",
    "status.stillKb": "Still preparing the rule base…",
    "status.engineError": "Engine error.",
    "badge.contagious": "Contagious",
    "badge.notContagious": "Not contagious",
    selected: "{count} selected",
  },
  ar: {
    skip: "تخطي إلى المحتوى",
    "logo.alt": "جامعة طيبة",
    pageTitle: "ديرم أسست — تحديد أمراض الجلد",
    metaAria: "معلومات المقرر",
    "meta.course": "المقرر",
    "meta.supervised": "بإشراف",
    "lang.groupAria": "اللغة",
    "theme.switchToLight": "التبديل إلى الوضع الفاتح",
    "theme.switchToDark": "التبديل إلى الوضع الداكن",
    "disclaimer.aria": "تنويه طبي",
    "disclaimer.strong": "للاستخدام التعليمي فقط.",
    "disclaimer.body":
      "لا يغني هذا الأداة عن تقييم مختص رعاية صحية مؤهل. يُرجى دائمًا طلب المشورة الطبية للتشخيص والعلاج.",
    "hero.title": "تحديد أمراض الجلد",
    "hero.subtitle":
      "اختر الأعراض التي يمكنك ملاحظتها. يستدل النظام على قاعدة قواعد طبية ويعرض الاحتمال الأكبر للحالة مع إرشادات عناية أولية.",
    "panel.symptomsTitle": "الأعراض الملاحظة",
    "panel.symptomsSubtitle": "اضغط على كل عرض يمكنك تأكيده.",
    "panel.liveHint": "يتم تحديث التشخيص تلقائيًا",
    "panel.resultTitle": "التقييم",
    "btn.reset": "إعادة ضبط",
    "btn.printAria": "طباعة هذا التقييم",
    "btn.printTitle": "طباعة",
    "state.empty.title": "جاهز عندما تكون أنت",
    "state.empty.hint":
      "اختر الأعراض التي تلاحظها؛ يتحدث التقييم أثناء اختيارك.",
    "state.match.eyebrow": "الحالة الأرجح",
    "state.match.careTitle": "العناية الموصى بها",
    "state.match.fineprint":
      "المعلومات للدعم التعليمي؛ يجب أن يأتي التشخيص النهائي والعلاج من مختص.",
    "state.nomatch.title": "لا يوجد تطابق واضح",
    "state.nomatch.hint":
      "نمط الأعراض لا يطابق حالة في قاعدة القواعد هذه. يُرجى مراجعة مختص رعاية صحية.",
    "state.loading.title": "جارٍ تحليل الأعراض",
    "state.loading.hint": "جارٍ الاستدلال على قاعدة القواعد…",
    "state.error.title": "حدث خطأ",
    "state.error.default":
      "تعذر الوصول إلى محرك التقييم. يُرجى تحديث الصفحة.",
    "footer.line1": "© 2026 جامعة طيبة",
    "footer.line2": "كلية علوم الحاسب والهندسة",
    "status.init": "جارٍ تهيئة محرك التقييم…",
    "status.ready": "جاهز عندما تكون أنت.",
    "status.selectSymptoms": "اختر عرضًا واحدًا على الأقل للبدء.",
    "status.updating": "جارٍ تحديث التشخيص…",
    "status.match": "تم العثور على تطابق.",
    "status.noMatchYet": "لا يوجد تطابق بعد — جرّب تعديل الأعراض.",
    "status.preparingKb": "جارٍ تحضير قاعدة القواعد…",
    "status.stillKb": "لا يزال جارٍ تحضير قاعدة القواعد…",
    "status.engineError": "خطأ في المحرك.",
    "badge.contagious": "معدٍ",
    "badge.notContagious": "غير معدٍ",
    selected: "{count} محدد",
  },
};

function getLang() {
  return document.documentElement.lang === "ar" ? "ar" : "en";
}

function t(key, subs = {}) {
  const L = getLang();
  let s = (I18N[L] && I18N[L][key]) || I18N.en[key] || key;
  Object.entries(subs).forEach(([k, v]) => {
    s = s.split(`{${k}}`).join(String(v));
  });
  return s;
}

function applyStaticI18n() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!key) return;
    el.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (!key) return;
    el.setAttribute("aria-label", t(key));
  });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.getAttribute("data-i18n-title");
    if (!key) return;
    el.setAttribute("title", t(key));
  });
  document.title = t("pageTitle");
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", t("hero.subtitle"));
  const logo = document.querySelector(".brand__plate img");
  if (logo) logo.setAttribute("alt", t("logo.alt"));
  updateTreatmentLangNote();
}

function updateTreatmentLangNote() {
  const el = document.getElementById("treatment-lang-note");
  if (!el) return;
  el.textContent = "";
  el.classList.add("hidden");
}

function updateLangButtons() {
  const en = document.getElementById("btn-lang-en");
  const ar = document.getElementById("btn-lang-ar");
  const L = getLang();
  if (en) en.setAttribute("aria-pressed", L === "en" ? "true" : "false");
  if (ar) ar.setAttribute("aria-pressed", L === "ar" ? "true" : "false");
}

function setLang(lang) {
  const L = lang === "ar" ? "ar" : "en";
  document.documentElement.lang = L === "ar" ? "ar" : "en";
  document.documentElement.dir = L === "ar" ? "rtl" : "ltr";
  try {
    localStorage.setItem("dermassist.lang", L);
  } catch (e) {}
  updateLangButtons();
  applyStaticI18n();
  syncThemeButton();
  const checked = selectedSymptoms();
  buildCheckboxes();
  for (const id of checked) {
    const input = form.querySelector(`input[name="${id}"]`);
    if (input) {
      input.checked = true;
      const chip = input.closest(".chip");
      if (chip) chip.classList.add("is-checked");
    }
  }
  updateSelectedCount();
  triggerLiveDiagnose();
}

function initLangButtons() {
  const en = document.getElementById("btn-lang-en");
  const ar = document.getElementById("btn-lang-ar");
  if (en)
    en.addEventListener("click", () => {
      setLang("en");
    });
  if (ar)
    ar.addEventListener("click", () => {
      setLang("ar");
    });
  updateLangButtons();
}

// --- Symptom catalog (IDs MUST match skin_disease.pl) ------------------------
const SYMPTOM_GROUPS_SRC = [
  {
    id: "appearance",
    title: { en: "Skin appearance", ar: "مظهر الجلد" },
    items: [
      {
        id: "redness",
        label: { en: "Redness or erythema", ar: "احمرار أو فرط تصبغ دموي" },
      },
      {
        id: "blisters",
        label: { en: "Fluid-filled blisters", ar: "بثور تحتوي على سائل" },
      },
      {
        id: "flat_red_spots",
        label: { en: "Flat red spots", ar: "بقع حمراء مسطحة" },
      },
      { id: "dry_skin", label: { en: "Dry skin", ar: "جفاف الجلد" } },
      { id: "scaly_patches", label: { en: "Scaly patches", ar: "قشور أو تقشر" } },
      {
        id: "ring_shaped_rash",
        label: { en: "Ring-shaped patch", ar: "طفح على شكل حلقة" },
      },
      {
        id: "localized_rash",
        label: { en: "Localized rash", ar: "طفح محدود بمنطقة" },
      },
    ],
  },
  {
    id: "sensations",
    title: { en: "Sensations", ar: "الإحساس" },
    items: [
      { id: "itching", label: { en: "Itching", ar: "حكة" } },
      {
        id: "burning_sensation",
        label: { en: "Burning sensation", ar: "إحساس بالحرقة" },
      },
      { id: "pain", label: { en: "Pain or tenderness", ar: "ألم أو حساسية" } },
    ],
  },
  {
    id: "general",
    title: { en: "General / systemic", ar: "عام / جهازي" },
    items: [
      { id: "fever", label: { en: "Fever", ar: "حمى" } },
      { id: "cough", label: { en: "Cough", ar: "سعال" } },
      { id: "runny_nose", label: { en: "Runny nose", ar: "سيلان من الأنف" } },
    ],
  },
];

const DISEASE_META = {
  chickenpox: {
    name: { en: "Chickenpox", ar: "جدري الماء" },
    category: {
      en: "Viral",
      ar: "فيروسي",
      tone: "info",
    },
    contagious: true,
  },
  measles: {
    name: { en: "Measles", ar: "الحصبة" },
    category: { en: "Viral", ar: "فيروسي", tone: "info" },
    contagious: true,
  },
  ringworm: {
    name: { en: "Ringworm", ar: "سعفة / قوباء حلقية" },
    category: { en: "Fungal", ar: "فطري", tone: "warn" },
    contagious: true,
  },
  eczema: {
    name: { en: "Eczema", ar: "إكزيما" },
    category: {
      en: "Allergic / inflammatory",
      ar: "تحسسي / التهابي",
      tone: "muted",
    },
    contagious: false,
  },
  contact_dermatitis: {
    name: { en: "Contact dermatitis", ar: "التهاب الجلد التماسي" },
    category: {
      en: "Allergic / inflammatory",
      ar: "تحسسي / التهابي",
      tone: "muted",
    },
    contagious: false,
  },
};

/**
 * Arabic care guidance (mirrors Prolog treatment/1 text; UI-only for clarity).
 * Disease ids must match skin_disease.pl atoms.
 */
const TREATMENT_AR = {
  chickenpox:
    "لتخفيف الحكة: استخدم محلول الكالامين أو حمامات الشوفان الكولويدي؛ ويمكن استخدام مضادات الهيستامين الفموية بموافقة مختص. للحمى: الباراسيتامول حسب التعليمات (لا تعطِ الأسبرين للأطفال). قصّ الأظافر قصيرًا. ابقَ في المنزل حتى تتقشر الآفات. اطلب العناية العاجلة عند: حمى شديدة، صعوبة في التنفس، ارتباك، أو علامات عدوى في الجلد.",

  eczema:
    "استخدم مرطبات سميكة خالية من العطور يوميًا؛ دش دافئ قصير؛ صابون لطيف؛ الكورتيزون الموضعي حسب توجيه الطبيب؛ تجنّب المحفزات المعروفة؛ ملابس قطنية. راجع المختص عند: تسرب واسع، صديد، أو حمى.",

  contact_dermatitis:
    "أوقف التعرّض للمهيّج أو المادة المسببة للحساسية المشتبه بها؛ اغسل الجلد بماء فاتر وصابون لطيف؛ كمادات باردة؛ كورتيزون موضعي بدون وصف للمناطق الصغيرة عند الملاءمة؛ مضادات هيستامين فموية للحكة. راجع المختص عند: إشراك الوجه أو الأعضاء التناسلية، بثور شديدة، أو علامات عدوى.",

  measles:
    "راحة وسوائل كافية؛ خفض الحمى بالباراسيتامول/الإيبوبروفين حسب العمر والتعليمات؛ عزل ذاتي والتواصل مع الجهة الصحية أو الطبيب؛ قد تُوصَى بفيتامين أ في بعض الحالات حسب التقييم الطبي. اطلب العناية العاجلة عند: صعوبة التنفس، الجفاف الشديد، الارتباك، أو ألم أذن شديد.",

  ringworm:
    "طبّق مضادات فطرية موضعية بدون وصف (مثل تيربينافين أو كلوتريمازول) على المنطقة وهامش بسيط حولها لمدة أسبوعين إلى أربعة؛ حافظ على الجفاف؛ لا تشارك المناشف. راجع المختص عند: إشراك فروة الرأس أو الوجه، انتشار واسع، أو عدم تحسّن بعد أسبوعين.",
};

let triggerLiveDiagnose = () => {};

const form = document.getElementById("symptom-form");
const statusEl = document.getElementById("status");
const outDiag = document.getElementById("out-diagnosis");
const outTreat = document.getElementById("out-treatment");
const outBadges = document.getElementById("out-badges");
const errorMsgEl = document.getElementById("error-message");
const btnReset = document.getElementById("btn-reset");
const btnPrint = document.getElementById("btn-print");
const btnTheme = document.getElementById("btn-theme");
const countEl = document.getElementById("selected-count");
const resultRegion = document.getElementById("result-region");

function setStatus(msg, kind = "muted") {
  statusEl.className = `status status--${kind}`;
  statusEl.textContent = msg;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function setResultState(name) {
  resultRegion.dataset.state = name;
  if (btnPrint) {
    btnPrint.classList.toggle("hidden", name !== "match");
  }
}

function showEmpty() {
  setResultState("empty");
}

function showLoading() {
  setResultState("loading");
}

function showError(msg) {
  if (msg && errorMsgEl) errorMsgEl.textContent = msg;
  setResultState("error");
}

function showNoMatch() {
  setResultState("nomatch");
}

function prettyDiseaseName(id) {
  const m = DISEASE_META[id];
  if (m && m.name) return m.name[getLang()] || m.name.en;
  return String(id)
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function showResult(diseaseId, treatment) {
  outDiag.textContent = prettyDiseaseName(diseaseId);

  outBadges.innerHTML = "";
  const meta = DISEASE_META[diseaseId];
  if (meta) {
    const cat = document.createElement("span");
    cat.className = `badge badge--${meta.category.tone}`;
    cat.textContent = meta.category[getLang()] || meta.category.en;
    outBadges.appendChild(cat);

    const con = document.createElement("span");
    con.className = `badge ${meta.contagious ? "badge--danger" : "badge--success"}`;
    con.textContent = meta.contagious ? t("badge.contagious") : t("badge.notContagious");
    outBadges.appendChild(con);
  }

  const L = getLang();
  const treatAr = TREATMENT_AR[diseaseId];
  outTreat.textContent =
    L === "ar" && treatAr ? treatAr : String(treatment);
  setResultState("match");
  updateTreatmentLangNote();
}

function buildCheckboxes() {
  const L = getLang();
  form.innerHTML = "";
  for (const group of SYMPTOM_GROUPS_SRC) {
    const section = document.createElement("section");
    section.className = "chip-group";

    const heading = document.createElement("h3");
    heading.className = "chip-group__title";
    heading.textContent = group.title[L] || group.title.en;
    section.appendChild(heading);

    const grid = document.createElement("div");
    grid.className = "chip-grid";

    for (const item of group.items) {
      const id = `sym-${item.id}`;
      const label = document.createElement("label");
      label.className = "chip";
      label.htmlFor = id;

      const input = document.createElement("input");
      input.type = "checkbox";
      input.id = id;
      input.name = item.id;
      input.value = item.id;
      input.className = "chip__input";

      const indicator = document.createElement("span");
      indicator.className = "chip__indicator";
      indicator.setAttribute("aria-hidden", "true");
      indicator.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12" /></svg>';

      const text = document.createElement("span");
      text.className = "chip__label";
      text.textContent = item.label[L] || item.label.en;

      label.appendChild(input);
      label.appendChild(indicator);
      label.appendChild(text);
      grid.appendChild(label);
    }

    section.appendChild(grid);
    form.appendChild(section);
  }
  updateSelectedCount();
}

function bindSymptomFormOnce() {
  if (form.dataset.bound === "1") return;
  form.dataset.bound = "1";
  form.addEventListener("change", (ev) => {
    const tgt = /** @type {HTMLInputElement} */ (ev.target);
    if (tgt && tgt.matches && tgt.matches('input[type="checkbox"]')) {
      const chip = tgt.closest(".chip");
      if (chip) chip.classList.toggle("is-checked", tgt.checked);
    }
    updateSelectedCount();
    triggerLiveDiagnose();
  });
}

function updateSelectedCount() {
  const n = selectedSymptoms().length;
  countEl.textContent = t("selected", { count: n });
  countEl.classList.toggle("count-pill--active", n > 0);
}

function selectedSymptoms() {
  const out = [];
  for (const cb of form.querySelectorAll('input[type="checkbox"]')) {
    if (/** @type {HTMLInputElement} */ (cb).checked) {
      out.push(/** @type {HTMLInputElement} */ (cb).name);
    }
  }
  return out;
}

function buildGoal(syms) {
  const parts = ["retractall(observed(_))"];
  for (const sym of syms) parts.push(`assertz(observed(${sym}))`);
  parts.push("diagnose_and_treat(D,T).");
  return parts.join(", ");
}

function getPl() {
  return globalThis.pl;
}

function runQuery(goal, session, onSuccess, onFail) {
  if (!session) {
    onFail();
    return;
  }
  session.query(goal, {
    success: () => {
      session.answer({
        success: (answer) => {
          try {
            const formatted = session.format_answer(answer);
            const parsed = parseFormatAnswer(formatted);
            if (parsed) {
              onSuccess(parsed.d, parsed.t);
            } else {
              onSuccess("Match", String(formatted).trim());
            }
          } catch (e) {
            showError("Engine error: " + e);
            onFail();
          }
        },
        fail: () => onFail(),
        error: (err) => {
          showError(err ? String(err) : "Engine error.");
          onFail();
        },
      });
    },
    error: (err) => {
      showError(err ? String(err) : "Query error.");
      onFail();
    },
  });
}

function parseFormatAnswer(formatted) {
  const s = String(formatted).trim();
  const dMatch = s.match(/D\s*=\s*([^,]+?)\s*,/i);
  const tMatch = s.match(/T\s*=\s*(.+)$/is);
  if (dMatch && tMatch) {
    let d = dMatch[1].trim();
    if (d.endsWith(".")) d = d.slice(0, -1).trim();
    let t = tMatch[1].trim();
    if (t.endsWith(".")) t = t.slice(0, -1).trim();
    t = t.replace(/^'([\s\S]*)'$/m, "$1");
    return { d, t };
  }
  return null;
}

function syncThemeButton() {
  if (!btnTheme) return;
  const th = document.documentElement.getAttribute("data-theme") || "light";
  const dark = th === "dark";
  btnTheme.setAttribute(
    "aria-label",
    dark ? t("theme.switchToLight") : t("theme.switchToDark")
  );
  btnTheme.setAttribute("title", dark ? t("theme.switchToLight") : t("theme.switchToDark"));
}

function initTheme() {
  function setTheme(th) {
    document.documentElement.setAttribute("data-theme", th);
    try {
      localStorage.setItem("dermassist.theme", th);
    } catch (e) {}
    syncThemeButton();
  }
  if (!btnTheme) return;
  const cur = document.documentElement.getAttribute("data-theme") || "light";
  setTheme(cur);
  btnTheme.addEventListener("click", () => {
    const th = document.documentElement.getAttribute("data-theme");
    setTheme(th === "dark" ? "light" : "dark");
  });
}

function bindReset() {
  btnReset.addEventListener("click", () => {
    for (const cb of form.querySelectorAll('input[type="checkbox"]')) {
      /** @type {HTMLInputElement} */ (cb).checked = false;
    }
    for (const chip of form.querySelectorAll(".chip.is-checked")) {
      chip.classList.remove("is-checked");
    }
    updateSelectedCount();
    showEmpty();
    setStatus(t("status.ready"), "muted");
  });
}

function bindPrint() {
  if (!btnPrint) return;
  btnPrint.addEventListener("click", () => window.print());
}

function main() {
  initLangButtons();
  applyStaticI18n();
  bindSymptomFormOnce();

  const pl = getPl();
  buildCheckboxes();
  bindReset();
  bindPrint();
  initTheme();
  showEmpty();

  if (!pl || typeof pl.create !== "function") {
    setStatus(t("status.engineError"), "error");
    showError(
      getLang() === "ar"
        ? "تعذر تحميل محرك الاستدلال. يُرجى التحقق من الاتصال وتحديث الصفحة."
        : "The reasoning engine did not load. Please check your connection and refresh."
    );
    return;
  }

  const programLimit = 100000;
  let session;
  try {
    session = pl.create(programLimit);
  } catch (e) {
    showError(
      getLang() === "ar"
        ? "تعذر بدء محرك التقييم: " + e
        : "Could not start the assessment engine: " + e
    );
    return;
  }

  let kbReady = false;
  let kbLoading = false;
  let liveTimer = null;
  let queryRunning = false;
  let pendingRun = false;

  function evaluate() {
    if (!session) {
      showError(
        getLang() === "ar"
          ? "محرك التقييم غير متاح."
          : "Assessment engine is not available."
      );
      return;
    }
    if (kbLoading) {
      setStatus(t("status.stillKb"), "muted");
      return;
    }
    if (!kbReady) {
      showError(
        getLang() === "ar"
          ? "لم تُحمَّل قاعدة القواعد. شغّل الخادم المحلي (مثل npm start) ثم أعد التحميل."
          : "The rule base did not load. Serve this folder over http(s) (e.g. npm start) and reload."
      );
      return;
    }
    const syms = selectedSymptoms();
    if (syms.length === 0) {
      setStatus(t("status.selectSymptoms"), "muted");
      showEmpty();
      return;
    }
    if (queryRunning) {
      pendingRun = true;
      return;
    }
    queryRunning = true;
    setStatus(t("status.updating"), "muted");

    const goal = buildGoal(syms);
    runQuery(
      goal,
      session,
      (diagnosis, treatment) => {
        queryRunning = false;
        setStatus(t("status.match"), "success");
        showResult(diagnosis, treatment);
        if (pendingRun) {
          pendingRun = false;
          evaluate();
        }
      },
      () => {
        queryRunning = false;
        if (resultRegion.dataset.state !== "error") {
          setStatus(t("status.noMatchYet"), "muted");
          showNoMatch();
        }
        if (pendingRun) {
          pendingRun = false;
          evaluate();
        }
      }
    );
  }

  triggerLiveDiagnose = function () {
    if (liveTimer) clearTimeout(liveTimer);
    liveTimer = setTimeout(evaluate, 160);
  };

  kbLoading = true;
  kbReady = false;
  setStatus(t("status.preparingKb"), "muted");

  fetch("skin_disease.pl")
    .then((r) => {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.text();
    })
    .then((text) => {
      session.consult(text, {
        success: () => {
          kbLoading = false;
          kbReady = true;
          setStatus(t("status.ready"), "muted");
          if (selectedSymptoms().length > 0) triggerLiveDiagnose();
        },
        error: (e) => {
          kbLoading = false;
          kbReady = false;
          showError(
            (getLang() === "ar" ? "فشل تحميل قاعدة القواعد: " : "Failed to load rule base: ") +
              (e != null ? String(e) : "unknown")
          );
          setStatus(t("status.engineError"), "error");
        },
      });
    })
    .catch((e) => {
      kbLoading = false;
      kbReady = false;
      showError(
        (getLang() === "ar" ? "تعذر تحميل قاعدة القواعد (" : "Could not load the rule base (") +
          String(e) +
          (getLang() === "ar"
            ? "). شغّل المجلد عبر http(s) (مثل npm start) ثم أعد التحميل."
            : "). Serve this folder over http(s) (e.g. npm start) and reload.")
      );
      setStatus(t("status.engineError"), "error");
    });
}

/** iOS/WebKit: after rotation, scrollY can sit past the new doc height → blank viewport. */
function clampScrollAfterViewportChange() {
  requestAnimationFrame(() => {
    const root = document.documentElement;
    const maxY = Math.max(0, root.scrollHeight - window.innerHeight);
    if (window.scrollY > maxY + 4) {
      window.scrollTo(0, maxY);
    }
  });
}

window.addEventListener("orientationchange", () => {
  window.setTimeout(clampScrollAfterViewportChange, 120);
});

main();
