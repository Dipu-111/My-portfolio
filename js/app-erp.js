// PB Smart phone screen, rebuilt from the Flutter code of mobile_erp (demo data only):
// dashboard_page.dart (app bar, tabs, bottom bar), sales/collection/payment/purchase/
// production_section.dart, quick_info_section.dart, notification_quick_info_screen.dart,
// operation_list_screen.dart and reports_page_bottom.dart.
// Loaded after app-screens.js: uses its ICONS, ic(), statusBar(), actions and phoneScreens.

Object.assign(ICONS, {
  tree: "M22 11V3h-7v3H9V3H2v8h7V8h2v10h4v3h7v-8h-7v3h-2V8h2v3z",
  sync: "M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z",
  truck:
    "M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z",
});

// ---------- demo data ----------
const ERP_MONTHS = [
  // month, target, sales
  ["Shrawan", 9200000, 7800000],
  ["Bhadra", 9500000, 8900000],
  ["Ashwin", 10500000, 9400000],
  ["Kartik", 8800000, 6900000],
  ["Mangsir", 12000000, 8610000],
];
const ERP_PERIODS = ["Today", "Yesterday", "This Week", "This Month", "Last Month", "This Year", "First Quarter", "Second Quarter", "Third Quarter", "Fourth Quarter"];
const ERP_AMOUNTS = [425000, 390500, 1840000, 8610000, 6900000, 41610000, 26100000, 15510000, 0, 0];
const erpNum = (n, d = 2) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

// "Select Report Type" dialogs, one list per kind of card
const ERP_DRILLS = {
  sales: ["Select Report Type", ["Customer Wise Report", "Dealer Wise Report", "Product Group Wise Report", "Product Wise Report", "Employe Wise Report", "Area Wise Report", "Category Wise Report"]],
  collection: ["Select Collection Type", ["Customer Wise Collection", "Date Wise Collection", "Bank Wise Collection"]],
  payment: ["Select Payment Type", ["Party Wise Payment", "Date Wise Payment"]],
  purchase: ["Select Report Type", ["Party Products Wise", "Category Wise Products", "Date Wise Purchase"]],
  production: ["Select Report Type", ["Resource Wise", "Resource / Item Wise", "Category Wise", "Group Wise", "Product Wise", "BOM Wise"]],
};

// ---------- building blocks ----------
const erpHead = (t) => `<div class="pe-h">${t}</div>`;
const erpCards = (kind, count, scale, label = "Amount") => `
  <div class="pe-2">${ERP_PERIODS.slice(0, count)
    .map((d, i) => `<button class="pe-card" data-act="pbs-drill" data-v="${kind}">${d}<small>${label}: ${erpNum(ERP_AMOUNTS[i] * scale)}</small></button>`)
    .join("")}</div>`;
const erpTable = (kind, head, rows, total) => `
  <div class="pe-tbl" style="--n:${head.length}"><div class="h">${head.map((h) => `<span>${h}</span>`).join("")}</div>
    ${rows.map((r) => `<button data-act="pbs-drill" data-v="${kind}">${r.map((c) => `<span>${c}</span>`).join("")}</button>`).join("")}
    ${total ? `<div class="f">${total.map((c) => `<span>${c}</span>`).join("")}</div>` : ""}</div>`;
const erpSum = (i) => ERP_MONTHS.reduce((s, m) => s + m[i], 0);
const erpBars = (scale) => `
  <div class="pe-bars">${ERP_MONTHS.map(([m, t, s]) => `<div><em>${Math.floor((s / t) * 100)}%</em><span style="height:${(t / 12000000) * 100}%"><i style="height:${(s / t) * 100}%"></i></span>${m.slice(0, 3)}</div>`).join("")}
    <aside>${[12, 8, 4, 0].map((n) => `<span>${n * scale}${scale === 1 ? "M" : "K"}</span>`).join("")}</aside></div>`;
// half-circle gauge: green up to sales, red up to target, needle on sales
function erpGauge(title, target, sales) {
  const p = sales / target,
    at = (deg, r) => `${(50 - r * Math.cos((deg * Math.PI) / 180)).toFixed(1)} ${(50 - r * Math.sin((deg * Math.PI) / 180)).toFixed(1)}`;
  const deg = p * 180;
  return `<div class="pe-card pe-g">${title} Target Analysis
    <svg viewBox="0 0 100 56" aria-hidden="true"><path d="M${at(0, 42)}A42 42 0 0 1 ${at(deg, 42)}" stroke="#4caf50"/><path d="M${at(deg, 42)}A42 42 0 0 1 ${at(180, 42)}" stroke="#f44336"/><path d="M50 50L${at(deg, 26)}" stroke="#333" stroke-width="1.6"/><circle cx="50" cy="50" r="2"/></svg>
    <small>Target Rs: ${erpNum(target, 0)}</small><small>Sales Rs: ${erpNum(sales, 0)}</small></div>`;
}

// ---------- Dashboard tabs ----------
const ERP_TABS = {
  sales: ["Sales", "trend", () => `
    ${erpHead("Monthly Target Analysis")}${erpBars(1)}
    <div class="pe-2">${erpGauge("YTD", erpSum(1), erpSum(2))}${erpGauge("MTD", 12000000, 8610000)}</div>
    ${erpHead("Quick Info")}${erpCards("sales", 10, 1)}
    ${erpHead("Monthly Sales")}
    ${erpTable("sales", ["Month", "Gross Sales", "VAT"], ERP_MONTHS.map(([m, , s]) => [m, erpNum(s * 1.13, 0), erpNum(s * 0.13, 0)]), ["Total", erpNum(erpSum(2) * 1.13, 0), erpNum(erpSum(2) * 0.13, 0)])}
    ${erpHead("Branch Wise Sales Vs Collection")}
    ${erpTable("sales", ["Branch", "Sales", "Collection", "Ach %"], [["Kathmandu", "245,000", "198,000", '<b class="pos">81</b>'], ["Pokhara", "110,000", "52,000", '<b class="neg">47</b>'], ["Butwal", "70,000", "64,000", '<b class="pos">91</b>']], ["Total", "425,000", "314,000", "74"])}`],
  collection: ["Collection", "money", () => `
    ${erpCards("collection", 6, 0.74)}
    ${erpHead("Marketing - Collection (PDC/CASH)")}
    ${erpTable("collection", ["Customer", "Amount"], [["Demo Traders", "120,000"], ["Sample Hardware", "85,000"], ["Test Suppliers", "40,000"]], ["Total", "245,000"])}
    ${erpHead("Monthly Sales Vs Collection")}
    ${erpTable("collection", ["Month", "Net Sales", "Collection", "%"], ERP_MONTHS.map(([m, , s], i) => { const c = [82, 76, 88, 71, 74][i]; return [m, erpNum(s, 0), erpNum((s * c) / 100, 0), c]; }))}`],
  payment: ["Payment", "card", () => `
    ${erpCards("payment", 6, 0.41)}
    ${erpHead("Monthly Payment")}
    ${erpTable("payment", ["Month", "AMOUNT"], ERP_MONTHS.map(([m, , s]) => [m, erpNum(s * 0.41, 0)]), ["Total", erpNum(erpSum(2) * 0.41, 0)])}`],
  purchase: ["Purchase", "cart", () => `
    ${erpHead("Quick Info")}${erpCards("purchase", 10, 0.58)}
    ${erpHead("Monthly Purchase")}
    ${erpTable("purchase", ["Month", "Taxable Purchase", "VAT"], ERP_MONTHS.map(([m, , s]) => [m, erpNum(s * 0.58, 0), erpNum(s * 0.58 * 0.13, 0)]), ["Total", erpNum(erpSum(2) * 0.58, 0), erpNum(erpSum(2) * 0.58 * 0.13, 0)])}`],
  production: ["Production", "factory", () => `
    ${erpHead("Monthly Production Analysis")}${erpBars(10)}
    ${erpHead("Quick Info")}${erpCards("production", 10, 0.001, "Quantity")}
    ${erpHead("Monthly Production")}
    ${erpTable("production", ["Month", "Quantity", "Alt Qty"], ERP_MONTHS.map(([m, , s]) => [m, erpNum(s / 1000, 0), erpNum(s / 50, 0)]), ["Total", erpNum(erpSum(2) / 1000, 0), erpNum(erpSum(2) / 50, 0)])}`],
  stock: ["Category wise stock", "cube", () => `
    ${erpTable("sales", ["Category", "Qty", "Value"], [["Raw Material", "2,450", "18,400,000"], ["Finished Goods", "1,180", "14,200,000"], ["Packing", "9,600", "1,150,000"]], ["Total", "13,230", "33,750,000"])}`],
};

// ---------- Q.Info: pairs of expandable tiles ----------
// [title, icon, header colour, body colour, balance, "DR" | "CR" | "", rows]
const ERP_QUICK = [
  ["Today Dispatch Status", "truck", "rgba(50,200,112,.75)", "#8cb4e1", "Total Vehicle : 24", "", [["# Reg Vehicles :", "18"], ["Export Sales-MT :", "120"], ["Local Sales-MT:", "310"], ["LC Sales -MT :", "45"], ["Total Sales Qty - MT :", "475"], ["Avg per truck :", "19.8"], ["Pending MLS :", "3"]]],
  ["CASH IN HAND", "money", "#3278c8", "#8cb4e1", "965,000", "DR", [["TDay Paid :", "125,000"], ["TDay Rec :", "340,000"], ["MTD Paid :", "2,210,000"], ["MTD Rec :", "3,175,000"], ["MTD Deviation", "965,000"]]],
  ["BANK BALANCE", "card", "#3c9bb4", "#96cddc", "4,820,000", "DR", [["TDay Dep :", "610,000"], ["TDay W/d :", "275,000"], ["MTD Dep :", "9,400,000"], ["MTD W/d :", "8,150,000"], ["MTD Deviation", "1,250,000"]]],
  ["SHORT TERM LOAN", "chart", "#3278c8", "#8cb4e1", "12,000,000", "CR", [["Loan Limit :", "20,000,000"], ["MTD Re-pay :", "1,500,000"], ["MTD Utl :", "2,000,000"]]],
  ["REVENUE (SALES)", "trend", "#3c9bb4", "#96cddc", "41,610,000", "CR", [["Today :", "425,000"], ["T.Week :", "1,840,000"], ["MTD :", "8,610,000"], ["LMTD :", "6,900,000"], ["YTD Return :", "310,000"]]],
  ["TRADE RECEIVABLE", "login", "#3278c8", "#8cb4e1", "18,250,000", "DR", [["Opening :", "14,900,000"], ["Credit Note :", "120,000"], ["Debit Note :", "45,000"], ["MTD COL :", "6,370,000"], ["YTD COL :", "32,400,000"]]],
  ["VAT STATUS", "doc", "#3c9bb4", "#96cddc", "275,000", "CR", [["MTD Sales :", "1,119,300"], ["MTD Pur :", "844,300"], ["LMTD Sales :", "897,000"], ["LMTD Pur :", "702,000"]]],
  ["PDC", "cal", "#3278c8", "#8cb4e1", "640,000", "DR", [["# Total PDC :", "9"], ["# Encash :", "4"], ["# Bounce :", "1"], ["# Pending :", "4"], ["PDC Amt :", "640,000"]]],
  ["CUSTOMER BG", "group", "#3c9bb4", "#96cddc", "2,400,000", "DR", [["Active BG :", "14"], ["Expiring (30d) :", "3"]]],
];
const erpQuickTile = ([title, icon, head, body, bal, side, rows], i, open) => `
  <div class="pe-qt${i === 0 ? " wide" : ""}"><div class="h" style="background:${head}">${ic(icon)}<span>${title}</span></div>
    <button data-act="pbs-quick" data-v="${i}" aria-expanded="${open}">${ic(open ? "minus" : "add")}${bal} <b class="${side === "CR" ? "neg" : "pos"}">${side}</b></button>
    ${open ? `<dl style="background:${body}">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>` : ""}</div>`;

// ---------- other bottom tabs ----------
const erpAlerts = () => `
  <div class="pe-ah">Doc for Next Action</div>
  <div class="pe-5">${[["cart", "#0092b8", 6, "GRQ"], ["task", "#f54900", 3, "Indent"], ["doc", "#e60076", 4, "PO"], ["doc", "#155dfc", 2, "Sauda"], ["trend", "#00a63e", 9, "SO"]].map(([i, c, n, l]) => `<button data-act="toast" data-v="Opening ${l} list…"><i style="color:${c}">${ic(i)}</i><b>${n}</b>${l}</button>`).join("")}</div>
  <div class="pe-ah">Pending for Approval<span>5 items</span></div>
  ${[["SALES ORDER", "#00bfa5", 12], ["PURCHASE ORDER", "#00a63e", 5], ["JOURNAL VOUCHER", "#155dfc", 8], ["BANK VOUCHER", "#4655ff", 3], ["GOODS REQUISITION", "#e60076", 6]].map(([n, c, v]) => `<button class="pe-doc" data-act="toast" data-v="Opening ${n.toLowerCase()} approvals…">${n}<b style="background:${c}">${v}</b></button>`).join("")}
  <div class="pe-ah">System Quick Alerts<em>${ic("filter")}Filter</em></div>
  ${[["Credit limit crossed", 4], ["PDC due this week", 7]].map(([n, c]) => `<div class="pe-sys">${n}<small>No. of Records: ${c}</small></div>`).join("")}`;
const erpGrid = (items) => `<div class="pe-3">${items.map(([l, i]) => `<button class="pe-card" data-act="toast" data-v="Opening ${l}…">${ic(i)}${l}</button>`).join("")}</div>`;
// screens with their own two-part tab bar: [title, {tab: tiles}]
const ERP_GRIDS = {
  oper: ["Operation", {
    Operation: [["Sauda", "doc"], ["Sales Order", "cart"], ["Collection", "money"], ["Project Report", "chart"], ["Doc Management", "task"], ["Bank Payment/Receipt", "card"], ["Cash Payment/Receipt", "money"], ["Fleet Management", "truck"]],
    Approval: [["RCAP", "done"], ["DO Approval", "truck"], ["SO Acknowledge", "doc"], ["Sauda Acknowledge", "doc"]],
  }],
  reports: ["Reports", {
    Typical: [["SL Report", "doc"], ["GL Report", "doc"], ["Trial Balance", "chart"], ["Stock Summary", "cube"], ["Batch Wise Report", "cube"], ["Pending Order", "hourglass"]],
    Analytical: [["Net Sales Report", "trend"], ["Net Purchase Report", "cart"], ["GP Analysis", "chart"], ["Dispatch Report", "truck"], ["PDC Report", "cal"], ["Mis-Report", "doc"]],
    Ageing: [["Customer Ageing", "hourglass"], ["Dealer Ageing", "hourglass"], ["Dealer / Customer Ageing", "hourglass"]],
    Tracking: [["Sauda Tracking", "target"], ["Order Tracking", "target"]],
  }],
};
const erpCatalog = () => `
  <div class="pe-search">${ic("search")}Search...</div>
  <div class="pe-2">${["Demo Cement OPC", "Sample Steel Rod", "Demo Wall Paint", "Test PVC Pipe"].map((n) => `<button class="pe-card pe-prod" data-act="toast" data-v="Added to bag"><i>${ic("cube")}</i>${n}<small>Rs ${erpNum(300 + n.length * 40)}</small></button>`).join("")}</div>`;

// ---------- shell ----------
const erpNav = [["rcap", "bell", "RCAP"], ["info", "chart", "Q.Info"], ["dash", "dash", "Dashboard"], ["oper", "add", "Operation"], ["cat", "cube", "Catalog"], ["reports", "doc", "Reports"]];
const pbsScreen = `
  <div class="app pbs">
    <div data-top></div><div class="pe-body" data-pane></div>
    <div class="pe-nav">${erpNav.map(([v, i, l]) => `<button data-act="pbs-nav" data-v="${v}">${v === "oper" ? `<i>${ic(i)}</i>` : ic(i)}${l}</button>`).join("")}</div>
    <div class="scrim" data-act="close-sheet"></div><div class="sheet" data-sheet></div>
    <div class="toast-in"></div>
  </div>`;

function renderErp(app, toTop) {
  const st = (app.erp ||= { nav: "dash", tab: "sales", sub: {}, open: new Set([0]) });
  const top = app.querySelector("[data-top]"),
    pane = app.querySelector("[data-pane]");
  const strip = top.querySelector(".pe-tabs")?.scrollLeft || 0; // keep the tab strip where it was
  const y = pane.scrollTop;
  const bar = (title, tools) =>
    `${statusBar("#eef3fa", "#1b1d22")}<div class="pe-bar"><button data-act="pbs-menu" aria-label="Menu">${ic("menu")}</button><b>${title}</b>${tools}</div>`;
  const bell = `<button data-act="pbs-nav" data-v="rcap" aria-label="Notifications" class="dotted">${ic("bell")}</button>`;
  const branch = `<button data-act="pbs-branch" aria-label="Branch filter" class="b">${ic("tree")}</button>`;
  const grid = ERP_GRIDS[st.nav];
  if (grid) {
    const cur = st.sub[st.nav] || Object.keys(grid[1])[0];
    top.innerHTML = `${bar(grid[0], bell)}<div class="pe-sub">${Object.keys(grid[1]).map((k) => `<button class="${k === cur ? "hi" : ""}" data-act="pbs-sub" data-v="${k}">${k}</button>`).join("")}</div>`;
    pane.innerHTML = erpGrid(grid[1][cur]);
  } else if (st.nav === "rcap") {
    top.innerHTML = `<div class="pe-alert">${statusBar("transparent", "#fff")}<div class="pe-bar"><button data-act="pbs-menu" aria-label="Menu">${ic("menu")}</button><b>Quick Alerts</b><button data-act="toast" data-v="Alerts refreshed" aria-label="Refresh">${ic("sync")}</button>${ic("bell")}</div></div>`;
    pane.innerHTML = erpAlerts();
  } else if (st.nav === "info") {
    top.innerHTML = bar("Dashboard", `${branch}<button data-act="toast" data-v="Quick info refreshed" aria-label="Refresh" class="b">${ic("sync")}</button>`);
    pane.innerHTML = `<div class="pe-quick">${ERP_QUICK.map((q, i) => erpQuickTile(q, i, st.open.has(i))).join("")}</div>`;
  } else if (st.nav === "cat") {
    top.innerHTML = bar("Catalogue", `<button data-act="toast" data-v="Your bag is empty" aria-label="Bag" class="b">${ic("cart")}</button>`);
    pane.innerHTML = erpCatalog();
  } else {
    top.innerHTML = `${bar("Dashboard", branch + bell)}<div class="pe-tabs">${Object.entries(ERP_TABS).map(([k, [l, i]]) => `<button class="${k === st.tab ? "hi" : ""}" data-act="pbs-tab" data-v="${k}">${ic(i)}${l}</button>`).join("")}</div>`;
    pane.innerHTML = ERP_TABS[st.tab][2]();
    top.querySelector(".pe-tabs").scrollLeft = strip;
  }
  pane.scrollTop = toTop ? 0 : y;
  app.querySelectorAll(".pe-nav button").forEach((b) => b.classList.toggle("hi", b.dataset.v === st.nav));
}

phoneScreens.pbsmart = { screen: pbsScreen, init: (app) => renderErp(app, true) };

const erpSet = (fn, toTop) => (el, app) => {
  fn(app.erp, el.dataset.v);
  renderErp(app, toTop);
};
const erpList = (app, title, items, act) =>
  openSheet(app, `<h4>${title}</h4><div class="rlist">${items.map((r) => `<button data-act="${act}" data-v="${r}">${r}</button>`).join("")}</div>`);
Object.assign(actions, {
  "pbs-nav": erpSet((st, v) => (st.nav = v), true),
  "pbs-tab": erpSet((st, v) => (st.tab = v), true),
  "pbs-sub": erpSet((st, v) => (st.sub[st.nav] = v), true),
  "pbs-quick": erpSet((st, v) => (st.open.has(+v) ? st.open.delete(+v) : st.open.add(+v))),
  "pbs-drill": (el, app) => erpList(app, ...ERP_DRILLS[el.dataset.v], "pbs-open"),
  "pbs-menu": (el, app) => erpList(app, "Demo User", ["Dashboard", "Operation", "Reports", "Settings"], "pbs-open"),
  "pbs-open": (el, app) => {
    closeSheet(app);
    toastIn(app, `Opening ${el.dataset.v}…`);
  },
  "pbs-branch": (el, app) =>
    openSheet(app, `<h4>Select Branch</h4>${["Kathmandu", "Pokhara", "Butwal"].map((t) => `<div class="task done" data-act="task"><i>✓</i><span>${t}</span></div>`).join("")}`),
});
