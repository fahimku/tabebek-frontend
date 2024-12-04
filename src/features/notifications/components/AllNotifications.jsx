import React, { useEffect, useRef, useState } from 'react';
import NotifyCard from './NotifyCard';
import { useSelector, useDispatch } from 'react-redux';
import Loading from 'src/components/Loading';
import { GetAllNotification } from '../config/NotificationsApi';
import { Box, CircularProgress, Typography } from '@mui/material';
import { clearNotifications } from '../config/NotificationsSlice';

const AllNotifications = () => {
  const dispatch = useDispatch();
  const { notifications, notificationsCount } = useSelector((state) => state.NotificationSlice);
  const [loading, setLoading] = useState(false);
  const loadingRef = useRef(false);
  const [hasMore, setHasMore] = useState(true);
  const observerRef = useRef(null);
  const [notificationSettings, setNotificationSettings] = useState({
    read_status: '',
    start_point: 0,
    limit: 56,
    start_date: null,
    end_date: null,
  });

  const loadNotifications = async () => {
    if (loadingRef.current || !hasMore) return;

    loadingRef.current = true;
    setLoading(true);

    try {
      const result = await dispatch(GetAllNotification(notificationSettings)).unwrap();
      const currentDataLength = result?.data?.data?.length || 0;

      // Check if we have more data to load
      if (result?.data?.total_rows) {
        const totalRows = result.data.total_rows;
        const currentTotal = notificationSettings.start_point + currentDataLength;

        if (currentTotal >= totalRows) {
          setHasMore(false);
        }
      } else if (!currentDataLength) {
        setHasMore(false);
      }

      // Update startPoint for next batch
      if (currentDataLength > 0) {
        setNotificationSettings(prevSettings => ({
          ...prevSettings,
          start_point: prevSettings.start_point + currentDataLength
        }));
      }

    } catch (error) {
      console.error('Error loading notifications:', error);
      setHasMore(false);
    } finally {
      setLoading(false);
      loadingRef.current = false;
    }
  };

  // Initial load
  useEffect(() => {
    dispatch(clearNotifications());
    setNotificationSettings(prevSettings => ({
      ...prevSettings,
      start_point: 0
    }));
    setHasMore(true);
    loadNotifications();

    return () => {
      dispatch(clearNotifications());
    };
  }, []);

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const firstEntry = entries[0];
        if (firstEntry.isIntersecting && hasMore && !loadingRef.current) {
          loadNotifications();
        }
      },
      {
        root: null,
        rootMargin: '50px',
        threshold: 0.1,
      }
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => {
      if (observerRef.current) {
        observer.unobserve(observerRef.current);
      }
    };
  }, [hasMore, notifications.length]);

  if (!notifications.length && loading) {
    return <Loading text="Loading Notifications..." />;
  }

  return (
    <Box sx={{ minHeight: '200px', pb: 4 }}>
      {notifications?.length > 0 ? (
        <>
          {notifications.map((item, index) => (
            <NotifyCard key={item.id || `notification-${index}`} item={item} />
          ))}

          <Box
            ref={observerRef}
            sx={{
              display: 'flex',
              justifyContent: 'center',
              py: 2,
              width: '100%',
              minHeight: '50px',
              visibility: hasMore ? 'visible' : 'hidden'
            }}
          >
            {loading && <CircularProgress size={24} />}
          </Box>
        </>
      ) : (
        <Typography variant="h4" color="primary">
          No notifications yet.
        </Typography>
      )}
    </Box>
  );
};

export default AllNotifications;
