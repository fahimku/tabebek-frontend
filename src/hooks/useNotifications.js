import { useContext } from 'react';
import { NotificationContext } from 'src/context/NotificationContext';

const useNotifications = () => {
  return useContext(NotificationContext);
};

export default useNotifications;
