import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';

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

// {
//   "client_id": "741722762211-iiuscshr888oujmm16v5l80vois687nr.apps.googleusercontent.com",
//   "project_id": "tabebek-81c28",
//   "auth_uri": "https://accounts.google.com/o/oauth2/auth",
//   "token_uri": "https://oauth2.googleapis.com/token",
//   "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
//   "client_secret": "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"
// }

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
    // vapidKey: 'BDlf79blQX5ZVkQDQQFLmA02RPGuTMMWo-BV0X9O3MINW8aPa-SnzYhCEnCCilPjtzwAUl7V5V9BgO4zP1YoWwU',
    vapidKey:
      'AAAArLIfK-M:APA91bHnH7uoIG-fmdZe9eN91rABESZykHeCQaeDy6uSFvekpTD2dQF7Y6Fp1Wk26-Wg5u-MMiFDiyMegd86O0NJ7ofyZ5YZNuM6YMwRBNfZBiY09SNniLzPb3KZikW83pv66eD8j74t',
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
const vapidKey = 'BP47LMPW1EgKk8dZhDPPlS4ij7GUO7cCjBjrPjLvEAaEXku7Av9JWhhBu38r2OF83hNVVGIC-SACgatu6qTHl98';

export const requestFCMToken = async () => {
  return Notification.requestPermission()
    .then((permission) => {
      if (permission === 'granted') {
        return getToken(messaging, { vapidKey });
      }
    })
    .catch((err) => {
      console.error('Error getting from FCM token');
      throw err;
    });
};
