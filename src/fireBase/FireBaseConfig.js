import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';

var firebaseConfig = {
  apiKey: 'AIzaSyDy38t4lTKjnU06UHuufumK5C2QgswEJO4',
  authDomain: 'eradah-12f5f.firebaseapp.com',
  databaseURL: 'https://eradah-12f5f-default-rtdb.firebaseio.com',
  projectId: 'eradah-12f5f',
  storageBucket: 'eradah-12f5f.appspot.com',
  messagingSenderId: 924062365466,
  appId: '1:924062365466:web:c0a5da916daef0c6789ea3',
  measurementId: 'G-Q2RCMCD34T',
};

/**
 * This function requests permission for notifications from Firebase messaging API.
 * It returns a Promise that resolves with the Firebase notification
 * token if permission is granted,
 * or rejects with an error if the request fails or is denied.
 */
export const requestFirebaseNotificationPermission = () =>
  new Promise((resolve, reject) => {
    messaging
      .requestPermission()
      .then(() => messaging.getToken())
      .then((firebaseToken) => {
        resolve(firebaseToken);
      })
      .catch((err) => {
        reject(err);
      });
  });

/**
 * This function returns a subscription token from Firebase which
 * is used to identify a unique system.
 *
 * If the token is successfully retrieved, it will be logged and returned.
 * If not, the function will request notification permission
 * and log the result of the request.
 */
export const getTokenFromFirebase = () => {
  return getToken(messaging, {
    vapidKey: 'BDlf79blQX5ZVkQDQQFLmA02RPGuTMMWo-BV0X9O3MINW8aPa-SnzYhCEnCCilPjtzwAUl7V5V9BgO4zP1YoWwU',
  })
    .then((currentToken) => {
      if (currentToken) {
        console.log('current token for client: ', currentToken);
        return currentToken;
      } else {
        console.log('No registration token available. Request permission to generate one.');
        Notification.requestPermission().then((permission) => {
          console.log('Access for notification is ', permission);
        });
      }
    })
    .catch((err) => {
      console.log('An error occurred while retrieving token. ', err);
    });
};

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

const firebaseApp = initializeApp(firebaseConfig);
const messaging = getMessaging(firebaseApp);
