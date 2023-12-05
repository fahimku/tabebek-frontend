// This a service worker file for receiving push notifitications.
// See `Access registration token section` @ https://firebase.google.com/docs/cloud-messaging/js/client#retrieve-the-current-registration-token

// Scripts for firebase and firebase messaging
importScripts('https://www.gstatic.com/firebasejs/8.2.0/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.2.0/firebase-messaging.js');

// import { useDispatch } from 'react-redux';
// import { handleFireBaseData } from '../src/features/authentication/config/AuthSlice';

// Initialize the Firebase app in the service worker by passing the generated config

var firebaseConfig = {
  apiKey: 'AIzaSyDy38t4lTKjnU06UHuufumK5C2QgswEJO4',
  authDomain: 'eradah-12f5f.firebaseapp.com',
  databaseURL: 'https://eradah-12f5f-default-rtdb.firebaseio.com',
  projectId: 'eradah-12f5f',
  storageBucket: 'eradah-12f5f.appspot.com',
  messagingSenderId: '924062365466',
  appId: '1:924062365466:web:c0a5da916daef0c6789ea3',
  measurementId: 'G-Q2RCMCD34T',
};

firebase.initializeApp(firebaseConfig);

// Retrieve firebase messaging
const messaging = firebase.messaging();

// const dispatch = useDispatch();

// Handle incoming messages while the app is not in focus (i.e in the background, hidden behind other tabs, or completely closed).
messaging.onBackgroundMessage(function (payload) {
  console.log('Received background message ', payload);
  // dispatch(handleFireBaseData(payload))
  // self.registration.showNotification(notificationTitle, notificationOptions);
});
