// CRM, rebuilt from the pbrain_crm Flutter code, demo data only.
// Dart sources: navigation_screen.dart, pbrain_dashboard_view.dart, customer_card.dart,
// custom_lead_card.dart, leads_page.dart, detail_view.dart, load_history_data.dart,
// lead_operation_screen.dart (with the discount limit dialog), create_todo_screen.dart, custom_drawer.dart
Object.assign(ICONS, {
  label: "M17.63 5.84C17.27 5.33 16.67 5 16 5L5 5.01C3.9 5.01 3 5.9 3 7v10c0 1.1.9 1.99 2 1.99L16 19c.67 0 1.27-.33 1.63-.84L22 12l-4.37-6.16z",
  dots: "M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z",
  funnel: "M7 6h10l-5.01 6.3L7 6zM4.25 5.61C6.27 8.2 10 13 10 13v6c0 .55.45 1 1 1h2c.55 0 1-.45 1-1v-6s3.72-4.8 5.74-7.39c.51-.66.04-1.61-.79-1.61H5.04c-.83 0-1.3.95-.79 1.61z",
});

const CRM_RANGE = "Nov 17-Dec 16";
const crmMoney = (n) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
// state: Pending | Overdue | Closed; days is what the lead card prints under the due date
const crmSeed = () => [
  { no: 148, t: "Solar inverter supply", c: "Demo Hotels", due: "5-Dec", days: "Due Days: 11", s: "Pending", pct: 45, who: "Demo User", whom: "Test Officer", prio: "High", stage: "Quotation", made: "12-Nov-2026", items: [["Demo Inverter 5kVA", 3, 90000, 9000]] },
  { no: 145, t: "ERP licence renewal", c: "Acme Agro", due: "30-Nov", days: "Due Days: 6", s: "Pending", pct: 60, who: "Test Manager", whom: "Demo User", prio: "Medium", stage: "Negotiation", made: "09-Nov-2026", items: [["Demo ERP licence", 10, 12000, 0]] },
  { no: 141, t: "Annual maintenance contract", c: "Sample Pharma", due: "16-Nov", days: "Past Days: 8", s: "Overdue", pct: 30, who: "Demo User", whom: "Sample Staff", prio: "High", stage: "Follow up", made: "02-Nov-2026", items: [["Demo AMC, 1 year", 1, 85000, 0]] },
  { no: 139, t: "Printer fleet upgrade", c: "Demo Schools", due: "11-Nov", days: "Past Days: 13", s: "Overdue", pct: 20, who: "Test Manager", whom: "Demo User", prio: "Low", stage: "Inquiry", made: "30-Oct-2026", items: [["Demo Laser Printer", 8, 21000, 4000]] },
  { no: 136, t: "Fleet tracking devices", c: "Test Logistics", due: "20-Nov", closed: "18-Nov", days: "Ontime Close: 2", s: "Closed", pct: 100, who: "Demo User", whom: "Demo User", prio: "Medium", stage: "Order", made: "26-Oct-2026", items: [["Demo GPS Tracker", 25, 4500, 5000]] },
  { no: 133, t: "Warehouse barcode setup", c: "Sample Traders", due: "14-Nov", closed: "17-Nov", days: "Delay Close: 3", s: "Closed", pct: 100, who: "Demo User", whom: "Test Officer", prio: "Low", stage: "Order", made: "21-Oct-2026", items: [["Demo Barcode Scanner", 6, 9500, 0]] },
];
const crmTodos = () => [
  { t: "Call Demo Hotels about quotation", d: "Confirm the inverter quantity and delivery date.", due: "09 Mangsir 2083", p: "High" },
  { t: "Send AMC renewal PDF", d: "Attach the revised payment terms.", due: "10 Mangsir 2083", p: "Medium" },
  { t: "Update customer KYC", d: "PAN copy pending from Sample Traders.", due: "12 Mangsir 2083", p: "Low" },
];
const CRM_ME = "Demo User";
const CRM_LIMIT = 5; // % discount the demo user may give before someone has to approve
const crmDate = (made) => made.split("-").slice(0, 2).join("-");

const crmScreen = `
  <div class="app crm">
    <div data-top></div>
    <div class="cr-body" data-pane></div>
    <div data-foot></div>
    <div class="scrim" data-act="close-sheet"></div>
    <div class="ap-dlg" data-dlg></div>
    <div class="cr-drawer" data-drawer>
      <div class="cr-du"><span>D</span><b>Demo User</b><small>Demo Company Pvt. Ltd.</small></div>
      ${[
        ["done", "Approval", ["SO Acknowledge", "Product Approval"]],
        ["db", "MDM", ["Create Customer", "Create Process", "Create Stage"]],
        ["edit", "Operation", ["Employee KPI", "Lead Operation", "Travel Request", "Survey"]],
        ["chart", "Reports", ["Employee Lead Effect Report", "Customer Segmentation Report", "Daily Employee Visit", "Overdue Analysis"]],
      ]
        .map(
          ([i, k, list]) =>
            `<details name="cr-menu"><summary>${ic(i)}${k}${ic("chev")}</summary>${list.map((x) => `<button ${x === "Lead Operation" ? 'data-act="crm-page" data-v="new"' : `data-act="toast" data-v="${x}"`}>${x}</button>`).join("")}</details>`,
        )
        .join("")}
    </div>
    <div class="toast-in"></div>
  </div>`;

function crmState(app) {
  return (app.crm ||= { page: "", back: [], filter: "Total", leads: crmSeed(), added: 0, tab: "all", lead: null, info: "Details", todos: crmTodos(), prio: "All", disc: "12" });
}

// ---------- shared pieces ----------
const crmRing = (p) => `<span class="cr-ring" style="--p:${p}%"><b>${p}%</b></span>`;
const crmHead = (title, right = "", tabs = "") =>
  `<div class="cr-hd">${statusBar("transparent", "#fff")}<div class="cr-ab"><button data-act="crm-back" aria-label="Back">${ic("arrow")}</button><b>${title}</b>${right}</div>${tabs}</div>`;
const crmWhite = (title) =>
  `<div class="cr-wb">${statusBar("transparent", "#0F172B")}<div><button data-act="crm-back" aria-label="Back">${ic("arrow")}</button><b>${title}</b></div></div>`;
const crmCard = (l) => `
  <button class="cr-lead" data-act="crm-lead" data-v="${l.no}">
    <i style="background:${l.s === "Closed" ? "rgb(102,146,217)" : "#F3A21F"}">${l.no}</i>
    <div><b>${l.t}</b><span>Customer: ${l.c}</span><span>Due Date: ${l.due}</span>${l.closed ? `<span>Closed Date: ${l.closed}</span>` : ""}<span>${l.days}</span><span>Asgn: By ${l.who} TO ${l.whom}</span></div>
    ${crmRing(l.pct)}
  </button>`;

// ---------- dashboard ----------
function crmTop(st) {
  const total = 48 + st.added,
    pending = 19 + st.added,
    pct = (n) => Math.round((n / total) * 100);
  const metric = (key, n, w, grad, bar, txt, icon) => `
    <button class="cr-m${st.filter === key ? " hi" : ""}" data-act="crm-filter" data-v="${key}" style="background:linear-gradient(135deg, ${grad})">
      <span><b>${n}</b>${key} Leads</span>${ic(icon)}
      <div><i><u style="width:${w}%;background:${bar}"></u></i>${key === "Total" ? "" : `<em style="color:${txt}">${w}%</em>`}</div>
    </button>`;
  return `
    <div class="cr-dash"><div class="cr-grad">${statusBar("transparent", "#fff")}
      <div class="cr-user"><i>D</i>Demo User</div>
      <div class="cr-ab"><button data-act="crm-menu" aria-label="Menu">${ic("menu")}</button><b>CRM DASHBOARD</b><button data-act="toast" data-v="Showing This Month" aria-label="Filter">${ic("funnel")}</button><button data-act="toast" data-v="No new notifications" aria-label="Notifications">${ic("bell")}</button></div>
      <small>This Month, ${CRM_RANGE}</small></div>
      <div class="cr-ms">
        ${metric("Total", total, 100, "rgba(236,72,135,.4), rgb(185,84,164)", "rgb(185,84,164)", "", "chart")}
        ${metric("Closed", 21, pct(21), "rgba(69,197,243,.4), rgb(102,146,217)", "rgb(102,146,217)", "rgb(28,73,145)", "done")}
        ${metric("Pending", pending, pct(pending), "rgba(254,184,44,.8), rgb(245,127,87)", "rgb(245,127,87)", "rgb(161,57,22)", "clock")}
        ${metric("Overdue", 8, pct(8), "rgb(233,155,148), rgb(222,86,76)", "rgb(166,37,37)", "rgb(28,73,145)", "hourglass")}
      </div></div>
    <button class="cr-todo" data-act="crm-page" data-v="todo"><b>To-do List</b><span>View All</span></button>`;
}
function crmDash(st) {
  const f = st.filter,
    list = st.leads.filter((l) => f === "Total" || l.s === f).slice(0, 3);
  const next = st.leads.filter((l) => l.s === "Pending").slice(-1);
  return `
    <div class="cr-sec"><b>${f}</b><button data-act="crm-page" data-v="leads">View All</button></div>${list.map(crmCard).join("")}
    ${f === "Total" ? `<div class="cr-sec"><b>Upcoming</b></div>${next.map(crmCard).join("")}` : ""}`;
}

// ---------- leads list ----------
const crmTabs = { all: "All Leads", by: "Created by me", to: "Assigned to me", rby: "Reassigned by me", rto: "Reassigned to me" };
function crmLeadsPane(st) {
  const test = { all: () => true, by: (l) => l.who === CRM_ME, to: (l) => l.whom === CRM_ME, rby: (l) => l.no === 141, rto: (l) => l.no === 139 }[st.tab];
  return st.leads
    .filter((l) => (st.filter === "Total" || l.s === st.filter) && test(l))
    .map(
      (l) => `
    <button class="cr-lc" style="--c:${l.s === "Closed" ? "#FF9800" : "#4CAF50"}" data-act="crm-lead" data-v="${l.no}">
      ${crmRing(l.pct)}<b>Lead No. ${l.no}</b><b>Due Date: ${l.due}</b><strong>Title: ${l.t}</strong>
      <span><b>Customer:</b> ${l.c}</span><span><b>Assigned to:</b> ${l.whom}</span><span><b>Priority:</b> ${l.prio}</span>
    </button>`,
    )
    .join("") || '<p class="cr-none">No data found</p>';
}

// ---------- lead detail ----------
function crmDetail(st) {
  const l = st.lead;
  if (st.info === "History") {
    const row = (i, color, k, v) => `<p><i style="color:${color}">${ic(i)}</i><span><b>${k}</b> ${v}</span></p>`;
    return `<div class="cr-card"><p><i style="color:#2196F3">${ic("label")}</i><strong>${l.t}</strong></p>
      ${row("cal", "#4CAF50", "Created On:", l.made)}${row("person", "#9C27B0", "Created By:", l.who)}${row("person", "#4CAF50", "Assigned To:", l.whom)}
      ${row("sync", "#F44336", "Process:", "Sales Process")}${row("clock", "#FF9800", "Time Spent:", "2 days")}${row("edit", "#9E9E9E", "Remarks:", `Moved to ${l.stage}`)}
      <div class="cr-end"><span>${svmInitials(l.whom)}</span>${crmRing(l.pct)}</div></div>`;
  }
  if (st.info === "Timeline") {
    const day = crmDate(l.made);
    const steps = [["Inquiry", "10:20 AM", l.who, l.whom, "Customer asked for a price."], ["Follow up", "02:45 PM", l.whom, l.who, "Visited the customer, needs confirmed."], [l.stage, "11:05 AM", l.who, l.whom, "Documents shared for review."]];
    return steps
      .map(([s, time, a, b, d]) => `<div class="cr-stg"><h5><i>${ic("hourglass")}</i>${s}</h5><div class="cr-card"><p><i style="color:#4CAF50">${ic("cal")}</i><span>${day}-2026, ${time}</span></p><p><b>Assign:</b> From ${a} To ${b}</p><p><b>Description:</b> ${d}</p></div></div>`)
      .join("");
  }
  const value = l.items.reduce((s, [, q, r, dis]) => s + q * r - dis, 0);
  const row = (k, v) => `<p><b>${k}</b> ${v}</p>`;
  const two = (k, v) => `<p><b>${k}</b><br>${v}</p>`;
  return `<div class="cr-det">
    <div class="cr-ln"><b>Lead No. ${l.no}</b><button data-act="crm-actions" aria-label="Lead actions">${ic("dots")}</button></div>
    <b>Title: ${l.t}</b>${row("Priority:", l.prio)}${row("Company Name:", l.c)}${row("Created By:", l.who)}
    <div>${two("Created Date:", l.made)}${two("Due Date:", `${l.due}-2026`)}</div>
    <div>${row("Value:", crmMoney(value))}${row("Days:", "30")}</div>${row("Process:", "Sales Process")}
    <h5>Pipeline</h5>${row("Stage:", l.stage)}${row("Assign To:", l.whom)}
    <div class="cr-pg"><b>Progress:</b><i><u style="width:${l.pct}%"></u></i>${l.pct}%</div>
    <h5>Product Details</h5>
    <div class="cr-tb"><b>Description</b><b>Qty</b><b>Rate</b><b>Discount</b><b>Amount</b>${l.items.map(([n, q, r, d]) => `<span>${n}</span><span>${q}</span><span>${r.toLocaleString()}</span><span>${d.toLocaleString()}</span><span>${(q * r - d).toLocaleString()}</span>`).join("")}</div>
    <button class="cr-btn" data-act="toast" data-v="Quotation PDF ready">Generate Pdf</button></div>`;
}

// ---------- new lead (Lead Operation) ----------
const CRM_ITEM = ["Demo Inverter 5kVA", 2, 90000];
const crmOffer = (st) => {
  const gross = CRM_ITEM[1] * CRM_ITEM[2],
    pct = Math.min(100, Math.max(0, parseFloat(st.disc) || 0));
  return { gross, pct, dis: (gross * pct) / 100, limit: (gross * CRM_LIMIT) / 100 };
};
function crmNew(st) {
  const o = crmOffer(st);
  const f = (k, v, icon) => `<div class="cr-f"><small>${k}</small><p>${icon === "cal" ? ic("cal") : ""}<span>${v}</span>${icon === "down" ? ic("chev") : icon === "search" ? ic("search") : ""}</p></div>`;
  return `<div class="cr-form">
    <div class="cr-2">${f("Lead Date", "2026-11-24", "cal")}${f("Customer", "Demo Hotels", "search")}</div>
    ${f("Lead Title", "Backup inverter for annex")}
    ${f("Assign to", "Test Officer", "down")}
    <div class="cr-2">${f("Process", "Sales Process", "down")}${f("Stage", "Quotation", "down")}</div>
    <div class="cr-2">${f("Priority", "High", "down")}${f("Value", crmMoney(o.gross))}</div>
    <div class="cr-prod"><div class="cr-ln"><b>Product</b>${ic("trash")}</div>${f("Product", CRM_ITEM[0], "down")}
      <div class="cr-2">${f("Quantity", CRM_ITEM[1])}${f("Rate", crmMoney(CRM_ITEM[2]))}</div>
      <div class="cr-2"><label class="cr-f"><small>Discount %</small><p><input data-crm-disc inputmode="decimal" maxlength="5" value="${esc(st.disc)}" aria-label="Discount %"></p></label>
        <div class="cr-f"><small>Discount Amt</small><p><span data-dis>${crmMoney(o.dis)}</span></p></div></div></div>
    <div class="cr-2"><button class="cr-line" data-act="toast" data-v="Standard terms added">${ic("add")}Add T&amp;C</button><button class="cr-btn" data-act="crm-submit">Submit</button></div></div>`;
}

// ---------- to-do ----------
const crmPrio = { High: "#F44336", Medium: "#FF9800", Low: "#4CAF50" };
function crmTodoPane(st) {
  const chip = (v, label) => `<button class="${st.prio === v ? "hi" : ""}" data-act="crm-prio" data-v="${v}">${label}</button>`;
  const days = ["S", "M", "T", "W", "T", "F", "S"].map((d, i) => `<span class="${i === 2 ? "hi" : ""}"><small>${d}</small>${6 + i}</span>`).join("");
  return `<div class="cr-week"><b>Mangsir 2083</b><div>${days}</div></div>
    <div class="cr-find"><label>${ic("search")}<input data-filter placeholder="Search by todo name, description..." aria-label="Search to-dos"></label><div>${chip("All", "All Priority")}${chip("High", "High")}${chip("Low", "Low")}${chip("Medium", "Medium")}</div></div>
    ${st.todos
      .map((x, i) => ({ ...x, i }))
      .filter((x) => st.prio === "All" || x.p === st.prio)
      .map((x) => `<div class="cr-task" data-find="${esc(`${x.t} ${x.d}`.toLowerCase())}"><div><button data-act="crm-done" data-v="${x.i}" aria-label="${x.done ? "Reopen" : "Mark complete"}">${ic(x.done ? "okc" : "dots")}</button><b>${x.t}</b><em style="--c:${x.done ? "#4CAF50" : crmPrio[x.p]}">${x.done ? "Completed" : x.p}</em></div><p>${x.d}</p><small>${ic("clock")}Due: ${x.due}</small></div>`)
      .join("")}`;
}

// ---------- draw ----------
function renderCrm(app, toTop) {
  const st = crmState(app),
    $a = (s) => app.querySelector(s),
    pane = $a("[data-pane]"),
    y = pane.scrollTop,
    tabX = $a(".cr-tabs")?.scrollLeft || 0;
  const tabs = (list, cur, act) => `<div class="cr-tabs">${list.map(([v, l]) => `<button class="${v === cur ? "hi" : ""}" data-act="${act}" data-v="${v}">${l}</button>`).join("")}</div>`;
  const [top, body] = {
    "": () => [crmTop(st), crmDash(st)],
    leads: () => [crmHead("LEADS", `<small>${st.filter === "Total" ? "This Month" : `${st.filter} leads`}<br>${CRM_RANGE}</small>${ic("funnel")}`, tabs(Object.entries(crmTabs), st.tab, "crm-tab")), crmLeadsPane(st)],
    detail: () => [crmHead("Lead Details & History", "", tabs(["Details", "History", "Timeline"].map((x) => [x, x]), st.info, "crm-info").replace("cr-tabs", "cr-tabs three")), crmDetail(st)],
    new: () => [crmWhite("Lead Operation"), crmNew(st)],
    todo: () => [crmWhite("To-Do"), crmTodoPane(st)],
  }[st.page]();
  $a("[data-top]").innerHTML = top;
  pane.innerHTML = body;
  pane.className = `cr-body p-${st.page || "home"}`;
  pane.scrollTop = toTop ? 0 : y;
  if ($a(".cr-tabs")) $a(".cr-tabs").scrollLeft = tabX;
  $a("[data-foot]").innerHTML = st.page
    ? ""
    : `<button class="cr-fab" data-act="crm-page" data-v="new">${ic("add")}Lead</button><div class="cr-nav"><button data-act="goto" data-v="sfa">${ic("dash")}SFA Dashboard</button><button class="hi">${ic("dash")}CRM Dashboard</button></div>`;
}

phoneScreens.crm = { screen: crmScreen, init: (app) => renderCrm(app, true) };

// ---------- taps ----------
const crmSet = (fn, toTop) => (el, app) => {
  fn(crmState(app), el.dataset.v);
  renderCrm(app, toTop);
};
const crmPush = (st, page) => {
  st.back.push(st.page);
  st.page = page;
};
function crmSave(app, note) {
  const st = crmState(app),
    o = crmOffer(st);
  st.leads.unshift({ no: 149 + st.added, t: "Backup inverter for annex", c: "Demo Hotels", due: "24-Dec", days: "Due Days: 30", s: "Pending", pct: 0, who: CRM_ME, whom: "Test Officer", prio: "High", stage: "Quotation", made: "24-Nov-2026", items: [[...CRM_ITEM, o.dis]] });
  st.added++;
  Object.assign(st, { page: "", back: [], filter: "Total" });
  closeSheet(app);
  renderCrm(app, true);
  toastIn(app, note);
}
Object.assign(actions, {
  "crm-filter": crmSet((st, v) => (st.filter = v), true),
  "crm-back": crmSet((st) => (st.page = st.back.pop() || ""), true),
  "crm-menu": (el, app) => openLayer(app, "[data-drawer]"),
  "crm-page": (el, app) => {
    const st = crmState(app);
    crmPush(st, el.dataset.v);
    st.tab = "all";
    closeSheet(app);
    renderCrm(app, true);
  },
  "crm-tab": crmSet((st, v) => (st.tab = v), true),
  "crm-info": crmSet((st, v) => (st.info = v), true),
  "crm-lead": crmSet((st, v) => {
    st.lead = st.leads.find((l) => l.no === +v);
    st.info = "Details";
    crmPush(st, "detail");
  }, true),
  "crm-prio": crmSet((st, v) => (st.prio = v)),
  "crm-done": crmSet((st, v) => (st.todos[v].done = !st.todos[v].done)),
  "crm-actions": (el, app) =>
    openLayer(app, "[data-dlg]", `<h4>Lead No. ${crmState(app).lead.no}</h4><div class="rlist">${["Close", "Reopen", "Reject", "Reassign", "Notify"].map((x) => `<button data-act="crm-do" data-v="${x}">${x}</button>`).join("")}</div>`),
  "crm-do": (el, app) => {
    closeSheet(app);
    toastIn(app, `${el.dataset.v}: turned off in this demo`);
  },
  // Same rule as the app: over the user's limit, the lead must be tagged to an approver
  "crm-submit": (el, app) => {
    const o = crmOffer(crmState(app));
    if (o.dis <= o.limit) return crmSave(app, "Lead submitted");
    openLayer(
      app,
      "[data-dlg]",
      `<h4>Discount Limit Exceeded</h4><p>Discount: ${o.dis.toFixed(2)}<br>Your limit: ${o.limit.toFixed(2)}</p><p>Tag to:</p>
      <div class="ap-pick">${["Test Manager", "Demo Director"].map((x) => `<button data-act="crm-approver">${x}</button>`).join("")}</div>
      <div class="ap-acts"><button data-act="close-sheet">Cancel</button><button class="main" data-act="crm-proceed" disabled>Proceed</button></div>`,
    );
  },
  "crm-approver": (el, app) => {
    el.parentElement.querySelectorAll("button").forEach((b) => b.classList.toggle("hi", b === el));
    app.querySelector('[data-act="crm-proceed"]').disabled = false;
  },
  "crm-proceed": (el, app) => crmSave(app, `Sent to ${app.querySelector(".ap-pick .hi").textContent} for approval`),
});
// Typing a discount updates the amount without redrawing the form
document.addEventListener("input", (e) => {
  if (!e.target.matches("[data-crm-disc]")) return;
  const app = e.target.closest(".app"),
    st = crmState(app);
  st.disc = e.target.value;
  app.querySelector("[data-dis]").textContent = crmMoney(crmOffer(st).dis);
});
