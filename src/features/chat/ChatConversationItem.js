import { last } from 'lodash';
import PropTypes from 'prop-types';
import { formatDistanceToNowStrict } from 'date-fns';
// material
import { styled } from '@mui/material';
import { Box, Avatar, ListItemText, ListItemAvatar, ListItemButton, Badge } from '@mui/material';
import BadgeStatus from 'src/components/BadgeStatus';

// ----------------------------------------------------------------------

const AVATAR_SIZE = 48;
const AVATAR_SIZE_GROUP = 32;

const RootStyle = styled(ListItemButton)(({ theme }) => ({
  padding: theme.spacing(1.5, 3),
  transition: theme.transitions.create('all'),
}));

const AvatarWrapperStyle = styled('div')({
  position: 'relative',
  width: AVATAR_SIZE,
  height: AVATAR_SIZE,
  '& .MuiAvatar-img': { borderRadius: '50%' },
  '& .MuiAvatar-root': { width: '100%', height: '100%' },
});

// ----------------------------------------------------------------------

const getDetails = (conversation, currentUserId) => {
  const otherParticipants = conversation.participants.filter(
    (participant) => participant.id !== currentUserId
  );
  const displayNames = otherParticipants.reduce(
    (names, participant) => [...names, participant.name],
    []
  );
  return {
    otherParticipants,
    displayNames,
  };
};

ChatConversationItem.propTypes = {
  isSelected: PropTypes.bool,
  conversation: PropTypes.object.isRequired,
  isOpenSidebar: PropTypes.bool,
  onSelectConversation: PropTypes.func,
  sx: PropTypes.object
};

export default function ChatConversationItem({
  isSelected,
  conversation,
  isOpenSidebar,
  onSelectConversation,
  ...other
}) {
  const details = getDetails(conversation, '8864c717-587d-472a-929a-8e5f298024da-0');
  
  console.log(conversation);
  // Add null check and default value for messages array
  const lastMessage = conversation?.messages?.length > 0 ? last(conversation.messages) : null;
  const displayLastActivity = lastMessage?.createdAt ? formatDistanceToNowStrict(new Date(lastMessage.createdAt)) + ' ago' : '';
  
  const isGroup = details?.otherParticipants?.length > 1;
  const isUnread = conversation?.unreadCount > 0 && !conversation?.isReadPermanently;
  const isOnlineGroup = isGroup && details?.otherParticipants?.map((item) => item?.status).includes('online');

  const handleClick = () => {
    if (onSelectConversation) {
      // Only mark as read if there are unread messages (unreadCount > 0)
      onSelectConversation(conversation.id, conversation.unreadCount > 0);
    }
  };

  return (
    <RootStyle
      disableGutters
      onClick={handleClick}
      sx={{
        ...(isSelected && { bgcolor: 'action.selected' }),
        ...other.sx
      }}
      {...other}
    >
      <ListItemAvatar>
        <Box
          sx={{
            ...(isGroup && {
              position: 'relative',
              width: AVATAR_SIZE,
              height: AVATAR_SIZE,
              '& .avatarWrapper': {
                position: 'absolute',
                width: AVATAR_SIZE_GROUP,
                height: AVATAR_SIZE_GROUP,
                '&:nth-of-type(1)': {
                  left: 0,
                  zIndex: 9,
                  bottom: 2,
                  '& .MuiAvatar-root': {
                    border: (theme) => `solid 2px ${theme.palette.background.paper}`
                  }
                },
                '&:nth-of-type(2)': { top: 2, right: 0 }
              }
            })
          }}
        >
          {details?.otherParticipants?.slice(0, 2).map((participant) => (
            <AvatarWrapperStyle className="avatarWrapper" key={participant?.id}>
              <Avatar alt={participant?.name} src={participant?.avatar} />
              {!isGroup && (
                <BadgeStatus status={participant.status} sx={{ right: 2, bottom: 2, position: 'absolute' }} />
              )}
            </AvatarWrapperStyle>
          ))}
          {isOnlineGroup && <BadgeStatus status="online" sx={{ right: 2, bottom: 2, position: 'absolute' }} />}
        </Box>
      </ListItemAvatar>

      {isOpenSidebar && (
        <>
          <ListItemText
            primary={details?.displayNames?.join(', ')}
            primaryTypographyProps={{
              noWrap: true,
              variant: 'subtitle2'
            }}
            secondary={lastMessage?.body || ''}
            secondaryTypographyProps={{
              noWrap: true,
              variant: isUnread  ? 'subtitle2' : 'body2',
              color: isUnread  ? 'textPrimary' : 'textSecondary'
            }}
          />

          <Box
            sx={{
              ml: 2,
              height: 44,
              display: 'flex',
              alignItems: 'flex-end',
              flexDirection: 'column'
            }}
          >
            <Box
              sx={{
                mb: 1.25,
                fontSize: 12,
                lineHeight: '22px',
                whiteSpace: 'nowrap',
                color: 'text.disabled'
              }}
            >
              {displayLastActivity}
            </Box>
            {isUnread  && <BadgeStatus status="unread" size="small" />}
          </Box>
        </>
      )}
    </RootStyle>
  );
}
