import React, { useEffect, useState } from 'react'
import Loading from 'src/components/Loading';
import NotifyCard from './NotifyCard';
import { useDispatch } from 'react-redux';
import { GetAllNotification } from '../config/NotificationsApi';
import { useSelector } from 'react-redux';
import { Typography } from '@mui/material';

const UnreadNotifications = () => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch()
  const { notifications } = useSelector(state => state.NotificationSlice);
  const unreadNotificationSettings = {
    'read_status': "UnRead",
    'start_point': 0,
    'limit': 20,
    'start_date': null,
    'end_date': null
  }
  useEffect(() => {
    setLoading(true);
    dispatch(GetAllNotification(unreadNotificationSettings)).then(() => {
      setLoading(false);
    })
  }, [])
  return (
    <>
      {loading ? (
        <Loading text="Loading" />
      ) : (
        notifications?.length > 0 ?
          notifications?.map((item) => {
            return <NotifyCard item={item} />;
          }) : <Typography variant='h4' color={"primary"} >
            All Notifications are read
          </Typography>
      )}
    </>
  )
}

export default UnreadNotifications