import React, { useEffect } from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import { Box, IconButton, ListItemButton } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import SmsIcon from '@mui/icons-material/Sms';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import { useState } from 'react';
import QRCode from 'react-qr-code';
import SendMailForm from './SendMailForm';
import SendSmsForm from './SendSmsForm';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import LinkIcon from '@mui/icons-material/Link';

const SendToPatientConsentModal = ({ open, close, row }) => {
  const [qrString, setQrString] = useState();
  const [isMail, setIsMail] = useState(false);
  const [isPhone, setIsPhone] = useState(false);
  const [isQr, setIsQr] = useState(false);
  const [isCopy, setIsCopy] = useState(false);

  const send_link = `${window.location.origin}/cf#${row?.hash_key}`;

  useEffect(() => {
    const handleCopy = () => {
      setIsCopy(false);
    };
    handleCopy();
    const copyInterval = setInterval(handleCopy, 5000);
    return () => {
      clearInterval(copyInterval);
    };
  }, []);

  const handleQRCode = () => {
    setIsQr(!isQr);
    setQrString(send_link);
  };

  const handleCopyLink = () => {
    navigator.clipboard
      .writeText(`${window.location.origin}/cf#${row?.hash_key}`)
      .then(() => {
        setIsCopy(true);
      })
      .catch((err) => {
        toast.warn('Unable to copy text to clipboard..!');
      });
  };

  return (
    <>
      <MuiSideModal open={open} close={close} width="30" title="Send form to patient">
        <List sx={sendFormStyle}>
          <ListItem onClick={() => setIsMail(!isMail)}>
            <IconButton>
              <EmailIcon />
            </IconButton>
            <ListItemText primary="Send via email" />
          </ListItem>
          {isMail && <SendMailForm hashId={row?.hash_key} send_link={send_link} />}
          {/* <ListItem onClick={() => setIsPhone(!isPhone)}>
            <IconButton>
              <SmsIcon />
            </IconButton>
            <ListItemText primary="Send via SMS" />
          </ListItem>
          {isPhone && <SendSmsForm hashId={row?.hash_key} send_link={send_link} />} */}
          <ListItem onClick={() => handleQRCode()}>
            <IconButton>
              <QrCode2Icon />
            </IconButton>
            <ListItemText primary="Show QR code" />
          </ListItem>
          {isQr && (
            <Box className="qrWrapper">
              <QRCode value={qrString} />
            </Box>
          )}
          <ListItem>
            <IconButton>
              <LinkIcon />
            </IconButton>
            <ListItemText
              primary={send_link}
              sx={{
                overflow: 'scroll',
              }}
            />
            <MuiSubmitBtn
              variant="text"
              width="9rem"
              height="2rem"
              text={isCopy ? 'Copied' : 'copy'}
              onClick={() => handleCopyLink()}
            />
          </ListItem>
        </List>
      </MuiSideModal>
    </>
  );
};

export default SendToPatientConsentModal;

const sendFormStyle = {
  width: '100%',
  padding: '0 !important',
  '.MuiListItem-root': {
    display: 'flex',
    justifyContent: 'flex-start',
    alignContent: 'center',
    borderBottom: (t) => `1px solid ${t.palette.gray.light}`,
    ':hover': {
      backgroundColor: (t) => t.palette.gray.light,
      cursor: 'pointer',
      '.MuiIconButton-root': {
        svg: {
          color: (t) => t.palette.primary.main,
        },
        ':hover': {
          backgroundColor: 'none',
        },
      },
    },
    '.MuiListItemText-root': {
      margin: '4px',
    },
    '.MuiIconButton-root': {
      color: (t) => t.palette.primary.main,
      borderRadius: '50%',
      padding: '12px',
      ':hover': {
        backgroundColor: 'none',
      },
    },
  },
  '.qrWrapper': {
    width: '50% !important',
    margin: 'auto !important',
    textAlign: 'center !important',
    svg: {
      width: '10rem !important',
    },
  },
};
