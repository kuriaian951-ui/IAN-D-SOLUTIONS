/* App install + offline support.
   Registers the service worker, shows an "Install app" bar when the phone allows it,
   and tells the visitor when they are offline. */
(function () {
  "use strict";

  const $ = (s) => document.querySelector(s);
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode: ignore */ } }
  };

  /* ---------- Offline copy ---------- */
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }

  /* ---------- Install bar ---------- */
  const bar = $("#installBar");
  const text = $("#installText");
  const btn = $("#installBtn");
  const close = $("#installClose");
  const standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const HIDE_DAYS = 14;
  let deferred = null;

  const dismissedRecently = () => {
    const t = Number(store.get("installDismissed") || 0);
    return t && Date.now() - t < HIDE_DAYS * 864e5;
  };
  const show = () => { if (bar && !standalone && !dismissedRecently()) bar.hidden = false; };
  const hide = () => { if (bar) bar.hidden = true; };

  if (bar && !standalone) {
    // Android, Chrome and most other browsers
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferred = e;
      text.textContent = "Install this app on your phone. It opens fast and works offline.";
      btn.hidden = false;
      setTimeout(show, 2500);
    });

    // iPhone and iPad (Safari has no install button, so explain the steps)
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    if (ios) {
      text.textContent = "To install: tap the Share button, then “Add to Home Screen”.";
      btn.hidden = true;
      setTimeout(show, 2500);
    }

    btn.addEventListener("click", async () => {
      if (!deferred) return;
      deferred.prompt();
      await deferred.userChoice.catch(() => {});
      deferred = null;
      hide();
    });
    close.addEventListener("click", () => { store.set("installDismissed", String(Date.now())); hide(); });
    window.addEventListener("appinstalled", hide);
  }

  /* ---------- Offline notice ---------- */
  const note = $("#offlineNote");
  function updateOnline() {
    if (!note) return;
    note.hidden = navigator.onLine;
  }
  window.addEventListener("online", updateOnline);
  window.addEventListener("offline", updateOnline);
  updateOnline();
})();
