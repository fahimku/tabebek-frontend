import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';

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

initializeApp(firebaseConfig);

const messaging = getMessaging();

export const requestForToken = async () => {
  try {
    const currentToken = await getToken(messaging, {
      vapidKey: 'BDlf79blQX5ZVkQDQQFLmA02RPGuTMMWo-BV0X9O3MINW8aPa-SnzYhCEnCCilPjtzwAUl7V5V9BgO4zP1YoWwU',
    });
    if (currentToken) {
      // console.log('current token for client: ', currentToken);
    } else {
      // Show permission request UI
      // console.log('No registration token available. Request permission to generate one.');
    }
  } catch (err) {
    // console.log('An error occurred while retrieving token. ', err);
  }
};

export const onMessageListener = () =>
  new Promise((resolve) => {
    onMessage(messaging, (payload) => {
      resolve(payload);
    });
  });
