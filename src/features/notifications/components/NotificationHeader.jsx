import React from 'react';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { useNavigate } from 'react-router-dom';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { Box, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import { handleNotifications } from 'src/features/header/config/HeaderSlice';
import { ReadNotifications } from 'src/features/header/config/HeaderApi';

const NotificationHeader = ({ isShow, setIsShow, handleRefresh, tabActive }) => {
  console.log(tabActive)
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { notificationList, } = useSelector((state) => state.HeaderSlice);
  const { unreadNotificationCount, newNotificationCount, allNotificationsCount } = useSelector(state => state.NotificationSlice);

  const handleMarkAsRead = () => {
    dispatch(ReadNotifications(userData?.id));
    dispatch(
      handleNotifications({
        check: 'UNREAD',
        list: notificationList?.map((notify) => ({
          ...notify,
          read_status: true,
        })),
      })
    );
  };

  return (
    <>
      <TitleWrapper>
        <Box>
          <HeadTitle>{t('Notifications')}</HeadTitle>
          <Typography component="p" fontSize={14}>
            {tabActive === 0 && allNotificationsCount > 0 && `you have ${allNotificationsCount} messages`}
            {tabActive === 1 && newNotificationCount > 0 && `you have ${newNotificationCount} messages`}
            {tabActive === 2 && unreadNotificationCount > 0 && `you have ${unreadNotificationCount} messages`}
          </Typography>
        </Box>
        {tabActive !== 1 && <Wrapper>
          <MuiSubmitBtn
            text={t('Mark all as read')}
            variant="text"
            type="button"
            disabled={unreadNotificationCount === 0}
            width="9rem"
            height="2.3rem"
            onClick={() => handleMarkAsRead()}
          />
        </Wrapper>}
      </TitleWrapper>
    </>
  );
};

export default NotificationHeader;
