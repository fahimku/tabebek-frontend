import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';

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
const vapidKey = 'BP47LMPW1EgKk8dZhDPPlS4ij7GUO7cCjBjrPjLvEAaEXku7Av9JWhhBu38r2OF83hNVVGIC-SACgatu6qTHl98';

export const firebaseApp = initializeApp(firebaseConfig);
export const messaging = getMessaging(firebaseApp);

/**
 * The onMessage function from the Firebase Messaging API
 * is used to listen for incoming messages.
 */
export const onMessageListener = () =>
  new Promise((resolve) => {
    onMessage(messaging, (payload) => {
      console.log(payload);
      resolve(payload);
    });
  });

export const requestFCMToken = async () => {
  const permission = await Notification.requestPermission();
  if (permission === 'granted') {
    // Generate Token
    const token = await getToken(messaging, {
      vapidKey: vapidKey,
    });
    // console.log('Token Gen', token);
    // Send this token  to server ( db)
  } else if (permission === 'denied') {
    alert('You denied for the notification');
  }
};
