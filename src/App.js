import React, { useState } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import withRoot from './withRoot';
import { onMessageListener } from './fireBase/FireBaseConfig';
// import { handleNotifications } from './features/header/config/HeaderSlice';
// import { useEffect } from 'react';
// import { useDispatch } from 'react-redux';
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

const App = () => {
  // State for on app notification.
  const [notificationState, setNotificationState] = useState({
    open: false,
    message: '',
  });

  const { open, message } = notificationState;

  // useEffect(() => {
  //   onMessageListener()
  //     .then((payload) => {
  //       if (payload?.notification) {
  //         console.log('ASf');
  //         dispatch(handleNotifications());
  //       }
  //     })
  //     .catch((err) => console.log('failed: ', err));
  // }, [onMessageListener]);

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

  /**
   * Method that listens to firebase FCM notification.
   * Messages that are sent when the app is in use
   * trigger this method.
   */
  onMessageListener()
    .then((payload) => {
      console.log(payload);
      setNotificationState({
        open: true,
        message: `🗓 ${payload.data.body}`,
      });
    })
    .catch((err) => {
      console.log(`An error occured when showing notif ${err}`);
    });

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
