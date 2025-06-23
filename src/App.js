import React, { useRef, useState } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import withRoot from './withRoot';
import { messaging, onMessageListener } from './fireBase/FireBaseConfig';
// import { handleNotifications } from './features/header/config/HeaderSlice';
import { useEffect } from 'react';
// import useTabActive from './hooks/useTabActive';
// import { useEffect } from 'react';
import MainRoutes from './routes/MainRoutes';
// import AddUpdateAppt from './features/schedules/add-update-appt';
// import { useSelector } from 'react-redux';
import ThemeConfig from './theme';
import ThemePrimaryColor from './components/ThemePrimaryColor';
import ThemeLocalization from './components/ThemeLocalization';
import RtlLayout from './components/RtlLayout';
import Settings from './components/settings';
import ScrollToTop from './components/ScrollToTop';
import { useDispatch } from 'react-redux';
import { handleFireBaseDeviceKey } from './features/authentication/config/AuthSlice';
import { getToken } from 'firebase/messaging';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import UserChangePasswordModal from './features/authentication/UserChangePasswordModal';
import { setOnPasswordExpiry } from 'src/config/AsyncAxiosInstance';
import { useLocation } from 'react-router-dom';

// ------------------------------------------------------
const vapidKey = 'BP47LMPW1EgKk8dZhDPPlS4ij7GUO7cCjBjrPjLvEAaEXku7Av9JWhhBu38r2OF83hNVVGIC-SACgatu6qTHl98';

const App = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  const fetchRef = useRef(false);
  const [showPasswordDialog, setShowPasswordDialog] = useState(false);

  // State for on app notification.
  const [notificationState, setNotificationState] = useState({
    open: false,
    message: '',
  });

  const { open, message } = notificationState;

  // Register the service worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker
      .register('/firebase-messaging-sw.js')
      .then((registration) => {
        console.log('Service Worker registered with scope:', registration.scope);
      })
      .catch((err) => {
        console.error('Service Worker registration failed:', err);
      });
  }

  async function requestPermission() {
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      const token = await getToken(messaging, {
        vapidKey: vapidKey,
      });
      dispatch(handleFireBaseDeviceKey(token));
    }
    // else if (permission === 'denied') {
    //   alert('You denied for the notification');
    // }
  }
  
  useEffect(() => {
    setOnPasswordExpiry(() => {
      setShowPasswordDialog(true);
    });
  }, []);

  // useEffect(() => {
  //   onMessageListener()
  //     .then((payload) => {
  //       console.log(payload);
  //       setNotificationState({
  //         open: true,
  //         message: `🗓 ${payload.data.body}`,
  //       });
  //     })
  //     .catch((err) => {
  //       console.log(`An error occured when showing notif ${err}`);
  //     });
  // }, [onMessageListener]);

  useEffect(() => {
    requestPermission();
    if (fetchRef.current) return;
    fetchRef.current = true;
    // Req user for notification permission
  }, []);

  // useEffect(async () => {
  //   onMessageListener()
  //     .then((payload) => {
  //       if (payload?.notification) {
  //         console.log('ASf');
  //         dispatch(handleNotifications());
  //       }
  //     })
  //     .catch((err) => console.log('failed: ', err));
  // }, []);

  const handleNotificationClick = () => {
    setNotificationState({
      ...notificationState,
      open: false,
    });
  };

  const handleNotificationClose = () => {
    setNotificationState({
      ...notificationState,
      open: false,
    });
  };

  return (
    <>
      <ThemeConfig>
        <ThemePrimaryColor>
          <ThemeLocalization>
            <RtlLayout>
              <ScrollToTop />
              <Settings />
              <DndProvider backend={HTML5Backend}>
                <MainRoutes />
                {showPasswordDialog && location.pathname !== '/' && (
                  <UserChangePasswordModal open={showPasswordDialog} />
                )}
              </DndProvider>
            </RtlLayout>
          </ThemeLocalization>
        </ThemePrimaryColor>
      </ThemeConfig>
    </>
  );
};

export default withRoot(App);

// const handleTabClosing = () => {
//   alert("removePlayerFromGame");
// };

// const alertUser = (event) => {
//   event.preventDefault();
//   event.returnValue = "good bye.";
// };
// useEffect(() => {
//   window.addEventListener("beforeunload", alertUser);
//   window.addEventListener("unload", handleTabClosing);
//   return () => {
//     window.removeEventListener("beforeunload", alertUser);
//     window.removeEventListener("unload", handleTabClosing);
//   };
// });
// useEffect(() => {
//   const unloadCallback = (event) => {
//     event.preventDefault();
//     sessionStorage.clear();
//     event.returnValue = "changes made save maybe";
//     return "";
//   };

//   window.addEventListener("beforeunload", unloadCallback);
//   return () => window.removeEventListener("beforeunload", unloadCallback);
// }, []);

// const CheckEvent = () => {
//   window.addEventListener('beforeunload', function (e) {
//     var myPageIsDirty = true; //you implement this logic...
//     if (myPageIsDirty) {
//       // this.alert('ASDfsa');
//       //following two lines will cause the browser to ask the user if they
//       //want to leave. The text of this dialog is controlled by the browser.
//       e.preventDefault(); //per the standard
//       e.returnValue = ''; //required for Chrome
//     }
//     //else: user is allowed to leave without a warning dialog
//   });
// };
// const { visibilityState, time } = useTabActive();

// useEffect(() => {
//   const update = () => {
//     console.log({ visibilityState, time });
//   };
//   var intervalId;
//   update();
//   if (!visibilityState) {
//     intervalId = setInterval(update, 1000);
//   }
//   return () => {
//     clearInterval(intervalId);
//   };
// }, [visibilityState]);
