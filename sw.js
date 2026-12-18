// 설치용 최소 서비스 워커. 자료는 저장하지 않고 항상 인터넷에서 새로 받는다.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) { e.respondWith(fetch(e.request)); });
