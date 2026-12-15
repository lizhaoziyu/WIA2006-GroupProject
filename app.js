/* FixBoard FCSIT — Interactive Prototype Logic (No backend required; uses localStorage) */

const STORAGE_KEY = "fixboard_fcsit_v1";

const ROOMS = [
  "B302",
  "B301",
  "DK1",
  "DK2",
  "Makmal 1 (MM1)",
  "Makmal 2 (MM2)",
  "Micro Lab 3",
  "Auditorium",
  "Block A Corridor"
];

const TECHNICIANS = ["En. Hafiz", "Pn. Nora", "En. Faizal"];

const CATEGORIES = [
  {
    id: "light",
    label: "Light",
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>`
  },
  {
    id: "aircon",
    label: "Air-Con",
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="8" rx="2"/><path d="M6 12v2"/><path d="M12 12v4"/><path d="M18 12v2"/><path d="M7 18c0 1.5-1 2-1 2"/><path d="M17 18c0 1.5 1 2 1 2"/></svg>`
  },
  {
    id: "fan",
    label: "Fan",
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"/><circle cx="12" cy="12" r="1"/></svg>`
  },
  {
    id: "projector",
    label: "Projector",
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="10" rx="2"/><circle cx="15" cy="12" r="2.5"/><path d="M6 11h3"/><path d="M6 14h2"/></svg>`
  },
  {
    id: "socket",
    label: "Socket",
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 10v2"/><path d="M15 10v2"/><path d="M12 15v1"/></svg>`
  },
  {
    id: "door_lock",
    label: "Door Lock",
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`
  },
  {
    id: "furniture",
    label: "Table & Chair",
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h16"/><path d="M6 10v9"/><path d="M18 10v9"/><path d="M8 6h8v4H8z"/></svg>`
  },
  {
    id: "curtain",
    label: "Curtain",
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h18"/><path d="M5 4v16c2-1 3-3 3-8V4"/><path d="M19 4v16c-2-1-3-3-3-8V4"/></svg>`
  },
  {
    id: "other",
    label: "Other / Idea",
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`
  }
];

const INITIAL_TICKETS = [
  {
    id: 1042,
    room: "B302",
    category: "aircon",
    type: "broken",
    note: "Very weak airflow, I sweat after ten minutes.",
    status: "assigned",
    votes: 5,
    daysWaiting: 6,
    severity: 2,
    isEmergency: false,
    isPrivate: false,
    assignedTo: "En. Hafiz",
    resolutionNote: "",
    createdByMe: true,
    votedByMe: true
  },
  {
    id: 1045,
    room: "Makmal 1 (MM1)",
    category: "socket",
    type: "broken",
    note: "Power socket near row 3 sparks when plugging in laptop charger.",
    status: "assigned",
    votes: 3,
    daysWaiting: 1,
    severity: 5,
    isEmergency: true,
    isPrivate: false,
    assignedTo: "En. Hafiz",
    resolutionNote: "",
    createdByMe: false,
    votedByMe: false
  },
  {
    id: 1038,
    room: "DK1",
    category: "projector",
    type: "broken",
    note: "HDMI port flickers and turns screen pink during lectures.",
    status: "received",
    votes: 9,
    daysWaiting: 8,
    severity: 3,
    isEmergency: false,
    isPrivate: false,
    assignedTo: "",
    resolutionNote: "",
    createdByMe: false,
    votedByMe: false
  },
  {
    id: 1039,
    room: "DK2",
    category: "light",
    type: "broken",
    note: "Front two fluorescent tubes keep blinking.",
    status: "received",
    votes: 4,
    daysWaiting: 5,
    severity: 2,
    isEmergency: false,
    isPrivate: false,
    assignedTo: "",
    resolutionNote: "",
    createdByMe: false,
    votedByMe: false
  },
  {
    id: 1041,
    room: "Makmal 2 (MM2)",
    category: "door_lock",
    type: "broken",
    note: "Door latch sticks and requires pushing hard to close.",
    status: "received",
    votes: 3,
    daysWaiting: 4,
    severity: 2,
    isEmergency: false,
    isPrivate: false,
    assignedTo: "",
    resolutionNote: "",
    createdByMe: false,
    votedByMe: false
  },
  {
    id: 1044,
    room: "Block A Corridor",
    category: "other",
    type: "idea",
    note: "Add a quiet study sign or acoustic divider near the vending area.",
    status: "received",
    votes: 6,
    daysWaiting: 3,
    severity: 1,
    isEmergency: false,
    isPrivate: false,
    assignedTo: "",
    resolutionNote: "",
    createdByMe: false,
    votedByMe: false
  },
  {
    id: 1046,
    room: "B301",
    category: "aircon",
    type: "broken",
    note: "Air-con blows directly onto seat C4, too cold for one person.",
    status: "assigned",
    votes: 1,
    daysWaiting: 2,
    severity: 1,
    isEmergency: false,
    isPrivate: true,
    assignedTo: "En. Hafiz",
    resolutionNote: "",
    deadline: "Thu, 5:00 PM",
    createdByMe: true,
    votedByMe: true
  },
  {
    id: 1047,
    room: "Micro Lab 3",
    category: "curtain",
    type: "broken",
    note: "Window blind cord snapped; afternoon glare hits the whiteboard.",
    status: "submitted",
    votes: 1,
    daysWaiting: 0,
    severity: 1,
    isEmergency: false,
    isPrivate: false,
    assignedTo: "",
    resolutionNote: "",
    createdByMe: false,
    votedByMe: false
  },
  {
    id: 1031,
    room: "B302",
    category: "fan",
    type: "broken",
    note: "Ceiling fan 2 wobbles at speed 4.",
    status: "solved",
    votes: 7,
    daysWaiting: 5,
    severity: 2,
    isEmergency: false,
    isPrivate: false,
    assignedTo: "Pn. Nora",
    resolutionNote: "Tightened mounting bracket and balanced blades.",
    createdByMe: false,
    votedByMe: false
  },
  {
    id: 1028,
    room: "DK1",
    category: "furniture",
    type: "broken",
    note: "Three lecture chairs in row B have loose writing tablets.",
    status: "solved",
    votes: 5,
    daysWaiting: 4,
    severity: 2,
    isEmergency: false,
    isPrivate: false,
    assignedTo: "En. Faizal",
    resolutionNote: "Replaced hinge bolts on all 3 chairs.",
    createdByMe: false,
    votedByMe: false
  }
];

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed.tickets)) return parsed;
    }
  } catch (_) {}
  return {
    tickets: structuredClone(INITIAL_TICKETS),
    nextId: 1048
  };
}

let state = loadState();

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {}
}

// Check URL ?room=B302 for QR scan pre-fill
const urlParams = new URLSearchParams(window.location.search);
const qrRoom = urlParams.get("room");

const ui = {
  role: "student", // student | admin | tech
  tab: "report",   // report | board | admin | tech | stats
  selectedRoom: qrRoom && ROOMS.includes(qrRoom) ? qrRoom : "B302",
  selectedCategory: "aircon",
  reportNote: "",
  isEmergency: false,
  isPrivate: false,
  currentTech: "En. Hafiz"
};

function getCategory(id) {
  return CATEGORIES.find((c) => c.id === id) || CATEGORIES[8];
}

function computePriority(ticket) {
  // Rule 1: severity + people waiting + days waiting
  return ticket.severity * 4 + ticket.votes * 2 + ticket.daysWaiting;
}

function statusBadge(ticket) {
  if (ticket.isEmergency && ticket.status !== "solved") {
    return `<span class="status-pill status-emergency">Emergency</span>`;
  }
  const map = {
    submitted: `<span class="status-pill status-submitted">Submitted</span>`,
    received: `<span class="status-pill status-received">Received</span>`,
    assigned: `<span class="status-pill status-assigned">Assigned</span>`,
    solved: `<span class="status-pill status-solved">Solved</span>`
  };
  return map[ticket.status] || map.submitted;
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    el.hidden = true;
  }, 2600);
}

// Navigation definitions per role
function getTabsForRole(role) {
  if (role === "student") {
    return [
      { id: "report", label: "Report", icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>` },
      { id: "board", label: "Weekly Board", icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10"/><path d="M7 13h6"/><path d="M7 17h4"/></svg>` },
      { id: "stats", label: "Statistics", icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>` }
    ];
  }
  if (role === "admin") {
    return [
      { id: "admin", label: "Manage Queue", icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>` },
      { id: "board", label: "Public Board", icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10"/><path d="M7 13h6"/></svg>` },
      { id: "stats", label: "Statistics", icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>` }
    ];
  }
  return [
    { id: "tech", label: "My Jobs", icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"/></svg>` },
    { id: "board", label: "Public Board", icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10"/><path d="M7 13h6"/></svg>` }
  ];
}

function renderNav() {
  const tabs = getTabsForRole(ui.role);
  if (!tabs.some((t) => t.id === ui.tab)) {
    ui.tab = tabs[0].id;
  }

  const sidebarNav = document.getElementById("sidebar-nav");
  sidebarNav.innerHTML = tabs
    .map(
      (t) => `
      <button type="button" class="sidebar-item" data-tab="${t.id}" aria-current="${ui.tab === t.id ? "page" : "false"}">
        ${t.icon}
        <span>${t.label}</span>
      </button>`
    )
    .join("");

  const mobileTabbar = document.getElementById("mobile-tabbar");
  mobileTabbar.innerHTML = tabs
    .map(
      (t) => `
      <button type="button" class="tab" data-tab="${t.id}" aria-current="${ui.tab === t.id ? "page" : "false"}">
        ${t.icon}
        <span>${t.label}</span>
      </button>`
    )
    .join("");

  document.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ui.tab = btn.dataset.tab;
      render();
    });
  });
}

function findDuplicateTicket(room, category) {
  return state.tickets.find(
    (t) =>
      !t.isPrivate &&
      t.status !== "solved" &&
      t.room === room &&
      t.category === category
  );
}

function renderReportView() {
  const dup = findDuplicateTicket(ui.selectedRoom, ui.selectedCategory);
  const cat = getCategory(ui.selectedCategory);

  return `
    <div class="page-header">
      <div>
        <h1 class="t-large-title">Report a Problem</h1>
        <p class="t-subhead t-secondary">Scan a room QR code or select a room below. You get a tracking number immediately.</p>
      </div>
    </div>

    <!-- Room Pre-filled Banner -->
    <div class="room-banner">
      <div>
        <div class="t-footnote t-secondary">Current Room (QR Pre-filled)</div>
        <div style="margin-top:4px; display:flex; align-items:center; gap:8px;">
          <span class="room-badge">${ui.selectedRoom}</span>
        </div>
      </div>
      <div style="min-width:150px;">
        <label class="visually-hidden" for="room-select">Change room</label>
        <select id="room-select" class="select-field" aria-label="Select room">
          ${ROOMS.map((r) => `<option value="${r}" ${r === ui.selectedRoom ? "selected" : ""}>${r}</option>`).join("")}
        </select>
      </div>
    </div>

    <!-- Category Grid -->
    <div class="section-header"><span>1. What needs attention?</span></div>
    <div class="category-grid" role="group" aria-label="Problem category">
      ${CATEGORIES.map(
        (c) => `
        <button type="button" class="cat-btn" data-cat="${c.id}" aria-pressed="${ui.selectedCategory === c.id}">
          ${c.icon}
          <span>${c.label}</span>
        </button>`
      ).join("")}
    </div>

    <!-- Duplicate Detection Banner -->
    ${
      dup
        ? `
      <div class="duplicate-alert" role="region" aria-label="Existing report found">
        <div>
          <div class="t-headline">Already reported as #${dup.id}</div>
          <p class="t-subhead" style="margin-top:4px;">"${dup.note || cat.label + " issue"}"</p>
          <p class="t-footnote t-secondary" style="margin-top:4px;">
            ${dup.votes} people waiting &bull; Waiting ${dup.daysWaiting} days &bull; Status: ${dup.status.toUpperCase()}
          </p>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button type="button" class="btn btn--prominent btn--sm" id="btn-dup-metoo" data-id="${dup.id}" ${dup.votedByMe ? "disabled" : ""}>
            ${dup.votedByMe ? "Joined (#" + dup.id + ")" : "Tap Me Too"}
          </button>
          <button type="button" class="btn btn--tinted btn--sm" id="btn-view-dup" data-id="${dup.id}">View Progress</button>
        </div>
      </div>`
        : ""
    }

    <!-- Optional One-line Note -->
    <div class="section-header">
      <span>2. One-line detail ${ui.selectedCategory === "other" ? "(Required for ideas)" : "(Optional)"}</span>
    </div>
    <div class="card">
      <label class="visually-hidden" for="note-input">Describe the issue in one line</label>
      <input
        id="note-input"
        class="field"
        type="text"
        maxlength="140"
        placeholder="${ui.selectedCategory === "other" ? "e.g., Corridor is too noisy, or suggest an activity" : "e.g., Very weak airflow, I sweat after ten minutes."}"
        value="${ui.reportNote.replace(/"/g, "&quot;")}"
      >
    </div>

    <!-- Rules 2 & 3 -->
    <div class="section-header"><span>3. Special Routing Rules</span></div>
    <div class="list">
      <div class="list-row">
        <div>
          <div class="t-body">Dangerous / Safety Hazard</div>
          <div class="t-footnote t-secondary">Leaking water, sparks, cracked glass — bypasses queue (Rule 2)</div>
        </div>
        <button type="button" class="switch" id="toggle-emergency" role="switch" aria-checked="${ui.isEmergency}" aria-label="Mark as dangerous safety hazard"></button>
      </div>
      <div class="list-row">
        <div>
          <div class="t-body">Affects Only Me (Private)</div>
          <div class="t-footnote t-secondary">Opens a private job with its own deadline, hidden from public board (Rule 3)</div>
        </div>
        <button type="button" class="switch" id="toggle-private" role="switch" aria-checked="${ui.isPrivate}" aria-label="Affects only me, private ticket"></button>
      </div>
    </div>

    <button type="button" class="btn btn--prominent btn--block" id="btn-submit-report">
      Submit Report
    </button>
  `;
}

function renderTicketCard(t, rank = null) {
  const cat = getCategory(t.category);
  return `
    <article class="ticket-card">
      <div class="ticket-top">
        <div style="display:flex; gap:12px; align-items:flex-start;">
          ${rank !== null ? `<span class="ticket-rank" aria-label="Rank ${rank}">${rank}</span>` : ""}
          <div>
            <div class="t-headline">${cat.label} &bull; ${t.room} <span class="t-mono t-footnote t-secondary">#${t.id}</span></div>
            <p class="t-subhead" style="margin-top:4px;">${t.note || "Reported via quick icon tap."}</p>
            <div class="ticket-meta" style="margin-top:6px;">
              <span>Waiting ${t.daysWaiting} day${t.daysWaiting === 1 ? "" : "s"}</span>
              <span>&bull;</span>
              <span>${t.votes} ${t.votes === 1 ? "person" : "people"} waiting</span>
              ${t.assignedTo ? `<span>&bull; ${t.assignedTo}</span>` : ""}
              ${t.isPrivate ? `<span>&bull; Private (Due ${t.deadline || "48h"})</span>` : ""}
            </div>
            ${
              t.status === "solved" && t.resolutionNote
                ? `<p class="t-footnote" style="margin-top:6px; color:var(--green);"><strong>Resolution:</strong> ${t.resolutionNote}</p>`
                : ""
            }
          </div>
        </div>
        ${statusBadge(t)}
      </div>

      <div class="ticket-actions">
        <button type="button" class="btn btn--plain btn--sm" data-detail="${t.id}">View Details</button>
        ${
          ui.role === "student" && !t.isPrivate && t.status !== "solved"
            ? `<button type="button" class="btn btn--tinted btn--sm" data-metoo="${t.id}" ${t.votedByMe ? "disabled" : ""}>
                ${t.votedByMe ? "Me Too (" + t.votes + ")" : "Tap Me Too (" + t.votes + ")"}
               </button>`
            : ""
        }
      </div>
    </article>
  `;
}

function renderBoardView() {
  const emergencies = state.tickets.filter((t) => t.isEmergency && t.status !== "solved");
  const publicPool = state.tickets
    .filter((t) => !t.isPrivate && !t.isEmergency && (t.status === "received" || t.status === "assigned"))
    .sort((a, b) => computePriority(b) - computePriority(a));

  const topFive = publicPool.slice(0, 5);
  const solvedList = state.tickets.filter((t) => t.status === "solved" && !t.isPrivate);
  const myPrivate = state.tickets.filter((t) => t.isPrivate || t.createdByMe);

  return `
    <div class="page-header">
      <div>
        <h1 class="t-large-title">Weekly Notice Board</h1>
        <p class="t-subhead t-secondary">Top 5 active faculty issues ranked by severity, people waiting, and days waited.</p>
      </div>
    </div>

    ${
      emergencies.length
        ? `
      <div class="emergency-banner">
        <div class="t-headline" style="color:var(--red); margin-bottom:8px;">Emergency Fast-Track (Rule 2 — No Queue)</div>
        ${emergencies.map((t) => renderTicketCard(t)).join("")}
      </div>`
        : ""
    }

    <div class="section-header">
      <span>Top 5 This Week</span>
      <span>${publicPool.length} active in pool</span>
    </div>
    ${topFive.length ? topFive.map((t, i) => renderTicketCard(t, i + 1)).join("") : `<div class="card t-secondary">No active public issues in the queue.</div>`}

    <div class="section-header"><span>My Reports &amp; Private Jobs (Rule 3)</span></div>
    ${myPrivate.length ? myPrivate.map((t) => renderTicketCard(t)).join("") : `<div class="card t-secondary">You have not submitted any reports yet.</div>`}

    <div class="section-header"><span>Solved Archive (${solvedList.length} Fixed)</span></div>
    ${solvedList.map((t) => renderTicketCard(t)).join("")}
  `;
}

function renderAdminView() {
  const active = state.tickets
    .filter((t) => t.status !== "solved")
    .sort((a, b) => Number(b.isEmergency) - Number(a.isEmergency) || computePriority(b) - computePriority(a));

  return `
    <div class="page-header">
      <div>
        <h1 class="t-large-title">Faculty Admin</h1>
        <p class="t-subhead t-secondary">Receive incoming reports, assign technicians, and log one-line closure results.</p>
      </div>
    </div>

    <div class="section-header"><span>Active Tickets (${active.length})</span></div>
    ${active
      .map((t) => {
        const cat = getCategory(t.category);
        return `
        <article class="ticket-card">
          <div class="ticket-top">
            <div>
              <div class="t-headline">${cat.label} &bull; ${t.room} <span class="t-mono t-footnote t-secondary">#${t.id}</span></div>
              <p class="t-subhead" style="margin-top:4px;">${t.note || "No extra note."}</p>
              <div class="ticket-meta" style="margin-top:6px;">
                <span>${t.type === "idea" ? "Idea / Suggestion" : "Maintenance"}</span>
                <span>&bull; ${t.votes} waiting</span>
                <span>&bull; ${t.daysWaiting}d</span>
                ${t.isPrivate ? `<span>&bull; Private (Rule 3)</span>` : ""}
              </div>
            </div>
            ${statusBadge(t)}
          </div>
          <div class="ticket-actions">
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              ${t.status === "submitted" ? `<button type="button" class="btn btn--tinted btn--sm" data-receive="${t.id}">Mark Received</button>` : ""}
              ${
                t.status !== "solved"
                  ? `<button type="button" class="btn btn--tinted btn--sm" data-assign="${t.id}">${t.assignedTo ? "Reassign (" + t.assignedTo + ")" : "Assign Technician"}</button>`
                  : ""
              }
            </div>
            <button type="button" class="btn btn--prominent btn--sm" data-resolve="${t.id}">Close with Note</button>
          </div>
        </article>`;
      })
      .join("")}
  `;
}

function renderTechView() {
  const jobs = state.tickets.filter((t) => t.assignedTo === ui.currentTech && t.status !== "solved");
  const doneJobs = state.tickets.filter((t) => t.assignedTo === ui.currentTech && t.status === "solved");

  return `
    <div class="page-header">
      <div>
        <h1 class="t-large-title">Technician Jobs</h1>
        <p class="t-subhead t-secondary">Showing jobs assigned to <strong>${ui.currentTech}</strong>.</p>
      </div>
    </div>

    <div class="section-header"><span>Assigned to Me (${jobs.length})</span></div>
    ${
      jobs.length
        ? jobs
            .map((t) => {
              const cat = getCategory(t.category);
              return `
              <article class="ticket-card">
                <div class="ticket-top">
                  <div>
                    <div class="t-headline">${cat.label} &bull; ${t.room} <span class="t-mono t-footnote t-secondary">#${t.id}</span></div>
                    <p class="t-subhead" style="margin-top:4px;">${t.note || "Check room equipment."}</p>
                    <div class="ticket-meta" style="margin-top:6px;">
                      <span>Waiting ${t.daysWaiting} days</span>
                      <span>&bull; ${t.votes} waiting</span>
                    </div>
                  </div>
                  ${statusBadge(t)}
                </div>
                <div class="ticket-actions">
                  <button type="button" class="btn btn--plain btn--sm" data-detail="${t.id}">View Details</button>
                  <button type="button" class="btn btn--success btn--sm" data-resolve="${t.id}">Mark Done</button>
                </div>
              </article>`;
            })
            .join("")
        : `<div class="card t-secondary">All your assigned jobs are complete.</div>`
    }

    <div class="section-header"><span>Completed (${doneJobs.length})</span></div>
    ${doneJobs.map((t) => renderTicketCard(t)).join("")}
  `;
}

function renderStatsView() {
  const total = state.tickets.length;
  const solved = state.tickets.filter((t) => t.status === "solved").length;
  const emergencyCount = state.tickets.filter((t) => t.isEmergency).length;
  const avgDays = (state.tickets.reduce((acc, t) => acc + t.daysWaiting, 0) / Math.max(1, total)).toFixed(1);

  const counts = CATEGORIES.map((c) => ({
    label: c.label,
    count: state.tickets.filter((t) => t.category === c.id).length
  }))
    .filter((x) => x.count > 0)
    .sort((a, b) => b.count - a.count);

  const maxCount = Math.max(1, ...counts.map((c) => c.count));

  return `
    <div class="page-header">
      <div>
        <h1 class="t-large-title">Monthly Statistics</h1>
        <p class="t-subhead t-secondary">Live faculty maintenance breakdown so staff can spot recurring bottlenecks.</p>
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-tile">
        <span class="t-caption-1 t-secondary">Total Reports</span>
        <span class="t-title-1">${total}</span>
      </div>
      <div class="stat-tile">
        <span class="t-caption-1 t-secondary">Solved</span>
        <span class="t-title-1" style="color:var(--green);">${solved}</span>
      </div>
      <div class="stat-tile">
        <span class="t-caption-1 t-secondary">Avg. Wait</span>
        <span class="t-title-1">${avgDays}d</span>
      </div>
      <div class="stat-tile">
        <span class="t-caption-1 t-secondary">Emergency</span>
        <span class="t-title-1" style="color:var(--red);">${emergencyCount}</span>
      </div>
    </div>

    <div class="section-header"><span>Reports by Category</span></div>
    <div class="card">
      ${counts
        .map(
          (c) => `
        <div class="bar-row">
          <span class="t-footnote">${c.label}</span>
          <div class="bar-track"><div class="bar-fill" style="width:${Math.round((c.count / maxCount) * 100)}%;"></div></div>
          <span class="t-footnote t-mono" style="text-align:right;">${c.count}</span>
        </div>`
        )
        .join("")}
    </div>
  `;
}

// Modal Sheet Helpers
function openSheet(html) {
  const backdrop = document.getElementById("sheet-backdrop");
  document.getElementById("sheet-body").innerHTML = html;
  backdrop.hidden = false;
}

function closeSheet() {
  document.getElementById("sheet-backdrop").hidden = true;
}

function openTicketDetail(id) {
  const t = state.tickets.find((x) => x.id === id);
  if (!t) return;
  const cat = getCategory(t.category);
  const steps = ["submitted", "received", "assigned", "solved"];
  const currentIdx = steps.indexOf(t.status);

  openSheet(`
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
      <h2 id="sheet-title" class="t-title-2">#${t.id} &bull; ${t.room}</h2>
      ${statusBadge(t)}
    </div>
    <p class="t-headline">${cat.label}</p>
    <p class="t-body" style="margin:6px 0 16px;">${t.note || "No extra note provided."}</p>

    <div class="list">
      ${steps
        .map(
          (s, idx) => `
        <div class="list-row">
          <span style="text-transform:capitalize; font-weight:${idx <= currentIdx ? "600" : "400"};">${s}</span>
          <span class="t-footnote" style="color:${idx <= currentIdx ? "var(--green)" : "var(--label-2)"};">
            ${idx <= currentIdx ? "Completed" : "Pending"}
          </span>
        </div>`
        )
        .join("")}
    </div>

    ${
      t.resolutionNote
        ? `<div class="card" style="background:var(--green-bg);"><div class="t-footnote" style="color:var(--green);"><strong>Resolution Note:</strong> ${t.resolutionNote}</div></div>`
        : ""
    }

    <button type="button" class="btn btn--tinted btn--block" id="btn-close-sheet">Close</button>
  `);

  document.getElementById("btn-close-sheet").addEventListener("click", closeSheet);
}

function openQrSimulator() {
  openSheet(`
    <h2 id="sheet-title" class="t-title-2" style="margin-bottom:6px;">Simulate Room QR Scan</h2>
    <p class="t-subhead t-secondary" style="margin-bottom:16px;">Scanning a door QR opens FixBoard with <span class="t-mono">?room=...</span> pre-filled.</p>
    <div class="list">
      ${ROOMS.slice(0, 6)
        .map(
          (r) => `
        <button type="button" class="list-row" data-qr-pick="${r}">
          <span><strong>${r}</strong></span>
          <span class="t-footnote t-accent">?room=${encodeURIComponent(r)}</span>
        </button>`
        )
        .join("")}
    </div>
    <button type="button" class="btn btn--tinted btn--block" id="btn-close-sheet">Cancel</button>
  `);

  document.querySelectorAll("[data-qr-pick]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ui.selectedRoom = btn.dataset.qrPick;
      ui.role = "student";
      ui.tab = "report";
      closeSheet();
      render();
      showToast(`QR scanned: Room set to ${ui.selectedRoom}`);
    });
  });
  document.getElementById("btn-close-sheet").addEventListener("click", closeSheet);
}

function openAssignSheet(id) {
  openSheet(`
    <h2 id="sheet-title" class="t-title-2" style="margin-bottom:6px;">Assign Technician (#${id})</h2>
    <p class="t-subhead t-secondary" style="margin-bottom:16px;">Select a technician to handle this ticket.</p>
    <div class="list">
      ${TECHNICIANS.map(
        (tech) => `
        <button type="button" class="list-row" data-pick-tech="${tech}">
          <span><strong>${tech}</strong></span>
          <span class="t-footnote t-accent">Assign</span>
        </button>`
      ).join("")}
    </div>
    <button type="button" class="btn btn--tinted btn--block" id="btn-close-sheet">Cancel</button>
  `);

  document.querySelectorAll("[data-pick-tech]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const t = state.tickets.find((x) => x.id === id);
      if (t) {
        t.assignedTo = btn.dataset.pickTech;
        t.status = "assigned";
        saveState();
      }
      closeSheet();
      render();
      showToast(`#${id} assigned to ${btn.dataset.pickTech}`);
    });
  });
  document.getElementById("btn-close-sheet").addEventListener("click", closeSheet);
}

function openResolveSheet(id) {
  openSheet(`
    <h2 id="sheet-title" class="t-title-2" style="margin-bottom:6px;">Close Ticket #${id}</h2>
    <p class="t-subhead t-secondary" style="margin-bottom:14px;">Write one line explaining what was fixed before closing.</p>
    <label class="visually-hidden" for="resolve-note">Resolution note</label>
    <input id="resolve-note" class="field" type="text" placeholder="e.g., Wind deflector installed and filter cleaned." style="margin-bottom:16px;">
    <div style="display:flex; gap:10px;">
      <button type="button" class="btn btn--tinted" style="flex:1;" id="btn-close-sheet">Cancel</button>
      <button type="button" class="btn btn--success" style="flex:1;" id="btn-confirm-resolve">Mark Solved</button>
    </div>
  `);

  document.getElementById("btn-close-sheet").addEventListener("click", closeSheet);
  document.getElementById("btn-confirm-resolve").addEventListener("click", () => {
    const note = document.getElementById("resolve-note").value.trim();
    if (!note) {
      showToast("Please write one line of resolution first.");
      return;
    }
    const t = state.tickets.find((x) => x.id === id);
    if (t) {
      t.status = "solved";
      t.resolutionNote = note;
      saveState();
    }
    closeSheet();
    render();
    showToast(`Ticket #${id} marked Solved`);
  });
}

function attachViewHandlers() {
  // Room select
  const roomSel = document.getElementById("room-select");
  if (roomSel) {
    roomSel.addEventListener("change", () => {
      ui.selectedRoom = roomSel.value;
      render();
    });
  }

  // Category buttons
  document.querySelectorAll("[data-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ui.selectedCategory = btn.dataset.cat;
      render();
    });
  });

  // Note input
  const noteInput = document.getElementById("note-input");
  if (noteInput) {
    noteInput.addEventListener("input", () => {
      ui.reportNote = noteInput.value;
    });
  }

  // Toggles
  const togEm = document.getElementById("toggle-emergency");
  if (togEm) {
    togEm.addEventListener("click", () => {
      ui.isEmergency = !ui.isEmergency;
      if (ui.isEmergency) ui.isPrivate = false;
      render();
    });
  }

  const togPriv = document.getElementById("toggle-private");
  if (togPriv) {
    togPriv.addEventListener("click", () => {
      ui.isPrivate = !ui.isPrivate;
      if (ui.isPrivate) ui.isEmergency = false;
      render();
    });
  }

  // Duplicate Me Too
  const dupBtn = document.getElementById("btn-dup-metoo");
  if (dupBtn) {
    dupBtn.addEventListener("click", () => {
      const id = Number(dupBtn.dataset.id);
      const t = state.tickets.find((x) => x.id === id);
      if (t && !t.votedByMe) {
        t.votes += 1;
        t.votedByMe = true;
        saveState();
        render();
        showToast(`Added your vote to #${id}`);
      }
    });
  }

  const viewDup = document.getElementById("btn-view-dup");
  if (viewDup) {
    viewDup.addEventListener("click", () => openTicketDetail(Number(viewDup.dataset.id)));
  }

  // Submit new report
  const submitBtn = document.getElementById("btn-submit-report");
  if (submitBtn) {
    submitBtn.addEventListener("click", () => {
      const note = ui.reportNote.trim();
      if (ui.selectedCategory === "other" && !note) {
        showToast("Please write your suggestion or issue in one line.");
        return;
      }

      const newTicket = {
        id: state.nextId++,
        room: ui.selectedRoom,
        category: ui.selectedCategory,
        type: ui.selectedCategory === "other" ? "idea" : "broken",
        note: note || `${getCategory(ui.selectedCategory).label} issue reported.`,
        status: ui.isEmergency ? "received" : "submitted",
        votes: 1,
        daysWaiting: 0,
        severity: ui.isEmergency ? 5 : 2,
        isEmergency: ui.isEmergency,
        isPrivate: ui.isPrivate,
        assignedTo: "",
        resolutionNote: "",
        deadline: ui.isPrivate ? "48 hours" : "",
        createdByMe: true,
        votedByMe: true
      };

      state.tickets.unshift(newTicket);
      saveState();
      ui.reportNote = "";
      ui.isEmergency = false;
      ui.isPrivate = false;
      ui.tab = "board";
      render();
      showToast(`Submitted! Your ticket number is #${newTicket.id}`);
    });
  }

  // Board Me Too & Details
  document.querySelectorAll("[data-metoo]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.metoo);
      const t = state.tickets.find((x) => x.id === id);
      if (t && !t.votedByMe) {
        t.votes += 1;
        t.votedByMe = true;
        saveState();
        render();
        showToast(`Joined #${id} — ${t.votes} waiting`);
      }
    });
  });

  document.querySelectorAll("[data-detail]").forEach((btn) => {
    btn.addEventListener("click", () => openTicketDetail(Number(btn.dataset.detail)));
  });

  // Admin actions
  document.querySelectorAll("[data-receive]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.receive);
      const t = state.tickets.find((x) => x.id === id);
      if (t) {
        t.status = "received";
        saveState();
        render();
        showToast(`#${id} marked Received`);
      }
    });
  });

  document.querySelectorAll("[data-assign]").forEach((btn) => {
    btn.addEventListener("click", () => openAssignSheet(Number(btn.dataset.assign)));
  });

  document.querySelectorAll("[data-resolve]").forEach((btn) => {
    btn.addEventListener("click", () => openResolveSheet(Number(btn.dataset.resolve)));
  });
}

function render() {
  renderNav();

  // Sync role buttons
  document.querySelectorAll("[data-role]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.role === ui.role));
  });

  const main = document.getElementById("main-content");
  if (ui.tab === "report") main.innerHTML = renderReportView();
  else if (ui.tab === "board") main.innerHTML = renderBoardView();
  else if (ui.tab === "admin") main.innerHTML = renderAdminView();
  else if (ui.tab === "tech") main.innerHTML = renderTechView();
  else if (ui.tab === "stats") main.innerHTML = renderStatsView();

  attachViewHandlers();
}

// Global Controls
document.querySelectorAll("[data-role]").forEach((btn) => {
  btn.addEventListener("click", () => {
    ui.role = btn.dataset.role;
    render();
  });
});

document.getElementById("btn-qr-sim-side").addEventListener("click", openQrSimulator);
document.getElementById("btn-qr-sim-top").addEventListener("click", openQrSimulator);

document.getElementById("btn-reset-demo-side").addEventListener("click", () => {
  state = { tickets: structuredClone(INITIAL_TICKETS), nextId: 1048 };
  saveState();
  render();
  showToast("Demo data reset.");
});

document.getElementById("sheet-backdrop").addEventListener("click", (e) => {
  if (e.target.id === "sheet-backdrop") closeSheet();
});

render();
