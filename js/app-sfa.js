// SFA phone screen, rebuilt from the Flutter code of pbrain_sfa (demo data only):
// home_screen.dart, dashboard_screen.dart, mdm_screen.dart, more_screen.dart,
// call_order_customer_screen.dart and take_order_screen.dart.
// Loaded after app-screens.js: uses its ICONS, ic(), statusBar(), actions and phoneScreens.

Object.assign(ICONS, {
  chev: "M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z",
  back: "M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z",
  call: "M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z",
  pin: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z",
  search:
    "M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",
  camera:
    "M12 8.8a3.2 3.2 0 100 6.4 3.2 3.2 0 000-6.4zM9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z",
  swap: "M6.99 11L3 15l3.99 4v-3H14v-2H6.99v-3zM21 9l-3.99-4v3H10v2h7.01v3L21 9z",
  trash:
    "M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z",
  cube: "M21 16.5c0 .38-.21.71-.53.88l-7.9 4.44c-.16.12-.36.18-.57.18s-.41-.06-.57-.18l-7.9-4.44A.991.991 0 013 16.5v-9c0-.38.21-.71.53-.88l7.9-4.44c.16-.12.36-.18.57-.18s.41.06.57.18l7.9 4.44c.32.17.53.5.53.88v9zM12 4.15L6.04 7.5 12 10.85l5.96-3.35L12 4.15z",
  route:
    "M19 15.18V7c0-2.21-1.79-4-4-4s-4 1.79-4 4v10c0 1.1-.9 2-2 2s-2-.9-2-2V8.82C8.16 8.4 9 7.3 9 6c0-1.66-1.34-3-3-3S3 4.34 3 6c0 1.3.84 2.4 2 2.82V17c0 2.21 1.79 4 4 4s4-1.79 4-4V7c0-1.1.9-2 2-2s2 .9 2 2v8.18A2.996 2.996 0 0018 21c1.66 0 3-1.34 3-3 0-1.3-.84-2.4-2-2.82z",
  drop: "M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8z",
  more: "M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z",
  bike: "M15.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM5 12c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zm0 8.5c-1.9 0-3.5-1.6-3.5-3.5s1.6-3.5 3.5-3.5 3.5 1.6 3.5 3.5-1.6 3.5-3.5 3.5zm5.8-10l2.4-2.4.8.8c1.3 1.3 3 2.1 5.1 2.1V9c-1.5 0-2.7-.6-3.6-1.5l-1.9-1.9c-.5-.4-1-.6-1.6-.6s-1.1.2-1.4.6L7.8 8.4c-.4.4-.6.9-.6 1.4 0 .6.2 1.1.6 1.4L11 14v5h2v-6.2l-2.2-2.3zM19 12c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zm0 8.5c-1.9 0-3.5-1.6-3.5-3.5s1.6-3.5 3.5-3.5 3.5 1.6 3.5 3.5-1.6 3.5-3.5 3.5z",
  db: "M2 20h20v-4H2v4zm2-3h2v2H4v-2zM2 4v4h20V4H2zm4 3H4V5h2v2zm-4 7h20v-4H2v4zm2-3h2v2H4v-2z",
  edit: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",
  minus: "M19 13H5v-2h14v2z",
});

// theme_options.dart: [name, primary, primaryDark (22% darker), text on primary, "achieved" bar]
const SFA_THEMES = [
  ["Royal Blue", "#0f27fd", "#01119a", "#fff", "#abb3fe"],
  ["Red", "#c8161d", "#630b0e", "#fff", "#ecadaf"],
  ["Yellow", "#fdc20f", "#9a7401", "#1c1c1e", "#253248"],
  ["Sky Blue", "#2db3dc", "#165f76", "#1c1c1e", "#253248"],
  ["Green", "#0e9f6e", "#053827", "#fff", "#aaddcd"],
];

// ---------- demo data ----------
const sfaTargets = {
  // [target, achieved]
  today: { Calls: [15, 12], Visit: [10, 8], Sales: [60000, 42000], Collections: [33000, 18000] },
  mtd: { Calls: [300, 214], Visit: [220, 160], Sales: [1200000, 940000], Collections: [950000, 610000] },
};
const sfaMonths = [
  ["Shrawan", 820000, 640000],
  ["Bhadra", 910000, 720000],
  ["Ashwin", 1040000, 810000],
  ["Kartik", 760000, 690000],
  ["Mangsir", 940000, 610000],
];
const sfaStops = [
  ["Demo Traders", "Customer · New Road"],
  ["Sample Hardware", "Dealer · Kalimati"],
  ["Test Suppliers", "Customer · Teku"],
  ["Acme Stores", "Customer · Tripureshwor"],
  ["Demo Paints", "Dealer · Thapathali"],
];
const sfaCustomers = [
  ["Demo Traders", "Customer · New Road"],
  ["Sample Hardware", "Dealer · Kalimati"],
  ["Test Suppliers", "Customer · Teku"],
  ["Acme Stores", "Customer · Tripureshwor"],
  ["Demo Paints", "Dealer · Thapathali"],
  ["Sample Mart", "Customer · Baneshwor"],
];
const sfaProducts = [
  ["Demo Cement OPC", "BAG", "1 MT = 20 BAG", 780],
  ["Sample Steel Rod 12mm", "KG", "1 BDL = 50 KG", 96],
  ["Demo Wall Paint 20L", "PCS", "", 5400],
  ["Test PVC Pipe 1in", "PCS", "1 BDL = 10 PCS", 310],
];
const sfaMenus = [
  ["Approval", "done", ["Product Approval"]],
  ["MDM", "db", ["Create Customer", "Create Retailer", "Create AMC"]],
  ["Operation", "edit", ["Employee KPI", "Travel Request", "Travel Approval", "Survey", "Product Survey"]],
  ["Reports", "chart", ["Employee Lead Effect Report", "Daily Employee Visit", "Date Wise Visit", "Pipeline Analysis", "PDC Report"]],
  ["Ageing Report", "hourglass", ["Customer Ageing", "Dealer Ageing"]],
];

// ---------- helpers ----------
const sfaNum = (n) => Math.round(n).toLocaleString("en-US");
const sfaPct = ([t, a]) => Math.round((a / t) * 100);
// NumberUtils.compactUnits: K, L, Cr or K, M, B
function sfaUnits(n, intl) {
  const units = intl ? [[1e9, "B"], [1e6, "M"], [1e3, "K"]] : [[1e7, "Cr"], [1e5, "L"], [1e3, "K"]];
  const u = units.find(([size]) => n >= size);
  return u ? `${+(n / u[0]).toFixed(2)}${u[1]}` : String(n);
}
const sfaInitials = (n) => n.split(" ").slice(0, 2).map((w) => w[0]).join("");
const sfaTable = (head, rows, { foot, brand, cols } = {}) => `
  <div class="sf-tbl${brand ? " sf-brand" : ""}" style="--cols:${cols || `1.2fr repeat(${head.length - 1}, 1fr)`}">
    <div class="h">${head.map((h) => `<span>${h}</span>`).join("")}</div>
    ${rows.map((r) => `<div>${r.map((c) => `<span>${c}</span>`).join("")}</div>`).join("")}
    ${foot ? `<div class="f">${foot.map((c) => `<span>${c}</span>`).join("")}</div>` : ""}
  </div>`;
const sfaIconHead = (icon, color, title, sub, end = "") => `
  <div class="sf-ih"><span class="sf-tile" style="color:${color}">${ic(icon)}</span>
    <div><b>${title}</b><small>${sub}</small></div>${end}</div>`;
const sfaTitle = (title, sub) => `<div class="sf-head sf-page"><b>${title}</b><small>${sub}</small></div>`;

function sfaState(app) {
  return (app.sfa ||= {
    tab: "home",
    flow: "", // "", "customers" or "order"
    duty: "on",
    allStops: false,
    period: "today",
    month: "Order",
    intl: false,
    bar: "",
    mdm: "Customer",
    open: "",
    theme: 0,
    customer: "",
    cart: {},
  });
}

// ---------- tabs ----------
function sfaHome(st) {
  const t = sfaTargets.today;
  const duty = {
    on: ["On duty · since 09:12 AM", "Distance · 6.42 Kms<br>Last location · 01:35 PM"],
    off: ["Not punched in", "Punch in to start your day"],
    done: [`Punched out · ${st.outAt}`, "Distance · 6.42 Kms"],
  }[st.duty];
  const stops = st.allStops ? sfaStops : sfaStops.slice(0, 3);
  const quick = (icon, label, on, act, v = "") =>
    `<button class="sf-q${on ? " hi" : ""}" data-act="${act}" data-v="${v}"><i>${ic(icon)}</i>${label}</button>`;
  const dist = (label, km, color, bg) =>
    `<div class="sf-km" style="--c:${color};background:${bg}"><small>${ic("cal")}${label}</small><b>${km}<em> Kms</em></b></div>`;
  const visit = (name, phone, place, color) => `
    <button class="sf-visit" style="--c:${color}" data-act="toast" data-v="Opening visit update…">
      <span><b>${name}</b><small>${ic("call")}${phone} ${ic("pin")}${place}</small></span></button>`;
  return `
    <div class="sf-head sf-hi">
      <span>Namaste,</span><b>DEMO USER</b>
      <em>${ic("factory")}Sales Officer at Demo Company</em><em>${ic("cal")}8 Mangsir 2083</em>
    </div>
    <div class="sf-col sf-lift">
      <div class="sf-card sf-duty">
        <span class="sf-tile">${ic("camera")}</span>
        <div><b>${duty[0]}</b><small>${duty[1]}</small></div>
        ${st.duty === "done" ? '<span class="sf-ended">Day ended</span>' : `<button class="sf-punch" data-act="sfa-punch">${st.duty === "on" ? "Punch out" : "Punch in"}</button>`}
      </div>
      <div class="sf-3">
        <div class="sf-card"><b>${t.Visit[1]}/${t.Visit[0]}</b><small>Visits</small></div>
        <div class="sf-card"><b>${sfaNum(t.Sales[1])}</b><small>Order value</small></div>
        <div class="sf-card"><b>${sfaNum(t.Collections[1])}</b><small>Collection</small></div>
      </div>
      <div class="sf-short">
        <button data-act="toast" data-v="Opening Employee Performance…">Employee Performance</button>
        <button class="co" data-act="sfa-order">Call Order</button>
      </div>
      <div class="sf-quick">
        ${quick("route", "Beat Plan", true, "toast", "Opening Beat Plan…")}
        ${quick("person", "ESS", false, "goto", "ess")}
        ${quick("target", "Live Monitoring", false, "toast", "Opening Live Monitoring…")}
      </div>
      <div class="sf-beat"><div><b>Today’s beat</b><small>Kathmandu Central · ${sfaStops.length} stops</small></div>
        <button data-act="sfa-stops">${st.allStops ? "Show less" : "View all"}</button></div>
      <div class="sf-card sf-stops">
        ${stops.map(([n, s], i) => `<button data-act="toast" data-v="Opening beat plan…"><i>0${i + 1}</i><span><b>${n}</b><small>${s}</small></span>${ic("chev")}</button>`).join("")}
      </div>
      <div class="sf-card">
        ${sfaIconHead("bike", "#0288d1", "Distance travelled", "Your movement summary")}
        <div class="sf-3 kms">${dist("Today", "6.42", "#2e7d32", "#eaf8ee")}${dist("This month", "148.6", "var(--sd)", "var(--ss)")}${dist("Yesterday", "11.08", "#6b7280", "#f6f7f9")}</div>
      </div>
      <button class="sf-card sf-pay" data-act="sfa-payslip"><span class="sf-tile">${ic("doc")}</span>
        <div><em>PAY SLIP</em><b>Net pay · Rs 45,000</b><small>Tap to view your latest pay slip.</small></div></button>
      <div class="sf-card">
        ${sfaIconHead("person", "#0288d1", "Pending visits", "Customers left on today’s route", '<span class="sf-count">2</span>')}
        ${visit("Acme Stores", "9800000104", "Tripureshwor", "#d64545")}${visit("Demo Paints", "9800000105", "Thapathali", "#4a5bd4")}
      </div>
    </div>`;
}

function sfaDashboard(st) {
  const m = sfaTargets.mtd,
    names = Object.keys(m),
    top = 1200000, // axis maximum
    p = sfaTargets[st.period];
  const fmt = (k, n) => (k === "Sales" || k === "Collections" ? `Rs ${sfaNum(n)}` : sfaNum(n));
  const chart = names
    .map(
      (k) => `<button class="${st.bar && st.bar !== k ? "dim" : ""}${st.bar === k ? " sel" : ""}" data-act="sfa-bar" data-v="${k}">
        <em>${sfaPct(m[k])}%</em><span><i style="height:${(m[k][0] / top) * 100}%"></i><i class="a" style="height:${(m[k][1] / top) * 100}%"></i></span>${k}</button>`,
    )
    .join("");
  const total = (i) => sfaMonths.reduce((s, r) => s + r[i], 0);
  const monthly = {
    Order: () => sfaTable(["Month", "Order"], sfaMonths.map((r) => [r[0], sfaNum(r[1] * 1.08)]), { foot: ["Total", sfaNum(total(1) * 1.08)], brand: true }),
    Sales: () =>
      sfaTable(["Month", "Gross Sales", "VAT", "Net Sales"], sfaMonths.map((r) => [r[0], sfaNum(r[1] * 1.13), sfaNum(r[1] * 0.13), sfaNum(r[1])]), {
        foot: ["Total", sfaNum(total(1) * 1.13), sfaNum(total(1) * 0.13), sfaNum(total(1))],
        brand: true,
      }),
    Collection: () => sfaTable(["Month", "Collection"], sfaMonths.map((r) => [r[0], sfaNum(r[2])]), { foot: ["Total", sfaNum(total(2))], brand: true }),
    Incentive: () =>
      sfaTable(["Emp Name", "Incentive Ach", "Amount"], [["Demo User", "78%", "12,500"], ["Test User", "64%", "9,000"]], { foot: ["Total", "", "21,500"], brand: true, cols: "1.6fr 1fr 1fr" }),
  };
  const order = (name, item, qty, sent) => `
    <div class="sf-ord"><span class="sf-tile">${ic("cube")}</span><div><b>${name}</b><small>${item}</small><small>Ordered ${qty} BAG · Dispatched ${sent} BAG</small></div>
      <span><small>Pending</small><b>${qty - sent} BAG</b></span></div>`;
  return `
    ${sfaTitle("Dashboard", "Track targets, activities and sales progress.")}
    <div class="sf-col">
      <div class="sf-card">
        <div class="sf-ct"><div><b>Target VS Achieved</b><small>This month</small></div>
          <div class="sf-units"><button class="${st.intl ? "" : "hi"}" data-act="sfa-units" data-v="">L · Cr</button><button class="${st.intl ? "hi" : ""}" data-act="sfa-units" data-v="1">M · B</button></div></div>
        <div class="sf-chart"><div class="ax">${[4, 3, 2, 1, 0].map((i) => `<span>${sfaUnits((top / 4) * i, st.intl)}</span>`).join("")}</div>${chart}</div>
        ${st.bar ? `<div class="sf-sel"><b>${st.bar}</b> Target ${fmt(st.bar, m[st.bar][0])} · Achieved ${fmt(st.bar, m[st.bar][1])} · ${sfaPct(m[st.bar])}%</div>` : ""}
        <div class="sf-leg"><span><i></i>Target</span><span><i class="a"></i>Achieved</span><span>% - Achieved</span></div>
      </div>
      <div class="sf-card"><div class="sf-tt">${ic("target")}Today’s Target</div>
        ${sfaTable(["", "Visit Counts", "Order Counts", "Calls", "Collections"], [
          ["Today", "10", "60,000", "15", "33,000"],
          ["MTD", "220", "1,200,000", "300", "950,000"],
          ["YTD", "1,040", "5,900,000", "1,460", "4,400,000"],
        ])}</div>
      <div class="sf-card"><div class="sf-pills">${[["today", "Today"], ["mtd", "MTD"]].map(([v, l]) => `<button class="${st.period === v ? "hi" : ""}" data-act="sfa-period" data-v="${v}">${l}</button>`).join("")}</div>
        ${sfaTable(["", "Target", "Achieve", "%"], names.map((k) => [k, sfaNum(p[k][0]), sfaNum(p[k][1]), sfaPct(p[k])]), { brand: true })}</div>
      <div class="sf-card"><div class="sf-segs">${Object.keys(monthly).map((k) => `<button class="${st.month === k ? "hi" : ""}" data-act="sfa-month" data-v="${k}">${k}</button>`).join("")}</div>
        <div class="sf-mt">${st.month === "Incentive" ? "Incentive" : `Monthly ${st.month}`}</div>${monthly[st.month]()}</div>
      <div class="sf-card"><div class="sf-ct"><div><b>Pending sales orders</b><small>Orders waiting for dispatch</small></div><span class="sf-count">2</span></div>
        ${order("Demo Traders", "Demo Cement OPC · 05 Mangsir", 120, 80)}${order("Sample Hardware", "Demo Cement OPC · 07 Mangsir", 60, 0)}</div>
    </div>`;
}

function sfaMdm(st) {
  const tabs = [["Customer", "group"], ["Price List", "money"], ["Survey", "task"]];
  const body = {
    Customer: () =>
      `<div class="sf-search">${ic("search")}Search customers...</div>` +
      sfaCustomers
        .slice(0, 4)
        .map(
          ([n, s], i) => `<div class="sf-card sf-cus"><b>${n}</b><small>PAN: 60000000${i} ${ic("call")}98000001${10 + i}</small>
            <small>${ic("pin")}${s.split(" · ")[1]}</small><small>${ic("clock")}Last Visit: ${7 - i} Mangsir 2083</small>
            <div class="sf-3 q"><span>ODC<b>${(1.2 + i * 0.4).toFixed(1)} L</b></span><span>PDC<b>${(0.8 + i * 0.2).toFixed(1)} L</b></span><span>Avg Coll. Days<b>${28 + i * 3}</b></span></div></div>`,
        )
        .join(""),
    "Price List": () =>
      `<div class="sf-search">${ic("search")}Search items...</div>` +
      sfaTable(["Item Name", "Unit", "Amount"], sfaProducts.map(([n, u, , r]) => [n, u, sfaNum(r)]), { cols: "2.2fr .8fr 1fr" }),
    Survey: () => `
      <div class="sf-search">${ic("search")}Type to search customer</div>
      <div class="sf-card sf-survey"><b>Which brand do you sell most?</b>${["Demo Brand", "Sample Brand", "Others"].map((o) => `<button data-act="sfa-radio"><i></i>${o}</button>`).join("")}</div>
      <button class="sf-main" data-act="toast" data-v="Survey saved">Save</button>`,
  };
  return `
    <div class="sf-head sf-mdm"><small>WORKSPACE</small><b>MDM</b><span>Master Data Management</span></div>
    <div class="sf-mtabs">${tabs.map(([l, i]) => `<button class="${st.mdm === l ? "hi" : ""}" data-act="sfa-mdm" data-v="${l}">${ic(i)}${l}</button>`).join("")}</div>
    <div class="sf-col">${body[st.mdm]()}</div>`;
}

function sfaMore(st) {
  const row = (icon, label, act, v = "", end = "chev") => `<button data-act="${act}" data-v="${v}">${ic(icon)}<span>${label}</span>${ic(end)}</button>`;
  return `
    <div class="sf-head sf-me"><i>DU</i><div><b>DEMO USER</b><span>Demo Company</span><span>demo</span></div></div>
    <div class="sf-col">
      <div class="sf-card sf-menu">${sfaMenus
        .map(([t, icon, items]) => row(icon, t, "sfa-menu", t) + (st.open === t ? items.map((x) => `<button class="sub" data-act="toast" data-v="Opening ${x}…">${x}</button>`).join("") : ""))
        .join("")}</div>
      <div class="sf-card sf-menu">
        ${row("drop", "Theme Change", "sfa-themes")}${row("swap", "Switch to CRM", "goto", "crm")}
        ${row("trash", "Clear data", "toast", "Not in the demo")}${row("logout", "Log out", "toast", "Not in the demo")}
      </div>
      <small class="sf-ver">Powerbrain SFA v1.0.0</small>
    </div>`;
}

// ---------- order flow: select customer → take order ----------
const sfaBack = (title, sub, v) =>
  `<div class="sf-bk"><button data-act="sfa-flow" data-v="${v}" aria-label="Back">${ic("back")}</button><div><b>${title}</b><small>${sub}</small></div></div>`;
const sfaCustomersFlow = () => `
  ${sfaBack("Select customer", `${sfaCustomers.length} customers`, "")}
  <div class="sf-col"><div class="sf-search">${ic("search")}Search customer</div>
    <div class="sf-card sf-pick">${sfaCustomers.map(([n, s]) => `<button data-act="sfa-pick" data-v="${n}"><i>${sfaInitials(n)}</i><span><b>${n}</b><small>${s}</small></span></button>`).join("")}</div></div>`;
function sfaCart(st) {
  const lines = Object.entries(st.cart).filter(([, q]) => q > 0);
  return { n: lines.length, total: lines.reduce((s, [i, q]) => s + sfaProducts[i][3] * q, 0) };
}
function sfaOrderFlow(st) {
  const { n, total } = sfaCart(st);
  return `
    ${sfaBack("Take order", `Order for: ${st.customer}`, "customers")}
    <div class="sf-col"><div class="sf-search">${ic("search")}Search products</div>
      <div class="sf-card sf-prods">${sfaProducts
        .map(([name, unit, alt, rate], i) => {
          const q = st.cart[i] || 0;
          return `<div><i>${sfaInitials(name)}</i><span><b>${name}</b>${alt ? `<small>${alt}</small>` : ""}<em>${unit}</em>
            <span class="r"><b>Rs ${sfaNum(rate)}<small> / ${unit.toLowerCase()}</small></b>${
              q
                ? `<span class="sf-step"><button data-act="sfa-qty" data-v="${i}" data-d="-1" aria-label="Remove one">${ic("minus")}</button>${q}<button data-act="sfa-qty" data-v="${i}" data-d="1" aria-label="Add one">${ic("add")}</button></span>`
                : `<button class="sf-add" data-act="sfa-qty" data-v="${i}" data-d="1">Add</button>`
            }</span></span></div>`;
        })
        .join("")}</div></div>
    ${n ? `<button class="sf-cart" data-act="sfa-cart"><span>${n} ${n === 1 ? "item" : "items"} · Rs ${sfaNum(total)}</span>View cart ${ic("arrow")}</button>` : ""}`;
}

// ---------- shell ----------
const sfaScreen = `
  <div class="app sfa">
    <div data-bar></div><div data-top></div>
    <div class="sf-body" data-pane></div>
    <div class="sf-nav" data-nav>
      ${[["home", "home", "Home"], ["dash", "dash", "Dashboard"], ["order", "add", "Order"], ["mdm", "db", "MDM"], ["more", "more", "More"]]
        .map(([v, i, l]) => (v === "order" ? `<button class="fab-o" data-act="sfa-order"><i>${ic(i)}</i>${l}</button>` : `<button data-act="sfa-tab" data-v="${v}">${ic(i)}${l}</button>`))
        .join("")}
    </div>
    <div class="scrim" data-act="close-sheet"></div><div class="sheet" data-sheet></div>
    <div class="toast-in"></div>
  </div>`;

function renderSfa(app, toTop) {
  const st = sfaState(app),
    [, primary, dark, on, achieved] = SFA_THEMES[st.theme];
  for (const [k, v] of Object.entries({ "--sp": primary, "--sd": dark, "--so": on, "--sa": achieved })) app.style.setProperty(k, v);
  const $a = (s) => app.querySelector(s);
  $a("[data-bar]").innerHTML = st.flow ? statusBar("#fcfcfd", "#1c1c1e") : statusBar(primary, on);
  $a("[data-top]").innerHTML =
    st.flow || st.tab === "mdm"
      ? ""
      : `<div class="sf-top"><span class="sf-logo">Powerbrain</span><span class="sp"></span>${st.tab === "more" ? "" : `<button data-act="sfa-dates" aria-label="Date filter">${ic("cal")}</button>`}<button data-act="toast" data-v="No new notifications" aria-label="Notifications">${ic("bell")}</button></div>`;
  const pane = $a("[data-pane]"),
    y = pane.scrollTop;
  const view = st.flow === "customers" ? sfaCustomersFlow : st.flow === "order" ? sfaOrderFlow : { home: sfaHome, dash: sfaDashboard, mdm: sfaMdm, more: sfaMore }[st.tab];
  pane.innerHTML = view(st);
  pane.scrollTop = toTop ? 0 : y;
  $a("[data-nav]").hidden = !!st.flow;
  app.querySelectorAll('[data-act="sfa-tab"]').forEach((b) => b.classList.toggle("hi", b.dataset.v === st.tab));
}

phoneScreens.sfa = { screen: sfaScreen, init: (app) => renderSfa(app, true) };

// change the demo state, then redraw
const sfaSet = (fn, toTop) => (el, app) => {
  fn(sfaState(app), el.dataset.v, el);
  renderSfa(app, toTop);
};
Object.assign(actions, {
  "sfa-tab": sfaSet((st, v) => (st.tab = v), true),
  "sfa-stops": sfaSet((st) => (st.allStops = !st.allStops)),
  "sfa-bar": sfaSet((st, v) => (st.bar = st.bar === v ? "" : v)),
  "sfa-units": sfaSet((st, v) => (st.intl = !!v)),
  "sfa-period": sfaSet((st, v) => (st.period = v)),
  "sfa-month": sfaSet((st, v) => (st.month = v)),
  "sfa-mdm": sfaSet((st, v) => (st.mdm = v), true),
  "sfa-menu": sfaSet((st, v) => (st.open = st.open === v ? "" : v)),
  "sfa-order": sfaSet((st) => (st.flow = "customers"), true),
  "sfa-flow": sfaSet((st, v) => (st.flow = v), true),
  "sfa-pick": sfaSet((st, v) => {
    if (st.customer !== v) st.cart = {};
    st.customer = v;
    st.flow = "order";
  }, true),
  "sfa-qty": sfaSet((st, v, el) => (st.cart[v] = Math.max(0, (st.cart[v] || 0) + +el.dataset.d))),
  "sfa-punch": (el, app) => {
    const st = sfaState(app);
    st.duty = "done";
    st.outAt = nowTime();
    renderSfa(app);
    toastIn(app, "Location captured, punched out");
  },
  "sfa-radio": (el) => el.parentElement.querySelectorAll("button").forEach((b) => b.classList.toggle("hi", b === el)),
  "sfa-dates": (el, app) =>
    openSheet(app, `<h4>Select date</h4><div class="rlist">${["Today", "This week", "This month"].map((d) => `<button data-act="sfa-date" data-v="${d}">${d}</button>`).join("")}</div>`),
  "sfa-date": (el, app) => {
    closeSheet(app);
    toastIn(app, `Showing ${el.dataset.v.toLowerCase()}`);
  },
  "sfa-payslip": (el, app) =>
    openSheet(app, `<h4>Pay slip · Kartik 2083</h4>${[["Basic salary", "38,000"], ["Allowance", "11,500"], ["Deduction", "4,500"], ["Net pay", "45,000"]].map(([k, v]) => `<div class="sv-kv"><span>${k}</span><b>Rs ${v}</b></div>`).join("")}`),
  "sfa-themes": (el, app) =>
    openSheet(app, `<h4>Theme Change</h4><div class="sf-themes">${SFA_THEMES.map(([n, c], i) => `<button data-act="sfa-theme" data-v="${i}"><i style="background:${c}"></i>${n}${sfaState(app).theme === i ? ic("done") : ""}</button>`).join("")}</div>`),
  "sfa-theme": (el, app) => {
    sfaState(app).theme = +el.dataset.v;
    closeSheet(app);
    renderSfa(app);
  },
  "sfa-cart": (el, app) => {
    const st = sfaState(app),
      { total } = sfaCart(st);
    openSheet(
      app,
      `<h4>${st.customer}</h4>${Object.entries(st.cart)
        .filter(([, q]) => q)
        .map(([i, q]) => `<div class="sv-kv"><span>${sfaProducts[i][0]} × ${q}</span><b>Rs ${sfaNum(sfaProducts[i][3] * q)}</b></div>`)
        .join("")}<div class="sv-kv"><span>Total</span><b>Rs ${sfaNum(total)}</b></div>
      <button class="close" data-act="sfa-send">Proceed</button>`,
    );
  },
  "sfa-send": (el, app) => {
    const st = sfaState(app);
    Object.assign(st, { cart: {}, flow: "", tab: "home" });
    closeSheet(app);
    renderSfa(app, true);
    toastIn(app, `Sales order saved for ${st.customer}`);
  },
});
