(() => {
  "use strict";

  const STORAGE_KEYS = {
    theme: "sst_theme",
    token: "sst_auth_token",
    cart: "sst_quote_cart",
    localDb: "sst_local_db_v3",
    localSession: "sst_local_session_v1"
  };

  function makeHardwareSvg(label, kind) {
    const iconMap = {
      bullet: `<rect x="75" y="95" width="150" height="65" rx="14" fill="#f8fafc" stroke="#334155" stroke-width="5"/>
               <rect x="215" y="102" width="24" height="51" rx="6" fill="#0f172a"/>
               <circle cx="227" cy="127" r="14" fill="#1e293b" stroke="#60a5fa" stroke-width="3"/>
               <path d="M120 160 L105 205 L145 205" fill="none" stroke="#475569" stroke-width="7" stroke-linecap="round"/>`,
      dome: `<ellipse cx="160" cy="105" rx="85" ry="26" fill="#e2e8f0" stroke="#334155" stroke-width="4"/>
             <path d="M85 108 C85 185, 235 185, 235 108 Z" fill="#f8fafc" stroke="#334155" stroke-width="4"/>
             <circle cx="160" cy="142" r="24" fill="#0f172a" stroke="#60a5fa" stroke-width="3"/>
             <circle cx="160" cy="142" r="9" fill="#60a5fa" opacity="0.65"/>`,
      recorder: `<rect x="45" y="102" width="230" height="68" rx="10" fill="#0f172a" stroke="#334155" stroke-width="4"/>
                 <rect x="62" y="118" width="115" height="36" rx="4" fill="#1e293b"/>
                 <circle cx="205" cy="136" r="5" fill="#22c55e"/>
                 <circle cx="225" cy="136" r="5" fill="#60a5fa"/>
                 <circle cx="245" cy="136" r="5" fill="#f59e0b"/>`,
      pabx: `<rect x="72" y="68" width="176" height="128" rx="12" fill="#f1f5f9" stroke="#334155" stroke-width="4"/>
             <rect x="92" y="88" width="136" height="24" rx="5" fill="#0f172a"/>
             <circle cx="110" cy="100" r="4" fill="#22c55e"/>
             <circle cx="128" cy="100" r="4" fill="#22c55e"/>
             <circle cx="146" cy="100" r="4" fill="#60a5fa"/>
             <line x1="95" y1="136" x2="225" y2="136" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
             <line x1="95" y1="154" x2="225" y2="154" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>`,
      biometric: `<rect x="85" y="64" width="150" height="136" rx="14" fill="#1e293b" stroke="#475569" stroke-width="4"/>
                  <rect x="103" y="80" width="114" height="58" rx="6" fill="#1b365d"/>
                  <circle cx="160" cy="109" r="16" fill="#e0f2fe" opacity="0.9"/>
                  <rect x="135" y="152" width="50" height="32" rx="8" fill="#0f172a" stroke="#60a5fa" stroke-width="2.5"/>`,
      fct: `<line x1="225" y1="45" x2="225" y2="115" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/>
            <circle cx="225" cy="45" r="7" fill="#1b365d"/>
            <rect x="65" y="112" width="190" height="68" rx="12" fill="#1e293b" stroke="#475569" stroke-width="4"/>
            <circle cx="95" cy="146" r="5" fill="#22c55e"/>
            <circle cx="115" cy="146" r="5" fill="#60a5fa"/>`
    };
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240">
      <rect width="320" height="240" fill="#f1f5f9"/>
      ${iconMap[kind] || iconMap.dome}
      <text x="160" y="224" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" fill="#334155" text-anchor="middle">${label.replace(/&/g, "&amp;")}</text>
    </svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function getCategoryLabel(category) {
    switch (category) {
      case "cameras": return "CCTV Cameras";
      case "recorders": return "DVR & NVR";
      case "telecom": return "Intercom & Telecom";
      case "biometric": return "Biometric";
      default: return "Security & Telecom";
    }
  }

  const DEFAULT_PRODUCTS = [
    {
      id: "hikvision-hd-cameras",
      name: "Hikvision HD Cameras",
      brand: "Hikvision",
      category: "cameras",
      categoryLabel: "CCTV Cameras",
      image: "images/real-hikvision-hd.jpg",
      description: "Turbo HD 2MP / 5MP indoor dome and outdoor bullet cameras with crisp night vision.",
      specs: ["1080p / 5MP Full HD Clarity", "Smart IR Night Vision (20-40m)", "IP67 Weatherproof Housing"]
    },
    {
      id: "hikvision-ip-cameras",
      name: "Hikvision IP Cameras",
      brand: "Hikvision",
      category: "cameras",
      categoryLabel: "CCTV Cameras",
      image: "images/real-hikvision-ip.png",
      description: "High-definition PoE network cameras with ColorVu/AcuSense smart detection and mobile view.",
      specs: ["Single-Cable PoE Installation", "H.265+ Storage Compression", "Built-in Mic & Motion Alerts"]
    },
    {
      id: "hikvision-dvr-nvr",
      name: "Hikvision DVR and NVR",
      brand: "Hikvision",
      category: "recorders",
      categoryLabel: "DVR & NVR",
      image: "images/real-hikvision-dvr.jpg",
      description: "4, 8, 16 & 32-channel Turbo HD DVRs and PoE NVRs with Hik-Connect smartphone access.",
      specs: ["HDMI / VGA Dual Display", "Supports up to 10TB Surveillance HDD", "Instant Playback & Cloud P2P"]
    },
    {
      id: "crystal-pabx-apartments",
      name: "Crystal PABX System for Apartments",
      brand: "Crystal",
      category: "telecom",
      categoryLabel: "Intercom & Telecom",
      image: "images/real-crystal-pabx.jpg",
      description: "Multi-flat apartment intercom and security gate communication exchange (16 to 256+ lines).",
      specs: ["Flat-to-Flat & Guard Room Calling", "Caller ID & Flexible Flat Numbering", "Emergency & Maintenance Hotlines"]
    },
    {
      id: "crystal-epabx-offices",
      name: "Crystal EPABX System for Offices",
      brand: "Crystal",
      category: "telecom",
      categoryLabel: "Intercom & Telecom",
      image: "images/real-crystal-epabx.jpg",
      description: "Reliable commercial EPABX switchboard for offices, clinics, hotels and showrooms.",
      specs: ["Auto Attendant & Call Transfer", "Multiple P&T / Trunk Line Support", "Conference & Call Forwarding"]
    },
    {
      id: "crystal-kts-systems",
      name: "Crystal KTS Systems",
      brand: "Crystal",
      category: "telecom",
      categoryLabel: "Intercom & Telecom",
      image: "images/real-crystal-kts.jpg",
      description: "Executive Key Telephone System and reception operator consoles with one-touch DSS keys.",
      specs: ["Backlit LCD Caller Display", "Programmable Busy Lamp Keys", "Hands-free Speaker & Hold Music"]
    },
    {
      id: "essl-biometric-attendance",
      name: "eSSL Biometric System for Attendance",
      brand: "eSSL",
      category: "biometric",
      categoryLabel: "Biometric",
      image: "images/real-essl-biometric.jpg",
      description: "Fingerprint, Face Recognition and RFID card time-attendance and door access terminals.",
      specs: ["Fast Fingerprint & Face Scan", "TCP/IP, Wi-Fi & USB Log Export", "eTimeTrackLite Payroll Reports"]
    },
    {
      id: "fct-fixed-cellular-terminals",
      name: "FCT (Fixed Cellular Terminals)",
      brand: "FCT",
      category: "telecom",
      categoryLabel: "Intercom & Telecom",
      image: "images/real-fct.jpg",
      description: "GSM/4G SIM-to-Landline and EPABX trunk gateways to route office calls via mobile SIMs.",
      specs: ["Connects Directly to EPABX / Phone", "High-Gain External Magnetic Antenna", "Reduces Commercial Calling Costs"]
    },
    {
      id: "crystal-hd-cameras",
      name: "Crystal HD Cameras",
      brand: "Crystal",
      category: "cameras",
      categoryLabel: "CCTV Cameras",
      image: "images/real-crystal-hd.jpg",
      description: "Cost-effective HD analog dome and bullet cameras for homes, shops, and apartments.",
      specs: ["Crystal-Clear Day & Night Video", "Wide-Angle Lens Coverage", "Low-Power Reliable Operation"]
    },
    {
      id: "crystal-ip-cameras",
      name: "Crystal IP Cameras",
      brand: "Crystal",
      category: "cameras",
      categoryLabel: "CCTV Cameras",
      image: "images/real-crystal-ip.jpg",
      description: "Network IP security cameras delivering sharp digital footage with PoE and ONVIF support.",
      specs: ["2MP / 4MP / 5MP IP Resolution", "PoE & Remote Mobile App Support", "Durable Indoor/Outdoor Build"]
    },
    {
      id: "crystal-dvr-nvr",
      name: "Crystal DVR and NVR",
      brand: "Crystal",
      category: "recorders",
      categoryLabel: "DVR & NVR",
      image: "images/real-crystal-dvr.jpg",
      description: "Multi-channel Crystal digital and network video recorders for 24/7 continuous surveillance.",
      specs: ["4 / 8 / 16 Channel Options", "Motion-Triggered Recording", "USB Backup & Remote Viewing"]
    },
    {
      id: "prama-ip-cameras",
      name: "Prama IP Cameras",
      brand: "Prama",
      category: "cameras",
      categoryLabel: "CCTV Cameras",
      image: "images/real-prama-ip.jpg",
      description: "Make-in-India Prama IP dome and bullet cameras built for reliable commercial security.",
      specs: ["True WDR & IR Night Vision", "Smart Intrusion Detection", "Weather & Dust Resistant"]
    },
    {
      id: "prama-nvr",
      name: "Prama NVR",
      brand: "Prama",
      category: "recorders",
      categoryLabel: "DVR & NVR",
      image: "images/real-prama-nvr.jpg",
      description: "High-throughput Prama Network Video Recorders supporting multi-megapixel IP camera feeds.",
      specs: ["4K HDMI Output & PoE Ports", "Multi-Channel Sync Playback", "Mobile & Desktop VMS Ready"]
    },
    {
      id: "essl-orcus-wifi-biometric",
      name: "eSSL Orcus WiFi Biometric, Proximity & Face Device",
      brand: "eSSL",
      category: "biometric",
      categoryLabel: "Biometric",
      image: "images/real-essl-orcus.jpg",
      description: "Compact Wi-Fi biometric terminal supporting face recognition, fingerprint, and proximity card attendance.",
      specs: ["Face, Fingerprint & Proximity Card", "Built-in Wi-Fi, TCP/IP & USB", "Time Attendance & Door Access"]
    },
    {
      id: "kanwee-k20-walkie-talkie",
      name: "Kanwee K20 Walkie Talkie (License Free Two-Way Radio)",
      brand: "Kanwee",
      category: "telecom",
      categoryLabel: "Telecom & Radio",
      image: "images/real-kanwee-k20.jpg",
      description: "Thin, compact license-free PMR446MHz professional transceiver with 4500mAh lithium battery pack.",
      specs: ["License Free PMR446MHz (WPC Approved)", "4500mAh Long-Life Lithium Battery", "Long-Range Two-Way Voice Clarity"]
    }
  ];

  const PACKAGES = [
    {
      id: "pkg-home-shop",
      badge: "Popular Package",
      title: "4-Camera Home & Shop CCTV Kit",
      items: [
        { id: "hikvision-hd-cameras", name: "Hikvision HD Cameras", quantity: 4 },
        { id: "hikvision-dvr-nvr", name: "Hikvision DVR and NVR", quantity: 1 }
      ],
      bullets: ["4x Hikvision HD Cameras (Indoor/Outdoor)", "1x 4-Channel Hikvision DVR", "Mobile live viewing setup included"]
    },
    {
      id: "pkg-apartment-intercom",
      badge: "Apartments",
      title: "Apartment Intercom & Gate Security",
      items: [
        { id: "crystal-pabx-apartments", name: "Crystal PABX System for Apartments", quantity: 1 },
        { id: "crystal-kts-systems", name: "Crystal KTS Systems", quantity: 1 },
        { id: "hikvision-ip-cameras", name: "Hikvision IP Cameras", quantity: 2 }
      ],
      bullets: ["Crystal Apartment PABX Exchange", "1x Guard Room KTS Console", "2x Gate Entry IP Cameras"]
    },
    {
      id: "pkg-office-complete",
      badge: "Offices",
      title: "Office Security + Attendance Bundle",
      items: [
        { id: "prama-ip-cameras", name: "Prama IP Cameras", quantity: 4 },
        { id: "prama-nvr", name: "Prama NVR", quantity: 1 },
        { id: "crystal-epabx-offices", name: "Crystal EPABX System for Offices", quantity: 1 },
        { id: "essl-biometric-attendance", name: "eSSL Biometric System for Attendance", quantity: 1 },
        { id: "fct-fixed-cellular-terminals", name: "FCT (Fixed Cellular Terminals)", quantity: 1 }
      ],
      bullets: ["4x Prama IP Cameras + Prama NVR", "Crystal Office EPABX + FCT Gateway", "eSSL Biometric Attendance Terminal"]
    }
  ];

  const state = {
    mode: "local",
    token: localStorage.getItem(STORAGE_KEYS.token) || "",
    user: null,
    products: DEFAULT_PRODUCTS.slice(),
    settings: {
      companyName: "Sree Sai Tele Systems",
      adminPhone: "9849264872",
      adminEmail: "sreesaitelesystems@gmail.com",
      companyAddress: "# 4-262/1, 2nd Floor, Navajeevan Nagar, Balanagar, Hyderabad.",
      businessHours: "Mon - Sat: 9:30 AM - 8:00 PM"
    },
    category: "all",
    search: "",
    cart: loadCart(),
    currentView: "catalog",
    adminTab: "quotes",
    adminData: {
      quotes: [],
      notifications: [],
      users: [],
      products: [],
      settings: {}
    },
    myQuotes: [],
    pendingQuoteAfterAuth: false,
    knownQuoteIds: new Set(),
    pollTimer: null
  };

  const bc = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("sst_realtime_channel") : null;

  function $(id) { return document.getElementById(id); }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDateTime(iso) {
    if (!iso) return "";
    try {
      return new Date(iso).toLocaleString("en-IN", {
        day: "2-digit", month: "short", year: "numeric",
        hour: "2-digit", minute: "2-digit"
      });
    } catch {
      return iso;
    }
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.cart);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(state.cart));
    renderCartCount();
  }

  function simpleHash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16);
  }

  function getLocalDb() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.localDb);
      if (raw) {
        const db = JSON.parse(raw);
        if (db && db.settings) {
          if (!Array.isArray(db.products) || db.products.length === 0) {
            db.products = DEFAULT_PRODUCTS.slice();
            localStorage.setItem(STORAGE_KEYS.localDb, JSON.stringify(db));
          }
          return db;
        }
      }
    } catch {}
    const fresh = {
      settings: {
        companyName: "Sree Sai Tele Systems",
        adminPhone: "9849264872",
        adminEmail: "sreesaitelesystems@gmail.com",
        companyAddress: "# 4-262/1, 2nd Floor, Navajeevan Nagar, Balanagar, Hyderabad.",
        businessHours: "Mon - Sat: 9:30 AM - 8:00 PM",
        adminPasswordHash: simpleHash("admin123")
      },
      products: DEFAULT_PRODUCTS.slice(),
      users: [],
      quotes: [],
      notifications: []
    };
    localStorage.setItem(STORAGE_KEYS.localDb, JSON.stringify(fresh));
    return fresh;
  }

  function saveLocalDb(db) {
    localStorage.setItem(STORAGE_KEYS.localDb, JSON.stringify(db));
    if (bc) {
      bc.postMessage({ type: "db_updated", at: Date.now() });
    }
  }

  function playAlertChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      [880, 1174.66].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.14);
        gain.gain.setValueAtTime(0.001, now + idx * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.14 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.14);
        osc.stop(now + idx * 0.14 + 0.26);
      });
    } catch {}
  }

  function showToast(title, message, variant = "info") {
    const stack = $("toastStack");
    const el = document.createElement("div");
    el.className = `toast ${variant}`;
    el.innerHTML = `<strong>${escapeHtml(title)}</strong><div style="color:var(--text-secondary); margin-top:3px;">${escapeHtml(message)}</div>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 5200);
  }

  function fireDesktopNotification(title, body) {
    if ("Notification" in window && Notification.permission === "granted") {
      try {
        new Notification(title, { body });
      } catch {}
    }
  }

  async function apiFetch(url, options = {}) {
    const headers = Object.assign({ "Content-Type": "application/json" }, options.headers || {});
    if (state.token) headers["X-Auth-Token"] = state.token;
    const res = await fetch(url, Object.assign({}, options, { headers }));
    const data = await res.json();
    if (!res.ok || data.ok === false) {
      throw new Error(data.error || "Request failed");
    }
    return data;
  }

  async function detectModeAndBootstrap() {
    const isHttp = window.location.protocol === "http:" || window.location.protocol === "https:";
    const isStaticHost = window.location.hostname.endsWith("github.io") || window.location.hostname.endsWith("netlify.app") || window.location.hostname.endsWith("vercel.app");
    if (isHttp && !isStaticHost) {
      try {
        const data = await apiFetch("/api/bootstrap");
        state.mode = "server";
        state.settings = Object.assign(state.settings, data.settings || {});
        if (Array.isArray(data.products) && data.products.length > 0) {
          state.products = data.products;
        }
        state.user = data.user || null;
        $("connectionModePill").textContent = "Live Server Mode";
        return;
      } catch {}
    }
    state.mode = "local";
    const db = getLocalDb();
    state.products = Array.isArray(db.products) ? db.products : DEFAULT_PRODUCTS.slice();
    state.settings = Object.assign(state.settings, {
      companyName: db.settings.companyName,
      adminPhone: db.settings.adminPhone,
      adminEmail: db.settings.adminEmail,
      companyAddress: db.settings.companyAddress,
      businessHours: db.settings.businessHours
    });
    try {
      const savedSess = JSON.parse(localStorage.getItem(STORAGE_KEYS.localSession) || "null");
      if (savedSess) {
        if (savedSess.role === "admin") {
          state.user = {
            id: "admin",
            role: "admin",
            name: "Admin (Sree Sai Tele Systems)",
            email: db.settings.adminEmail,
            mobile: db.settings.adminPhone
          };
        } else {
          const found = db.users.find((u) => u.id === savedSess.userId);
          if (found) {
            state.user = { id: found.id, role: "user", name: found.name, mobile: found.mobile, email: found.email };
          }
        }
      }
    } catch {}
    $("connectionModePill").textContent = isStaticHost ? "Online Catalog Portal" : "Instant Browser Mode";
  }

  async function registerUser({ name, mobile, email, password }) {
    if (state.mode === "server") {
      const data = await apiFetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ name, mobile, email, password })
      });
      state.token = data.token;
      localStorage.setItem(STORAGE_KEYS.token, data.token);
      state.user = data.user;
      return data.user;
    }

    const cleanName = name.trim();
    const cleanMobile = mobile.replace(/\s+/g, "").trim();
    const cleanEmail = email.trim().toLowerCase();
    if (cleanName.length < 2) throw new Error("Please enter your full name.");
    if (!/^\+?\d{10,13}$/.test(cleanMobile)) throw new Error("Please enter a valid 10-digit mobile number.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cleanEmail)) throw new Error("Please enter a valid email address.");
    if (password.length < 4) throw new Error("Password must be at least 4 characters.");

    const db = getLocalDb();
    if (db.users.some((u) => u.email === cleanEmail || u.mobile === cleanMobile)) {
      throw new Error("An account with this email or mobile already exists. Please log in.");
    }
    const newUser = {
      id: "USR-" + Math.random().toString(36).slice(2, 10).toUpperCase(),
      name: cleanName,
      mobile: cleanMobile,
      email: cleanEmail,
      passwordHash: simpleHash(password),
      createdAt: new Date().toISOString()
    };
    db.users.push(newUser);
    saveLocalDb(db);

    const safeUser = { id: newUser.id, role: "user", name: newUser.name, mobile: newUser.mobile, email: newUser.email };
    localStorage.setItem(STORAGE_KEYS.localSession, JSON.stringify({ role: "user", userId: newUser.id }));
    state.user = safeUser;
    return safeUser;
  }

  async function loginUser({ identifier, password }) {
    if (state.mode === "server") {
      const data = await apiFetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ identifier, password })
      });
      state.token = data.token;
      localStorage.setItem(STORAGE_KEYS.token, data.token);
      state.user = data.user;
      return data.user;
    }

    const cleanId = identifier.trim().toLowerCase();
    const passHash = simpleHash(password);
    const db = getLocalDb();
    const user = db.users.find((u) => (u.email === cleanId || u.mobile === cleanId) && u.passwordHash === passHash);
    if (!user) throw new Error("Invalid email/mobile or password.");
    const safeUser = { id: user.id, role: "user", name: user.name, mobile: user.mobile, email: user.email };
    localStorage.setItem(STORAGE_KEYS.localSession, JSON.stringify({ role: "user", userId: user.id }));
    state.user = safeUser;
    return safeUser;
  }

  async function loginAdmin({ identifier, password }) {
    if (state.mode === "server") {
      const data = await apiFetch("/api/auth/admin-login", {
        method: "POST",
        body: JSON.stringify({ identifier, password })
      });
      state.token = data.token;
      localStorage.setItem(STORAGE_KEYS.token, data.token);
      state.user = data.user;
      return data.user;
    }

    const cleanId = identifier.trim().toLowerCase();
    const db = getLocalDb();
    const validId = cleanId === db.settings.adminEmail.toLowerCase() || cleanId === db.settings.adminPhone || cleanId === "admin";
    if (!validId || simpleHash(password) !== db.settings.adminPasswordHash) {
      throw new Error("Invalid admin credentials.");
    }
    const adminUser = {
      id: "admin",
      role: "admin",
      name: "Admin (Sree Sai Tele Systems)",
      email: db.settings.adminEmail,
      mobile: db.settings.adminPhone
    };
    localStorage.setItem(STORAGE_KEYS.localSession, JSON.stringify({ role: "admin" }));
    state.user = adminUser;
    return adminUser;
  }

  async function logout() {
    if (state.mode === "server" && state.token) {
      try { await apiFetch("/api/auth/logout", { method: "POST" }); } catch {}
    }
    state.token = "";
    state.user = null;
    state.knownQuoteIds.clear();
    localStorage.removeItem(STORAGE_KEYS.token);
    localStorage.removeItem(STORAGE_KEYS.localSession);
    stopAdminPolling();
    syncAuthUi();
    switchView("catalog");
    showToast("Signed Out", "You have been logged out.", "info");
  }

  async function submitQuote(payload) {
    if (state.mode === "server") {
      const data = await apiFetch("/api/quotes", {
        method: "POST",
        body: JSON.stringify(payload)
      });
      return data.quote;
    }

    if (!state.user || state.user.role !== "user") {
      throw new Error("Please log in with a customer account to submit a quote.");
    }
    const db = getLocalDb();
    const num = String(db.quotes.length + 1).padStart(4, "0");
    const quoteId = `QT-${new Date().getFullYear()}-${num}`;
    const now = new Date().toISOString();
    const quote = {
      id: quoteId,
      userId: state.user.id,
      customerName: state.user.name,
      customerMobile: state.user.mobile,
      customerEmail: state.user.email,
      items: payload.items,
      siteType: payload.siteType,
      siteLocation: payload.siteLocation,
      preferredDate: payload.preferredDate || "",
      notes: payload.notes || "",
      status: "New",
      estimatedAmount: "",
      adminNotes: "",
      createdAt: now,
      updatedAt: now
    };
    const itemSummary = payload.items.map((it) => `${it.quantity}x ${it.name}`).join(", ");
    const notif = {
      id: "NTF-" + Math.random().toString(36).slice(2, 10).toUpperCase(),
      quoteId,
      title: `New Quote Request from ${state.user.name}`,
      message: `${itemSummary} | Mobile: ${state.user.mobile} | Email: ${state.user.email}`,
      customerName: state.user.name,
      customerMobile: state.user.mobile,
      customerEmail: state.user.email,
      channel: "in-app",
      deliveryDetail: "Instant browser alert delivered to Admin Portal (run start.bat for Gmail SMTP)",
      emailSent: false,
      read: false,
      createdAt: now
    };
    db.quotes.unshift(quote);
    db.notifications.unshift(notif);
    saveLocalDb(db);

    // Best-effort static email notification when hosted online (https://)
    if (window.location.protocol === "https:") {
      try {
        fetch(`https://formsubmit.co/ajax/${encodeURIComponent(db.settings.adminEmail)}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({
            _subject: `New Quote Request (${quoteId}) - Sree Sai Tele Systems`,
            quoteId,
            customerName: state.user.name,
            mobile: state.user.mobile,
            email: state.user.email,
            siteType: quote.siteType,
            siteLocation: quote.siteLocation,
            items: itemSummary,
            notes: quote.notes
          })
        }).catch(() => {});
      } catch {}
    }
    return quote;
  }

  async function fetchMyQuotes() {
    if (!state.user || state.user.role !== "user") return [];
    if (state.mode === "server") {
      const data = await apiFetch("/api/quotes");
      state.myQuotes = data.quotes || [];
      return state.myQuotes;
    }
    const db = getLocalDb();
    state.myQuotes = db.quotes.filter((q) => q.userId === state.user.id);
    return state.myQuotes;
  }

  async function fetchAdminOverview(notifyOnNew = false) {
    if (!state.user || state.user.role !== "admin") return;
    let overview;
    if (state.mode === "server") {
      overview = await apiFetch("/api/admin/overview");
    } else {
      const db = getLocalDb();
      overview = {
        quotes: db.quotes,
        notifications: db.notifications,
        users: db.users.map((u) => ({
          id: u.id, name: u.name, mobile: u.mobile, email: u.email, createdAt: u.createdAt
        })),
        products: db.products || DEFAULT_PRODUCTS.slice(),
        settings: {
          companyName: db.settings.companyName,
          adminPhone: db.settings.adminPhone,
          adminEmail: db.settings.adminEmail,
          companyAddress: db.settings.companyAddress,
          businessHours: db.settings.businessHours,
          smtpEnabled: false,
          smtpHost: "smtp.gmail.com",
          smtpPort: 587,
          smtpUser: db.settings.adminEmail,
          hasSmtpPass: false
        }
      };
    }

    const incomingQuotes = overview.quotes || [];
    if (notifyOnNew && state.knownQuoteIds.size > 0) {
      const brandNew = incomingQuotes.filter((q) => !state.knownQuoteIds.has(q.id));
      brandNew.forEach((q) => {
        playAlertChime();
        const msg = `${q.customerName} (${q.customerMobile}) requested ${q.items.map((i) => `${i.quantity}x ${i.name}`).join(", ")}`;
        showToast(`New Quote ${q.id}`, msg, "warning");
        fireDesktopNotification(`New Quote Request (${q.id})`, msg);
      });
    }
    incomingQuotes.forEach((q) => state.knownQuoteIds.add(q.id));

    state.adminData = overview;
    if (Array.isArray(overview.products)) {
      state.products = overview.products;
      renderProducts();
    }
    if (overview.settings) {
      state.settings = Object.assign(state.settings, {
        companyAddress: overview.settings.companyAddress,
        businessHours: overview.settings.businessHours
      });
      syncContactInfo();
    }
    renderAdminNotifBadge();
    if (state.currentView === "admin") {
      renderAdminDashboard();
    }
  }

  async function saveProductAsAdmin(editId, payload) {
    if (state.mode === "server") {
      const res = editId
        ? await apiFetch(`/api/admin/products/${encodeURIComponent(editId)}`, { method: "PATCH", body: JSON.stringify(payload) })
        : await apiFetch("/api/admin/products", { method: "POST", body: JSON.stringify(payload) });
      state.products = res.products || state.products;
    } else {
      const db = getLocalDb();
      const catLabel = getCategoryLabel(payload.category);
      if (editId) {
        const target = db.products.find((p) => p.id === editId);
        if (!target) throw new Error("Product not found");
        target.name = payload.name;
        target.brand = payload.brand;
        target.category = payload.category;
        target.categoryLabel = catLabel;
        target.description = payload.description;
        if (payload.image) target.image = payload.image;
        target.specs = payload.specs;
      } else {
        const slug = payload.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "product";
        db.products.push({
          id: `${slug}-${Math.random().toString(36).slice(2, 6)}`,
          name: payload.name,
          brand: payload.brand,
          category: payload.category,
          categoryLabel: catLabel,
          image: payload.image || "images/real-hikvision-ip.png",
          description: payload.description,
          specs: payload.specs
        });
      }
      saveLocalDb(db);
      state.products = db.products;
    }
    renderProducts();
    await fetchAdminOverview(false);
    showToast("Catalog Updated", editId ? "Product updated successfully." : "New product added to catalog.", "success");
  }

  async function deleteProductAsAdmin(prodId) {
    if (state.mode === "server") {
      const res = await apiFetch(`/api/admin/products/${encodeURIComponent(prodId)}`, { method: "DELETE" });
      state.products = res.products || [];
    } else {
      const db = getLocalDb();
      db.products = db.products.filter((p) => p.id !== prodId);
      saveLocalDb(db);
      state.products = db.products;
    }
    renderProducts();
    await fetchAdminOverview(false);
    showToast("Product Removed", "Item removed from the product catalog.", "info");
  }

  async function updateQuoteAsAdmin(quoteId, updates) {
    if (state.mode === "server") {
      await apiFetch(`/api/quotes/${encodeURIComponent(quoteId)}`, {
        method: "PATCH",
        body: JSON.stringify(updates)
      });
    } else {
      const db = getLocalDb();
      const target = db.quotes.find((q) => q.id === quoteId);
      if (!target) throw new Error("Quote not found");
      if (updates.status) target.status = updates.status;
      if (updates.estimatedAmount !== undefined) target.estimatedAmount = updates.estimatedAmount;
      if (updates.adminNotes !== undefined) target.adminNotes = updates.adminNotes;
      target.updatedAt = new Date().toISOString();
      saveLocalDb(db);
    }
    await fetchAdminOverview(false);
    showToast("Quote Updated", `${quoteId} updated successfully.`, "success");
  }

  async function markNotificationsRead(id = "") {
    if (state.mode === "server") {
      await apiFetch("/api/admin/notifications/read", {
        method: "POST",
        body: JSON.stringify({ id })
      });
    } else {
      const db = getLocalDb();
      db.notifications.forEach((n) => {
        if (!id || n.id === id) n.read = true;
      });
      saveLocalDb(db);
    }
    await fetchAdminOverview(false);
    renderNotifDrawer();
  }

  async function saveAdminSettings(settingsPayload) {
    if (state.mode === "server") {
      await apiFetch("/api/admin/settings", {
        method: "POST",
        body: JSON.stringify(settingsPayload)
      });
    } else {
      const db = getLocalDb();
      if (settingsPayload.companyAddress !== undefined) db.settings.companyAddress = settingsPayload.companyAddress;
      if (settingsPayload.businessHours !== undefined) db.settings.businessHours = settingsPayload.businessHours;
      if (settingsPayload.newAdminPassword && settingsPayload.newAdminPassword.length >= 4) {
        db.settings.adminPasswordHash = simpleHash(settingsPayload.newAdminPassword);
      }
      saveLocalDb(db);
    }
    await fetchAdminOverview(false);
    showToast("Settings Saved", "Admin configuration updated.", "success");
  }

  // Theme
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
    $("themeIcon").innerHTML = theme === "dark"
      ? `<svg class="svg-icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`
      : `<svg class="svg-icon" viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    if (saved === "light" || saved === "dark") {
      applyTheme(saved);
    } else {
      applyTheme("light");
    }
  }

  function syncContactInfo() {
    $("topPhone").textContent = state.settings.adminPhone;
    $("topEmail").textContent = state.settings.adminEmail;
    $("topAddress").textContent = state.settings.companyAddress;
    $("footerPhone").textContent = state.settings.adminPhone;
    $("footerEmail").textContent = state.settings.adminEmail;
    $("footerAddress").textContent = state.settings.companyAddress;
    $("footerHours").textContent = state.settings.businessHours;
  }

  function renderCartCount() {
    const total = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    $("quoteCartCount").textContent = total;
    $("inlineCartCount").textContent = total;
  }

  function renderProducts() {
    $("heroProductCountStat").textContent = `${state.products.length} Product Lines`;
    const grid = $("productGrid");
    const q = state.search.trim().toLowerCase();
    const filtered = state.products.filter((p) => {
      const catOk = state.category === "all" || p.category === state.category;
      const searchOk = !q || p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
      return catOk && searchOk;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="card-panel" style="grid-column:1/-1; text-align:center;">
        No matching products found. Try clearing your search or switching category.
      </div>`;
      return;
    }

    grid.innerHTML = filtered.map((p) => {
      const fallback = makeHardwareSvg(p.name, p.category === "recorders" ? "recorder" : p.category === "biometric" ? "biometric" : p.category === "telecom" ? "pabx" : "dome");
      return `
        <article class="product-card">
          <div class="product-img-wrap">
            <span class="brand-chip">${escapeHtml(p.brand)}</span>
            <span class="cat-chip">${escapeHtml(p.categoryLabel || getCategoryLabel(p.category))}</span>
            <img
              src="${escapeHtml(p.image || fallback)}"
              alt="${escapeHtml(p.name)}"
              loading="lazy"
              onerror="this.onerror=null; this.src='${fallback}';"
            />
          </div>
          <div class="product-body">
            <h3 class="product-title">${escapeHtml(p.name)}</h3>
            <p class="product-desc">${escapeHtml(p.description)}</p>
            <ul class="product-specs">
              ${(p.specs || []).map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
            </ul>
            <div class="product-actions">
              <button class="btn btn-outline btn-sm" data-add-quote="${escapeHtml(p.id)}">+ Add to Quote</button>
              <button class="btn btn-primary btn-sm" data-ask-quote="${escapeHtml(p.id)}">Ask for Quote</button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderPackages() {
    $("packagesGrid").innerHTML = PACKAGES.map((pkg) => `
      <div class="package-card">
        <span class="package-badge">${escapeHtml(pkg.badge)}</span>
        <h3>${escapeHtml(pkg.title)}</h3>
        <ul>
          ${pkg.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
        </ul>
        <button class="btn btn-primary btn-sm" data-package-id="${pkg.id}">Request Quote for This Bundle</button>
      </div>
    `).join("");
  }

  function renderDrawerCart() {
    const container = $("drawerCartItems");
    if (state.cart.length === 0) {
      container.innerHTML = `<div class="alert-box alert-info">Your quote list is empty. Browse products and click "+ Add to Quote".</div>`;
      return;
    }
    container.innerHTML = state.cart.map((item) => `
      <div class="cart-row">
        <div style="flex:1; min-width:0;">
          <strong style="font-size:0.9rem; display:block;">${escapeHtml(item.name)}</strong>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" data-qty-dec="${escapeHtml(item.id)}">-</button>
          <span style="min-width:22px; text-align:center; font-weight:700;">${item.quantity}</span>
          <button class="qty-btn" data-qty-inc="${escapeHtml(item.id)}">+</button>
          <button class="qty-btn" data-qty-del="${escapeHtml(item.id)}" title="Remove" style="color:var(--danger);">✕</button>
        </div>
      </div>
    `).join("");
  }

  function addToCart(productId, qty = 1) {
    const product = state.products.find((p) => p.id === productId);
    if (!product) return;
    const existing = state.cart.find((c) => c.id === productId);
    if (existing) {
      existing.quantity += qty;
    } else {
      state.cart.push({ id: product.id, name: product.name, quantity: qty });
    }
    saveCart();
    renderDrawerCart();
  }

  function syncAuthUi() {
    const isLoggedIn = Boolean(state.user);
    const isAdmin = state.user && state.user.role === "admin";
    const isCustomer = state.user && state.user.role === "user";

    $("guestAuthButtons").classList.toggle("hidden", isLoggedIn);
    $("loggedInUserBox").classList.toggle("hidden", !isLoggedIn);
    $("navMyQuotesBtn").classList.toggle("hidden", !isCustomer);
    $("navAdminBtn").classList.toggle("hidden", !isAdmin);
    $("adminNotifBellBtn").classList.toggle("hidden", !isAdmin);

    if (isLoggedIn) {
      $("userBadgeLabel").textContent = isAdmin ? "Admin Portal" : `Client: ${state.user.name}`;
    }
    renderAdminNotifBadge();
  }

  function switchView(view) {
    state.currentView = view;
    $("publicView").classList.toggle("hidden", view !== "catalog");
    $("myQuotesView").classList.toggle("active", view === "my-quotes");
    $("adminView").classList.toggle("active", view === "admin");

    document.querySelectorAll(".nav-link").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.nav === view);
    });

    if (view === "my-quotes") {
      renderMyQuotes();
    } else if (view === "admin") {
      renderAdminDashboard();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function renderMyQuotes() {
    const list = $("myQuotesList");
    const quotes = await fetchMyQuotes();
    if (quotes.length === 0) {
      list.innerHTML = `<div class="alert-box alert-info">You haven't submitted any quote requests yet. Browse products and click "Ask for Quote" to get started.</div>`;
      return;
    }
    list.innerHTML = quotes.map((q) => {
      const statusCls = q.status.toLowerCase().replace(/\s+/g, "-");
      return `
        <div class="quote-item-card">
          <div class="quote-top">
            <div>
              <strong>${escapeHtml(q.id)}</strong>
              <span style="color:var(--text-muted); font-size:0.82rem; margin-left:8px;">${formatDateTime(q.createdAt)}</span>
            </div>
            <span class="status-pill ${statusCls}">${escapeHtml(q.status)}</span>
          </div>
          <div class="quote-products-list">
            ${(q.items || []).map((it) => `<span class="quote-product-chip">${escapeHtml(it.quantity)}x ${escapeHtml(it.name)}</span>`).join("")}
          </div>
          <div class="quote-meta-grid">
            <div><strong>Property Type:</strong> ${escapeHtml(q.siteType)}</div>
            <div><strong>Location:</strong> ${escapeHtml(q.siteLocation || "-")}</div>
            <div><strong>Preferred Visit:</strong> ${escapeHtml(q.preferredDate || "Flexible")}</div>
          </div>
          ${q.notes ? `<div style="font-size:0.86rem; color:var(--text-secondary); margin-bottom:8px;"><strong>Your Notes:</strong> ${escapeHtml(q.notes)}</div>` : ""}
          ${(q.estimatedAmount || q.adminNotes) ? `
            <div class="alert-box alert-success" style="margin-bottom:8px;">
              ${q.estimatedAmount ? `<div><strong>Admin Estimated Quote:</strong> ₹${escapeHtml(q.estimatedAmount)}</div>` : ""}
              ${q.adminNotes ? `<div><strong>Admin Remarks:</strong> ${escapeHtml(q.adminNotes)}</div>` : ""}
            </div>
          ` : ""}
          <div style="display:flex; justify-content:flex-end;">
            <button class="btn btn-outline btn-sm" data-print-quote="${escapeHtml(q.id)}">View Formal Quote Sheet</button>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderAdminNotifBadge() {
    if (!state.user || state.user.role !== "admin") return;
    const unread = (state.adminData.notifications || []).filter((n) => !n.read).length;
    const badge = $("adminNotifBadge");
    badge.textContent = unread;
    badge.classList.toggle("hidden", unread === 0);
  }

  function renderNotifDrawer() {
    const list = $("notifDrawerList");
    const notifs = state.adminData.notifications || [];
    if (notifs.length === 0) {
      list.innerHTML = `<div class="alert-box alert-info">No notifications yet. New quote requests will appear here immediately.</div>`;
      return;
    }
    list.innerHTML = notifs.map((n) => `
      <div class="quote-item-card ${n.read ? "" : "unread"}" style="margin-bottom:0;">
        <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:4px;">
          <strong style="font-size:0.88rem;">${escapeHtml(n.title)}</strong>
          ${n.read ? "" : `<span class="status-pill new" style="font-size:0.68rem;">NEW</span>`}
        </div>
        <div style="font-size:0.82rem; color:var(--text-secondary); margin-bottom:6px;">${escapeHtml(n.message)}</div>
        <div style="font-size:0.75rem; color:var(--text-muted);">${formatDateTime(n.createdAt)} • ${escapeHtml(n.deliveryDetail || n.channel)}</div>
      </div>
    `).join("");
  }

  function renderAdminDashboard() {
    const { quotes = [], notifications = [], users = [], settings = {} } = state.adminData;
    const unreadCount = notifications.filter((n) => !n.read).length;
    const newQuotes = quotes.filter((q) => q.status === "New").length;

    $("adminKpiGrid").innerHTML = `
      <div class="kpi-card"><span>Total Quote Requests</span><strong>${quotes.length}</strong></div>
      <div class="kpi-card"><span>Unread Alerts</span><strong>${unreadCount} <small style="font-size:0.8rem;color:var(--text-muted);">(${newQuotes} New)</small></strong></div>
      <div class="kpi-card"><span>Catalog Items</span><strong>${state.products.length}</strong></div>
      <div class="kpi-card"><span>Registered Clients</span><strong>${users.length}</strong></div>
    `;

    document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.adminTab === state.adminTab);
    });

    const container = $("adminTabContent");
    if (state.adminTab === "quotes") {
      if (quotes.length === 0) {
        container.innerHTML = `<div class="card-panel"><div class="alert-box alert-info" style="margin:0;">No quote requests received yet. When a client signs in and asks for a quote, it will immediately appear here.</div></div>`;
        return;
      }
      container.innerHTML = `<div class="card-panel">` + quotes.map((q) => {
        const statusCls = q.status === "New" ? "new" : (q.status === "Quoted" || q.status === "Installed" ? "quoted" : "contacted");
        const waText = encodeURIComponent(`Hello ${q.customerName}, this is Sree Sai Tele Systems regarding your quote request ${q.id}.`);
        const cleanPhone = String(q.customerMobile || "").replace(/\D/g, "");
        const waPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
        return `
          <div class="quote-item-card ${q.status === "New" ? "unread" : ""}" data-quote-card="${escapeHtml(q.id)}">
            <div class="quote-top">
              <div>
                <strong style="font-size:1.02rem;">${escapeHtml(q.id)} — ${escapeHtml(q.customerName)}</strong>
                <div style="font-size:0.82rem; color:var(--text-muted);">Submitted: ${formatDateTime(q.createdAt)}</div>
              </div>
              <span class="status-pill ${statusCls}">${escapeHtml(q.status)}</span>
            </div>
            <div class="quote-meta-grid">
              <div><strong>Mobile:</strong> <a href="tel:${escapeHtml(q.customerMobile)}">${escapeHtml(q.customerMobile)}</a></div>
              <div><strong>Email:</strong> <a href="mailto:${escapeHtml(q.customerEmail)}">${escapeHtml(q.customerEmail)}</a></div>
              <div><strong>Property:</strong> ${escapeHtml(q.siteType)}</div>
              <div><strong>Location:</strong> ${escapeHtml(q.siteLocation || "-")}</div>
              <div><strong>Visit Date:</strong> ${escapeHtml(q.preferredDate || "Flexible")}</div>
            </div>
            <div class="quote-products-list">
              ${(q.items || []).map((it) => `<span class="quote-product-chip">${escapeHtml(it.quantity)}x ${escapeHtml(it.name)}</span>`).join("")}
            </div>
            ${q.notes ? `<div style="font-size:0.86rem; color:var(--text-secondary); margin-bottom:10px;"><strong>Customer Notes:</strong> ${escapeHtml(q.notes)}</div>` : ""}
            <div class="admin-edit-row">
              <select class="form-control" style="max-width:190px;" data-status-select="${escapeHtml(q.id)}">
                ${["New", "Contacted", "Site Survey Scheduled", "Quoted", "Installed", "Closed"].map((st) =>
                  `<option value="${st}" ${q.status === st ? "selected" : ""}>${st}</option>`
                ).join("")}
              </select>
              <input class="form-control" style="max-width:165px;" type="text" placeholder="Est. Amount (₹)" value="${escapeHtml(q.estimatedAmount || "")}" data-amount-input="${escapeHtml(q.id)}" />
              <input class="form-control" style="flex:1; min-width:180px;" type="text" placeholder="Admin remarks for customer..." value="${escapeHtml(q.adminNotes || "")}" data-notes-input="${escapeHtml(q.id)}" />
              <button class="btn btn-primary btn-sm" data-save-quote="${escapeHtml(q.id)}">Save</button>
              <button class="btn btn-outline btn-sm" data-print-quote="${escapeHtml(q.id)}">Print Sheet</button>
              <a class="btn btn-success btn-sm" href="https://wa.me/${waPhone}?text=${waText}" target="_blank" rel="noopener">WhatsApp</a>
              <a class="btn btn-outline btn-sm" href="tel:${escapeHtml(q.customerMobile)}">Call</a>
              <a class="btn btn-outline btn-sm" href="mailto:${escapeHtml(q.customerEmail)}?subject=${encodeURIComponent(`Quote ${q.id} - Sree Sai Tele Systems`)}">Email</a>
            </div>
          </div>
        `;
      }).join("") + `</div>`;
    } else if (state.adminTab === "products") {
      container.innerHTML = `
        <div class="card-panel">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
            <div>
              <h3>Product Catalog Management (${state.products.length} Items)</h3>
              <p style="font-size:0.84rem; color:var(--text-muted);">Add new hardware items or edit existing product names, photos, descriptions, and specs.</p>
            </div>
            <button class="btn btn-primary btn-sm" id="openAddProductBtn">+ Add New Product</button>
          </div>
          <div>
            ${state.products.map((p) => `
              <div class="admin-product-row">
                <img class="admin-product-thumb" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" />
                <div style="flex:1; min-width:210px;">
                  <strong>${escapeHtml(p.name)}</strong>
                  <div style="font-size:0.8rem; color:var(--text-muted);">${escapeHtml(p.brand)} &bull; ${escapeHtml(p.categoryLabel || getCategoryLabel(p.category))}</div>
                  <div style="font-size:0.82rem; color:var(--text-secondary); margin-top:2px;">${escapeHtml(p.description)}</div>
                </div>
                <div style="display:flex; gap:8px;">
                  <button class="btn btn-outline btn-sm" data-edit-product="${escapeHtml(p.id)}">Edit</button>
                  <button class="btn btn-danger btn-sm" data-delete-product="${escapeHtml(p.id)}">Delete</button>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } else if (state.adminTab === "notifications") {
      container.innerHTML = `
        <div class="card-panel">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
            <h3>Admin Notification Log</h3>
            <button class="btn btn-soft btn-sm" id="adminTabMarkReadBtn">Mark All Read</button>
          </div>
          ${notifications.length === 0 ? `<div class="alert-box alert-info">No notifications logged yet.</div>` : notifications.map((n) => `
            <div class="quote-item-card ${n.read ? "" : "unread"}">
              <div class="quote-top">
                <strong>${escapeHtml(n.title)}</strong>
                <span class="status-pill ${n.read ? "" : "new"}">${n.read ? "Read" : "Unread"}</span>
              </div>
              <div style="font-size:0.88rem; color:var(--text-secondary); margin-bottom:6px;">${escapeHtml(n.message)}</div>
              <div style="font-size:0.78rem; color:var(--text-muted);">${formatDateTime(n.createdAt)} • Channel: ${escapeHtml(n.channel)} • ${escapeHtml(n.deliveryDetail || "")}</div>
            </div>
          `).join("")}
        </div>
      `;
    } else if (state.adminTab === "customers") {
      container.innerHTML = `
        <div class="card-panel table-wrap">
          <h3 style="margin-bottom:12px;">Registered Clients (${users.length})</h3>
          ${users.length === 0 ? `<div class="alert-box alert-info">No clients registered yet.</div>` : `
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Mobile Number</th>
                  <th>Email Address</th>
                  <th>Registered On</th>
                  <th>Quotes</th>
                </tr>
              </thead>
              <tbody>
                ${users.map((u) => {
                  const qCount = quotes.filter((q) => q.userId === u.id).length;
                  return `
                    <tr>
                      <td><strong>${escapeHtml(u.name)}</strong></td>
                      <td><a href="tel:${escapeHtml(u.mobile)}">${escapeHtml(u.mobile)}</a></td>
                      <td><a href="mailto:${escapeHtml(u.email)}">${escapeHtml(u.email)}</a></td>
                      <td>${formatDateTime(u.createdAt)}</td>
                      <td>${qCount}</td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          `}
        </div>
      `;
    } else if (state.adminTab === "settings") {
      container.innerHTML = `
        <div class="card-panel">
          <h3 style="margin-bottom:12px;">Admin &amp; Email Notification Settings</h3>
          <div class="alert-box alert-info">
            In-app real-time alerts and browser notifications work automatically. To also send automatic emails to
            <strong>${escapeHtml(state.settings.adminEmail)}</strong>, launch the site via <code>start.bat</code> and enter a Gmail App Password below.
          </div>
          <form id="adminSettingsForm">
            <div class="form-row">
              <div class="form-group">
                <label>Displayed Office Address</label>
                <input class="form-control" id="setCompanyAddress" value="${escapeHtml(settings.companyAddress || state.settings.companyAddress)}" />
              </div>
              <div class="form-group">
                <label>Business Hours</label>
                <input class="form-control" id="setBusinessHours" value="${escapeHtml(settings.businessHours || state.settings.businessHours)}" />
              </div>
            </div>
            <div class="form-group">
              <label>Change Admin Password (leave blank to keep current)</label>
              <input class="form-control" id="setNewAdminPass" type="password" placeholder="Minimum 4 characters" />
            </div>
            ${state.mode === "server" ? `
              <hr style="border:none; border-top:1px solid var(--border); margin:16px 0;" />
              <h4 style="margin-bottom:10px;">SMTP Email Alerts (to ${escapeHtml(state.settings.adminEmail)})</h4>
              <div class="form-group">
                <label><input type="checkbox" id="setSmtpEnabled" ${settings.smtpEnabled ? "checked" : ""} /> Enable Automatic Email Notifications on New Quotes</label>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label>SMTP Host</label>
                  <input class="form-control" id="setSmtpHost" value="${escapeHtml(settings.smtpHost || "smtp.gmail.com")}" />
                </div>
                <div class="form-group">
                  <label>SMTP Port</label>
                  <input class="form-control" id="setSmtpPort" type="number" value="${escapeHtml(settings.smtpPort || 587)}" />
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label>Gmail Sender Address</label>
                  <input class="form-control" id="setSmtpUser" value="${escapeHtml(settings.smtpUser || state.settings.adminEmail)}" />
                </div>
                <div class="form-group">
                  <label>Gmail App Password ${settings.hasSmtpPass ? "(Configured)" : ""}</label>
                  <input class="form-control" id="setSmtpPass" type="password" placeholder="16-char Gmail App Password" />
                </div>
              </div>
            ` : ""}
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              <button type="submit" class="btn btn-primary">Save Settings</button>
              ${state.mode === "server" ? `<button type="button" class="btn btn-outline" id="sendTestEmailBtn">Send Test Email</button>` : ""}
            </div>
          </form>
        </div>
      `;
    }
  }

  function openAuthModal(tab = "register") {
    $("authMessageBox").classList.add("hidden");
    $("authModalBackdrop").classList.add("open");
    switchAuthTab(tab);
  }

  function closeAuthModal() {
    $("authModalBackdrop").classList.remove("open");
  }

  function switchAuthTab(tab) {
    document.querySelectorAll("[data-auth-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.authTab === tab);
    });
    $("registerForm").classList.toggle("hidden", tab !== "register");
    $("userLoginForm").classList.toggle("hidden", tab !== "login");
    $("adminLoginForm").classList.toggle("hidden", tab !== "admin");
    $("authMessageBox").classList.add("hidden");
  }

  function showAuthError(msg) {
    const box = $("authMessageBox");
    box.className = "alert-box alert-error";
    box.textContent = msg;
    box.classList.remove("hidden");
  }

  function openQuoteDrawer() {
    renderDrawerCart();
    $("quoteDrawerBackdrop").classList.add("open");
  }

  function closeQuoteDrawer() {
    $("quoteDrawerBackdrop").classList.remove("open");
  }

  function openQuoteModal() {
    if (!state.user || state.user.role !== "user") {
      state.pendingQuoteAfterAuth = true;
      openAuthModal("register");
      showToast("Login Required", "Please create an account or log in to ask for a quote.", "info");
      return;
    }
    if (state.cart.length === 0 && state.products.length > 0) {
      addToCart(state.products[0].id, 1);
    }
    $("quoteCustomerBanner").innerHTML = `
      Requesting as <strong>${escapeHtml(state.user.name)}</strong> &bull; Mobile: ${escapeHtml(state.user.mobile)} &bull; Email: ${escapeHtml(state.user.email)}
    `;
    renderQuoteModalItems();
    $("addMoreProductSelect").innerHTML = state.products.map((p) =>
      `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)}</option>`
    ).join("");
    $("quoteModalBackdrop").classList.add("open");
  }

  function closeQuoteModal() {
    $("quoteModalBackdrop").classList.remove("open");
  }

  function renderQuoteModalItems() {
    const box = $("quoteModalItemsList");
    if (state.cart.length === 0) {
      box.innerHTML = `<div class="alert-box alert-error">Please add at least one product below.</div>`;
      return;
    }
    box.innerHTML = state.cart.map((item) => `
      <div class="cart-row">
        <span style="font-size:0.9rem; font-weight:600;">${escapeHtml(item.name)}</span>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-modal-dec="${escapeHtml(item.id)}">-</button>
          <span style="min-width:22px; text-align:center; font-weight:700;">${item.quantity}</span>
          <button type="button" class="qty-btn" data-modal-inc="${escapeHtml(item.id)}">+</button>
          <button type="button" class="qty-btn" data-modal-del="${escapeHtml(item.id)}" style="color:var(--danger);">✕</button>
        </div>
      </div>
    `).join("");
  }

  function openProductEditor(productId = "") {
    $("prodImageFile").value = "";
    if (productId) {
      const prod = state.products.find((p) => p.id === productId);
      if (!prod) return;
      $("productEditorTitle").textContent = "Edit Product";
      $("prodEditId").value = prod.id;
      $("prodName").value = prod.name;
      $("prodBrand").value = prod.brand;
      $("prodCategory").value = prod.category;
      $("prodImageUrl").value = prod.image || "";
      $("prodDescription").value = prod.description || "";
      $("prodSpecs").value = (prod.specs || []).join("\n");
    } else {
      $("productEditorTitle").textContent = "Add New Product";
      $("prodEditId").value = "";
      $("productEditorForm").reset();
    }
    $("productEditorBackdrop").classList.add("open");
  }

  function closeProductEditor() {
    $("productEditorBackdrop").classList.remove("open");
  }

  function openPrintSheet(quoteId) {
    const allQuotes = state.user && state.user.role === "admin" ? (state.adminData.quotes || []) : state.myQuotes;
    const q = allQuotes.find((item) => item.id === quoteId);
    if (!q) return;
    const dateStr = new Date(q.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    $("printSheetBody").innerHTML = `
      <div class="print-sheet">
        <div class="print-sheet-header" style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #1b365d; padding-bottom:12px; margin-bottom:14px; gap:14px; flex-wrap:wrap;">
          <div style="display:flex; align-items:center; gap:12px;">
            <img src="images/sst-logo.svg" alt="SST Logo" style="width:76px; height:48px; margin:0;" />
            <div>
              <div style="font-family:Georgia, serif; font-size:1.25rem; font-weight:700; color:#1b365d;">SREE SAI TELE SYSTEMS</div>
              <div style="font-size:0.8rem; color:#435368;">Dealers: EPABX, CCTV, KTS, FCT, Walkie Talkie &amp; Biometrics</div>
              <div style="font-size:0.78rem; color:#435368;">${escapeHtml(state.settings.companyAddress)}</div>
            </div>
          </div>
          <div style="text-align:right; font-size:0.82rem; color:#142132;">
            <div><strong>Mobile:</strong> ${escapeHtml(state.settings.adminPhone)}</div>
            <div><strong>Email:</strong> ${escapeHtml(state.settings.adminEmail)}</div>
          </div>
        </div>
        <div style="display:flex; justify-content:space-between; font-size:0.88rem; margin-bottom:14px;">
          <div><strong>Ref. No:</strong> ${escapeHtml(q.id)}</div>
          <div><strong>Date:</strong> ${escapeHtml(dateStr)}</div>
        </div>
        <div style="margin-bottom:14px; font-size:0.9rem; line-height:1.5;">
          <div><strong>To:</strong> ${escapeHtml(q.customerName)}</div>
          <div><strong>Mobile:</strong> ${escapeHtml(q.customerMobile)} &nbsp;|&nbsp; <strong>Email:</strong> ${escapeHtml(q.customerEmail)}</div>
          <div><strong>Installation Site:</strong> ${escapeHtml(q.siteType)} — ${escapeHtml(q.siteLocation || "N/A")}</div>
        </div>
        <table>
          <thead>
            <tr>
              <th>S.No</th>
              <th>System / Equipment Description</th>
              <th style="width:90px;">Qty</th>
            </tr>
          </thead>
          <tbody>
            ${(q.items || []).map((it, idx) => `
              <tr>
                <td>${idx + 1}</td>
                <td>${escapeHtml(it.name)}</td>
                <td><strong>${escapeHtml(it.quantity)}</strong></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
        ${q.notes ? `<p style="margin-top:12px; font-size:0.86rem;"><strong>Client Requirements:</strong> ${escapeHtml(q.notes)}</p>` : ""}
        <div style="margin-top:16px; padding:12px; background:#f8fafc; border:1px solid #cbd5e1; border-radius:6px; font-size:0.9rem;">
          <div><strong>Status:</strong> ${escapeHtml(q.status)}</div>
          ${q.estimatedAmount ? `<div style="margin-top:4px;"><strong>Estimated Quotation Amount:</strong> ₹${escapeHtml(q.estimatedAmount)}</div>` : `<div style="margin-top:4px;"><strong>Estimated Quotation Amount:</strong> Pending Site Survey / Final Confirmation</div>`}
          ${q.adminNotes ? `<div style="margin-top:4px;"><strong>Remarks:</strong> ${escapeHtml(q.adminNotes)}</div>` : ""}
        </div>
        <div style="margin-top:26px; display:flex; justify-content:space-between; align-items:flex-end; font-size:0.84rem;">
          <div>Email: ${escapeHtml(state.settings.adminEmail)}<br/>Mobile: ${escapeHtml(state.settings.adminPhone)}</div>
          <div style="text-align:right;">For <strong>Sree Sai Tele Systems</strong><br/><br/>Authorized Signatory</div>
        </div>
      </div>
    `;
    $("printModalBackdrop").classList.add("open");
  }

  function startAdminPolling() {
    stopAdminPolling();
    if (state.user && state.user.role === "admin") {
      fetchAdminOverview(false).catch(() => {});
      state.pollTimer = setInterval(() => {
        fetchAdminOverview(true).catch(() => {});
      }, 2500);
    }
  }

  function stopAdminPolling() {
    if (state.pollTimer) {
      clearInterval(state.pollTimer);
      state.pollTimer = null;
    }
  }

  function exportQuotesCsv() {
    const quotes = state.adminData.quotes || [];
    if (quotes.length === 0) {
      showToast("No Data", "No quotes available to export.", "info");
      return;
    }
    const headers = ["Quote ID", "Date", "Customer Name", "Mobile", "Email", "Site Type", "Location", "Items", "Status", "Estimated Amount", "Notes"];
    const rows = quotes.map((q) => [
      q.id,
      q.createdAt,
      q.customerName,
      q.customerMobile,
      q.customerEmail,
      q.siteType,
      q.siteLocation,
      (q.items || []).map((i) => `${i.quantity}x ${i.name}`).join("; "),
      q.status,
      q.estimatedAmount || "",
      q.notes || ""
    ].map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(","));
    const csv = [headers.join(","), ...rows].join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sree-sai-tele-systems-quotes-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function bindEvents() {
    $("themeToggleBtn").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });

    $("brandHomeBtn").addEventListener("click", () => switchView("catalog"));
    $("footerBrowseLink").addEventListener("click", () => switchView("catalog"));
    $("footerUserLoginLink").addEventListener("click", (e) => { e.preventDefault(); openAuthModal("register"); });
    $("footerAdminLoginLink").addEventListener("click", (e) => { e.preventDefault(); openAuthModal("admin"); });

    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nav = btn.dataset.nav;
        if (nav === "catalog") {
          switchView("catalog");
          $("catalogSection").scrollIntoView({ behavior: "smooth" });
        } else if (nav === "packages") {
          switchView("catalog");
          $("packagesSection").scrollIntoView({ behavior: "smooth" });
        } else if (nav === "why-us") {
          switchView("catalog");
          $("whyUsSection").scrollIntoView({ behavior: "smooth" });
        } else {
          switchView(nav);
        }
      });
    });

    $("categoryFilterTabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      state.category = btn.dataset.category;
      document.querySelectorAll("#categoryFilterTabs .filter-tab").forEach((t) => {
        t.classList.toggle("active", t === btn);
      });
      renderProducts();
    });

    $("productSearchInput").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderProducts();
    });

    $("productGrid").addEventListener("click", (e) => {
      const addBtn = e.target.closest("[data-add-quote]");
      const askBtn = e.target.closest("[data-ask-quote]");
      if (addBtn) {
        addToCart(addBtn.dataset.addQuote, 1);
        showToast("Added to Quote List", "Open Selected Quote Items or click 'Ask for Quote' to submit.", "success");
      } else if (askBtn) {
        addToCart(askBtn.dataset.askQuote, 1);
        openQuoteModal();
      }
    });

    $("packagesGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-package-id]");
      if (!btn) return;
      const pkg = PACKAGES.find((p) => p.id === btn.dataset.packageId);
      if (!pkg) return;
      pkg.items.forEach((it) => addToCart(it.id, it.quantity));
      openQuoteModal();
    });

    $("quoteDrawerBtn").addEventListener("click", openQuoteDrawer);
    $("openSelectedQuoteBtn").addEventListener("click", openQuoteDrawer);
    $("closeQuoteDrawerBtn").addEventListener("click", closeQuoteDrawer);
    $("quoteDrawerBackdrop").addEventListener("click", (e) => {
      if (e.target === $("quoteDrawerBackdrop")) closeQuoteDrawer();
    });

    $("drawerCartItems").addEventListener("click", (e) => {
      const inc = e.target.closest("[data-qty-inc]");
      const dec = e.target.closest("[data-qty-dec]");
      const del = e.target.closest("[data-qty-del]");
      if (inc) {
        const it = state.cart.find((c) => c.id === inc.dataset.qtyInc);
        if (it) it.quantity++;
      } else if (dec) {
        const it = state.cart.find((c) => c.id === dec.dataset.qtyDec);
        if (it) {
          it.quantity--;
          if (it.quantity <= 0) state.cart = state.cart.filter((c) => c.id !== it.id);
        }
      } else if (del) {
        state.cart = state.cart.filter((c) => c.id !== del.dataset.qtyDel);
      } else {
        return;
      }
      saveCart();
      renderDrawerCart();
    });

    $("clearCartBtn").addEventListener("click", () => {
      state.cart = [];
      saveCart();
      renderDrawerCart();
    });

    $("proceedToQuoteBtn").addEventListener("click", () => {
      closeQuoteDrawer();
      openQuoteModal();
    });

    $("heroRequestQuoteBtn").addEventListener("click", openQuoteModal);
    $("newQuoteFromMyQuotesBtn").addEventListener("click", () => {
      switchView("catalog");
      openQuoteModal();
    });

    $("openUserLoginBtn").addEventListener("click", () => openAuthModal("register"));
    $("openAdminLoginBtn").addEventListener("click", () => openAuthModal("admin"));
    $("closeAuthModalBtn").addEventListener("click", closeAuthModal);
    $("authModalBackdrop").addEventListener("click", (e) => {
      if (e.target === $("authModalBackdrop")) closeAuthModal();
    });

    document.querySelectorAll("[data-auth-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchAuthTab(btn.dataset.authTab));
    });

    $("registerForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        await registerUser({
          name: $("regName").value,
          mobile: $("regMobile").value,
          email: $("regEmail").value,
          password: $("regPassword").value
        });
        syncAuthUi();
        closeAuthModal();
        showToast("Account Created", `Welcome, ${state.user.name}.`, "success");
        if (state.pendingQuoteAfterAuth) {
          state.pendingQuoteAfterAuth = false;
          openQuoteModal();
        }
      } catch (err) {
        showAuthError(err.message);
      }
    });

    $("userLoginForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        await loginUser({
          identifier: $("loginIdentifier").value,
          password: $("loginPassword").value
        });
        syncAuthUi();
        closeAuthModal();
        showToast("Welcome Back", `Signed in as ${state.user.name}`, "success");
        if (state.pendingQuoteAfterAuth) {
          state.pendingQuoteAfterAuth = false;
          openQuoteModal();
        }
      } catch (err) {
        showAuthError(err.message);
      }
    });

    $("adminLoginForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        await loginAdmin({
          identifier: $("adminIdentifier").value,
          password: $("adminPassword").value
        });
        syncAuthUi();
        closeAuthModal();
        state.pendingQuoteAfterAuth = false;
        await fetchAdminOverview(false);
        startAdminPolling();
        switchView("admin");
        showToast("Admin Logged In", "Live quote monitoring and product management active.", "success");
      } catch (err) {
        showAuthError(err.message);
      }
    });

    $("logoutBtn").addEventListener("click", logout);

    $("closeQuoteModalBtn").addEventListener("click", closeQuoteModal);
    $("quoteModalBackdrop").addEventListener("click", (e) => {
      if (e.target === $("quoteModalBackdrop")) closeQuoteModal();
    });

    $("quoteModalItemsList").addEventListener("click", (e) => {
      const inc = e.target.closest("[data-modal-inc]");
      const dec = e.target.closest("[data-modal-dec]");
      const del = e.target.closest("[data-modal-del]");
      if (inc) {
        const it = state.cart.find((c) => c.id === inc.dataset.modalInc);
        if (it) it.quantity++;
      } else if (dec) {
        const it = state.cart.find((c) => c.id === dec.dataset.modalDec);
        if (it) {
          it.quantity--;
          if (it.quantity <= 0) state.cart = state.cart.filter((c) => c.id !== it.id);
        }
      } else if (del) {
        state.cart = state.cart.filter((c) => c.id !== del.dataset.modalDel);
      } else {
        return;
      }
      saveCart();
      renderQuoteModalItems();
    });

    $("addMoreProductBtn").addEventListener("click", () => {
      const pid = $("addMoreProductSelect").value;
      if (pid) {
        addToCart(pid, 1);
        renderQuoteModalItems();
      }
    });

    $("quoteRequestForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (state.cart.length === 0) {
        showToast("Select Items", "Please select at least one product.", "error");
        return;
      }
      try {
        const quote = await submitQuote({
          items: state.cart.slice(),
          siteType: $("quoteSiteType").value,
          siteLocation: $("quoteSiteLocation").value,
          preferredDate: $("quotePreferredDate").value,
          notes: $("quoteNotes").value
        });
        state.cart = [];
        saveCart();
        $("quoteRequestForm").reset();
        closeQuoteModal();
        showToast("Quote Sent to Admin", `Request ${quote.id} received. Admin (${state.settings.adminPhone}) has been notified.`, "success");
        switchView("my-quotes");
      } catch (err) {
        showToast("Could Not Submit", err.message, "error");
      }
    });

    // Product Editor Modal
    $("closeProductEditorBtn").addEventListener("click", closeProductEditor);
    $("productEditorBackdrop").addEventListener("click", (e) => {
      if (e.target === $("productEditorBackdrop")) closeProductEditor();
    });

    $("prodImageFile").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        $("prodImageUrl").value = reader.result;
      };
      reader.readAsDataURL(file);
    });

    $("productEditorForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const editId = $("prodEditId").value;
      const specs = $("prodSpecs").value
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean);
      try {
        await saveProductAsAdmin(editId, {
          name: $("prodName").value.trim(),
          brand: $("prodBrand").value.trim(),
          category: $("prodCategory").value,
          image: $("prodImageUrl").value.trim(),
          description: $("prodDescription").value.trim(),
          specs
        });
        closeProductEditor();
      } catch (err) {
        showToast("Save Failed", err.message, "error");
      }
    });

    $("backToCatalogFromQuotesBtn").addEventListener("click", () => switchView("catalog"));
    $("backToCatalogFromAdminBtn").addEventListener("click", () => switchView("catalog"));

    $("myQuotesList").addEventListener("click", (e) => {
      const printBtn = e.target.closest("[data-print-quote]");
      if (printBtn) openPrintSheet(printBtn.dataset.printQuote);
    });

    $("closePrintModalBtn").addEventListener("click", () => $("printModalBackdrop").classList.remove("open"));
    $("printModalBackdrop").addEventListener("click", (e) => {
      if (e.target === $("printModalBackdrop")) $("printModalBackdrop").classList.remove("open");
    });
    $("printNowBtn").addEventListener("click", () => window.print());

    document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.adminTab = btn.dataset.adminTab;
        renderAdminDashboard();
      });
    });

    $("adminTabContent").addEventListener("click", async (e) => {
      if (e.target.id === "openAddProductBtn") {
        openProductEditor("");
        return;
      }
      const editProdBtn = e.target.closest("[data-edit-product]");
      if (editProdBtn) {
        openProductEditor(editProdBtn.dataset.editProduct);
        return;
      }
      const delProdBtn = e.target.closest("[data-delete-product]");
      if (delProdBtn) {
        if (confirm("Remove this product from the catalog?")) {
          try {
            await deleteProductAsAdmin(delProdBtn.dataset.deleteProduct);
          } catch (err) {
            showToast("Delete Failed", err.message, "error");
          }
        }
        return;
      }

      const printBtn = e.target.closest("[data-print-quote]");
      if (printBtn) {
        openPrintSheet(printBtn.dataset.printQuote);
        return;
      }
      const saveBtn = e.target.closest("[data-save-quote]");
      if (saveBtn) {
        const qid = saveBtn.dataset.saveQuote;
        const status = document.querySelector(`[data-status-select="${qid}"]`)?.value;
        const estimatedAmount = document.querySelector(`[data-amount-input="${qid}"]`)?.value || "";
        const adminNotes = document.querySelector(`[data-notes-input="${qid}"]`)?.value || "";
        try {
          await updateQuoteAsAdmin(qid, { status, estimatedAmount, adminNotes });
        } catch (err) {
          showToast("Update Failed", err.message, "error");
        }
      }
      if (e.target.id === "adminTabMarkReadBtn") {
        markNotificationsRead("");
      }
      if (e.target.id === "sendTestEmailBtn") {
        try {
          const res = await apiFetch("/api/admin/test-email", { method: "POST" });
          showToast("Test Email", res.detail || "Test email sent.", res.ok ? "success" : "warning");
        } catch (err) {
          showToast("Email Error", err.message, "error");
        }
      }
    });

    $("adminTabContent").addEventListener("submit", async (e) => {
      if (e.target.id === "adminSettingsForm") {
        e.preventDefault();
        const payload = {
          companyAddress: $("setCompanyAddress").value.trim(),
          businessHours: $("setBusinessHours").value.trim(),
          newAdminPassword: $("setNewAdminPass").value
        };
        if (state.mode === "server") {
          payload.smtpEnabled = $("setSmtpEnabled").checked;
          payload.smtpHost = $("setSmtpHost").value.trim();
          payload.smtpPort = Number($("setSmtpPort").value || 587);
          payload.smtpUser = $("setSmtpUser").value.trim();
          payload.smtpPass = $("setSmtpPass").value;
        }
        try {
          await saveAdminSettings(payload);
        } catch (err) {
          showToast("Settings Error", err.message, "error");
        }
      }
    });

    $("adminNotifBellBtn").addEventListener("click", () => {
      renderNotifDrawer();
      $("notifDrawerBackdrop").classList.add("open");
    });
    $("closeNotifDrawerBtn").addEventListener("click", () => {
      $("notifDrawerBackdrop").classList.remove("open");
    });
    $("notifDrawerBackdrop").addEventListener("click", (e) => {
      if (e.target === $("notifDrawerBackdrop")) $("notifDrawerBackdrop").classList.remove("open");
    });
    $("markAllNotifsReadBtn").addEventListener("click", () => markNotificationsRead(""));

    $("enableDesktopNotifBtn").addEventListener("click", async () => {
      if (!("Notification" in window)) {
        showToast("Unsupported", "Desktop notifications are not supported by this browser.", "warning");
        return;
      }
      const perm = await Notification.requestPermission();
      showToast("Desktop Alerts", perm === "granted" ? "Desktop notifications enabled." : `Permission: ${perm}`, perm === "granted" ? "success" : "info");
    });

    $("exportCsvBtn").addEventListener("click", exportQuotesCsv);

    if (bc) {
      bc.onmessage = (ev) => {
        if (ev.data && ev.data.type === "db_updated") {
          if (state.user && state.user.role === "admin") {
            fetchAdminOverview(true);
          } else {
            const db = getLocalDb();
            if (Array.isArray(db.products)) {
              state.products = db.products;
              renderProducts();
            }
          }
        }
      };
    }
    window.addEventListener("storage", (e) => {
      if (e.key === STORAGE_KEYS.localDb) {
        if (state.user && state.user.role === "admin") {
          fetchAdminOverview(true);
        } else {
          const db = getLocalDb();
          if (Array.isArray(db.products)) {
            state.products = db.products;
            renderProducts();
          }
        }
      }
    });
  }

  async function init() {
    $("yearSpan").textContent = String(new Date().getFullYear());
    initTheme();
    await detectModeAndBootstrap();
    syncContactInfo();
    renderProducts();
    renderPackages();
    renderCartCount();
    syncAuthUi();
    bindEvents();

    if (state.user && state.user.role === "admin") {
      await fetchAdminOverview(false);
      startAdminPolling();
    }
  }

  init();
})();
