// Page logic: work cards and case studies (from projects.json), header, Ctrl+K menu,
// fullscreen menu, light theme, experience row, activity feeds, FAQ and contact form.
// Loaded after js/app-screens.js, which uses `projects` and `renderApp` from here.

// ---------- Settings ----------
const CHESS_USER = "Dipen1111"; // chess.com username; the chess card is hidden if this is empty
const GITHUB_USER = "Dipu-111";
const FORM_URL = "https://formspree.io/f/xkodewpj";
const EMAIL = "pandey.dipendra.np@gmail.com";

const projects = []; // featured apps, with their rebuilt phone screen attached
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// Draws an app's rebuilt screen into a phone (app-screens.js calls this too, for "goto" taps)
function renderApp(p, target) {
  if (!target) return;
  target.innerHTML = p && p.screen ? p.screen : "";
  const app = target.querySelector(".app");
  if (p && p.init && app) p.init(app);
}

// Taps inside any rebuilt screen
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-act]");
  if (!el || !el.closest(".screen-inner")) return;
  actions[el.dataset.act]?.(el, el.closest(".app"));
});

// ---------- Work: cards built from projects.json ----------
const code = (p) => p.name.split(":")[0].trim();
const title = (p) => (p.name.includes(":") ? p.name.split(":").slice(1).join(":").trim() : p.name);
const solvedList = (p) => (Array.isArray(p.solved) ? p.solved : p.solved ? [p.solved] : []);
const statusOf = (p) => (p.team ? "In production · team" : p.status);
const phoneHTML = (id) =>
  `<div class="phone"><div class="screen"><div class="notch"></div><div class="screen-inner" data-app="${id}"></div></div></div>`;

function buildWork(list) {
  const featured = list.filter((p) => p.featured);
  const steps = featured.length - 1;
  $("#wkStage").innerHTML = featured
    .map((p, i) => {
      const solved = solvedList(p)[0];
      const dir = i === 0 ? "" : i % 2 ? "from-r" : "from-l";
      const start = 10 + ((i - 1) / steps) * 88;
      const range = i === 0 ? "" : `animation-range: contain ${(start + (88 / steps) * 0.15).toFixed(1)}% contain ${(start + (88 / steps) * 0.85).toFixed(1)}%;`;
      return `
      <article class="wk-card ${dir}" id="p-${p.id}" style="--bg-c: ${p.accent}; z-index: ${i + 1}; ${range}">
        <div class="wk-info">
          <div>
            <div class="wk-meta"><span>(${i + 1})</span><span>${esc(statusOf(p))}</span></div>
            <div class="wk-solved">
              <b>${solved ? "Problem I solved" : "What I built"}</b>
              <p>${esc(solved || p.impact)}</p>
            </div>
          </div>
          <div>
            <h3 class="wk-code">${esc(code(p).toUpperCase())}</h3>
            <div class="wk-bottom">
              <div class="wk-name"><b>${esc(title(p))}</b><p>${esc(p.desc)}</p></div>
              <div class="wk-act">
                <div class="tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
                <button class="wk-cta" type="button" data-case="${p.id}" data-magnetic>Read the case study →</button>
              </div>
            </div>
          </div>
        </div>
        <div class="wk-screen" aria-label="${esc(code(p))} app, tap to try it">${phoneHTML(p.id)}</div>
      </article>`;
    })
    .join("");
  featured.forEach((p) => renderApp(p, $(`#wkStage [data-app="${p.id}"]`)));

  $("#moreGrid").innerHTML = list
    .filter((p) => !p.featured)
    .map((p) => {
      const links = p.links || [];
      return `
      <article class="mini">
        <div class="mini-top"><span class="mini-code" style="color: ${p.accent}">${esc(SHORT[p.id] || initials(p.name))}</span><span class="pill">${esc(p.status)}</span></div>
        <b>${esc(p.name)}</b>
        <p>${esc(p.desc)}</p>
        ${p.points && p.points.length ? `<ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        <small>${p.tags.map(esc).join(" · ")}</small>
        ${links.length ? `<div class="mini-links">${links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`).join("")}</div>` : ""}
      </article>`;
    })
    .join("");
}
const SHORT = { khata: "DK", ecommerce: "EC", househunt: "HH" };
// "Digital Khata: Expense Tracker" → "DK", "HouseHunt: Property Search" → "HH"
function initials(name) {
  const head = name.split(":")[0].trim();
  const parts = head.split(/\s+/);
  if (parts.length > 1) return (parts[0][0] + parts[1][0]).toUpperCase();
  const caps = head.match(/[A-Z]/g) || [];
  return (caps.length > 1 ? caps.slice(0, 2).join("") : head.slice(0, 2)).toUpperCase();
}

fetch("projects.json")
  .then((r) => r.json())
  .then((list) => {
    list.forEach((p) => p.featured && projects.push({ ...p, ...phoneScreens[p.id] }));
    buildWork(list.map((p) => (p.featured ? projects.find((x) => x.id === p.id) : p)));
  })
  .catch(() => {
    $("#wkStage").innerHTML = '<p class="small-dim">Couldn\'t load the apps. Refresh to try again.</p>';
  });

// ---------- Case study dialog ----------
const cs = $("#cs");
let csIdx = 0,
  csTab = "problem",
  csOpener = null;
const METHOD = { GET: "#57d687", POST: "#ff9f43", PUT: "#6aa8ff", DELETE: "#ff7a8a" };

function openCase(id, opener) {
  const i = projects.findIndex((p) => p.id === id);
  if (i < 0) return;
  csIdx = i;
  csTab = "problem";
  csOpener = opener || document.activeElement;
  fillCase(true);
  if (!cs.open) cs.showModal();
  $("#csTabProblem").focus();
}
function fillCase(newApp) {
  const p = projects[csIdx],
    n = projects.length;
  const solved = solvedList(p);
  cs.style.setProperty("--acc", p.accent);
  $("#csBadge").textContent = `(${csIdx + 1}) ${code(p)} · ${statusOf(p)}`;
  $("#csTitle").textContent = title(p);
  $("#csDesc").textContent = p.desc;
  $("#csTabProblem").textContent = solved.length ? "Problem" : "Overview";
  $$("[data-tab]", cs).forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === csTab)));
  const s = p.stack || {};
  let html = "";
  if (csTab === "problem")
    html = solved.length
      ? `<p class="cs-label">Problem I solved</p>${solved.map((x) => `<p class="cs-body">${esc(x)}</p>`).join("")}`
      : `<p class="cs-label">What it does</p><p class="cs-body">${esc(p.desc)}</p>`;
  else if (csTab === "built") html = `<p class="cs-label">What I built</p><p class="cs-body">${esc(p.impact)}</p>`;
  else if (csTab === "api")
    html = `<p class="cs-label">Behind this screen</p>
      <ol class="layers">${[["Screen", s.ui || "Flutter"], ["State", s.state], ["API", s.apiName], ["Data", s.data]]
        .map(([k, v]) => `<li><span><small>${k}</small>${esc(v)}</span></li>`)
        .join("")}</ol>
      <div class="endpoints"><header><span>Endpoints this app calls</span><span>table: ${esc(s.table)}</span></header>
      ${(s.api || [])
        .map((x) => {
          const [m, ...rest] = x.split(" ");
          return `<p><b style="color: ${METHOD[m] || "#9ca0af"}">${esc(m)}</b>${esc(rest.join(" "))}</p>`;
        })
        .join("")}</div>
      <p class="cs-note">Endpoint names from the real app. Request bodies and credentials are not shown.</p>`;
  else
    html = `<p class="cs-label">Stack</p><div class="cs-stack">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      <p class="small-dim">${p.team ? 'Built in a team at Power Brains, where I work across the whole stack: app, API and database. The parts listed under "What I built" are mine.' : esc(p.solo || "A personal project, built alone.")}</p>`;
  const panel = $("#csPanel");
  panel.innerHTML = html;
  panel.style.animation = "none";
  void panel.offsetWidth;
  panel.style.animation = "";
  const prev = projects[(csIdx - 1 + n) % n],
    next = projects[(csIdx + 1) % n];
  $("#csPrev").textContent = `← ${code(prev)}`;
  $("#csNext").textContent = `${code(next)} →`;
  if (newApp) renderApp(p, $("#csScreen"));
}
$$("[data-tab]", cs).forEach((b) =>
  b.addEventListener("click", () => {
    csTab = b.dataset.tab;
    fillCase(false);
  }),
);
// arrow keys move between tabs
$(".cs-tabs").addEventListener("keydown", (e) => {
  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
  const tabs = $$("[data-tab]", cs),
    i = tabs.findIndex((t) => t.dataset.tab === csTab);
  const t = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
  csTab = t.dataset.tab;
  fillCase(false);
  t.focus();
});
$("#csPrev").addEventListener("click", () => {
  csIdx = (csIdx - 1 + projects.length) % projects.length;
  csTab = "problem";
  fillCase(true);
});
$("#csNext").addEventListener("click", () => {
  csIdx = (csIdx + 1) % projects.length;
  csTab = "problem";
  fillCase(true);
});
cs.addEventListener("close", () => csOpener?.focus?.());

document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-case]");
  if (b && !b.closest("#cmd")) openCase(b.dataset.case, b);
});

// close any dialog with its [data-close] button or a click on the backdrop
$$("dialog").forEach((d) => {
  d.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) return d.close();
    if (e.target === d && d !== $("#menu")) {
      const r = d.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside || d.id === "cmd") d.close();
    }
  });
});

// ---------- "Tap" cursor over the phones ----------
const cursor = $("#cursor");
document.addEventListener(
  "pointermove",
  (e) => {
    if (e.pointerType !== "mouse") return;
    const over = e.target.closest?.(".wk-screen");
    cursor.classList.toggle("is-on", !!over);
    if (over) cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
  },
  { passive: true },
);

// ---------- Magnetic buttons ----------
let magEl = null;
document.addEventListener(
  "pointermove",
  (e) => {
    if (reduceMotion.matches || e.pointerType !== "mouse") return;
    const el = e.target.closest?.("[data-magnetic]");
    if (magEl && magEl !== el) {
      magEl.style.transform = "";
      magEl = null;
    }
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * 0.3).toFixed(1)}px, ${((e.clientY - r.top - r.height / 2) * 0.4).toFixed(1)}px)`;
    magEl = el;
  },
  { passive: true },
);

// ---------- Header: progress bar, active tab, back-to-top ring ----------
const bar = $("#progressBar"),
  ring = $("#topRing"),
  toTop = $("#toTop");
const tabs = $$(".tab");
const SECS = ["about", "work", "experience", "activity", "hiring", "contact"];
const TAB_FOR = { activity: "experience" };
let scrollRaf = 0;
function paint() {
  scrollRaf = 0;
  const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  const p = Math.min(1, Math.max(0, scrollY / max));
  bar.style.transform = `scaleX(${p.toFixed(4)})`;
  ring.style.strokeDashoffset = (144.5 * (1 - p)).toFixed(1);
  toTop.classList.toggle("is-on", scrollY > innerHeight * 1.5);
  let active = "about";
  for (const id of SECS) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top < innerHeight * 0.4) active = id;
  }
  active = TAB_FOR[active] || active;
  tabs.forEach((t) =>
    t.getAttribute("href") === "#" + active ? t.setAttribute("aria-current", "location") : t.removeAttribute("aria-current"),
  );
}
addEventListener("scroll", () => (scrollRaf ||= requestAnimationFrame(paint)), { passive: true });
addEventListener("resize", paint);
paint();

// ---------- Light theme (saved in localStorage) ----------
const themeBtn = $("#themeBtn");
const metaTheme = $('meta[name="theme-color"]');
function setTheme(light) {
  document.documentElement.classList.toggle("light", light);
  themeBtn.setAttribute("aria-pressed", String(light));
  themeBtn.setAttribute("aria-label", light ? "Dark theme" : "Light theme");
  metaTheme.content = light ? "#f4f1e9" : "#0b0e16";
  try {
    localStorage.setItem("dp-theme", JSON.stringify({ theme: light ? "light" : "dark" }));
  } catch (e) {}
}
setTheme(document.documentElement.classList.contains("light"));
themeBtn.addEventListener("click", () => setTheme(!document.documentElement.classList.contains("light")));

// ---------- Ctrl+K command menu ----------
const cmd = $("#cmd"),
  cmdInput = $("#cmdInput");
const rows = $$(".cmd-row", cmd),
  heads = $$(".cmd-g", cmd);
const tips = ["try: Flutter apps", "try: download CV", "try: QR scanner", "try: contact"];
let sel = 0,
  shown = rows,
  tipT;
function filterCmd() {
  const q = cmdInput.value.trim().toLowerCase();
  shown = rows.filter((r) => {
    const hit = !q || (r.textContent + " " + r.dataset.g).toLowerCase().includes(q);
    r.hidden = !hit;
    return hit;
  });
  heads.forEach((h) => (h.hidden = !shown.some((r) => r.dataset.g === h.dataset.g)));
  $("#cmdEmpty").hidden = shown.length > 0;
  $("#cmdCount").textContent = `${shown.length} results`;
  sel = Math.min(sel, Math.max(0, shown.length - 1));
  mark();
}
function mark() {
  rows.forEach((r) => {
    r.classList.remove("sel");
    r.setAttribute("aria-selected", "false");
  });
  const r = shown[sel];
  if (r) {
    r.classList.add("sel");
    r.setAttribute("aria-selected", "true");
    r.scrollIntoView({ block: "nearest" });
  }
}
function openCmd() {
  if ($("#menu").open) $("#menu").close();
  cmdInput.value = "";
  sel = 0;
  filterCmd();
  cmd.showModal();
  cmdInput.focus();
  let k = 0;
  clearInterval(tipT);
  if (!reduceMotion.matches) tipT = setInterval(() => (cmdInput.placeholder = tips[++k % tips.length]), 2600);
}
function runRow(r) {
  if (!r) return;
  cmd.close();
  if (r.hasAttribute("data-copy")) return copyEmail();
  if (r.dataset.case) return openCase(r.dataset.case);
  r.click();
}
cmd.addEventListener("close", () => clearInterval(tipT));
cmdInput.addEventListener("input", () => {
  sel = 0;
  filterCmd();
});
cmdInput.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    const n = shown.length;
    if (n) sel = (sel + (e.key === "ArrowDown" ? 1 : n - 1)) % n;
    mark();
  } else if (e.key === "Enter") {
    e.preventDefault();
    const r = shown[sel];
    if (r && !r.dataset.case && !r.hasAttribute("data-copy")) {
      cmd.close();
      location.href = r.href;
    } else runRow(r);
  }
});
rows.forEach((r, i) => {
  r.addEventListener("mouseenter", () => {
    sel = shown.indexOf(r);
    mark();
  });
  r.addEventListener("click", (e) => {
    if (r.dataset.case || r.hasAttribute("data-copy")) {
      e.preventDefault();
      runRow(r);
    } else cmd.close();
  });
});
$("#cmdBtn").addEventListener("click", openCmd);
addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    cmd.open ? cmd.close() : openCmd();
  }
});

// ---------- Fullscreen menu ----------
const menu = $("#menu"),
  menuBtn = $("#menuBtn");
menuBtn.addEventListener("click", () => {
  menu.showModal();
  menuBtn.setAttribute("aria-expanded", "true");
  $("[data-close]", menu).focus();
});
menu.addEventListener("close", () => menuBtn.setAttribute("aria-expanded", "false"));
$$("a", menu).forEach((a) => a.addEventListener("click", () => menu.close()));

// ---------- Kathmandu time ----------
function tickTime() {
  let t = "";
  try {
    t = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Kathmandu", hour: "numeric", minute: "2-digit" }).format(new Date());
  } catch (e) {}
  $$("[data-ktm]").forEach((el) => (el.textContent = t));
}
tickTime();
setInterval(tickTime, 30000);

// ---------- About: statement words light up as you scroll ----------
$$("[data-words]").forEach((p) => {
  const hi = new Set((p.dataset.hi || "").split(","));
  const from = +p.dataset.hiFrom || 0;
  const words = p.textContent.trim().split(/\s+/);
  p.setAttribute("aria-label", p.textContent.trim());
  p.innerHTML = words
    .map((w, i) => `<span class="w" aria-hidden="true" style="--c: ${i >= from && hi.has(w) ? "#57d687" : "#e7e9ef"}">${esc(w)} </span>`)
    .join("");
});

// ---------- Experience: sideways row with arrows and a ruler ----------
const expRow = $("#expRow"),
  ms = $$(".ms", expRow),
  expFill = $("#expFill");
let expActive = 0;
function expSync() {
  const max = expRow.scrollWidth - expRow.clientWidth;
  const p = max > 0 ? expRow.scrollLeft / max : 0;
  expActive = Math.round(p * (ms.length - 1));
  ms.forEach((m, i) => m.classList.toggle("is-on", i === expActive));
  expFill.style.width = Math.round((p * 0.8 + 0.2 * (expActive / (ms.length - 1))) * 100) + "%";
}
function expGo(i) {
  const card = ms[i];
  if (!card) return;
  expRow.scrollTo({ left: card.offsetLeft - ms[0].offsetLeft, behavior: reduceMotion.matches ? "auto" : "smooth" });
}
expRow.addEventListener("scroll", () => requestAnimationFrame(expSync), { passive: true });
$("#expPrev").addEventListener("click", () => expGo(Math.max(0, expActive - 1)));
$("#expNext").addEventListener("click", () => expGo(Math.min(ms.length - 1, expActive + 1)));
expSync();

// ---------- Activity: GitHub graph, repos, chess.com ----------
// Snapshot of the GitHub contribution graph (one digit per day from 2025-12-21), used
// until the live data loads or if it can't be reached.
const GH_SNAPSHOT = {
  start: "2025-12-21",
  levels:
    "00000000000024000000000000000000000000000000000000000000000000020211000000000000000000020000000000000000000000000000000000000020000003000000000000000000000000000000000000003000000000000000000000100100200000000000300000004000020030000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
  total: 52,
};
const LANG = { Dart: "#00b4ab", HTML: "#e34c26", CSS: "#663399", Python: "#3572a5", "C#": "#178600", JavaScript: "#f1e05a", Kotlin: "#a97bff", Swift: "#f05138" };

function drawHeat(days) {
  // days: [{date: "YYYY-MM-DD", level: 0-4, count?}], oldest first, starting on a Sunday
  const grid = $("#heatGrid");
  grid.innerHTML = days.map((d) => `<i class="l${d.level}" title="${d.count != null ? d.count + " on " : ""}${d.date}"></i>`).join("");
  const months = [],
    seen = new Set();
  days.forEach((d, i) => {
    const dt = new Date(d.date + "T00:00:00");
    const key = dt.getFullYear() * 12 + dt.getMonth();
    if (dt.getDate() <= 7 && dt.getDay() === 0 && !seen.has(key)) {
      seen.add(key);
      months.push(`<span style="grid-column: ${Math.floor(i / 7) + 1} / span 3">${dt.toLocaleString("en", { month: "short" })}</span>`);
    }
  });
  $("#heatMonths").innerHTML = months.join("");
  const active = days.filter((d) => d.level > 0).length;
  $("#ghDays").textContent = active;
  return active;
}
const snapDays = [...GH_SNAPSHOT.levels].map((c, i) => {
  const d = new Date(GH_SNAPSHOT.start + "T00:00:00");
  d.setDate(d.getDate() + i);
  return { date: d.toISOString().slice(0, 10), level: +c };
});
drawHeat(snapDays);
$("#heatGrid").setAttribute("aria-label", `GitHub contribution graph: ${GH_SNAPSHOT.total} contributions in the last year`);

function drawLangs(counts) {
  const top = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);
  $("#langBar").innerHTML = top.map(([l, n]) => `<span style="flex: ${n}; background: ${LANG[l] || "#868ca0"}"></span>`).join("");
  $("#langList").innerHTML = top
    .map(([l, n]) => `<li><span class="dot" style="background: ${LANG[l] || "#868ca0"}"></span>${esc(l)} · ${n} repo${n > 1 ? "s" : ""}</li>`)
    .join("");
}
function drawRepos(repos) {
  $("#repoList").innerHTML = repos
    .filter((r) => !r.fork && r.name !== GITHUB_USER)
    .slice(0, 4)
    .map(
      (r) => `<a href="${esc(r.html_url)}"><b>${esc(r.name)}</b><span><span class="dot" style="background: ${LANG[r.language] || "#868ca0"}"></span>${esc(r.language || "Code")} · pushed ${new Date(r.pushed_at).toLocaleString("en", { month: "short", year: "numeric" })}</span></a>`,
    )
    .join("");
}
// snapshot from Dec 2026, replaced by the live data below
drawLangs({ Dart: 4, HTML: 3, CSS: 2, Python: 2, "C#": 2 });
drawRepos(
  [
    ["My-portfolio", "CSS", "2026-11-24"],
    ["digital_khata_new", "Dart", "2026-07-14"],
    ["househunt", "Dart", "2026-07-08"],
    ["khata-backend", "Python", "2026-06-11"],
  ].map(([name, language, pushed_at]) => ({ name, language, pushed_at, html_url: `https://github.com/${GITHUB_USER}/${name}` })),
);

// Live data, loaded once the section gets close to the screen
let activityLoaded = false;
new IntersectionObserver(
  ([en], io) => {
    if (!en.isIntersecting || activityLoaded) return;
    activityLoaded = true;
    io.disconnect();
    fetch(`https://api.github.com/users/${GITHUB_USER}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((u) => ($("#ghRepos").textContent = u.public_repos))
      .catch(() => {});
    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((repos) => {
        if (!Array.isArray(repos) || !repos.length) return;
        const counts = {};
        repos.forEach((r) => r.language && (counts[r.language] = (counts[r.language] || 0) + 1));
        drawLangs(counts);
        drawRepos(repos);
      })
      .catch(() => {});
    // GitHub has no public API for the contribution graph, so this uses a free community mirror of it
    fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        let days = d.contributions || [];
        if (!days.length) return;
        while (days.length && new Date(days[0].date + "T00:00:00").getDay() !== 0) days = days.slice(1);
        drawHeat(days);
        const total = d.total ? Object.values(d.total)[0] : days.reduce((s, x) => s + x.count, 0);
        $("#ghTotal").textContent = total;
        $("#heatGrid").setAttribute("aria-label", `GitHub contribution graph: ${total} contributions in the last year`);
      })
      .catch(() => {});
    if (CHESS_USER) loadChess();
  },
  { rootMargin: "600px 0px" },
).observe($("#activity"));

function loadChess() {
  const card = $("#chessCard");
  card.hidden = false;
  $("#chessHandle").textContent = "@" + CHESS_USER;
  $("#chessHandle").href = `https://www.chess.com/member/${encodeURIComponent(CHESS_USER)}`;
  $("#chessPath").textContent = CHESS_USER;
  fetch(`https://api.chess.com/pub/player/${encodeURIComponent(CHESS_USER.toLowerCase())}/stats`)
    .then((r) => (r.ok ? r.json() : Promise.reject()))
    .then((s) =>
      $$("[data-chess]").forEach((dd) => {
        const k = dd.dataset.chess,
          v = s[k];
        dd.textContent = k === "tactics" ? v?.highest?.rating ?? "—" : v?.last?.rating ?? "—";
      }),
    )
    .catch(() => {});
}

// ---------- Hiring: 60-second / full toggle, FAQ ----------
$$(".switch [data-mode]").forEach((b) =>
  b.addEventListener("click", () => {
    const long = b.dataset.mode === "long";
    $$(".switch [data-mode]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    const show = long ? $("#hireLong") : $("#hireShort");
    $("#hireLong").hidden = !long;
    $("#hireShort").hidden = long;
    show.classList.remove("fade-in");
    void show.offsetWidth;
    show.classList.add("fade-in");
  }),
);
$$(".faq-q button").forEach((b) =>
  b.addEventListener("click", () => {
    const qa = b.closest(".faq-q"),
      open = !qa.classList.contains("is-open");
    $$(".faq-q").forEach((x) => {
      x.classList.remove("is-open");
      $("button", x).setAttribute("aria-expanded", "false");
    });
    if (open) {
      qa.classList.add("is-open");
      b.setAttribute("aria-expanded", "true");
    }
  }),
);

// ---------- Contact ----------
let copyT;
function copyEmail() {
  const label = $("#copyLabel");
  const done = () => {
    label.textContent = "Copied ✓";
    label.classList.add("is-done");
    clearTimeout(copyT);
    copyT = setTimeout(() => {
      label.textContent = "Copy";
      label.classList.remove("is-done");
    }, 1800);
  };
  try {
    navigator.clipboard.writeText(EMAIL).then(done, () => (location.href = "mailto:" + EMAIL));
  } catch (e) {
    location.href = "mailto:" + EMAIL;
  }
}
$("#copyEmail").addEventListener("click", copyEmail);

let topic = "A full-time role";
$$(".topics button").forEach((b) =>
  b.addEventListener("click", () => {
    topic = b.dataset.topic;
    $$(".topics button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  }),
);
const form = $("#contactForm"),
  formErr = $("#formErr");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = form.name.value.trim(),
    email = form.email.value.trim(),
    message = form.message.value.trim();
  if (!name || !message) return (formErr.textContent = "Please add your name and a message.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return (formErr.textContent = "That email doesn't look right.");
  formErr.textContent = "";
  const btn = $(".send", form);
  btn.disabled = true;
  btn.textContent = "Sending…";
  try {
    const fd = new FormData();
    fd.append("name", name);
    fd.append("_replyto", email);
    fd.append("topic", topic);
    fd.append("message", message);
    const res = await fetch(FORM_URL, { method: "POST", body: fd, headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error("send failed");
    $("#sentName").textContent = ", " + name.split(" ")[0];
    form.hidden = true;
    $("#formSent").hidden = false;
    $("#sendAnother").focus();
  } catch (err) {
    formErr.textContent = "That didn't go through. Try again, or WhatsApp me directly.";
  } finally {
    btn.disabled = false;
    btn.textContent = "Send message →";
  }
});
$("#sendAnother").addEventListener("click", () => {
  form.reset();
  form.hidden = false;
  $("#formSent").hidden = true;
  form.name.focus();
});
