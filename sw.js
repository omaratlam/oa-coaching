// Minimal Service Worker for OA Coaching PWA (100% Free Forever)
self.addEventListener('install', function(e) {
  self.skipWaiting();
});
self.addEventListener('activate', function(e) {
  e.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', function(e) {
  // Network-first pass-through so Apps Script & GitHub shell stay always fresh
});
