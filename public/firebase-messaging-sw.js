// // Scripts for firebase and firebase messaging
// importScripts('https://www.gstatic.com/firebasejs/8.2.0/firebase-app.js');
// importScripts('https://www.gstatic.com/firebasejs/8.2.0/firebase-messaging.js');

// // Initialize the Firebase app in the service worker by passing the generated config

// var firebaseConfig = {
//   apiKey: 'AIzaSyDy38t4lTKjnU06UHuufumK5C2QgswEJO4',
//   authDomain: 'eradah-12f5f.firebaseapp.com',
//   databaseURL: 'https://eradah-12f5f-default-rtdb.firebaseio.com',
//   projectId: 'eradah-12f5f',
//   storageBucket: 'eradah-12f5f.appspot.com',
//   messagingSenderId: 924062365466,
//   appId: '1:924062365466:web:c0a5da916daef0c6789ea3',
//   measurementId: 'G-Q2RCMCD34T',
// };

// firebase.initializeApp(firebaseConfig);

// // Retrieve firebase messaging
// const messaging = firebase.messaging();

// // Handle incoming messages while the app is not in focus (i.e in the background, hidden behind other tabs, or completely closed).

// messaging.onBackgroundMessage(function (payload) {
//   console.log('Received background message ', payload);

//   const notificationTitle = payload.data.title;
//   const notificationOptions = {
//     body: payload.data.body,
//     icon: './images/icons/Logo.png',
//     vibrate: [200, 100, 200, 100, 200, 100, 200],
//     tag: '',
//     data: {
//       url: 'https://web.dev/push-notifications-overview/',
//     },
//   };

//   return self.registration.showNotification(notificationTitle, notificationOptions);
// });

// // Code for adding event on click of notification
// self.addEventListener('notificationclick', (event) => {
//   console.log('SAdfsdaf');
//   // Hide the notification
//   event.notification.close();

//   clients.openWindow('/dashboard');
// });

// // messaging.onBackgroundMessage(function (payload) {
// //   console.log('Received background message ', payload);
// // dispatch(handleFireBaseData(payload))
// // self.registration.showNotification(notificationTitle, notificationOptions);
// // });
//  my code goes from here --------------------
importScripts('https://www.gstatic.com/firebasejs/8.2.0/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.2.0/firebase-messaging.js');

var firebaseConfig = {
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

firebase.messaging.onBackgroundMessage(function (payload) {
  console.log('Received background message ', payload);

  // const notificationTitle = payload.data.title;
  // const notificationOptions = {
  //   body: payload.data.body,
  //   icon: './images/icons/Logo.png',
  //   vibrate: [200, 100, 200, 100, 200, 100, 200],
  //   tag: '',
  //   data: { 
  //     url: 'https://web.dev/push-notifications-overview/',
  //   },
  // };

  // return self.registration.showNotification(notificationTitle, notificationOptions);
});

const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
