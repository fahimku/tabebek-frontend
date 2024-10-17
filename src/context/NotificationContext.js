import React, { createContext, useContext, useState, useEffect } from 'react';
import { onMessageListener } from 'src/fireBase/FireBaseConfig';

const NotificationContext = createContext();

const notificationHandlers = {
  //   Appointment: {
  //     appt: (notification) => fetchDataForType1(notification),
  //     anotherPage: (notification) => fetchDataForType1ForAnotherPage(notification),
  //   },
  //   Invoice: {
  //     specificPage: (notification) => fetchDataForType2(notification),
  //   },
};

const NotificationProvider = ({ children }) => {
  const [currentPage, setCurrentPage] = useState('');

  const handleNotification = (notification) => {
    try {
      const { type } = notification?.data?.type;
      const currentPage = 'appointment'; //getCurrentPage();
      const handler = notificationHandlers[type]?.[currentPage];

      if (handler) {
        handler(notification);
      } else {
        console.warn('No handler found for:', type, 'on page:', currentPage);
      }
    } catch (error) {
      console.error('Error handling notification:', error);
    }
  };

  useEffect(() => {
    // Listen for notifications (Firebase setup)

    // onMessageListener()
    //   .then((payload) => {
    //     console.log(payload);
    //     if (payload?.notification) {
    //       handleNotification(payload?.notification);
    //     }
    //   })
    //   .catch((err) => console.log('failed: ', err));
  }, []);

  return <NotificationContext.Provider value={{ setCurrentPage }}>{children}</NotificationContext.Provider>;
};

export { NotificationContext, NotificationProvider };
