import React, { useEffect, useRef, useState } from 'react';
import NotifyCard from './NotifyCard';
import { UserNotificationList } from 'src/features/header/config/HeaderApi';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import Loading from 'src/components/Loading';

const AllNotifications = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { notificationList, notificationCount } = useSelector((state) => state.HeaderSlice);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (userData?.id) {
      setLoading(true);
      dispatch(UserNotificationList(userData?.id)).then(() => {
        setLoading(false);
      });
    }
  }, []);
  return (
    <>
      {loading ? (
        <Loading text="Loading" />
      ) : (
        notificationList?.length > 0 &&
        notificationList?.map((item) => {
          return <NotifyCard item={item} />;
        })
      )}
    </>
  );
};

export default AllNotifications;
