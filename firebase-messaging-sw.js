/* Service Worker สำหรับรับ Push (FCM) — วางไว้โฟลเดอร์เดียวกับ index.html บน GitHub Pages (ชื่อไฟล์ต้องตรงตามนี้)
   ค่า firebaseConfig ต้องเหมือนกับใน index.html */
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyC8tDkDXJUHNXD1mciHJXGPLA7aT1315TQ',
  authDomain: 'amirials.firebaseapp.com',
  projectId: 'amirials',
  messagingSenderId: '271849780488',
  appId: '1:271849780488:web:ecda5e9ac391925f1de8bd'
});

// ข้อความที่ส่งมาแบบ notification จะถูกแสดงโดยระบบอัตโนมัติ และเมื่อกดจะเปิดลิงก์ที่ GAS กำหนด (fcm_options.link)
firebase.messaging();

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
