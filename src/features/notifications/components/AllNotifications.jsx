import React, { useEffect, useRef, useState } from 'react';
import NotifyCard from './NotifyCard';
import { useSelector, useDispatch } from 'react-redux';
import Loading from 'src/components/Loading';
import { GetAllNotification } from '../config/NotificationsApi';
import { Box, CircularProgress, Typography } from '@mui/material';
import { clearNotifications } from '../config/NotificationsSlice';
import NoNotification from './NoNotification';

const AllNotifications = () => {
  const dispatch = useDispatch();
  const { allNotifications, allNotificationsCount } = useSelector((state) => state.NotificationSlice);
  const [loading, setLoading] = useState(false);
  const [startPoint, setStartPoint] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const observerRef = useRef(null);
  const isInitialLoad = useRef(true);
  const LIMIT = 20;

  const loadNotifications = async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    try {
      console.log('Loading notifications with start point:', startPoint);
      const params = {
        read_status: '',
        start_point: startPoint,
        limit: LIMIT,
        start_date: null,
        end_date: null,
      };

      const result = await dispatch(GetAllNotification(params)).unwrap();
      const newData = result?.data?.data || [];

      if (newData.length === 0 || newData.length < LIMIT) {
        setHasMore(false);
      }

      if (newData.length > 0) {
        setStartPoint(prev => prev + LIMIT);
      }
    } catch (error) {
      console.error('Error loading notifications:', error);
      setHasMore(false);
    } finally {
      setLoading(false);
      if (isInitialLoad.current) {
        isInitialLoad.current = false;
      }
    }
  };

  useEffect(() => {
    dispatch(clearNotifications());
    loadNotifications();
    return () => {
      dispatch(clearNotifications());
    };
  }, []);

  useEffect(() => {
    if (isInitialLoad.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          loadNotifications();
        }
      },
      {
        root: null,
        rootMargin: '50px',
        threshold: 0.1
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
  }, [hasMore, loading]);

  if (!allNotifications?.length && loading) {
    return <Loading text="Loading Notifications..." />;
  }

  if (!hasMore && !allNotifications?.length) {
    return (
      <NoNotification />
    );
  }

  return (
    <Box sx={{ minHeight: '200px', pb: 4 }}>
      {allNotifications?.map((item, index) => (
        <NotifyCard key={item.id || index} item={item} />
      ))}

      {(hasMore || loading) && (
        <Box
          ref={observerRef}
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            py: 2,
            minHeight: '50px',
            mt: 2
          }}
        >
          {loading && <CircularProgress size={24} />}
        </Box>
      )}

      {!hasMore && allNotifications?.length > 0 && allNotificationsCount > 20 && (
        <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ mt: 2 }}>
          No more notifications
        </Typography>
      )}
    </Box>
  );
};

export default AllNotifications;
