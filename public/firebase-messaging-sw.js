// Scripts for firebase and firebase messaging
importScripts('https://www.gstatic.com/firebasejs/8.10.0/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.10.0/firebase-messaging.js');

// // Initialize the Firebase app in the service worker by passing the generated config

const firebaseConfig = {
  apiKey: 'AIzaSyABs3k7qgrjejLQArQ97oBHG_fBt3zL1ag',
  authDomain: 'tabebek-81c28.firebaseapp.com',
  databaseURL: 'https://tabebek-81c28-default-rtdb.firebaseio.com',
  projectId: 'tabebek-81c28',
  storageBucket: 'tabebek-81c28.appspot.com',
  messagingSenderId: '741722762211',
  appId: '1:741722762211:web:5122e10562b98936220ed6',
  measurementId: 'G-27NDB0GST7',
};

firebase.initializeApp(firebaseConfig);

// // Retrieve firebase messaging
const messaging = firebase.messaging();

// // Handle incoming messages while the app is not in focus (i.e in the background, hidden behind other tabs, or completely closed).

messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: payload.notification.image,
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});

// Code for adding event on click of notification
self.addEventListener('notificationclick', (event) => {
  console.log('SAdfsdaf');
  // Hide the notification
  event.notification.close();

  clients.openWindow('/dashboard');
});
