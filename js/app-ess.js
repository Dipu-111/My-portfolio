// ESS (Employee Self-Service), rebuilt from mobile_erp branch 160-separate-ess-module, demo data only.
// Dart sources (features/ess/screen): ess_navigation_screen.dart, ess_dashboard.dart,
// nepali_calandar_widget_new.dart, ess_calendar_page.dart, profile_page_ess.dart, leave_screen.dart,
// loan_screen.dart, assigned_task_page.dart, create_todo_screen.dart, missing_punch / overtime /
// travel request screens; plus attendance_screen.dart, eod_screen.dart and custom_drawer.dart
Object.assign(ICONS, {
  mail: "M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z",
  eye: "M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z",
  chat: "M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18z",
  receipt: "M19.5 3.5L18 2l-1.5 1.5L15 2l-1.5 1.5L12 2l-1.5 1.5L9 2 7.5 3.5 6 2 4.5 3.5 3 2v20l1.5-1.5L6 22l1.5-1.5L9 22l1.5-1.5L12 22l1.5-1.5L15 22l1.5-1.5L18 22l1.5-1.5L21 22V2l-1.5 1.5zM18 17H6v-2h12v2zm0-4H6v-2h12v2zm0-4H6V7h12v2z",
});

// Demo month: 1 Mangsir 2083 is Tuesday 17 Nov 2026 and today is 8 Mangsir
const ESS_MONTH = "Mangsir";
const ESS_TODAY = 8;
const essMiti = (d) => `2083-08-${String(d).padStart(2, "0")}`;
const essAd = (d) => (d <= 14 ? `${16 + d} Nov 2026` : `${d - 14} Dec 2026`);
const essDays = { 1: "P", 2: "P", 3: "P*", 4: "A", 5: "W", 6: "H", 7: "P" };
const essDayStatus = {
  P: ["Present", "#DCFCE7", "#B8F7CF", "#016630"],
  A: ["Absent", "#FFE2E2", "#FFC9C9", "#9E0711"],
  H: ["Holiday", "#F3E8FF", "#E9D4FF", "#6D10B0"],
  "P*": ["Unapproved", "#FFFCCC", "#FFEE00", "#8C0404"],
  W: ["Weekend", "#EF9A9A", "#E57373", "#8C0404"],
};
const essEvents = [
  ["Meeting", "11:00 AM", 10, "Monthly Review", "Targets and pending work for the month", "Demo User, Sample Staff, Test Staff"],
  ["Training", "2:30 PM", 14, "Safety Training", "Short session for all departments", ""],
];

const essScreen = `
  <div class="app ess">
    <div data-top></div>
    <div class="es-body" data-pane></div>
    <div data-foot></div>
    <div class="scrim" data-act="close-sheet"></div>
    <div class="ap-dlg" data-dlg></div>
    <div class="es-drawer" data-drawer>
      <div class="es-dhead"><div>${[["factory", "Demo Company Pvt. Ltd."], ["card", "600000000"], ["person", "Demo User"], ["db", "Demo Database"]].map(([i, t]) => `<span>${ic(i)}${t}</span>`).join("")}</div><i>ESS</i></div>
      ${[["leave", "cal", "Leave Request"], ["loan", "money", "Loan/Advance Request"], ["travel", "route", "Travel Request"], ["punch", "clock", "Missing Punch Request"], ["ot", "hourglass", "Overtime Request"]]
        .map(([v, i, t]) => `<button data-act="ess-page" data-v="${v}"><i>${ic(i)}</i>${t}</button>`)
        .join("")}
    </div>
    <div class="toast-in"></div>
  </div>`;

function essState(app) {
  if (!app.ess)
    app.ess = {
      tab: "dash", // bottom tab: dash | cal | prof
      page: "", // pushed page, see essPages
      back: [],
      day: "0", // Today | Yesterday | MTD
      in: "",
      out: "",
      pay: false,
      payTab: "0",
      cal: "0",
      prio: "All",
      todos: [
        ["Submit monthly report", "Attendance and leave summary for the department", "High", 9],
        ["Update KYC documents", "Upload the renewed citizenship copy", "Medium", 12],
        ["Book meeting room", "For the monthly review", "Low", 10],
      ].map(([t, d, p, due], id) => ({ id: String(id), t, d, p, due, done: false })),
      leave: [
        { type: "Home Leave", from: 18, to: 19, days: "2", note: "Family function", s: "P", at: 7 },
        { type: "Sick Leave", from: 21, to: 21, days: "1", note: "Medical checkup", s: "A", at: 3 },
        { type: "Unpaid Leave", from: 25, to: 25, days: "1", note: "Personal work", s: "R", at: 2 },
      ],
      loan: [
        { type: "Advance", amt: "15000", note: "Festival expenses", s: "P", at: 6 },
        { type: "Loan", amt: "50000", note: "House repair", s: "A", at: 1 },
      ],
      punch: [
        { type: "Check Out", time: "05:45 PM", note: "Forgot to punch out", s: "P", at: 3 },
        { type: "Check In", time: "09:50 AM", note: "Phone was off", s: "A", at: 2 },
      ],
      ot: [
        { at: 7, hours: "2", note: "Month end stock count", s: "P" },
        { at: 2, hours: "1.5", note: "Urgent dispatch", s: "A" },
      ],
      travel: [
        { type: "Local", visit: "Client Visit", from: 11, to: 12, amt: "5000", note: "Demo client meeting", s: "P", at: 7 },
        { type: "Domestic", visit: "Training", from: 22, to: 23, amt: "8000", note: "Branch training", s: "A", at: 1 },
      ],
    };
  return app.ess;
}

// ---------- shared pieces ----------
const essNum = (n) => Number(n || 0).toLocaleString("en-IN");
const essEsc = (t) => String(t).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const essTag = ([t, bg, bd, fg]) => `<em class="es-tag" style="background:${bg};border-color:${bd};color:${fg}">${t}</em>`;
const essState3 = (s) => `<em class="es-st ${s}">${{ A: "Approved", R: "Rejected", P: "Pending" }[s]}</em>`;
const essSeg = (act, labels, on, round) =>
  `<div class="es-seg${round ? " round" : ""}">${labels.map((l, i) => `<button class="${String(i) === on ? "hi" : ""}${l === "Deductions" ? " red" : ""}" data-act="${act}" data-v="${i}">${l}</button>`).join("")}</div>`;
const essStat = (l, n, a, b, bg) => `<div style="background:${bg}"><i style="background:linear-gradient(135deg,${a},${b})">${n}</i>${l}</div>`;
const essTile = (act, v, label, g1, g2, color, icon) =>
  `<button data-act="${act}" data-v="${v}" style="background:linear-gradient(135deg,${g1},${g2})"><i style="background:${color}">${ic(icon)}</i>${label}</button>`;
const essRow = (icon, color, label, value) => `<div class="es-row"><i style="color:${color}">${ic(icon)}</i><p><small>${label}</small>${value}</p></div>`;

// Month grid; cell(day) returns the class and marker for that day
function essCal(cell) {
  const heads = "SMTWTFS".split("").map((d, i) => `<b class="${i === 6 ? "sat" : ""}">${d}</b>`);
  const days = Array.from({ length: 30 }, (_, i) => {
    const d = i + 1,
      sat = (i + 2) % 7 === 6, // the month starts on a Tuesday
      [act, cls = "", bg = ""] = cell(d);
    return `<button data-act="${act}" data-v="${d}" class="${cls}${d === ESS_TODAY ? " now" : ""}${sat ? " sat" : ""}"><i${bg ? ` style="background:${bg}"` : ""}>${d}</i></button>`;
  });
  return `<div class="es-cal"><h5>${ESS_MONTH} - 2083<span data-act="toast" data-v="The demo has data for this month only">${ic("chev")}</span><span data-act="toast" data-v="The demo has data for this month only">${ic("chev")}</span></h5><div>${heads.join("")}<u></u><u></u>${days.join("")}</div></div>`;
}

// ---------- dashboard ----------
function essAttendance(st) {
  if (st.day === "1") {
    const box = (l, t, s, g) => `<div class="es-io">${l}<p style="background:linear-gradient(135deg,${g})"><b>${t}</b>${s}</p></div>`;
    return `<div class="es-2">${box("IN", "10:12", "AM - Late", "#FF6366,#FF1F56")}${box("OUT", "06:15", "PM - On Time", "#FF8803,#FD9900")}</div>
      <div class="es-dep"><p>Late Departure<small>Left 0.25 hrs Late</small></p><b>0.25</b></div>`;
  }
  const present = 3 + (st.in ? 1 : 0);
  if (st.day === "2")
    return `<div class="es-stats">
      ${essStat("Present", present, "#88E788", "#46B446", "#EFF6FF")}${essStat("Absent", 1, "#FF5F5F", "#B72225", "#F0FDF4")}${essStat("Leave", 0, "#C17AFF", "#980FFA", "#FFF7ED")}${essStat("Holiday", 1, "#00D2F2", "#0092B8", "#FFF7ED")}
      ${essStat("Overtime", 1, "#99A1AE", "#495565", "#FFF7ED")}${essStat("Late Arrival", 1, "#FDC700", "#FF6800", "#FAF5FF")}${essStat("Early<br>Departure", 0, "#FAFF00", "#9C9E20", "#FFF7ED")}</div>
      <div class="es-work"><p>Total Working Days<small>November 2026</small></p>${ic("trend")}<b>6</b></div>`;
  const slot = (v, label, t) =>
    `<div>${t ? `<small>${ic("clock")}${label}</small><b>${t}</b>` : `<button data-act="ess-locate" data-v="${v}">${ic("clock")}${label}</button>`}</div>`;
  const mini = (n, l, g, c, c2) => `<div style="background:linear-gradient(135deg,${g});color:${c2}"><b style="color:${c}">${n || "&nbsp;"}</b>${l}</div>`;
  return `<div class="es-att"><p>${ic("clock")}Attendance<span>Tue, Nov 24, 2026</span></p><div class="es-2">${slot("in", "Check In", st.in)}${slot("out", "Check Out", st.out)}</div></div>
    <div class="es-mini">${mini(st.out && "08:04", "Hours", "#EEF5FE,#DAEAFE", "#1447E6", "#155CFB")}${mini(st.in ? 2 : 1, "This Week", "#F0FDF4,#DBFBE6", "#008235", "#00A63E")}${mini(st.in ? "100.00 %" : "50.00 %", "Attendance", "#FAF5FE,#F2E7FE", "#8200DA", "#9810FA")}</div>`;
}
function essPayslip(st) {
  const earn = [["Basic", 30000], ["Dearness Allowance", 7380], ["Transport Allowance", 3000]],
    ded = [["Provident Fund", 3000], ["Income Tax", 404], ["Advance", 2500]],
    sum = (l) => l.reduce((s, r) => s + r[1], 0),
    line = (l, n, c = "#0E162B") => `<p>${l}<span style="color:${c}">${essNum(n)}</span></p>`;
  return `<div class="es-card es-pay"><h5>Pay Slip For Month - ${ESS_MONTH}<button data-act="ess-pay" aria-label="Show or hide pay slip">${ic("eye")}</button></h5>
    ${st.pay ? `${essSeg("ess-paytab", ["Earnings", "Deductions"], st.payTab)}${(st.payTab === "0" ? earn : ded).map((r) => line(...r)).join("")}<hr>${line("Total Earnings:", sum(earn), "#008235")}${line("Total Deductions:", sum(ded), "#C10007")}${line("Net Pay:", sum(earn) - sum(ded), "#008235")}` : ""}</div>`;
}
const essDash = (st) => `
  <div class="es-card big">${essSeg("ess-day", ["Today", "Yesterday", "MTD"], st.day)}${essAttendance(st)}</div>
  <div class="es-card"><h5>Quick Actions</h5><div class="es-qa">
    ${essTile("ess-select", "", "Check\nIn/Out", "#EEF5FE", "#DAEAFE", "#2B7FFF", "clock")}
    ${essTile("ess-page", "leave", "Apply\nLeave", "#F5ECFF", "#EAD7FF", "#AD46FF", "cal")}
    ${essTile("ess-page", "loan", "Loan\nAdvance", "#E8FEEB", "#D3FAD8", "#27AE60", "receipt")}
    ${essTile("ess-page", "task", "Assigned\nTask", "#FFF4E9", "#FFE4C2", "#F2994A", "task")}
  </div></div>
  <div class="es-card">
    ${essCal((d) => {
      const s = d === ESS_TODAY && st.in ? "P" : essDays[d];
      return ["ess-drill", "", s && s !== "W" ? essDayStatus[s][1] : ""];
    })}
    <div class="es-tags">${essTag(essDayStatus.P)}${essTag(essDayStatus.A)}${essTag(essDayStatus.H)}${essTag(["P*-Unapproved", ...essDayStatus["P*"].slice(1)])}</div>
  </div>
  ${essPayslip(st)}`;

// ---------- calendar and profile tabs ----------
const essLabel = (t, bg = "#BBDEFB") => `<em class="es-lab" style="background:${bg}">${t}</em>`;
function essCalendar(st) {
  const leaves = st.leave
    .map(
      (l) => `<div class="es-lv"><i>D</i><div><b>Demo User</b><span>${l.type} • ${l.days} day</span><p>${essMiti(l.from).replaceAll("-", "/")} - ${essMiti(l.to).replaceAll("-", "/")}${essState3(l.s)}</p></div></div>`,
    )
    .join("");
  return `
  <div class="es-card">${essSeg("ess-cal", ["Calendar", "Leave Status"], st.cal, true)}
    ${st.cal === "0" ? `${essCal((d) => (d === 6 ? ["ess-holiday", "hol"] : ["ess-none"]))}<button class="es-info" data-act="ess-legend" aria-label="Status details">${ic("info")}</button>` : `<div class="es-lvs">${leaves}</div>`}</div>
  <div class="es-card pad"><h5 class="l"><span style="color:#4CAF50">${ic("cal")}</span>Today's Schedule</h5><hr><p>Prepare the monthly attendance report</p></div>
  <div class="es-card pad">${essLabel("Events")}
    ${essEvents.map(([, t, d, n, about, who], i) => `<button class="es-ev" data-act="ess-event" data-v="${i}"><small>${t}${who ? `<br>${ic("group")} ${who.split(",").length}` : ""}</small><span><b>${essAd(d)}</b>${n}<small>${about}</small></span></button>`).join("")}</div>
  <button class="es-card pad es-all" data-act="ess-page" data-v="todo">${essLabel("To-do List")}<span>View All${ic("chev")}</span></button>
  <div class="es-card pad">${essLabel("Policy", "#C8E6C9")}<p class="dim">Office hours are 10:00 AM to 6:00 PM, Sunday to Friday. Apply for leave before the start date.</p></div>`;
}
const essProfile = () => `
  <div class="es-prof"><div>${ic("person")}</div><b>Demo User</b><span>Thumb Id: 1024</span></div>
  ${[["person", "#2196F3", "Profile", "Demo User"], ["mail", "#2196F3", "Email", "demo@example.com"], ["call", "#4CAF50", "Phone", "9800000000"], ["pin", "#F44336", "Address", "Kathmandu"], ["cal", "#F66F9C", "Birthday", "2000-01-01"], ["factory", "#FF9800", "Department", "Demo Department"], ["cal", "#673AB7", "Joining Date", "01 Jan 2025"]].map((r) => essRow(...r)).join("")}
  <div class="es-card big"><h5>Quick Actions</h5><button class="es-row out" data-act="toast" data-v="This is a demo, you stay logged in"><i style="color:#FF5252">${ic("logout")}</i><p>Logout</p>${ic("chev")}</button></div>`;

// ---------- pushed pages ----------
// Request forms: [key, label, options or input type, default]
const essForms = {
  leave: ["Leave Request", "Request", [["type", "Leave Type", ["Home Leave", "Sick Leave", "Unpaid Leave"]], ["from", "From Miti", "miti", 15], ["to", "To Miti", "miti", 15], ["note", "Remarks", "text"]]],
  loan: ["Loan Request", "Request", [["type", "Type", ["Advance", "Loan"]], ["amt", "Req. Amount", "num"], ["sch", "Payment Schedule", ["Monthly", "Yearly"]], ["cut", "Deduct Per Month", "num"], ["note", "Reason", "text"]]],
  punch: ["Missing Punch Request", "Save", [["type", "Select Punch Type", ["Check In", "Check Out"]], ["time", "Punch Time", ["09:45 AM", "10:00 AM", "05:45 PM", "06:00 PM"]], ["note", "Remarks", "text"]]],
  ot: ["Overtime Request", "Submit Request", [["at", "Miti (Date)", "miti", 8], ["hours", "Overtime in Hours *", "num"], ["note", "Remarks", "text"]]],
  travel: ["Travel Request", "Submit", [["type", "Select Travel Type", ["Local", "Domestic"]], ["visit", "Select Visit Type", ["Client Visit", "Training"]], ["from", "Start Date", "miti", 15], ["to", "End Date", "miti", 16], ["amt", "Advance Amount", "num"], ["note", "Remarks", "text"]]],
};
const essLeft = { "Home Leave": [18, 7], "Sick Leave": [12, 2], "Unpaid Leave": [0, 0] };
const essBal = (t) =>
  `<b class="lt">${t}</b>Eligible Leave: ${essLeft[t][0]}<br>Remaining Leave: ${essLeft[t][0] - essLeft[t][1]}<br>Taken Leave: ${essLeft[t][1]}`;
document.addEventListener("change", (e) => {
  const box = e.target.matches('.ess [data-k="type"]') && e.target.closest(".app").querySelector("[data-bal]");
  if (box) box.innerHTML = essBal(e.target.value);
});
function essForm(k) {
  const opt = (v, t, on) => `<option value="${v}"${on ? " selected" : ""}>${t}</option>`;
  const field = ([key, label, kind, def]) => {
    const pick = Array.isArray(kind)
      ? kind.map((o) => opt(o, o)).join("")
      : kind === "miti" && Array.from({ length: 30 }, (_, i) => opt(i + 1, essMiti(i + 1), i + 1 === def)).join("");
    return `<label class="es-f">${label}${pick ? `<select data-k="${key}">${pick}</select>` : `<input data-k="${key}" maxlength="${kind === "num" ? 6 : 60}"${kind === "num" ? ' inputmode="decimal"' : ""}>`}</label>`;
  };
  const balance =
    k === "leave"
      ? `<div class="es-bal" data-bal>${essBal("Home Leave")}</div>`
      : k === "loan"
        ? `<div class="es-bal">Adv. Amt: <b>50,000</b><br>Ded. Amt: <b>20,000</b><hr>Balance: <b>30,000</b></div>`
        : "";
  return `<div class="es-form">${k === "leave" ? balance : ""}${essForms[k][2].map(field).join("")}${k === "loan" ? balance : ""}<button class="es-go" data-act="ess-send" data-v="${k}">${essForms[k][1]}</button></div>`;
}
const essBox = (l, v, bg) => `<div class="es-box"><small>${l}</small><span style="background:${bg}">${v}</span></div>`;
const essNote = (r) => `<p class="es-note">${ic("chat")}<span>${essEsc(r.note)}</span></p>`;
const essReq = (icon, r, mid) => `
  <div class="es-req"><div class="t"><p>${icon}${r.type}</p><div class="es-box"><small>Req. Date</small><span>${essMiti(r.at)}</span></div></div>
    <p class="who">${ic("person")}Demo User</p>${mid}<div class="t">${essNote(r)}${essState3(r.s)}</div>${r.s === "A" ? "<hr><p><b>Approved By:</b> Sample Manager</p>" : ""}</div>`;
const essCards = {
  leave: (r) => essReq(ic("cal"), r, `<div class="r">${essBox("From", essMiti(r.from), "#DFDFDF")}${essBox("To", essMiti(r.to), "#F3CBCB")}${essBox("Days", r.days, "#CBF3F1")}</div>`),
  loan: (r) => essReq(`<i class="es-la">${r.type[0]}</i>`, r, `<div class="r in">${essBox("Req. Amt.", `Rs. ${essNum(r.amt)}`, "#CBF3F1")}</div>`),
  punch: (r) => `
    <div class="es-req line"><div class="t band ${r.s}"><p>${ic("clock")}${r.type === "Check In" ? "Punch In Time" : "Punch Out Time"}</p><span>Requested Date<br>${essMiti(r.at)}</span></div>
      <div class="t"><div class="es-pt"><span>${ic(r.type === "Check In" ? "login" : "logout")}${r.type}</span>${essMiti(r.at)}, <b>${r.time}</b></div>${essState3(r.s)}</div>${essNote(r)}
      ${r.s === "A" ? `<hr><div class="t"><span><small>Approved by</small><br>Sample Manager</span><span><small>Approved Date:</small><br>${essMiti(r.at + 1)}</span></div>` : ""}</div>`,
  ot: (r) => `
    <div class="es-req"><div class="t"><p class="who">${ic("person")}<span>Demo User<small>Emp # 1024</small></span></p>${essState3(r.s)}</div><hr>
      <div class="es-2 g"><span>${ic("cal")}Date: ${essMiti(r.at)}</span><span>${ic("hourglass")}Hours: ${essEsc(r.hours)}</span></div>
      <p class="es-note">${ic("person")}<span>Approved By: ${r.s === "A" ? "Sample Manager" : "-"}</span></p>${essNote(r)}</div>`,
  travel: (r, i, n) => `
    <div class="es-req line"><div class="t"><p><b>RQ${100 + n - i}</b><em class="es-tag" style="background:#EFF6FF;border-color:#BDDAFF;color:#1447E6">Single</em></p>${essState3(r.s)}</div>
      <div class="t"><p class="es-note">${ic("pin")}<span>${r.type}</span></p><em class="es-vis">${r.visit}</em></div>
      <p class="es-note">${ic("cal")}<span>${essMiti(r.from)} to ${essMiti(r.to)}</span></p><hr>
      <div class="t"><span>Rs. ${essNum(r.amt)}</span><span class="dim">${essMiti(r.at)}</span></div>${essNote(r)}</div>`,
};
const essList = (k) => (st) => st[k].map((r, i) => essCards[k](r, i, st[k].length)).join("");

const essPunch = (isIn) => `
  <div class="es-clock ${isIn ? "" : "out"}">${ic("clock")}<p><b>${isIn ? "9:41 AM" : "5:45 PM"}</b>Tuesday, 24 Nov</p></div>
  <h6><span style="color:#2196F3">${ic("camera")}</span>Upload (Optional)</h6>
  <button class="es-pic" data-act="ess-photo">${ic("camera")}<span>Take Picture</span></button>
  <h6>Remarks (Optional)</h6><textarea rows="4" maxlength="120" placeholder="Add remarks..." aria-label="Remarks"></textarea>`;

const essPrio = { High: "#F44336", Medium: "#FF9800", Low: "#4CAF50" };
function essTodo(st) {
  const list = st.todos.filter((t) => st.prio === "All" || t.p === st.prio);
  return `<div class="es-find"><label>${ic("search")}<input data-filter placeholder="Search by todo name, description..." aria-label="Search to-dos"></label>
      <div>${["All", "High", "Low", "Medium"].map((p) => `<button class="${p === st.prio ? "hi" : ""}" data-act="ess-prio" data-v="${p}">${p === "All" ? "All Priority" : p}</button>`).join("")}</div></div>
    <p class="es-pend"><span style="color:#F44336">${ic("info")}</span><b>Pending Tasks (${list.filter((t) => !t.done).length})</b><span><b>Date:</b> 08 Mangsir 2083</span></p>
    ${list
      .map((t) => {
        const c = t.done ? "#4CAF50" : essPrio[t.p];
        return `<div class="es-todo" data-find="${`${t.t} ${t.d}`.toLowerCase()}"><div><button data-act="ess-done" data-v="${t.id}"${t.done ? " disabled" : ""} aria-label="Mark complete">${ic(t.done ? "done" : "dots")}</button><b>${t.t}</b><em style="color:${c};border-color:${c}99;background:${c}1a">${t.done ? "Completed" : t.p}</em></div><p>${t.d}</p><small>${ic("clock")}Due: ${String(t.due).padStart(2, "0")} Mangsir 2083</small></div>`;
      })
      .join("")}`;
}
const essTasks = () => `
  <div class="es-tt"><h5 class="l"><span style="color:#FF9800">${ic("cal")}</span>Today's Tasks</h5>Prepare the monthly attendance report</div>
  <div class="es-card pad"><h5 class="l" style="justify-content:center"><span style="color:#2196F3">${ic("cal")}</span>Tasks</h5>
    ${[[23, "Verify overtime entries"], [22, "Share the holiday notice"], [19, "Collect department leave plans"], [18, "Update employee contact list"]].map(([d, t]) => `<div class="es-tk"><small>${d}-Nov-26</small>${t}</div>`).join("")}</div>`;

// page id: [title, body(st), what the + button opens]
const essPages = {
  in: ["Attendance", () => essPunch(true)],
  out: ["EOD", () => essPunch(false)],
  leave: ["Leave Requests", essList("leave"), "f-leave"],
  loan: ["Loan Requests", essList("loan"), "f-loan"],
  punch: ["Missing Request", essList("punch"), "f-punch"],
  ot: ["Overtime Request", essList("ot"), "f-ot"],
  travel: ["Travel Request", essList("travel"), "f-travel"],
  task: ["Assigned Task", essTasks],
  todo: ["To-Do", essTodo],
};
Object.keys(essForms).forEach((k) => (essPages[`f-${k}`] = [essForms[k][0], () => essForm(k)]));

function renderEss(app, toTop) {
  const st = essState(app),
    page = essPages[st.page],
    pane = app.querySelector("[data-pane]"),
    title = page ? page[0] : st.tab === "prof" ? "Profile" : "DASHBOARD";
  app.querySelector("[data-top]").innerHTML = `<div class="es-top${page ? " in" : ""}">${statusBar("transparent", "#000")}<div>
    ${page ? `<button data-act="ess-back" aria-label="Back">${ic("back")}</button>` : `<button data-act="ess-menu" aria-label="Menu">${ic("menu")}</button>`}<b>${title}</b>
    ${page ? "<span></span>" : `<button data-act="toast" data-v="No new notifications" aria-label="Notifications">${ic("bell")}</button>`}</div></div>`;
  pane.className = `es-body${(!page && st.tab === "prof") || /^(in|out|todo)$/.test(st.page) ? " white" : ""}${page ? ` p-${st.page}` : ""}`;
  pane.innerHTML = page ? page[1](st) : { dash: essDash, cal: essCalendar, prof: essProfile }[st.tab](st);
  app.querySelector("[data-foot]").innerHTML = page
    ? st.page === "in" || st.page === "out"
      ? `<div class="es-punch"><button class="${st.page}" data-act="ess-punch">${st.page === "in" ? "Check In" : "Check Out"}</button></div>`
      : page[2]
        ? `<button class="es-fab" data-act="ess-page" data-v="${page[2]}" aria-label="New request">+</button>`
        : ""
    : `<div class="es-nav">${[["dash", "home", "Dashboard"], ["cal", "cal", "Calendar"], ["prof", "person", "Profile"]].map(([v, i, l]) => `<button class="${v === st.tab ? "hi" : ""}" data-act="ess-tab" data-v="${v}">${ic(i)}${l}</button>`).join("")}</div>`;
  if (toTop) pane.scrollTop = 0;
}
phoneScreens.ess = { screen: essScreen, init: (app) => renderEss(app, true) };

// ---------- taps ----------
const essSet = (fn, toTop) => (el, app) => {
  fn(essState(app), el.dataset.v);
  renderEss(app, toTop);
};
const essDlg = (app, html, close = "Close") =>
  openLayer(app, "[data-dlg]", `${html}<div class="ap-acts"><button data-act="close-sheet">${close}</button></div>`);
function essOpen(app, page) {
  const st = essState(app);
  closeSheet(app);
  st.back.push(st.page);
  st.page = page;
  renderEss(app, true);
}
function essBack(app) {
  const st = essState(app);
  st.page = st.back.pop() || "";
  renderEss(app, true);
}

Object.assign(actions, {
  "ess-menu": (el, app) => openLayer(app, "[data-drawer]"),
  "ess-tab": essSet((st, v) => (st.tab = v), true),
  "ess-day": essSet((st, v) => (st.day = v)),
  "ess-cal": essSet((st, v) => (st.cal = v)),
  "ess-pay": essSet((st) => (st.pay = !st.pay)),
  "ess-paytab": essSet((st, v) => (st.payTab = v)),
  "ess-prio": essSet((st, v) => (st.prio = v)),
  "ess-page": (el, app) => essOpen(app, el.dataset.v),
  "ess-back": (el, app) => essBack(app),
  "ess-none": () => {},
  "ess-select": (el, app) =>
    essDlg(
      app,
      `<h4 class="s">Select Action</h4><div class="es-qa two">${essTile("ess-locate", "in", "Check\nIN", "#E1FAE4", "#CFFAD5", "#27AE60", "login")}${essTile("ess-locate", "out", "Check\nOUT", "#FFEBEE", "#FFCDD2", "#E57373", "logout")}</div>`,
    ),
  // The app reads the phone's location before it opens the attendance screen
  "ess-locate": (el, app) => {
    const v = el.dataset.v,
      st = essState(app);
    if (st[v]) return closeSheet(app), toastIn(app, `Already checked ${v} today`);
    if (v === "out" && !st.in) return closeSheet(app), toastIn(app, "Check in first");
    openLayer(app, "[data-dlg]", `<div class="es-wait"><i></i>Fetching Location</div>`);
    setTimeout(() => {
      // the visitor may have closed the dialog or moved on meanwhile
      if (app.isConnected && app.querySelector("[data-dlg].open .es-wait")) essOpen(app, v);
    }, 900);
  },
  "ess-photo": (el) => {
    el.classList.add("hi");
    el.querySelector("span").textContent = "demo_photo.jpg added";
  },
  // Staff who also work outside pick where they are first (mrFlag in the app)
  "ess-punch": (el, app) => {
    if (essState(app).page === "out") return actions["ess-area"](el, app);
    openLayer(
      app,
      "[data-dlg]",
      `<h4 class="s c">Select Login Area</h4><div class="es-area"><button data-act="ess-area">${ic("factory")}Office</button><button data-act="ess-area">${ic("pin")}Field Work</button></div>`,
    );
  },
  "ess-area": (el, app) => {
    const st = essState(app),
      v = st.page;
    if (v !== "in" && v !== "out") return;
    st[v] = v === "in" ? "09:41 AM" : "05:45 PM";
    Object.assign(st, { page: "", back: [], tab: "dash", day: "0" });
    closeSheet(app);
    renderEss(app, true);
    toastIn(app, "Attendance success");
  },
  "ess-drill": (el, app) => {
    const d = +el.dataset.v,
      st = essState(app),
      today = d === ESS_TODAY,
      s = today && st.in ? "P" : essDays[d];
    if (!s) return essDlg(app, "<p>No data</p>");
    const at = { 1: ["9:52 AM", "6:04 PM", "8 hrs 12 mins"], 2: ["9:50 AM", "7:40 PM", "9 hrs 50 mins"], 3: ["9:58 AM", "--", "--"], 7: ["10:12 AM", "6:15 PM", "8 hrs 3 mins"] }[d] || (today ? [st.in, st.out || "--", st.out ? "8 hrs 4 mins" : "--"] : ["--", "--", "--"]),
      two = (a, x, b, y) => `<div class="es-2"><p><small>${a}</small>${x}</p><p><small>${b}</small>${y}</p></div>`,
      line = (a, b) => `<p class="ln">${a}<span>${b}</span></p>`,
      full = at[1] !== "--";
    essDlg(
      app,
      `<h4 class="s c">Shift: 10:00 AM - 6:00 PM (8 hrs)</h4><hr><div class="es-day">${essTag(essDayStatus[s])}${two("Check In", at[0], "Check Out", at[1])}
      ${full ? two("Tiffin Check Out", "1:00 PM", "Tiffin Check In", "1:30 PM") + line("Total Tiffin time:", "30 mins") : ""}<hr>${d === 2 ? line("OT:", "1.5 hrs") : ""}${line("Worked:", at[2])}</div>`,
    );
  },
  "ess-holiday": (el, app) => {
    const r = (i, c, l, v) => `<div class="es-hr"><i style="color:${c};background:${c}1a">${ic(i)}</i><p><small>${l}</small>${v}</p></div>`;
    openLayer(
      app,
      "[data-dlg]",
      `<h4 class="s hol"><i>${ic("cal")}</i>Demo Company Day</h4><hr>${r("cal", "#6C63FF", "Date", essMiti(6))}${r("label", "#00B894", "Holiday Type", "Company")}${r("chat", "#6C5CE7", "Remarks", "Office closed")}<button class="es-dark" data-act="close-sheet">Close</button>`,
    );
  },
  "ess-legend": (el, app) => {
    const m = [["P", "Present", "#5EBC61"], ["PH", "Present Holiday", "#DBB8DB"], ["A", "Absent", "#F44336"], ["PW", "Present Weekend", "#B2B28E"], ["H", "Holiday", "#FFB74D"], ["hw", "Half Weekend", "#CAB64A"], ["W", "Weekend", "#EF9A9A"], ["hh", "Half Holiday", "#88656A"], ["hd", "Half Day", "#FF9800"], ["A*", "Absent with only in", "#8B0000"]];
    essDlg(app, `<h4 class="s">Status Details</h4><div class="es-leg">${m.map(([s, t, c]) => `<span><i style="background:${c}">${s}</i>${t}</span>`).join("")}</div>`);
  },
  "ess-event": (el, app) => {
    const [type, t, d, n, about, who] = essEvents[el.dataset.v];
    essDlg(
      app,
      `<h4 class="s ln">${type}<span>${essAd(d)}</span></h4><hr><p><b>${t}</b> ${n}<br><small>${about}</small></p><p>Participants:<br><small>${who || "No Participants"}</small></p><p>Created By: <small>Sample Manager</small></p>`,
    );
  },
  "ess-send": (el, app) => {
    const k = el.dataset.v,
      st = essState(app),
      r = { s: "P", at: ESS_TODAY };
    app.querySelectorAll("[data-k]").forEach((f) => (r[f.dataset.k] = f.value.trim()));
    ["from", "to", "at"].forEach((f) => f in r && (r[f] = +r[f]));
    const num = { loan: "amt", ot: "hours" }[k];
    if (num && !(+r[num] > 0)) return toastIn(app, `Enter the ${num === "amt" ? "amount" : "hours"}`);
    if (r.to < r.from) return toastIn(app, "The end date is before the start date");
    if (k === "leave") r.days = String(r.to - r.from + 1);
    if (r.amt && !(+r.amt >= 0)) return toastIn(app, "Enter the amount in numbers");
    r.note = r.note || "-";
    st[k].unshift(r);
    essBack(app);
    toastIn(app, "Request sent, waiting for approval");
  },
  "ess-done": (el, app) => {
    const t = essState(app).todos.find((x) => x.id === el.dataset.v);
    openLayer(
      app,
      "[data-dlg]",
      `<h4 class="s">Mark Complete</h4><p>Mark "${t.t}" as completed?</p><div class="ap-acts"><button data-act="close-sheet">Cancel</button><button class="main grn" data-act="ess-done-ok" data-v="${t.id}">Complete</button></div>`,
    );
  },
  "ess-done-ok": (el, app) => {
    essState(app).todos.find((x) => x.id === el.dataset.v).done = true;
    closeSheet(app);
    renderEss(app);
    toastIn(app, "Your task has been marked as completed.");
  },
});
