/* TIG Console - offline service worker.
   Raise VERSION every time you upload a new app.html or index.html.

   The Machinist's Bench lives on the same address (prbrutz.github.io), so a browser keeps
   both apps' saved copies in one shared drawer. This file must only ever delete names that
   start with PREFIX, or it wipes the other app's offline copy. */
"use strict";

var PREFIX  = "tig-console-";
var VERSION = "v2.5";
var CORE    = PREFIX + VERSION + "-core";
var FONTS   = PREFIX + "fonts-1";          // kept from one version to the next
var SLOW    = 3000;                        // ms to wait on a weak signal before opening the saved copy

var APP   = "./app.html";
var PAGES = [APP, "./index.html", "./", "./manifest.json"];
var FONT_CSS = "https://fonts.googleapis.com/css2?family=Anton&family=Saira:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap";

function noop() {}
function wait(ms) { return new Promise(function (done) { setTimeout(done, ms); }); }
// Only a real, successful page may replace a saved one. Outage and error pages never do.
function good(res) { return !!res && res.ok && res.type === "basic"; }
function saved(key) { return caches.open(CORE).then(function (c) { return c.match(key); }); }
function keep(key, res) { return caches.open(CORE).then(function (c) { return c.put(key, res); }).catch(noop); }

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CORE).then(function (c) {
      // app.html must save. If it can't, this install fails and the old version keeps working.
      return c.add(new Request(APP, { cache: "reload" })).then(function () {
        return Promise.all(PAGES.slice(1).map(function (u) {
          return c.add(new Request(u, { cache: "reload" })).catch(noop);
        }));
      });
    }).then(function () {
      // Fonts are nice to have, so they never hold up the install for long.
      return Promise.race([saveFonts().catch(noop), wait(8000)]);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.filter(function (n) {
        return n.indexOf(PREFIX) === 0 && n !== CORE && n !== FONTS;   // our own old copies only
      }).map(function (n) { return caches.delete(n); }));
    }).then(function () { return self.clients.claim(); })
  );
});

// Save the font list and the Latin font files, so the very first offline open looks right.
function saveFonts() {
  return caches.open(FONTS).then(function (c) {
    return fetch(FONT_CSS).then(function (res) {
      if (!res.ok) throw new Error("fonts");
      return c.put(FONT_CSS, res.clone()).then(function () { return res.text(); });
    }).then(function (css) {
      var urls = {};
      css.split("@font-face").forEach(function (block) {
        var m = block.match(/url\((https:[^)]+)\)/);
        if (m && (block.indexOf("unicode-range") < 0 || block.indexOf("U+0000-00FF") >= 0)) urls[m[1]] = 1;
      });
      return Promise.all(Object.keys(urls).map(function (u) {
        return c.match(u).then(function (hit) { return hit || c.add(u); }).catch(noop);
      }));
    });
  });
}

// Put back anything missing (the browser, or the other app, may have cleared it).
function refill() {
  return caches.open(CORE).then(function (c) {
    return Promise.all(PAGES.map(function (u) {
      return c.match(u).then(function (hit) { return hit || c.add(u); }).catch(noop);
    }));
  }).catch(noop);
}

// Pages: newest copy if the network answers in time, otherwise the saved one.
function page(e, req, url) {
  var key = url.origin + url.pathname;     // ignore ?tags, so shared links use one saved copy
  var net = fetch(req);
  var store = net.then(function (res) { if (good(res)) return keep(key, res.clone()); });
  e.waitUntil(store.then(refill, noop));
  return Promise.race([net.catch(noop), wait(SLOW)]).then(function (res) {
    if (res && (good(res) || res.type === "opaqueredirect")) return res;
    return saved(key).then(function (hit) {
      if (hit) return hit;
      if (res) return res;                 // the site answered with an error and nothing is saved here
      return net.catch(function () {
        return saved(APP).then(function (app) { return app || Response.error(); });
      });
    });
  });
}

function font(req) {
  return caches.open(FONTS).then(function (c) {
    return c.match(req, { ignoreVary: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res.ok || res.type === "opaque") c.put(req, res.clone()).catch(noop);
        return res;
      });
    });
  });
}

function asset(e, req) {
  var net = fetch(req);
  e.waitUntil(net.then(function (res) { if (good(res)) return keep(req, res.clone()); }).catch(noop));
  return saved(req).then(function (hit) { return hit || net; });
}

self.addEventListener("fetch", function (e) {
  var req = e.request, url;
  if (req.method !== "GET") return;
  try { url = new URL(req.url); } catch (err) { return; }
  if (req.mode === "navigate") e.respondWith(page(e, req, url));
  else if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") e.respondWith(font(req));
  else if (url.origin === self.location.origin) e.respondWith(asset(e, req));
});
