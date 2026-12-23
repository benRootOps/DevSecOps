const API_URL = "/api/frontend-metrics/";

function send(name, value, extra = {}) {
  const payload = JSON.stringify({
    name,
    value,
    page: window.location.pathname,
    ...extra,
  });
  // sendBeacon ne bloque pas la page, même si l'utilisateur part
  if (navigator.sendBeacon) {
    navigator.sendBeacon(API_URL, payload);
  } else {
    fetch(API_URL, { method: "POST", body: payload, keepalive: true });
  }
}

// --- 1. TEMPS DE CHARGEMENT - Web Vitals ---
// LCP : temps pour afficher le plus gros élément (image, titre)
// FCP : temps pour afficher le premier truc
// CLS : est-ce que la page bouge toute seule (layout shift)
// INP : temps de réaction quand tu cliques
// TTFB : temps d'attente avant que le serveur réponde

export function initWebVitals() {
  // On utilise l'API native, pas besoin de librairie
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.entryType === "largest-contentful-paint") {
        send("lcp", entry.startTime);
      }
      if (entry.entryType === "layout-shift" && !entry.hadRecentInput) {
        send("cls", entry.value);
      }
      if (entry.entryType === "first-input") {
        send("inp", entry.processingStart - entry.startTime);
      }
    }
  });
  observer.observe({ type: "largest-contentful-paint", buffered: true });
  observer.observe({ type: "layout-shift", buffered: true });
  observer.observe({ type: "first-input", buffered: true });

  // Temps de chargement total de la page
  window.addEventListener("load", () => {
    const nav = performance.getEntriesByType("navigation")[0];
    send("page_load_time", nav.loadEventEnd);
    send("ttfb", nav.responseStart);
    send("dom_ready", nav.domContentLoadedEventEnd);
  });
}

// --- 2. TEMPS D'ATTENTE API - Toutes tes requêtes ---
// Tu n'as pas à modifier tes appels, on intercepte fetch une fois
export function initApiMetrics() {
  const originalFetch = window.fetch;
  window.fetch = async (...args) => {
    const start = performance.now();
    const url = typeof args[0] === "string" ? args[0] : args[0].url;
    try {
      const res = await originalFetch(...args);
      const duration = performance.now() - start;
      send("api_latency", duration, { endpoint: url, status: res.status });
      if (!res.ok) send("api_error", 1, { endpoint: url, status: res.status });
      return res;
    } catch (e) {
      send("api_error", 1, { endpoint: url, status: 0 });
      throw e;
    }
  };
}

// --- 3. ERREURS JS - Quand ton app plante ---
export function initErrorMetrics() {
  window.addEventListener("error", (e) => {
    send("js_error", 1, { message: e.message });
  });
  window.addEventListener("unhandledrejection", (e) => {
    send("js_error", 1, { message: String(e.reason) });
  });
}

// --- 4. USAGE - Quelles pages, combien de temps ---
export function initUsageMetrics() {
  let startTime = Date.now();
  let currentPage = window.location.pathname;

  // Quand l'utilisateur change de page
  setInterval(() => {
    if (window.location.pathname !== currentPage) {
      send("time_on_page", Date.now() - startTime, { page: currentPage });
      currentPage = window.location.pathname;
      startTime = Date.now();
      send("page_view", 1, { page: currentPage });
    }
  }, 1000);
}

// --- À appeler UNE SEULE FOIS dans main.tsx ---
export function initAllMetrics() {
  initWebVitals();
  initApiMetrics();
  initErrorMetrics();
  initUsageMetrics();
}
