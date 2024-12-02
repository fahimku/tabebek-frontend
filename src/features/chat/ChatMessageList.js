import PropTypes from 'prop-types';
import { findIndex } from 'lodash';
import { useEffect, useState, useRef, useLayoutEffect } from 'react';
//
import Scrollbar from 'src/components/Scrollbar';
import ChatMessageItem from './ChatMessageItem';
import { Box } from '@mui/material';

// ----------------------------------------------------------------------

ChatMessageList.propTypes = {
  conversation: PropTypes.object.isRequired,
};

export default function ChatMessageList({ conversation }) {
  const scrollRef = useRef();
  const [openLightbox, setOpenLightbox] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const scrollMessagesToBottom = (smooth = true) => {
    if (scrollRef.current) {
      const scrollElement = scrollRef.current;
      scrollElement.scrollTo({
        top: scrollElement.scrollHeight,
        behavior: smooth ? 'smooth' : 'auto'
      });
    }
  };

  // First render scroll - instant
  useEffect(() => {
    scrollMessagesToBottom(false);
  }, []); 

  // Scroll on new messages - smooth
  useLayoutEffect(() => {
    if (conversation?.messages?.length) {
      // Small delay to ensure DOM update
      requestAnimationFrame(() => {
        scrollMessagesToBottom(true);
      });
    }
  }, [conversation?.messages?.length]);

  const images =
    conversation?.messages?.filter((messages) => messages.contentType === 'image')?.map((messages) => messages?.body);

  const handleOpenLightbox = (url) => {
    const selectedImage = findIndex(images, (index) => index === url);
    setOpenLightbox(true);
    setSelectedImage(selectedImage);
  };

  return (
    <Scrollbar>
      <Box 
        ref={scrollRef}
        sx={{ 
          p: 3, 
          height: '100%',
          overflow: 'auto',
          display: 'flex',
          flexDirection: 'column',
          scrollBehavior: 'smooth'
        }}
      >
        {conversation?.messages?.filter(item => item.contentType !== 'image')?.map((message) => (
          <ChatMessageItem
            key={message.id}
            message={message}
            conversation={conversation}
            onOpenLightbox={handleOpenLightbox}
          />
        ))}
      </Box>
    </Scrollbar>
  );
}
