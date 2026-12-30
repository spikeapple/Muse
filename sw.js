"use strict";
const CACHE = "daily-word-v2";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon.svg", "words.json"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  // version.json 永遠連網檢查，不吃快取
  if (url.pathname.endsWith("version.json")) return;
  // words.json：網路優先，失敗用快取（離線可用）
  if (url.pathname.endsWith("words.json")) {
    e.respondWith(fetch(e.request).then(r => {
      if (r.ok) { const c = r.clone(); caches.open(CACHE).then(cache => cache.put(e.request, c)); }
      return r;
    }).catch(() => caches.match(e.request)));
    return;
  }
  // App 本體：快取優先，背景更新
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(hit => {
    const net = fetch(e.request).then(r => {
      if (r.ok) { const c = r.clone(); caches.open(CACHE).then(cache => cache.put(e.request, c)); }
      return r;
    }).catch(() => hit);
    return hit || net;
  }));
});
