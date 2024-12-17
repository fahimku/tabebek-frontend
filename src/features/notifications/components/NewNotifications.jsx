import React, { useEffect, useState } from 'react'
import Loading from 'src/components/Loading';
import NotifyCard from './NotifyCard';
import { useDispatch } from 'react-redux';
import { GetNewNotifications } from '../config/NotificationsApi';
import { useSelector } from 'react-redux';
import { Box, Typography } from '@mui/material';
import { fDate } from 'src/utils/formatTime';
import NoNotification from './NoNotification';
import { clearNotifications } from '../config/NotificationsSlice';

const NewNotifications = () => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch()
  const { newNotifications } = useSelector(state => state.NotificationSlice);
  const today = new Date();
  const newNotificationSettings = {
    'read_status': "",
    'start_point': 0,
    'limit': 20,
    'start_date': fDate(today),
    'end_date': fDate(today)
  }



  useEffect(() => {
    dispatch(clearNotifications())
    setLoading(true);
    dispatch(GetNewNotifications(newNotificationSettings)).then(() => {
      setLoading(false);
    })
  }, [])
  return (
    <>
      {loading ? (
        <Loading text="Loading" />
      ) : (
        <Box sx={{ position: "relative", width: "100%", height: "100%" }}>
          {newNotifications?.length > 0 ?
            newNotifications?.map((item) => {
              return <NotifyCard item={item} />;
            }) : <NoNotification />}
        </Box>
      )}
    </>
  )
}

export default NewNotifications