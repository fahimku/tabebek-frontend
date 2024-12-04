import React, { useEffect, useState } from 'react'
import Loading from 'src/components/Loading';
import NotifyCard from './NotifyCard';
import { useDispatch } from 'react-redux';
import { GetAllNotification } from '../config/NotificationsApi';
import { useSelector } from 'react-redux';
import { Typography } from '@mui/material';
import { getToday } from 'src/constants/helper';

const NewNotifications = () => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch()
  const { notifications } = useSelector(state => state.NotificationSlice);
  const newNotificationSettings = {
    'read_status': "",
    'start_point': 0,
    'limit': 20,
    'start_date': getToday(),
    'end_date': getToday()
  }
  useEffect(() => {
    setLoading(true);
    dispatch(GetAllNotification(newNotificationSettings)).then(() => {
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
            No New Notifications
          </Typography>
      )}
    </>
  )
}

export default NewNotifications