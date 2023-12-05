import React from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import MainRoutes from './routes/MainRoutes';
import withRoot from './withRoot';
import { onMessageListener } from './fireBase/FireBaseConfig';
import { handleNotifications } from './features/header/config/HeaderSlice';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
// import useTabActive from './hooks/useTabActive';
// import { useEffect } from 'react';

const App = () => {
  const dispatch = useDispatch();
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

  useEffect(() => {
    onMessageListener()
      .then((payload) => {
        if (payload?.notification) {
          console.log('ASf');
          dispatch(handleNotifications());
        }
      })
      .catch((err) => console.log('failed: ', err));
  }, [onMessageListener]);

  return (
    <>
      <DndProvider backend={HTML5Backend}>
        <MainRoutes />
      </DndProvider>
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
