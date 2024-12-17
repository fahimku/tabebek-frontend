import React, { useEffect, useState } from 'react'
import Loading from 'src/components/Loading';
import NotifyCard from './NotifyCard';
import { useDispatch } from 'react-redux';
import { GetUnreadNotifications } from '../config/NotificationsApi';
import { useSelector } from 'react-redux';
import { Box, Typography } from '@mui/material';
import NoNotification from './NoNotification';
import { clearNotifications } from '../config/NotificationsSlice';

const UnreadNotifications = () => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch()
  const { unreadNotifications } = useSelector(state => state.NotificationSlice);
  const unreadNotificationSettings = {
    'read_status': "UnRead",
    'start_point': 0,
    'limit': 20,
    'start_date': null,
    'end_date': null
  }
  useEffect(() => {
    dispatch(clearNotifications())
    setLoading(true);
    dispatch(GetUnreadNotifications(unreadNotificationSettings)).then(() => {
      setLoading(false);
    })
  }, [])
  return (
    <>
      {loading ? (
        <Loading text="Loading" />
      ) : (
        <Box sx={{ position: "relative", width: "100%", height: "100%" }}>
          {unreadNotifications?.length > 0 ?
            unreadNotifications?.map((item) => {
              return <NotifyCard item={item} />;
            }) : <NoNotification />}
        </Box>
      )}
    </>
  )
}

export default UnreadNotifications