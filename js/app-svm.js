// SVM (PB Service Management), rebuilt from the pbrain_svm Flutter code, demo data only.
// Dart sources: service_management_screen.dart (module tabs), dashboard_tab.dart,
// collection_screen.dart, customers_tab.dart, customer_status_screen.dart,
// collection_customer_report_screen.dart, scanner_screen.dart, ticket_screen.dart, home_drawer.dart
Object.assign(ICONS, {
  flash: "M7 2v11h3v9l7-12h-4l4-8z",
  info: "M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z",
  okc: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z",
  noc: "M14.59 8L12 10.59 9.41 8 8 9.41 10.59 12 8 14.59 9.41 16 12 13.41 14.59 16 16 14.59 13.41 12 16 9.41 14.59 8zM12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z",
});

const SVM_DAYS = 30; // days in the demo Nepali month; per day amount = monthly ÷ days
const SVM_MONTH = "Mangsir 2083";
const SVM_TODAY = "Tue, 24 Nov 2026 • 8 Mangsir 2083";
const svmRs = (n) => `Rs ${Math.round(n).toLocaleString("en-IN")}`;
const svmInitials = (n) => {
  const w = n.split(" ");
  return w[0][0] + w[w.length - 1][0];
};
const svmCustomers = () =>
  [
    ["Sample Tea House", "112", 15000, true],
    ["Demo Fancy Store", "118", 18000, false],
    ["Test Mobile Center", "124", 12000, false],
    ["Acme Cold Store", "131", 21000, true],
    ["Demo Tailors", "137", 9000, false],
  ].map(([n, id, monthly, paid]) => ({ n, id, ph: `98000${id.padStart(5, "0")}`, monthly, day: monthly / SVM_DAYS, paid }));

// Demo scans cycle through these results, like real tickets at the gate
const svmTickets = [
  { s: "valid", no: "T-0045", item: "Entry Ticket (Adult)", qty: "2 Nos." },
  { s: "valid", no: "T-0046", item: "Boating", qty: "1 Nos." },
  { s: "used", no: "T-0045", item: "Entry Ticket (Adult)", qty: "2 Nos." },
  { s: "invalid", no: "", item: "", qty: "" },
];
const svmStatus = {
  valid: ["#16A34A", "verified", "Valid Ticket", "Entry allowed"],
  used: ["#E08A00", "history", "Already Used", "Do not allow entry"],
  invalid: ["#DC2626", "block", "Invalid Ticket", "Do not allow entry"],
};

const svmScreen = `
  <div class="app svm">
    <div data-top></div>
    <div class="sm-body" data-pane></div>
    <div data-foot></div>
    <div class="scrim" data-act="close-sheet"></div>
    <div class="ap-dlg" data-dlg></div>
    <div class="sm-drawer" data-drawer>
      <div class="sm-user"><span class="sm-av">DU</span><div><b>Demo User</b><small>@demo</small></div></div>
      ${[["factory", "Company", "Demo Properties Pvt. Ltd."], ["card", "PAN No", "600000000"], ["pin", "Address", "Kathmandu"], ["cal", "Fiscal Year", "2083/84"]]
        .map(([i, k, v]) => `<div class="sm-dt">${ic(i)}<div><small>${k}</small>${v}</div></div>`)
        .join("")}
      <button class="sm-logout" data-act="svm-logout">${ic("logout")}Logout</button>
      <small class="sm-ver">Version 1.0.0</small>
    </div>
    <div class="toast-in"></div>
  </div>`;

function svmState(app) {
  if (!app.svm) {
    const list = svmCustomers();
    app.svm = {
      mod: "col", // module tab: col | tkt
      tab: "home", // bottom tab of the collection module
      page: "", // screen pushed on top: collect | status | report | scan
      back: [], // pages to go back to
      list,
      cur: null,
      mode: "",
      status: "unpaid",
      scans: [],
      checking: false,
      recent: [
        { c: list[3], amt: list[3].day, v: 2041, t: "10:24 AM" },
        { c: list[0], amt: list[0].day, v: 2040, t: "09:58 AM" },
      ],
    };
  }
  return app.svm;
}

// ---------- shared pieces ----------
const svmAv = (n) => `<span class="sm-av lt">${svmInitials(n)}</span>`;
const svmBadge = (paid, yes = "Received") => `<em class="sm-badge ${paid ? "ok" : "no"}">${paid ? yes : "Pending"}</em>`;
const svmBar = (title, sub, end = "", dark = false) =>
  `<div class="sm-bar${dark ? " dark" : ""}">${statusBar("transparent", dark ? "#fff" : "#0F1B3D")}
    <div><button data-act="svm-back" aria-label="Back">${ic("back")}</button><p><b>${title}</b><small>${sub}</small></p>${end}</div></div>`;
const svmFind = (c) => `${c.n} ${c.id} ${c.ph}`.toLowerCase();
const svmTile = (c, badge) => `
  <button class="sm-card sm-item" data-act="svm-open" data-v="${c.id}" data-find="${svmFind(c)}">
    ${svmAv(c.n)}<div><b>${c.n}</b><small>ID ${c.id} · ${c.ph}</small></div>
    <div class="sm-r"><b>${svmRs(c.day)}</b><small>per day</small>${badge ? svmBadge(c.paid) : ""}</div>
  </button>`;
const svmSearch = (label) => `<label class="sm-search">${ic("search")}<input data-filter placeholder="${label}" aria-label="${label}"></label>`;

// ---------- collection module ----------
function svmHome(st) {
  const TOTAL = 50, // demo totals: other customers already collected today
    TARGET = 30000,
    paid = st.list.filter((c) => c.paid),
    n = 29 + paid.length,
    amt = 17400 + paid.reduce((s, c) => s + c.day, 0),
    pct = Math.round((amt / TARGET) * 100);
  const stat = (v, icon, label, count) =>
    `<button class="sm-stat ${v === "paid" ? "ok" : "no"}" data-act="svm-status" data-v="${v}">${ic(icon)}<span>${label}</span><b>${count}</b>${ic("chev")}</button>`;
  return `
    <div class="sm-date">${ic("cal")}${SVM_TODAY}</div>
    <div class="sm-card sm-today">
      <div class="sm-row"><span>Today's Collection</span><em>${pct}%</em></div>
      <strong>${svmRs(amt)}</strong>
      <span>Target: ${svmRs(TARGET)}</span>
      <div class="sm-prog"><i style="width:${Math.min(pct, 100)}%"></i></div>
      <div class="sm-row sm"><b>${n} of ${TOTAL} customers collected</b><span>${svmRs(Math.max(TARGET - amt, 0))} left</span></div>
      <div class="sm-2">${stat("paid", "done", "Paid today", n)}${stat("unpaid", "hourglass", "Pending", TOTAL - n)}</div>
    </div>
    <button class="sm-start" data-act="svm-tab" data-v="collect">${ic("play")}Start Collection</button>
    <div class="sm-2">
      <button class="sm-card sm-qa" data-act="svm-go" data-v="scan"><i>${ic("qr")}</i>Scan QR Code</button>
      <button class="sm-card sm-qa" data-act="svm-go" data-v="manual"><i>${ic("keyboard")}</i>Manual Entry</button>
    </div>
    <div class="sm-sec"><b>1 Mangsir - ${SVM_DAYS} ${SVM_MONTH}</b></div>
    <div class="sm-2">
      <div class="sm-card sm-ms" style="--c:#1D61E7"><small>${ic("money")}Collected</small><b>${svmRs(412600 + amt)}</b></div>
      <div class="sm-card sm-ms" style="--c:#E08A00"><small>${ic("hourglass")}Pending</small><b>${svmRs(487400 - amt)}</b></div>
    </div>
    <div class="sm-sec"><b>Recent Collections</b><span>Today</span></div>
    ${st.recent
      .map(
        (r) => `
      <div class="sm-card sm-item">${svmAv(r.c.n)}<div><b>${r.c.n}</b><small>ID ${r.c.id} · V.No ${r.v}</small></div>
        <div class="sm-r"><b>${svmRs(r.amt)}</b><small>${r.t} ${svmBadge(true, "Paid")}</small></div></div>`,
      )
      .join("")}`;
}

function svmCollect(st) {
  const c = st.cur;
  const mode = (v, icon, title, sub, color) =>
    `<button class="sm-mode${st.mode === v ? " hi" : ""}" style="--c:${color}" data-act="svm-mode" data-v="${v}">${ic(icon)}<b>${title}</b><small>${sub}</small></button>`;
  let below = `<div class="sm-msg">${ic("person")}<span>Scan a QR code or search a customer<br>to start collection</span></div>`;
  if (c)
    below = `
    <div class="sm-cust">
      <div class="sm-cn">${svmAv(c.n)}<b>${c.n}</b>${svmBadge(c.paid)}</div>
      ${[
        ["Customer ID", c.id],
        ["Phone", c.ph],
        ["PAN No", `600000${c.id}`],
        ["Rent (Monthly)", svmRs(c.monthly)],
        ["Monthly Amount", svmRs(c.monthly)],
        ["Per Day Amount", svmRs(c.day)],
      ]
        .map(([k, v]) => `<div class="sm-kv"><span>${k}</span><b>${v}</b></div>`)
        .join("")}
      <button class="sm-pay" data-act="svm-pay"${c.paid ? " disabled" : ""}>${ic(c.paid ? "okc" : "money")}${c.paid ? `Collected ${svmRs(c.day)} today` : `Collect ${svmRs(c.day)}`}</button>
      <div class="sm-2"><button class="sm-out" data-act="svm-report">${ic("doc")}Monthly Report</button><button class="sm-txt" data-act="svm-next">${ic("arrow")}Next Entry</button></div>
    </div>`;
  else if (st.mode === "manual") below = st.list.map((x) => svmTile(x)).join("");
  return `
    <div class="sm-rate">${ic("info")}<span>${SVM_MONTH} has ${SVM_DAYS} days<br>Per day amount = Monthly amount ÷ ${SVM_DAYS}</span></div>
    <div class="sm-2">${mode("scan", "qr", "Scan QR Code", "Use camera", "#1565C0")}${mode("manual", "keyboard", "Manual Entry", "ID, name or phone", "#00897B")}</div>
    ${st.mode === "manual" && !c ? svmSearch("Customer ID, name or phone") : ""}
    ${below}`;
}

const svmCustomersPane = (st) => svmSearch("Search name, ID, phone or PAN") + st.list.map((c) => svmTile(c)).join("");

function svmStatusPane(st) {
  const paid = st.status === "paid",
    list = st.list.filter((c) => c.paid === paid);
  const seg = (v, icon, label) => `<button class="${st.status === v ? "hi" : ""}" data-act="svm-status-tab" data-v="${v}">${ic(icon)}${label}</button>`;
  return `
    <div class="sm-segs">${seg("paid", "done", "Received")}${seg("unpaid", "hourglass", "Pending")}</div>
    ${svmSearch("Search name, ID, phone or PAN")}
    ${list.map((c) => svmTile(c, true)).join("") || `<div class="sm-none">${ic("group")}${paid ? "No customers paid yet today" : "All customers collected today"}</div>`}`;
}

function svmReport(st) {
  const c = st.cur;
  // demo: 6 Mangsir was missed, today depends on whether it's collected
  const days = [8, 7, 6, 5, 4, 3, 2, 1].map((d) => [d, d === 8 ? c.paid : d !== 6]);
  const paid = days.filter(([, ok]) => ok).length;
  return `
    <div class="sm-card sm-sum"><div><small>Collected</small><b class="ok">${svmRs(paid * c.day)}</b></div><div><small>Paid Days</small><b>${paid} / ${days.length}</b></div></div>
    ${days
      .map(
        ([d, ok]) => `
      <div class="sm-card sm-day ${ok ? "ok" : "no"}">${ic(ok ? "okc" : "noc")}<div><b>${d} ${SVM_MONTH}</b>
        <small>${String(16 + d).padStart(2, "0")} Nov 2026${ok ? ` · V.No ${1800 + d * 30}` : ""}</small>${ok ? "<small>Collected by Demo User</small>" : ""}</div>
        <em>${ok ? svmRs(c.day) : "Not paid"}</em></div>`,
      )
      .join("")}`;
}

// ---------- ticket module ----------
function svmTicketPane(st) {
  const [last, ...older] = st.scans;
  const count = (s) => st.scans.filter((x) => x.s === s).length;
  const stat = (label, n, color, icon) => `<div class="sm-ts" style="--c:${color}"><i>${ic(icon)}</i><b>${n}</b><small>${label}</small></div>`;
  let card = `<div class="sm-card sm-empty">${ic("ticket")}<b>No ticket scanned yet</b><small>Result of each scanned ticket shows here</small></div>`;
  if (st.checking) card = `<div class="sm-card sm-empty"><span class="sm-spin"></span><b>Checking ticket...</b></div>`;
  else if (last) {
    const [color, icon, title, label] = svmStatus[last.s];
    const row = (i, k, v) => `<div class="sm-inf">${ic(i)}<span>${k}</span><b>${v}</b></div>`;
    card = `
      <div class="sm-res" style="--c:${color}">
        <div class="sm-band"><i>${ic(icon)}</i><b>${title}</b><em>${label}</em>${last.usedAt ? `<small>First scanned at ${last.usedAt}</small>` : ""}</div>
        ${last.no ? `<div class="sm-tear"></div><div class="sm-infs">${row("ticket", "Ticket No", last.no)}${row("target", "Item", last.item)}${row("group", "Quantity", last.qty)}</div>` : ""}
      </div>`;
  }
  return `
    <div class="sm-hero">
      <div class="sm-ht"><b>Ticket Validation</b><em><i></i>Live</em></div><small>${SVM_TODAY}</small>
      <button class="sm-pulse" data-act="svm-ticket" aria-label="Scan ticket">${st.checking ? '<span class="sm-spin"></span>' : ic("qr")}</button>
      <span>${st.checking ? "Checking ticket..." : "Tap to scan ticket QR"}</span>
    </div>
    <div class="sm-4">${stat("Scanned", st.scans.length, "#1D61E7", "qr")}${stat("Valid", count("valid"), "#16A34A", "verified")}${stat("Used", count("used"), "#E08A00", "history")}${stat("Rejected", count("invalid"), "#DC2626", "block")}</div>
    <div class="sm-sec"><b>Last Scan</b></div>${card}
    ${older.length ? `<div class="sm-sec"><b>Recent Scans</b><span>${older.length}</span></div>` : ""}
    ${older
      .map((t) => {
        const [color, icon, title] = svmStatus[t.s];
        return `<div class="sm-card sm-hist" style="--c:${color}"><i>${ic(icon)}</i><div><b>${t.no ? `Ticket ${t.no}` : "Unknown QR"}</b>${t.item ? `<span>${t.item} · Qty ${t.qty}</span>` : ""}<small>${t.at}</small></div><em>${title}</em></div>`;
      })
      .join("")}`;
}

const svmScanPane = () => `<div class="sm-cam"><i></i><span>Place the QR code inside the box</span></div>`;

// ---------- draw ----------
function renderSvm(app, toTop) {
  const st = svmState(app),
    $a = (s) => app.querySelector(s),
    pane = $a("[data-pane]"),
    y = pane.scrollTop,
    tickets = st.mod === "tkt";
  let top, body;
  if (st.page === "scan") {
    top = svmBar(tickets ? "Scan Ticket" : "Scan QR Code", tickets ? "Ticket is validated automatically after scan" : "Point the camera at the customer QR", `<button data-act="toast" data-v="Flashlight on" aria-label="Flashlight">${ic("flash")}</button>`, true);
    body = svmScanPane();
  } else if (st.page === "status") {
    top = svmBar(st.status === "paid" ? "Paid Today" : "Pending", `Showing ${st.list.filter((c) => c.paid === (st.status === "paid")).length}+ customers`);
    body = svmStatusPane(st);
  } else if (st.page === "report") {
    top = svmBar("Monthly Report", `${st.cur.n} · ${SVM_MONTH}`);
    body = svmReport(st);
  } else if (st.page === "collect") {
    top = svmBar("Rent Collection", st.cur ? `Collecting from ${st.cur.n}` : "Scan QR code or search a customer");
    body = svmCollect(st);
  } else {
    const mod = (v, icon, label) => `<button class="${st.mod === v ? "hi" : ""}" data-act="svm-mod" data-v="${v}">${ic(icon)}<span>${label}</span></button>`;
    top = `<div class="sm-head">${statusBar("transparent", "#0F1B3D")}
      <div class="sm-hd"><span class="sm-logo">${ic("qr")}</span><p><b>PB Service Management</b><small>Demo User</small></p><button data-act="svm-menu" aria-label="Menu">${ic("menu")}</button></div>
      <div class="sm-sw">${mod("col", "money", "Collection Management")}${mod("tkt", "ticket", "Ticket Management")}</div></div>`;
    body = tickets ? svmTicketPane(st) : st.tab === "collect" ? svmCollect(st) : st.tab === "customers" ? svmCustomersPane(st) : svmHome(st);
  }
  const nav = (v, icon, label) => `<button class="${st.tab === v ? "hi" : ""}" data-act="svm-tab" data-v="${v}"><i>${ic(icon)}</i>${label}</button>`;
  $a("[data-top]").innerHTML = top;
  pane.innerHTML = body;
  pane.classList.toggle("cam", st.page === "scan");
  pane.scrollTop = toTop ? 0 : y;
  $a("[data-foot]").innerHTML = st.page
    ? ""
    : tickets
      ? `<div class="sm-foot"><button class="sm-start" data-act="svm-ticket">${ic("qr")}${st.scans.length ? "Scan Next Ticket" : "Scan Ticket"}</button></div>`
      : `<div class="sm-nav">${nav("home", "home", "Home")}${nav("collect", "qr", "Collection")}${nav("customers", "group", "Customers")}</div>`;
}

phoneScreens.svm = { screen: svmScreen, init: (app) => renderSvm(app, true) };

// ---------- taps ----------
const svmSet = (fn, toTop) => (el, app) => {
  fn(svmState(app), el.dataset.v);
  renderSvm(app, toTop);
};
const svmPush = (st, page) => {
  st.back.push(st.page);
  st.page = page;
};
// The camera "reads" a code after a moment, unless the visitor goes back first
function svmScan(app, done) {
  const st = svmState(app);
  if (st.page === "scan" || st.checking) return;
  svmPush(st, "scan");
  renderSvm(app, true);
  clearTimeout(st.timer);
  st.timer = setTimeout(() => {
    st.page = st.back.pop();
    done(st);
    renderSvm(app, true);
  }, 1300);
}
function svmScanCustomer(app) {
  svmState(app).mode = "scan";
  svmScan(app, (st) => {
    // demo: the QR belongs to the next customer who hasn't paid today
    const i = st.list.indexOf(st.cur);
    st.cur = [...st.list.slice(i + 1), ...st.list].find((c) => !c.paid) || st.list[0];
  });
}
Object.assign(actions, {
  "svm-mod": svmSet((st, v) => (st.mod = v), true),
  "svm-tab": svmSet((st, v) => Object.assign(st, { tab: v, cur: null, mode: "" }), true),
  "svm-back": (el, app) => {
    const st = svmState(app);
    clearTimeout(st.timer);
    st.page = st.back.pop() || "";
    if (!st.page && st.tab !== "collect") st.cur = null;
    renderSvm(app, true);
  },
  "svm-menu": (el, app) => openLayer(app, "[data-drawer]"),
  "svm-logout": (el, app) => {
    closeSheet(app);
    toastIn(app, "This is a demo, you stay logged in");
  },
  "svm-status": svmSet((st, v) => {
    st.status = v;
    svmPush(st, "status");
  }, true),
  "svm-status-tab": svmSet((st, v) => (st.status = v), true),
  "svm-go": (el, app) => {
    const st = svmState(app);
    Object.assign(st, { cur: null, mode: el.dataset.v });
    svmPush(st, "collect");
    if (el.dataset.v === "scan") svmScanCustomer(app);
    else renderSvm(app, true);
  },
  "svm-mode": (el, app) => {
    if (el.dataset.v === "scan") return svmScanCustomer(app);
    Object.assign(svmState(app), { mode: "manual", cur: null });
    renderSvm(app, true);
  },
  "svm-open": svmSet((st, v) => {
    st.cur = st.list.find((c) => c.id === v);
    if (st.page !== "collect" && (st.page || st.tab !== "collect")) svmPush(st, "collect");
  }, true),
  "svm-next": (el, app) => {
    const st = svmState(app);
    if (st.mode === "scan") return svmScanCustomer(app);
    Object.assign(st, { cur: null, mode: "manual" });
    renderSvm(app, true);
  },
  "svm-pay": (el, app) => {
    const c = svmState(app).cur;
    openLayer(
      app,
      "[data-dlg]",
      `<h4>Collect from ${c.n}</h4><div class="ap-f"><small>Amount</small>Rs ${c.day.toFixed(2)}</div><label class="ap-f"><small>Remarks</small><input maxlength="60" aria-label="Remarks"></label>
      <div class="ap-acts"><button data-act="close-sheet">Cancel</button><button class="main" data-act="svm-save">Save</button></div>`,
    );
  },
  "svm-save": (el, app) => {
    const st = svmState(app),
      v = st.recent[0].v + 1;
    st.cur.paid = true;
    st.recent.unshift({ c: st.cur, amt: st.cur.day, v, t: nowTime() });
    closeSheet(app);
    renderSvm(app);
    toastIn(app, `Collection saved, V.No ${v}`);
  },
  "svm-report": svmSet((st) => svmPush(st, "report"), true),
  "svm-ticket": (el, app) =>
    svmScan(app, (st) => {
      st.checking = true;
      setTimeout(() => {
        const t = { ...svmTickets[st.scans.length % svmTickets.length], at: nowTime() };
        if (t.s === "used") t.usedAt = st.scans.findLast((x) => x.no === t.no)?.at;
        st.scans.unshift(t);
        st.checking = false;
        if (st.mod === "tkt") renderSvm(app);
      }, 700);
    }),
});
