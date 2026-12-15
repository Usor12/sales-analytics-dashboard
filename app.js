(function () {
  "use strict";

  const STORAGE_KEY = "salespulse_records_v1";
  const PREFS_KEY = "salespulse_prefs_v1";
  const PAGE_SIZE = 8;

  const REGION_COLORS = {
    "North America": "#2563eb",
    "Europe": "#0ea5e9",
    "Asia Pacific": "#10b981",
    "Latin America": "#f59e0b"
  };

  const CATEGORY_COLORS = {
    "Enterprise SaaS": "#2563eb",
    "Cloud Add-ons": "#0ea5e9",
    "Consulting": "#8b5cf6",
    "Hardware": "#10b981"
  };

  function daysAgoIso(daysAgo) {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    return d.toISOString().slice(0, 10);
  }

  function buildSeedData() {
    return [
      { id: "SL-1028", date: daysAgoIso(1), customer: "Northstar Logistics", category: "Enterprise SaaS", region: "North America", rep: "Maya Lin", amount: 18400, status: "Won" },
      { id: "SL-1027", date: daysAgoIso(2), customer: "Kestrel BioLabs", category: "Cloud Add-ons", region: "Europe", rep: "Liam Carter", amount: 6200, status: "Won" },
      { id: "SL-1026", date: daysAgoIso(3), customer: "Pacific Rim Freight", category: "Consulting", region: "Asia Pacific", rep: "Elena Rostova", amount: 9500, status: "Pending" },
      { id: "SL-1025", date: daysAgoIso(4), customer: "Solstice Retail", category: "Enterprise SaaS", region: "North America", rep: "Maya Lin", amount: 14200, status: "Won" },
      { id: "SL-1024", date: daysAgoIso(5), customer: "Andes Telecom", category: "Hardware", region: "Latin America", rep: "Diego Morales", amount: 5800, status: "Won" },
      { id: "SL-1023", date: daysAgoIso(6), customer: "Vanguard Media", category: "Cloud Add-ons", region: "Europe", rep: "Liam Carter", amount: 4100, status: "Refunded" },
      { id: "SL-1022", date: daysAgoIso(8), customer: "Apex Robotics", category: "Enterprise SaaS", region: "North America", rep: "Maya Lin", amount: 22500, status: "Won" },
      { id: "SL-1021", date: daysAgoIso(10), customer: "Kyoto Micro", category: "Hardware", region: "Asia Pacific", rep: "Elena Rostova", amount: 11200, status: "Won" },
      { id: "SL-1020", date: daysAgoIso(12), customer: "Boreal Energy", category: "Consulting", region: "Europe", rep: "Liam Carter", amount: 7800, status: "Won" },
      { id: "SL-1019", date: daysAgoIso(14), customer: "Veridian Health", category: "Enterprise SaaS", region: "North America", rep: "Noah Patel", amount: 16900, status: "Won" },
      { id: "SL-1018", date: daysAgoIso(17), customer: "Mercator Finance", category: "Cloud Add-ons", region: "Europe", rep: "Liam Carter", amount: 5400, status: "Pending" },
      { id: "SL-1017", date: daysAgoIso(19), customer: "Rio Grande Foods", category: "Hardware", region: "Latin America", rep: "Diego Morales", amount: 4900, status: "Won" },
      { id: "SL-1016", date: daysAgoIso(22), customer: "HarborCloud Systems", category: "Enterprise SaaS", region: "Asia Pacific", rep: "Elena Rostova", amount: 19300, status: "Won" },
      { id: "SL-1015", date: daysAgoIso(25), customer: "Summit Insurance", category: "Consulting", region: "North America", rep: "Noah Patel", amount: 8600, status: "Won" },
      { id: "SL-1014", date: daysAgoIso(28), customer: "Nordic Grid Co", category: "Cloud Add-ons", region: "Europe", rep: "Liam Carter", amount: 6700, status: "Won" },
      { id: "SL-1013", date: daysAgoIso(33), customer: "Pampas Agro", category: "Consulting", region: "Latin America", rep: "Diego Morales", amount: 5200, status: "Refunded" },
      { id: "SL-1012", date: daysAgoIso(38), customer: "Cobalt Security", category: "Enterprise SaaS", region: "North America", rep: "Maya Lin", amount: 21000, status: "Won" },
      { id: "SL-1011", date: daysAgoIso(44), customer: "Singularity AI", category: "Cloud Add-ons", region: "Asia Pacific", rep: "Elena Rostova", amount: 8400, status: "Won" },
      { id: "SL-1010", date: daysAgoIso(49), customer: "Alpine Pharma", category: "Enterprise SaaS", region: "Europe", rep: "Liam Carter", amount: 15800, status: "Won" },
      { id: "SL-1009", date: daysAgoIso(55), customer: "Horizon Airlines", category: "Hardware", region: "North America", rep: "Noah Patel", amount: 12400, status: "Won" },
      { id: "SL-1008", date: daysAgoIso(62), customer: "Seoul Digital", category: "Enterprise SaaS", region: "Asia Pacific", rep: "Elena Rostova", amount: 17500, status: "Won" },
      { id: "SL-1007", date: daysAgoIso(70), customer: "Iberia Shipping", category: "Consulting", region: "Europe", rep: "Liam Carter", amount: 6900, status: "Won" },
      { id: "SL-1006", date: daysAgoIso(78), customer: "Atacama Mining", category: "Hardware", region: "Latin America", rep: "Diego Morales", amount: 9100, status: "Pending" },
      { id: "SL-1005", date: daysAgoIso(84), customer: "Redwood Capital", category: "Enterprise SaaS", region: "North America", rep: "Maya Lin", amount: 24000, status: "Won" },
      { id: "SL-1004", date: daysAgoIso(98), customer: "Thames FinTech", category: "Cloud Add-ons", region: "Europe", rep: "Liam Carter", amount: 7300, status: "Won" },
      { id: "SL-1003", date: daysAgoIso(112), customer: "Tasman Energy", category: "Consulting", region: "Asia Pacific", rep: "Elena Rostova", amount: 6400, status: "Won" },
      { id: "SL-1002", date: daysAgoIso(125), customer: "Canyon Builders", category: "Hardware", region: "North America", rep: "Noah Patel", amount: 8100, status: "Refunded" },
      { id: "SL-1001", date: daysAgoIso(140), customer: "Amazonia Logistics", category: "Enterprise SaaS", region: "Latin America", rep: "Diego Morales", amount: 13500, status: "Won" }
    ];
  }

  // State
  let records = loadRecords();
  let prefs = loadPrefs();
  let state = {
    range: prefs.range || "90",
    region: "all",
    category: "all",
    status: "all",
    search: "",
    sortKey: "date",
    sortDir: "desc",
    page: 1
  };

  // DOM Elements
  const els = {
    rangeButtons: document.querySelectorAll(".seg-btn"),
    regionFilter: document.getElementById("regionFilter"),
    categoryFilter: document.getElementById("categoryFilter"),
    statusFilter: document.getElementById("statusFilter"),
    searchInput: document.getElementById("searchInput"),
    themeToggle: document.getElementById("themeToggle"),
    exportCsvBtn: document.getElementById("exportCsvBtn"),
    newSaleBtn: document.getElementById("newSaleBtn"),
    resetDataBtn: document.getElementById("resetDataBtn"),

    kpiRevenue: document.getElementById("kpiRevenue"),
    kpiRevenueDelta: document.getElementById("kpiRevenueDelta"),
    kpiRevenueSub: document.getElementById("kpiRevenueSub"),
    kpiDeals: document.getElementById("kpiDeals"),
    kpiDealsDelta: document.getElementById("kpiDealsDelta"),
    kpiDealsSub: document.getElementById("kpiDealsSub"),
    kpiAov: document.getElementById("kpiAov"),
    kpiAovDelta: document.getElementById("kpiAovDelta"),
    kpiAovSub: document.getElementById("kpiAovSub"),
    kpiWinRate: document.getElementById("kpiWinRate"),
    kpiWinDelta: document.getElementById("kpiWinDelta"),
    kpiWinSub: document.getElementById("kpiWinSub"),

    trendChart: document.getElementById("trendChart"),
    trendChartWrap: document.getElementById("trendChartWrap"),
    chartTooltip: document.getElementById("chartTooltip"),
    regionDonut: document.getElementById("regionDonut"),
    donutTotal: document.getElementById("donutTotal"),
    regionLegend: document.getElementById("regionLegend"),
    categoryBars: document.getElementById("categoryBars"),
    repLeaderboard: document.getElementById("repLeaderboard"),

    salesTableBody: document.getElementById("salesTableBody"),
    tableCountText: document.getElementById("tableCountText"),
    paginationInfo: document.getElementById("paginationInfo"),
    prevPageBtn: document.getElementById("prevPageBtn"),
    nextPageBtn: document.getElementById("nextPageBtn"),
    sortableHeaders: document.querySelectorAll("th.sortable"),

    modalBackdrop: document.getElementById("saleModalBackdrop"),
    modalTitle: document.getElementById("modalTitle"),
    closeModalBtn: document.getElementById("closeModalBtn"),
    cancelModalBtn: document.getElementById("cancelModalBtn"),
    saleForm: document.getElementById("saleForm"),
    saleIdInput: document.getElementById("saleIdInput"),
    customerInput: document.getElementById("customerInput"),
    dateInput: document.getElementById("dateInput"),
    categoryInput: document.getElementById("categoryInput"),
    regionInput: document.getElementById("regionInput"),
    repInput: document.getElementById("repInput"),
    amountInput: document.getElementById("amountInput"),
    statusInput: document.getElementById("statusInput")
  };

  // Persistence
  function loadRecords() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {
      // Fall back to seed data
    }
    const seed = buildSeedData();
    saveRecords(seed);
    return seed;
  }

  function saveRecords(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {
      // Ignore
    }
    return { dark: false, range: "90" };
  }

  function savePrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch (_) {
      // Ignore
    }
  }

  // Formatting
  function formatCurrency(val) {
    return "$" + Math.round(val).toLocaleString("en-US");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getInitials(name) {
    const parts = String(name).trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  // Filtering
  function isWithinDays(dateStr, days, offsetDays) {
    if (days === "all") return true;
    const n = Number(days);
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    const end = new Date(today);
    end.setDate(end.getDate() - (offsetDays || 0));
    const start = new Date(end);
    start.setDate(start.getDate() - n + 1);
    start.setHours(0, 0, 0, 0);

    const target = new Date(dateStr + "T12:00:00");
    return target >= start && target <= end;
  }

  function getFilteredRecords(includeStatusAndSearch, offsetPreviousPeriod) {
    return records.filter(function (r) {
      if (state.region !== "all" && r.region !== state.region) return false;
      if (state.category !== "all" && r.category !== state.category) return false;

      if (state.range !== "all") {
        const days = Number(state.range);
        const offset = offsetPreviousPeriod ? days : 0;
        if (!isWithinDays(r.date, days, offset)) return false;
      } else if (offsetPreviousPeriod) {
        return false;
      }

      if (includeStatusAndSearch) {
        if (state.status !== "all" && r.status !== state.status) return false;
        if (state.search.trim() !== "") {
          const q = state.search.trim().toLowerCase();
          const match =
            r.customer.toLowerCase().includes(q) ||
            r.rep.toLowerCase().includes(q) ||
            r.id.toLowerCase().includes(q) ||
            r.category.toLowerCase().includes(q);
          if (!match) return false;
        }
      }
      return true;
    });
  }

  // KPI Metrics
  function computeSummary(list) {
    const won = list.filter((r) => r.status === "Won");
    const pending = list.filter((r) => r.status === "Pending");
    const refunded = list.filter((r) => r.status === "Refunded");
    const revenue = won.reduce((sum, r) => sum + Number(r.amount || 0), 0);
    const aov = won.length ? revenue / won.length : 0;
    const winRate = list.length ? (won.length / list.length) * 100 : 0;
    return {
      total: list.length,
      wonCount: won.length,
      pendingCount: pending.length,
      refundedCount: refunded.length,
      revenue: revenue,
      aov: aov,
      winRate: winRate
    };
  }

  function renderDeltaBadge(el, current, previous, isPercentPoints) {
    if (state.range === "all" || previous === 0) {
      el.textContent = state.range === "all" ? "All Time" : "No prior data";
      el.className = "kpi-badge neutral";
      return;
    }
    const diff = isPercentPoints
      ? current - previous
      : ((current - previous) / previous) * 100;
    const sign = diff >= 0 ? "+" : "";
    const suffix = isPercentPoints ? " pts" : "%";
    el.textContent = sign + diff.toFixed(1) + suffix;
    el.className = "kpi-badge" + (diff < 0 ? " negative" : "");
  }

  function renderKpis(analyticsList, prevList) {
    const curr = computeSummary(analyticsList);
    const prev = computeSummary(prevList);

    els.kpiRevenue.textContent = formatCurrency(curr.revenue);
    els.kpiRevenueSub.textContent = curr.wonCount + " closed deals in period";
    renderDeltaBadge(els.kpiRevenueDelta, curr.revenue, prev.revenue, false);

    els.kpiDeals.textContent = String(curr.total);
    els.kpiDealsSub.textContent = curr.pendingCount + " pending · " + curr.refundedCount + " refunded";
    renderDeltaBadge(els.kpiDealsDelta, curr.total, prev.total, false);

    els.kpiAov.textContent = formatCurrency(curr.aov);
    els.kpiAovSub.textContent = curr.wonCount ? "Across " + curr.wonCount + " won deals" : "No won deals";
    renderDeltaBadge(els.kpiAovDelta, curr.aov, prev.aov, false);

    els.kpiWinRate.textContent = curr.winRate.toFixed(1) + "%";
    els.kpiWinSub.textContent = curr.wonCount + " won out of " + curr.total + " total";
    renderDeltaBadge(els.kpiWinDelta, curr.winRate, prev.winRate, true);
  }

  // Trend Chart (SVG)
  function renderTrendChart(analyticsList) {
    const svg = els.trendChart;
    const won = analyticsList.filter((r) => r.status === "Won");

    // Group by week or date depending on range
    const buckets = new Map();
    const sorted = [...won].sort((a, b) => a.date.localeCompare(b.date));
    sorted.forEach(function (r) {
      let key = r.date;
      if (state.range === "all" || state.range === "90") {
        // Group by YYYY-MM for cleaner curve on long ranges, or week
        const d = new Date(r.date + "T12:00:00");
        const day = d.getDay();
        const diff = d.getDate() - day + (day === 0 ? -6 : 1);
        const monday = new Date(d.setDate(diff));
        key = monday.toISOString().slice(0, 10);
      }
      buckets.set(key, (buckets.get(key) || 0) + Number(r.amount || 0));
    });

    const points = Array.from(buckets.entries()).sort((a, b) => a[0].localeCompare(b[0]));

    if (points.length === 0) {
      svg.innerHTML =
        '<text x="380" y="130" text-anchor="middle" fill="#94a3b8" font-size="14">No won revenue data for the selected filters</text>';
      return;
    }

    const width = 760;
    const height = 260;
    const padL = 56;
    const padR = 20;
    const padT = 18;
    const padB = 34;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;

    const maxVal = Math.max(...points.map((p) => p[1]), 1000);
    const niceMax = Math.ceil(maxVal / 5000) * 5000 || 5000;

    const isDark = document.body.classList.contains("dark-theme");
    const gridColor = isDark ? "#1e293b" : "#f1f5f9";
    const labelColor = isDark ? "#94a3b8" : "#64748b";

    let html = "";
    html +=
      '<defs><linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#2563eb" stop-opacity="0.28" />' +
      '<stop offset="100%" stop-color="#2563eb" stop-opacity="0.01" />' +
      "</linearGradient></defs>";

    // Horizontal gridlines
    const ticks = 4;
    for (let i = 0; i <= ticks; i++) {
      const y = padT + (plotH * i) / ticks;
      const val = niceMax - (niceMax * i) / ticks;
      html += '<line x1="' + padL + '" y1="' + y + '" x2="' + (width - padR) + '" y2="' + y + '" stroke="' + gridColor + '" stroke-width="1" />';
      html += '<text x="' + (padL - 8) + '" y="' + (y + 4) + '" text-anchor="end" fill="' + labelColor + '" font-size="11">' + (val >= 1000 ? "$" + Math.round(val / 1000) + "k" : "$" + val) + "</text>";
    }

    const coords = points.map(function (pt, idx) {
      const x = points.length === 1 ? padL + plotW / 2 : padL + (plotW * idx) / (points.length - 1);
      const y = padT + plotH - (pt[1] / niceMax) * plotH;
      return { x: x, y: y, label: pt[0], value: pt[1] };
    });

    if (coords.length > 1) {
      const linePath = coords.map((c, i) => (i === 0 ? "M" : "L") + c.x.toFixed(1) + " " + c.y.toFixed(1)).join(" ");
      const areaPath =
        linePath +
        " L" +
        coords[coords.length - 1].x.toFixed(1) +
        " " +
        (padT + plotH) +
        " L" +
        coords[0].x.toFixed(1) +
        " " +
        (padT + plotH) +
        " Z";
      html += '<path d="' + areaPath + '" fill="url(#trendGrad)" />';
      html += '<path d="' + linePath + '" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />';
    }

    // X-axis labels (max 6)
    const step = Math.max(1, Math.ceil(coords.length / 6));
    coords.forEach(function (c, i) {
      if (i % step === 0 || i === coords.length - 1) {
        html += '<text x="' + c.x.toFixed(1) + '" y="' + (height - 10) + '" text-anchor="middle" fill="' + labelColor + '" font-size="11">' + c.label.slice(5) + "</text>";
      }
      html +=
        '<circle class="trend-point" cx="' +
        c.x.toFixed(1) +
        '" cy="' +
        c.y.toFixed(1) +
        '" r="4.5" fill="#2563eb" stroke="' +
        (isDark ? "#111827" : "#ffffff") +
        '" stroke-width="2" data-label="' +
        c.label +
        '" data-value="' +
        c.value +
        '" style="cursor:pointer;" />';
    });

    svg.innerHTML = html;

    // Attach tooltip listeners
    svg.querySelectorAll(".trend-point").forEach(function (pt) {
      pt.addEventListener("mouseenter", function (e) {
        const label = pt.getAttribute("data-label");
        const val = Number(pt.getAttribute("data-value"));
        els.chartTooltip.innerHTML = "<strong>" + label + "</strong><br/>" + formatCurrency(val);
        els.chartTooltip.classList.remove("hidden");
        const wrapRect = els.trendChartWrap.getBoundingClientRect();
        const ptRect = pt.getBoundingClientRect();
        els.chartTooltip.style.left = ptRect.left - wrapRect.left + ptRect.width / 2 + "px";
        els.chartTooltip.style.top = ptRect.top - wrapRect.top + "px";
      });
      pt.addEventListener("mouseleave", function () {
        els.chartTooltip.classList.add("hidden");
      });
    });
  }

  // Region Donut
  function renderRegionDonut(analyticsList) {
    const won = analyticsList.filter((r) => r.status === "Won");
    const totals = {};
    Object.keys(REGION_COLORS).forEach((reg) => (totals[reg] = 0));
    won.forEach((r) => {
      totals[r.region] = (totals[r.region] || 0) + Number(r.amount || 0);
    });

    const grandTotal = Object.values(totals).reduce((a, b) => a + b, 0);
    els.donutTotal.textContent = formatCurrency(grandTotal);

    const cx = 90;
    const cy = 90;
    const r = 68;
    const circumference = 2 * Math.PI * r;
    const isDark = document.body.classList.contains("dark-theme");
    const trackColor = isDark ? "#1e293b" : "#f1f5f9";

    let svgHtml = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + trackColor + '" stroke-width="20" />';

    if (grandTotal > 0) {
      let offset = 0;
      Object.entries(totals).forEach(function ([region, val]) {
        if (val <= 0) return;
        const pct = val / grandTotal;
        const dash = pct * circumference;
        svgHtml +=
          '<circle cx="' +
          cx +
          '" cy="' +
          cy +
          '" r="' +
          r +
          '" fill="none" stroke="' +
          (REGION_COLORS[region] || "#64748b") +
          '" stroke-width="20" stroke-dasharray="' +
          dash.toFixed(2) +
          " " +
          circumference.toFixed(2) +
          '" stroke-dashoffset="' +
          (-offset).toFixed(2) +
          '" transform="rotate(-90 ' +
          cx +
          " " +
          cy +
          ')" />';
        offset += dash;
      });
    }

    els.regionDonut.innerHTML = svgHtml;

    els.regionLegend.innerHTML = Object.entries(totals)
      .sort((a, b) => b[1] - a[1])
      .map(function ([region, val]) {
        const pct = grandTotal > 0 ? ((val / grandTotal) * 100).toFixed(0) : "0";
        return (
          '<li class="donut-legend-item">' +
          '<span class="donut-legend-left">' +
          '<span class="legend-dot" style="background-color:' +
          (REGION_COLORS[region] || "#64748b") +
          '"></span>' +
          "<span>" +
          escapeHtml(region) +
          "</span>" +
          "</span>" +
          '<span class="donut-legend-val">' +
          formatCurrency(val) +
          " (" +
          pct +
          "%)</span>" +
          "</li>"
        );
      })
      .join("");
  }

  // Category Bars
  function renderCategoryBars(analyticsList) {
    const won = analyticsList.filter((r) => r.status === "Won");
    const totals = {};
    Object.keys(CATEGORY_COLORS).forEach((c) => (totals[c] = 0));
    won.forEach((r) => {
      totals[r.category] = (totals[r.category] || 0) + Number(r.amount || 0);
    });

    const entries = Object.entries(totals).sort((a, b) => b[1] - a[1]);
    const maxVal = Math.max(...entries.map((e) => e[1]), 1);
    const grandTotal = entries.reduce((s, e) => s + e[1], 0);

    els.categoryBars.innerHTML = entries
      .map(function ([cat, val]) {
        const widthPct = grandTotal > 0 ? (val / maxVal) * 100 : 0;
        const sharePct = grandTotal > 0 ? ((val / grandTotal) * 100).toFixed(1) : "0.0";
        return (
          '<div class="bar-item">' +
          '<div class="bar-item-head">' +
          '<span class="bar-item-name">' +
          escapeHtml(cat) +
          "</span>" +
          '<span class="bar-item-meta">' +
          formatCurrency(val) +
          " · " +
          sharePct +
          "%</span>" +
          "</div>" +
          '<div class="bar-track">' +
          '<div class="bar-fill" style="width:' +
          widthPct.toFixed(1) +
          "%; background-color:" +
          (CATEGORY_COLORS[cat] || "#2563eb") +
          '"></div>' +
          "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  // Rep Leaderboard
  function renderRepLeaderboard(analyticsList) {
    const won = analyticsList.filter((r) => r.status === "Won");
    const map = new Map();
    won.forEach(function (r) {
      const prev = map.get(r.rep) || { revenue: 0, deals: 0 };
      prev.revenue += Number(r.amount || 0);
      prev.deals += 1;
      map.set(r.rep, prev);
    });

    const reps = Array.from(map.entries()).sort((a, b) => b[1].revenue - a[1].revenue).slice(0, 5);

    if (reps.length === 0) {
      els.repLeaderboard.innerHTML = '<div class="empty-state">No closed deals match the current filters.</div>';
      return;
    }

    els.repLeaderboard.innerHTML = reps
      .map(function ([name, info]) {
        return (
          '<div class="rep-row">' +
          '<div class="rep-left">' +
          '<div class="rep-avatar">' +
          escapeHtml(getInitials(name)) +
          "</div>" +
          "<div>" +
          '<div class="rep-name">' +
          escapeHtml(name) +
          "</div>" +
          '<div class="rep-deals">' +
          info.deals +
          (info.deals === 1 ? " closed deal" : " closed deals") +
          "</div>" +
          "</div>" +
          "</div>" +
          '<div class="rep-revenue">' +
          formatCurrency(info.revenue) +
          "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  // Table
  function renderTable() {
    const filtered = getFilteredRecords(true, false);

    filtered.sort(function (a, b) {
      const dir = state.sortDir === "asc" ? 1 : -1;
      if (state.sortKey === "amount") {
        return (Number(a.amount) - Number(b.amount)) * dir;
      }
      return String(a[state.sortKey]).localeCompare(String(b[state.sortKey])) * dir;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (state.page > totalPages) state.page = totalPages;

    const startIdx = (state.page - 1) * PAGE_SIZE;
    const pageRows = filtered.slice(startIdx, startIdx + PAGE_SIZE);

    els.tableCountText.textContent = "Showing " + filtered.length + " matching " + (filtered.length === 1 ? "record" : "records");
    els.paginationInfo.textContent = "Page " + state.page + " of " + totalPages;
    els.prevPageBtn.disabled = state.page <= 1;
    els.nextPageBtn.disabled = state.page >= totalPages;

    // Sort indicators
    ["date", "customer", "amount", "status"].forEach(function (k) {
      const el = document.getElementById("sort-" + k);
      if (el) {
        el.textContent = state.sortKey === k ? (state.sortDir === "asc" ? "▲" : "▼") : "";
      }
    });

    if (pageRows.length === 0) {
      els.salesTableBody.innerHTML =
        '<tr><td colspan="9" class="empty-state">No sales transactions found. Try adjusting filters or add a new sale.</td></tr>';
      return;
    }

    els.salesTableBody.innerHTML = pageRows
      .map(function (r) {
        const statusClass =
          r.status === "Won" ? "status-won" : r.status === "Pending" ? "status-pending" : "status-refunded";
        return (
          "<tr>" +
          "<td>" +
          escapeHtml(r.id) +
          "</td>" +
          "<td>" +
          escapeHtml(r.date) +
          "</td>" +
          "<td><strong>" +
          escapeHtml(r.customer) +
          "</strong></td>" +
          "<td>" +
          escapeHtml(r.category) +
          "</td>" +
          "<td>" +
          escapeHtml(r.region) +
          "</td>" +
          "<td>" +
          escapeHtml(r.rep) +
          "</td>" +
          '<td class="num-col">' +
          formatCurrency(r.amount) +
          "</td>" +
          '<td><span class="status-pill ' +
          statusClass +
          '">' +
          escapeHtml(r.status) +
          "</span></td>" +
          '<td class="actions-col">' +
          '<button type="button" class="row-action-btn edit-btn" data-id="' +
          escapeHtml(r.id) +
          '">Edit</button>' +
          '<button type="button" class="row-action-btn delete delete-btn" data-id="' +
          escapeHtml(r.id) +
          '">Delete</button>' +
          "</td>" +
          "</tr>"
        );
      })
      .join("");
  }

  // Render All
  function renderAll() {
    const analyticsList = getFilteredRecords(false, false);
    const prevList = getFilteredRecords(false, true);

    renderKpis(analyticsList, prevList);
    renderTrendChart(analyticsList);
    renderRegionDonut(analyticsList);
    renderCategoryBars(analyticsList);
    renderRepLeaderboard(analyticsList);
    renderTable();
  }

  // Modal Helpers
  function openModal(record) {
    if (record) {
      els.modalTitle.textContent = "Edit Sale (" + record.id + ")";
      els.saleIdInput.value = record.id;
      els.customerInput.value = record.customer;
      els.dateInput.value = record.date;
      els.categoryInput.value = record.category;
      els.regionInput.value = record.region;
      els.repInput.value = record.rep;
      els.amountInput.value = record.amount;
      els.statusInput.value = record.status;
    } else {
      els.modalTitle.textContent = "Add New Sale";
      els.saleIdInput.value = "";
      els.customerInput.value = "";
      els.dateInput.value = daysAgoIso(0);
      els.categoryInput.value = "Enterprise SaaS";
      els.regionInput.value = "North America";
      els.repInput.value = "";
      els.amountInput.value = "";
      els.statusInput.value = "Won";
    }
    els.modalBackdrop.classList.remove("hidden");
    els.customerInput.focus();
  }

  function closeModal() {
    els.modalBackdrop.classList.add("hidden");
  }

  function generateNextId() {
    let maxNum = 1000;
    records.forEach(function (r) {
      const m = /^SL-(\d+)$/.exec(r.id);
      if (m) {
        const n = Number(m[1]);
        if (n > maxNum) maxNum = n;
      }
    });
    return "SL-" + (maxNum + 1);
  }

  // CSV Export
  function exportCsv() {
    const filtered = getFilteredRecords(true, false);
    const headers = ["ID", "Date", "Customer", "Category", "Region", "Rep", "Amount", "Status"];
    const rows = filtered.map((r) => [r.id, r.date, r.customer, r.category, r.region, r.rep, r.amount, r.status]);
    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => '"' + String(cell).replace(/"/g, '""') + '"').join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sales-analytics-" + daysAgoIso(0) + ".csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // Event Listeners
  els.rangeButtons.forEach(function (btn) {
    if (btn.getAttribute("data-range") === state.range) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }

    btn.addEventListener("click", function () {
      els.rangeButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.range = btn.getAttribute("data-range");
      state.page = 1;
      prefs.range = state.range;
      savePrefs();
      renderAll();
    });
  });

  els.regionFilter.addEventListener("change", function () {
    state.region = els.regionFilter.value;
    state.page = 1;
    renderAll();
  });

  els.categoryFilter.addEventListener("change", function () {
    state.category = els.categoryFilter.value;
    state.page = 1;
    renderAll();
  });

  els.statusFilter.addEventListener("change", function () {
    state.status = els.statusFilter.value;
    state.page = 1;
    renderTable();
  });

  els.searchInput.addEventListener("input", function () {
    state.search = els.searchInput.value;
    state.page = 1;
    renderTable();
  });

  els.sortableHeaders.forEach(function (th) {
    th.addEventListener("click", function () {
      const key = th.getAttribute("data-sort");
      if (state.sortKey === key) {
        state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
      } else {
        state.sortKey = key;
        state.sortDir = key === "amount" || key === "date" ? "desc" : "asc";
      }
      renderTable();
    });
  });

  els.prevPageBtn.addEventListener("click", function () {
    if (state.page > 1) {
      state.page -= 1;
      renderTable();
    }
  });

  els.nextPageBtn.addEventListener("click", function () {
    state.page += 1;
    renderTable();
  });

  els.salesTableBody.addEventListener("click", function (e) {
    const editBtn = e.target.closest(".edit-btn");
    if (editBtn) {
      const id = editBtn.getAttribute("data-id");
      const found = records.find((r) => r.id === id);
      if (found) openModal(found);
      return;
    }

    const delBtn = e.target.closest(".delete-btn");
    if (delBtn) {
      const id = delBtn.getAttribute("data-id");
      records = records.filter((r) => r.id !== id);
      saveRecords(records);
      renderAll();
    }
  });

  els.newSaleBtn.addEventListener("click", function () {
    openModal(null);
  });

  els.closeModalBtn.addEventListener("click", closeModal);
  els.cancelModalBtn.addEventListener("click", closeModal);

  els.modalBackdrop.addEventListener("click", function (e) {
    if (e.target === els.modalBackdrop) closeModal();
  });

  els.saleForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const existingId = els.saleIdInput.value;
    const payload = {
      id: existingId || generateNextId(),
      date: els.dateInput.value,
      customer: els.customerInput.value.trim(),
      category: els.categoryInput.value,
      region: els.regionInput.value,
      rep: els.repInput.value.trim(),
      amount: Math.max(1, Number(els.amountInput.value)),
      status: els.statusInput.value
    };

    if (existingId) {
      records = records.map((r) => (r.id === existingId ? payload : r));
    } else {
      records.unshift(payload);
    }

    saveRecords(records);
    closeModal();
    renderAll();
  });

  els.exportCsvBtn.addEventListener("click", exportCsv);

  els.resetDataBtn.addEventListener("click", function () {
    records = buildSeedData();
    saveRecords(records);
    state.page = 1;
    renderAll();
  });

  // Theme toggle
  if (prefs.dark) {
    document.body.classList.add("dark-theme");
  }

  els.themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-theme");
    prefs.dark = document.body.classList.contains("dark-theme");
    savePrefs();
    renderAll();
  });

  // Initial render
  renderAll();
})();
