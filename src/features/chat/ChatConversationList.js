import PropTypes from 'prop-types';
import { useNavigate, useSearchParams } from 'react-router-dom';
// material
import { List } from '@mui/material';
// routes
//
import ChatConversationItem from './ChatConversationItem';
import { useDispatch } from 'react-redux';
import { markConversationAsRead } from './config/ChatSlice';
// ----------------------------------------------------------------------

ChatConversationList.propTypes = {
  conversations: PropTypes.object,
  isOpenSidebar: PropTypes.bool,
  activeConversationId: PropTypes.string,
};

export default function ChatConversationList({ conversations, isOpenSidebar, activeConversationId, ...other }) {
  const navigate = useNavigate();
  const [searcchParams] = useSearchParams();
  const id = searcchParams.get('id');
  const dispatch = useDispatch();
  const handleSelectConversation = (conversationId) => {
    let conversationKey = '';
    const conversation = conversations[conversationId];
    if (conversation?.type === 'GROUP') {
      conversationKey = conversation.id;
    } else {
      const otherParticipant = conversation?.participants.find(
        (participant) => participant.id !== '8864c717-587d-472a-929a-8e5f298024da-0'
      );
      conversationKey = otherParticipant?.id;
    }

    dispatch(markConversationAsRead(conversationKey));
    navigate(`/chat/?id=${conversationKey}`);
    // console.log(`${PATH_DASHBOARD.chat?.root}/${conversationKey}`);
  };

  return (
    <List disablePadding {...other} sx={{ overflowY: 'Scroll', height: '100%' }}>
      {conversations?.map((converstaion, index) => (
        <>
          <ChatConversationItem
            key={converstaion.id}
            isOpenSidebar={isOpenSidebar}
            conversation={converstaion}
            isSelected={converstaion.id === id}
            onSelectConversation={() => handleSelectConversation(index)}
          />
        </>
      ))}
    </List>
  );
}
