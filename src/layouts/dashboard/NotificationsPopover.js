import PropTypes from 'prop-types';
import { noCase } from 'change-case';
import { useEffect, useRef, useState } from 'react';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { Icon } from '@iconify/react';
import bellFill from '@iconify/icons-eva/bell-fill';
import clockFill from '@iconify/icons-eva/clock-fill';
import doneAllFill from '@iconify/icons-eva/done-all-fill';
// material
import {
  Box,
  List,
  Badge,
  Button,
  Avatar,
  Tooltip,
  Divider,
  Typography,
  ListItemText,
  ListItemAvatar,
  ListItemButton,
  alpha,
} from '@mui/material';
// utils
import { fToNow } from '../../utils/formatTime';
// components
import Scrollbar from '../../components/Scrollbar';
import MenuPopover from '../../components/MenuPopover';
import { MIconButton } from '../../components/@material-extend';
import { onMessageListener } from 'src/fireBase/FireBaseConfig';
import { handleNotifications } from 'src/features/header/config/HeaderSlice';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { sub } from 'date-fns';
import { handleAptList } from 'src/features/schedules/appt-calendar/config/ApptCalendarSlice';
import { ViewSingleAppt } from 'src/features/schedules/add-update-appt/config/AddUpdateApptApi';
import { ReadNotifications, UserNotificationList } from 'src/features/header/config/HeaderApi';
import NotificationSound from './message-pop-alert.mp3';
import { handleNotify } from 'src/services/shared/SharedSlice';
import Loading from 'src/components/Loading';
import { GetQuickSettings } from 'src/features/business-unit/Users/config/UsersApi';
import { handleProfileData, handleProfileRoles } from 'src/features/authentication/config/AuthSlice';
import { GetSingleRole } from 'src/features/business-unit/Roles/config/RolesApi';
import { RoleHasPermission } from 'src/features/authentication/config/AuthApi';
import { handleCalSlot } from 'src/features/schedules/add-update-appt/config/AddUpdateApptSlice';

// ----------------------------------------------------------------------

function renderContent(notification) {
  const title = (
    <Typography variant="subtitle2">
      {/* {notification?.notification?.title || ''} */}
      <Typography component="span" variant="body2" sx={{ color: 'text.secondary' }}>
        {/* &nbsp; */}
        {noCase(notification?.message || '')}
      </Typography>
    </Typography>
  );

  return {
    avatar: <img alt={notification?.section} src="/assets/images/avatars/avatar_14.jpg" />,
    title,
  };
}

NotificationItem.propTypes = {
  notification: PropTypes.object.isRequired,
};

function NotificationItem({ notification, index }) {
  const { avatar, title } = renderContent(notification);

  return (
    <ListItemButton
      to="/appointment"
      disableGutters
      component={RouterLink}
      sx={{
        py: 1.5,
        px: 2.5,
        mt: '1px',
        bgcolor: (t) => t.palette.common.white,
        ...(notification?.read_status && {
          border: (t) => `1px 0 1px 0 solid ${t.palette.grey[300]}`,
        }),
        ...(!notification?.read_status && {
          bgcolor: (t) => t.palette.primary.lighter,
        }),
      }}
    >
      <ListItemAvatar>
        <Avatar sx={{ bgcolor: 'background.neutral' }}>{avatar}</Avatar>
      </ListItemAvatar>
      <ListItemText
        primary={title}
        secondary={
          <Typography
            variant="caption"
            sx={{
              mt: 0.5,
              display: 'flex',
              alignItems: 'center',
              color: 'text.disabled',
            }}
          >
            <Box component={Icon} icon={clockFill} sx={{ mr: 0.5, width: 16, height: 16 }} />
            {/* {fToNow(sub(new Date(), { days: index, hours: index }))} */}
            {notification?.created || ''}
          </Typography>
        }
      />
    </ListItemButton>
  );
}

export default function NotificationsPopover() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const anchorRef = useRef(null);
  const location = useLocation();
  const fetchRef = useRef(false);
  const audioPlayer = useRef(null);
  const { notificationList, notificationCount } = useSelector((state) => state.HeaderSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { singleApptData, apptModal } = useSelector((state) => state.AddUpdateApptSlice);
  // console.log({ notificationList, notificationCount });

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // useEffect(() => {
  //   if (fetchRef.current) return;
  //   fetchRef.current = true;
  //   if (userData?.id) dispatch(UserNotificationList(userData?.id));
  // }, []);

  onMessageListener()
    .then((payload) => {
      if (payload?.notification) {
        audioPlayer.current.play();
        console.log({ payload });
        dispatch(handleNotifications({ check: 'NOTIFY_COUNT', newObj: payload }));
        if (payload?.data?.type === 'Appointment' && location?.pathname === '/appointment') {
          if (apptModal && singleApptData?.id == payload?.data?.main_id) {
            console.log({ singleApptData });
            dispatch(ViewSingleAppt(payload?.data?.main_id))
              .unwrap()
              .then(({ data }) => {
                dispatch(
                  handleCalSlot({
                    check: 'event',
                    sObj: data?.data,
                  })
                );
                dispatch(handleAptList({ type: 'addUpdate', newAptObj: data?.data }));
                // dispatch(handleNotify(false));
              });
            dispatch(handleNotify(true));
          }
        } else if (payload?.data?.type === 'Appointment' && location?.pathname === '/clinical') {
          dispatch(handleNotify(true));
        } else if (payload?.data?.type === 'User Quick Settings') {
          dispatch(GetQuickSettings(userData?.id))
            .unwrap()
            .then(({ data }) => {
              if (data?.success && data?.data) {
                dispatch(
                  handleProfileData({
                    ...userData,
                    user_settings: data?.data,
                  })
                );
              }
            });
          dispatch(handleNotify(true));
        } else if (payload?.data?.type === 'Role Permission') {
          dispatch(RoleHasPermission())
            .unwrap()
            .then(({ data }) => {
              if (data?.success && data?.data) {
                dispatch(handleProfileRoles(data?.data));
              }
            });
          dispatch(handleNotify(true));
        }
      }
    })
    .catch((err) => console.log('failed: ', err));

  const handleOpen = () => {
    if (userData?.id) {
      setLoading(true);
      dispatch(UserNotificationList(userData?.id))
        .unwrap()
        .then(({ data }) => {
          // if (data?.success) {
          setLoading(false);
          // }
        });
      setOpen(true);
    }
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleMarkAllAsRead = () => {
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

  const handleViewAll = () => {
    navigate('/notifications');
    setOpen(false);
  };

  return (
    <>
      <audio ref={audioPlayer} src={NotificationSound} />
      <MIconButton
        ref={anchorRef}
        size="large"
        color={open ? 'primary' : 'default'}
        onClick={handleOpen}
        sx={{
          ...(open && {
            bgcolor: (theme) => alpha(theme.palette.primary.main, theme.palette.action.focusOpacity),
          }),
        }}
      >
        <Badge
          badgeContent={notificationCount >= 0 ? notificationCount : userData?.notification_count || 0}
          color="error"
        >
          <Icon icon={bellFill} width={20} height={20} />
        </Badge>
      </MIconButton>

      <MenuPopover open={open} onClose={handleClose} anchorEl={anchorRef.current} sx={{ width: 360 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', py: 2, px: 2.5 }}>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="subtitle1">Notifications</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {loading ? <Loading text="Loading" /> : `You have ${notificationCount} unread messages`}
            </Typography>
          </Box>

          {notificationCount > 0 && (
            <Tooltip title=" Mark all as read">
              <MIconButton color="primary" onClick={handleMarkAllAsRead}>
                <Icon icon={doneAllFill} width={20} height={20} />
              </MIconButton>
            </Tooltip>
          )}
        </Box>

        <Divider />

        <Scrollbar sx={{ height: { xs: 340, sm: 'auto' } }}>
          {/* <List
            disablePadding
            subheader={
              <ListSubheader disableSticky sx={{ py: 1, px: 2.5, typography: 'overline' }}>
                New
              </ListSubheader>
            }
          >
            {notificationList?.slice(0, 2)?.map((notification) => (
              <NotificationItem key={notification.id} notification={notification} />
            ))}
          </List> */}

          <List disablePadding subheader="">
            {notificationList?.slice(0, 5)?.map((notification, index) => (
              <NotificationItem key={notification?.id} notification={notification} index={index} />
            ))}
          </List>
        </Scrollbar>
        <Divider />
        <Box sx={{ p: 1 }}>
          <Button fullWidth disableRipple onClick={() => handleViewAll()}>
            View All
          </Button>
        </Box>
      </MenuPopover>
    </>
  );
}
