import { useEffect, useState, useCallback } from 'react';
import { useNavigate, useParams, useLocation, useSearchParams } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
// material
import { Box, Divider, Typography, useTheme } from '@mui/material';
// redux
// import {
//   addRecipients,
//   onSendMessage,
//   getConversation,
//   getParticipants,
//   markConversationAsRead,
//   resetActiveConversation,
// } from '../../../redux/slices/chat';
// routes
import { PATH_DASHBOARD } from 'src/routes/paths';
//
import ChatRoom from './ChatRoom';
import ChatMessageList from './ChatMessageList';
import ChatHeaderDetail from './ChatHeaderDetail';
import ChatMessageInput from './ChatMessageInput';
import ChatHeaderCompose from './ChatHeaderCompose';
import { useSelector, useDispatch } from 'react-redux';
import { sub } from 'date-fns';
import { sendMessage } from './config/socketService';
import { addMessage } from './config/ChatSlice';
import EmptyConversation from './components/EmptyConversation';

// ----------------------------------------------------------------------

const conversationSelector = (state) => {
  // const { conversations, activeConversationId } = state?.chat;
  // const conversation = conversations?.byId[activeConversationId];
  // if (conversation) {
  //   return conversation;
  // }
  return {
    id: null,
    messages: [],
    participants: [],
    unreadMessages: 0,
  };
};

export default function ChatWindow() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const { pathname } = useLocation();
  const [searchparam] = useSearchParams();
  const id = searchparam.get('id');
  const { contactsList, contacts } = useSelector((state) => state.ChatSlice);
  let recipients, activeConversationId;
  const conversation = contactsList.filter((item) => item.id === id)[0] || [];
  const mode = id ? 'DETAIL' : 'COMPOSE';
  const participants = contactsList.filter((item) => item.participants);
  const displayParticipants =
    id && participants?.filter((item) => item.id !== '8864c717-587d-472a-929a-8e5f298024da-0');

  useEffect(() => {
    // const getDetails = async () => {
    //   // dispatch(getParticipants(conversationKey));
    //   try {
    //     // dispatch(getConversation(conversationKey));
    //   } catch (error) {
    //     console.error(error);
    //     navigate(PATH_DASHBOARD?.chat?.new);
    //   }
    // };
    if (id) {
      // getDetails();
    } else if (activeConversationId) {
      // dispatch(resetActiveConversation());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  useEffect(() => {
    if (activeConversationId) {
      // dispatch(markConversationAsRead(activeConversationId));
    }
  }, [dispatch, activeConversationId]);

  useEffect(() => {
    navigate('/chat');
  }, []);

  const handleAddRecipient = (recipient) => {
    // dispatch(addRecipients(recipient));
  };

  const handleSendMessage = (value) => {
    if (value && id) {
      // Send message through socket
      sendMessage({
        conversationId: id,
        message: value,
      });

      // Add message to local state
      dispatch(addMessage({ conversationId: id, message: value }));
      console.log(conversation?.messages);
    }
  };

  // Handle ESC key
  const handleEscKey = useCallback(
    (event) => {
      if (event.key === 'Escape' && mode === 'DETAIL') {
        navigate('/chat');
      }
    },
    [mode, navigate]
  );

  useEffect(() => {
    // Add event listener for ESC key
    window.addEventListener('keydown', handleEscKey);

    // Cleanup
    return () => {
      window.removeEventListener('keydown', handleEscKey);
    };
  }, [handleEscKey]);

  return (
    <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
      {mode === 'DETAIL' && <ChatHeaderDetail participants={displayParticipants} />}
      {/* ) : (
      //   <ChatHeaderCompose
      //     recipients={contactsList}
      //     // contacts={contactsList?.length}
      //     contacts={Object.values(contacts)}
      //     onAddRecipient={handleAddRecipient}
      //   />
      // )*/}

      <Divider />

      <Box sx={{ flexGrow: 1, display: 'flex', overflow: 'hidden' }}>
        <Box sx={{ display: 'flex', flexGrow: 1, flexDirection: 'column' }}>
          {mode === 'DETAIL' ? (
            <Box sx={{ flex: 1, overflowY: 'scroll', p: 3 }}>
              <ChatMessageList conversation={conversation} />
            </Box>
          ) : (
            <EmptyConversation />
          )}

          <Divider />

          {mode === 'DETAIL' && (
            <ChatMessageInput
              conversationId={activeConversationId}
              onSend={handleSendMessage}
              disabled={pathname === PATH_DASHBOARD?.chat?.new}
            />
          )}
        </Box>

        {mode === 'DETAIL' && <ChatRoom conversation={conversation} participants={displayParticipants} />}
      </Box>
    </Box>
  );
}
