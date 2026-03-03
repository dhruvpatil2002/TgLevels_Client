// public/firebase-messaging-sw.js - PROVEN WORKING VERSION
try {
  importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js');
  importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-messaging-compat.js');
  
  const firebaseConfig = {
    apiKey: "AIzaSyDyevXSUfvcYA7mW5sJjndYGfLhX8yLMxs",
    authDomain: "rapanel-c096e.firebaseapp.com",
    projectId: "rapanel-c096e",
    storageBucket: "rapanel-c096e.firebasestorage.app",
    messagingSenderId: "763046434608",
    appId: "1:763046434608:web:148887a039b7b933879af5"
  };

  firebase.initializeApp(firebaseConfig);
  const messaging = firebase.messaging();

  messaging.onBackgroundMessage(function(payload) {
    console.log('[SW] Background message:', payload);
    
    const title = payload.notification?.title || 'Notification';
    const options = {
      body: payload.notification?.body || 'You have a new message',
      icon: '/favicon.ico',
      badge: '/favicon.ico'
    };
    
    self.registration.showNotification(title, options);
  });
  
  console.log('[SW] Service worker loaded successfully');
} catch (error) {
  console.error('[SW] Service worker error:', error);
}
