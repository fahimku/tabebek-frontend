import PropTypes from 'prop-types';
import { Icon } from '@iconify/react';
import { useState, useEffect } from 'react';
import arrowIosBackFill from '@iconify/icons-eva/arrow-ios-back-fill';
import arrowIosForwardFill from '@iconify/icons-eva/arrow-ios-forward-fill';
// material
import { useTheme, styled } from '@mui/material';
import { useMediaQuery, Divider, IconButton } from '@mui/material';
//
import ChatRoomAttachment from './ChatRoomAttachment';
import ChatRoomOneParticipant from './ChatRoomOneParticipant';
import ChatRoomGroupParticipant from './ChatRoomGroupParticipant';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { addMessage } from './config/ChatSlice';
import { initializeSocket, joinRoom, sendMessage, subscribeToMessages, disconnectSocket } from './config/socketService';
import { addMessage } from './config/ChatSlice';

// ----------------------------------------------------------------------

const RootStyle = styled('div')(({ theme }) => ({
  width: 240,
  flexShrink: 0,
  display: 'flex',
  position: 'relative',
  flexDirection: 'column',
  borderLeft: `solid 1px ${theme.palette.divider}`,
  transition: theme.transitions.create('width'),
}));

const ToggleButtonStyle = styled('div')(({ theme }) => ({
  borderRight: 0,
  display: 'flex',
  overflow: 'hidden',
  position: 'absolute',
  alignItems: 'center',
  top: theme.spacing(1),
  left: theme.spacing(-4),
  width: theme.spacing(4),
  height: theme.spacing(4),
  justifyContent: 'center',
  boxShadow: theme.customShadows.z8,
  border: `solid 1px ${theme.palette.divider}`,
  borderTopLeftRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.background.paper,
  borderBottomLeftRadius: theme.shape.borderRadius,
}));

// ----------------------------------------------------------------------

export default function ChatRoom() {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const id = searchParams.get('id');
  const { contactsList } = useSelector((state) => state.ChatSlice);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));
  const [openSidebar, setOpenSidebar] = useState(true);
  const [showInfo, setShowInfo] = useState(true);
  // const [selectUser, setSelectUser] = useState(null);
  // const [showAttachment, setShowAttachment] = useState(false);
  // const [showParticipants, setShowParticipants] = useState(true);

  useEffect(() => {
    // Initialize socket when component mounts
    const socket = initializeSocket();

    return () => {
      // Cleanup socket when component unmounts
      disconnectSocket();
    };
  }, []);

  useEffect(() => {
    if (id) {
      // Join room when conversation ID changes
      joinRoom(id);

      // Subscribe to new messages
      subscribeToMessages((message) => {
        dispatch(addMessage({ conversationId: id, message }));
      });
    }
  }, [id, dispatch]);

  useEffect(() => {
    if (isMobile) {
      return setOpenSidebar(false);
    }
    return setOpenSidebar(true);
  }, [isMobile]);

  const handleSendMessage = (value) => {
    if (value && id) {
      const newMessage = {
        id: Math.random().toString(36),
        body: value,
        contentType: 'text',
        attachments: [],
        createdAt: new Date(),
        senderId: '8864c717-587d-472a-929a-8e5f298024da-0',
      };

      // Send message through socket
      sendMessage({
        conversationId: id,
        message: newMessage,
      });

      // Add message to local state
      dispatch(addMessage({ conversationId: id, message: newMessage }));
    }
  };

  return (
    <RootStyle
      sx={{
        ...(!openSidebar && {
          width: 0,
          '& > *': { overflow: 'hidden' },
        }),
        overflowY: 'scroll',
        height: '100%',
      }}
    >
      <ToggleButtonStyle>
        <IconButton onClick={() => setOpenSidebar(!openSidebar)}>
          <Icon width={16} height={16} icon={openSidebar ? arrowIosForwardFill : arrowIosBackFill} />
        </IconButton>
      </ToggleButtonStyle>

      <ChatRoomOneParticipant
        participants={contactsList}
        isCollapse={showInfo}
        onCollapse={() => setShowInfo((prev) => !prev)}
      />
      <Divider />

      {/* <ChatRoomAttachment
        conversation={contactsList?.find(conv => conv.id === id)}
        isCollapse={showAttachment}
        onCollapse={() => setShowAttachment((prev) => !prev)}
      /> */}
    </RootStyle>
  );
}
