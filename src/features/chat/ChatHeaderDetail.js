import PropTypes from 'prop-types';
import { Icon } from '@iconify/react';
import { capitalCase } from 'change-case';
import videoFill from '@iconify/icons-eva/video-fill';
import phoneFill from '@iconify/icons-eva/phone-fill';
import moreVerticalFill from '@iconify/icons-eva/more-vertical-fill';
import arrowIosForwardFill from '@iconify/icons-eva/arrow-ios-forward-fill';
// material
import { styled } from '@mui/material';
import { Box, Link, Avatar, Typography, AvatarGroup } from '@mui/material';
// utils
import { fToNow } from 'src/utils/formatTime';
//
import { MIconButton } from 'src/components/@material-extend';
import BadgeStatus from 'src/components/BadgeStatus';
import { useSearchParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

// ----------------------------------------------------------------------

const RootStyle = styled('div')(({ theme }) => ({
  flexShrink: 0,
  minHeight: 92,
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(0, 3),
}));

// ----------------------------------------------------------------------

OneAvatar.propTypes = {
  participants: PropTypes.array,
};

function OneAvatar({ participants }) {
  if (!participants?.length || !participants[0]?.participants?.length) {
    return null;
  }

  // For new contacts, we want the second participant (index 1)
  // For existing conversations, we want the non-current user participant
  const participant = participants[0].participants.find(p => p.id !== '8864c717-587d-472a-929a-8e5f298024da-0') || 
                     participants[0].participants[1];

  if (!participant) {
    return null;
  }

  return (
    <Box sx={{ display: 'flex', alignItems: 'center' }}>
      <Box sx={{ position: 'relative' }}>
        <Avatar src={participant.avatar} alt={participant.name} />
        <BadgeStatus status={participant.status} sx={{ position: 'absolute', right: 2, bottom: 2 }} />
      </Box>
      <Box sx={{ ml: 2 }}>
        <Typography variant="subtitle2">{participant.name}</Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {participant.status !== 'offline' ? capitalCase(participant.status) : fToNow(participant.lastActivity)}
        </Typography>
      </Box>
    </Box>
  );
}

// GroupAvatar.propTypes = {
//   participants: PropTypes.array,
// };

// function GroupAvatar({ participants }) {
//   const [searchParams] = useSearchParams();
//   const id = searchParams.get('id');
//   let paticipantsData = participants?.filter((item) => item?.id === id)?.[0]?.participants;

//   return (
//     <div>
//       <AvatarGroup
//         max={3}
//         sx={{
//           mb: 0.5,
//           '& .MuiAvatar-root': { width: 32, height: 32 },
//         }}
//       >
//         {paticipantsData?.map((participant) => (
//           <Avatar key={participant?.id} alt={participant?.name} src={participant?.avatar} />
//         ))}
//       </AvatarGroup>
//       <Link variant="body2" underline="none" component="button" color="text.secondary" onClick={() => {}}>
//         <Box sx={{ display: 'flex', alignItems: 'center' }}>
//           {paticipantsData?.length} persons
//           <Icon icon={arrowIosForwardFill} />
//         </Box>
//       </Link>
//     </div>
//   );
// }

ChatHeaderDetail.propTypes = {
  participants: PropTypes.array,
};

export default function ChatHeaderDetail({ participants, ...other }) {
  const [searchParams] = useSearchParams();
  const id = searchParams.get('id');
  const { contacts, contactsList, activeConversationId } = useSelector((state) => state.ChatSlice);
  
  let paticipantsData = [];
  
  if (id) {
    // Try to find from contacts first for new contacts
    const contact = contacts?.find(c => c.id === id);
    if (contact) {
      paticipantsData = [{
        participants: [
          {
            id: '8864c717-587d-472a-929a-8e5f298024da-0',
            name: 'Jaydon Frankie',
            avatar: '/static/mock-images/avatars/avatar_default.jpg',
            status: 'online'
          },
          contact
        ]
      }];
    } else {
      // If not in contacts, try to find in conversations
      const conversationByParticipant = contactsList?.find(conv => 
        conv?.participants?.some(p => p.id === id)
      );
      
      if (conversationByParticipant?.participants) {
        paticipantsData = [{ participants: conversationByParticipant.participants }];
      }
    }
  }

  return (
    <RootStyle {...other}>
      <OneAvatar participants={paticipantsData} />
      <Box sx={{ flexGrow: 1 }} />
      <MIconButton>
        <Icon icon={moreVerticalFill} width={20} height={20} />
      </MIconButton>
    </RootStyle>
  );
}
