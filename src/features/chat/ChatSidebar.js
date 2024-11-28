import { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';
import editFill from '@iconify/icons-eva/edit-fill';
import { useNavigate, Link as RouterLink, useSearchParams } from 'react-router-dom';
import arrowIosBackFill from '@iconify/icons-eva/arrow-ios-back-fill';
import arrowIosForwardFill from '@iconify/icons-eva/arrow-ios-forward-fill';
// material
import { Box, useMediaQuery, CircularProgress, styled, useTheme } from '@mui/material';
// redux
import { useSelector, useDispatch } from 'react-redux';

// routes
import { PATH_DASHBOARD } from 'src/routes/paths';
//
import { MIconButton } from 'src/components/@material-extend';
import ChatAccount from './ChatAccount';
import ChatSearchResults from './ChatSearchResults';
import ChatContactSearch from './ChatContactSearch';
import ChatConversationList from './ChatConversationList';
import Scrollbar from 'src/components/Scrollbar';
import { initializeChat, addContactToConversations, setActiveConversation, markConversationAsRead } from './config/ChatSlice';

// ----------------------------------------------------------------------

const RootStyle = styled('div')(({ theme }) => ({
  width: 320,
  flexShrink: 0,
  display: 'flex',
  flexDirection: 'column',
  transition: theme.transitions.create('width'),
  borderRight: `1px solid ${theme.palette.divider}`
}));

// ----------------------------------------------------------------------

export default function ChatSidebar() {
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [openSidebar, setOpenSidebar] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchParams] = useSearchParams();
  const id = searchParams.get('id');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearchFocused, setSearchFocused] = useState(false);
  const displayResults = searchQuery && isSearchFocused;
  const { contactsList, activeConversationId, contacts, loading } = useSelector((state) => state.ChatSlice);

  // Filter to show only one-to-one conversations
  const filteredContactsList = contactsList.filter(conversation => conversation.type === 'ONE_TO_ONE');


  // Filter to show if id is exist in clontact list  or not 
  const existConversation = contactsList?.filter(conversation => conversation.id === id);
  useEffect(() => {
    dispatch(initializeChat());
    
  }, [dispatch ]);

  useEffect(() => {
    if (id && existConversation && existConversation.length > 0 ) {
      dispatch(setActiveConversation(id));
    }else{
      navigate("/chat")
    }
  }, [id, dispatch, existConversation]);

  const handleToggleSidebar = () => {
    setOpenSidebar((prev) => !prev);
  };

  const handleAddContact = (contact) => {
    dispatch(addContactToConversations({ contact }));
    setSearchFocused(false);
    setSearchQuery('');
  };

  const handleChangeSearch = (event) => {
    try {
      const { value } = event.target;
      setSearchQuery(value);
      
      if (value && value.trim()) {
        const cleanQuery = value.trim().toLowerCase();
        const filtered = contacts?.filter((contact) => {
          if (!contact?.name) return false;
          return contact.name.toLowerCase().includes(cleanQuery);
        });
        setSearchResults(filtered || []);
      } else {
        setSearchResults([]);
      }
    } catch (error) {
      console.error('Search error:', error);
      setSearchResults([]);
    }
  };

  const handleSearchFocus = (event) => {
    setSearchFocused(true);
  };

  const handleSearchSelect = (id) => {
    setSearchFocused(false);
    setSearchQuery('');
    navigate(`/chat/?id=${id}`);
  };

  const handleSelectContact = (contact) => {
    // Check if contact already exists in conversations
    const existingConversation = contactsList.find(conv => 
      conv.participants.some(p => p.id === contact.id)
    );

    if (!existingConversation) {
      dispatch(addContactToConversations({ contact }));
    }
    handleSearchSelect(contact.id);
  };

  const handleSelectConversation = (conversationId, shouldMarkRead = false) => {
    dispatch(setActiveConversation(conversationId));
    if (shouldMarkRead) {
      dispatch(markConversationAsRead(conversationId));
    }
    navigate(`/chat/?id=${conversationId}`);
  };

  return (
    <RootStyle sx={{ ...(!openSidebar && { width: 96 }) }}>
      <Box sx={{ py: 2, px: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          {openSidebar && (
            <>
              <ChatAccount />
              <Box sx={{ flexGrow: 1 }} />
            </>
          )}

          <MIconButton onClick={handleToggleSidebar}>
            <Icon
              width={20}
              height={20}
              icon={openSidebar ? arrowIosBackFill : arrowIosForwardFill}
            />
          </MIconButton>

          {openSidebar && (
            <MIconButton
              component={RouterLink}
              to={PATH_DASHBOARD.chat.new}
            >
              <Icon icon={editFill} width={20} height={20} />
            </MIconButton>
          )}
        </Box>

        {openSidebar && (
          <ChatContactSearch
            query={searchQuery}
            onFocus={handleSearchFocus}
            onChange={handleChangeSearch}
            onClickAway={() => setSearchFocused(false)}
          />
        )}
      </Box>

      <Scrollbar>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
            <CircularProgress />
          </Box>
        ) : (
          !displayResults ? (
            <ChatConversationList
              conversations={filteredContactsList}
              isOpenSidebar={openSidebar}
              activeConversationId={activeConversationId}
              onSelectConversation={handleSelectConversation}
              sx={{ ...(isSearchFocused && { display: 'none' }) }}
            />
          ) : (
            <ChatSearchResults
              query={searchQuery}
              results={searchResults}
              onSelectContact={handleSelectContact}
            />
          )
        )}
      </Scrollbar>
    </RootStyle>
  );
}
