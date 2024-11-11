import React, { useEffect } from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import { Box, IconButton } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import { useState } from 'react';
import QRCode from 'react-qr-code';
// import SendMailForm from './SendMailForm';
import LinkIcon from '@mui/icons-material/Link';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import DoneIcon from '@mui/icons-material/Done';

const SendConsentFormMail = ({ open, close, row }) => {
  const [qrString, setQrString] = useState();
  const [isMail, setIsMail] = useState(false);
  const [isQr, setIsQr] = useState(false);
  const [isCopy, setIsCopy] = useState(false);

  const send_link = `${window.location.origin}/cf#${row?.hash_id}`;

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
      .writeText(`${window.location.origin}/cf#${row?.hash_id}`)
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
          {/* <ListItem onClick={() => setIsMail(!isMail)}>
            <IconButton>
              <EmailIcon />
            </IconButton>
            <ListItemText primary="Send via email" />
          </ListItem> */}
          {/* {isMail && <SendMailForm hashId={row?.hash_id} send_link={send_link} />} */}
          {/* <ListItem onClick={() => setIsPhone(!isPhone)}>
            <IconButton>
              <SmsIcon />
            </IconButton>
            <ListItemText primary="Send via SMS" />
          </ListItem>
          {isPhone && <SendSmsForm hashId={row?.hash_id} send_link={send_link} />} */}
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

            <IconButton onClick={() => handleCopyLink()}>{isCopy ? <DoneIcon /> : <ContentCopyIcon />}</IconButton>
            <IconButton
              onClick={() => {
                window.open(`/cf#${row?.hash_id}`);
              }}
            >
              <OpenInNewIcon />
            </IconButton>
            <IconButton
              onClick={() => {
                console.log(row?.patient_information?.phone);
                window.open(
                  `https://api.whatsapp.com/send?phone=${row?.patient_information?.phone}&text=${encodeURIComponent(send_link)}`
                );
              }}
            >
              <WhatsAppIcon />
            </IconButton>
          </ListItem>
        </List>
      </MuiSideModal>
    </>
  );
};

export default SendConsentFormMail;

const sendFormStyle = {
  width: '100%',
  padding: '0 !important',
  '.MuiListItem-root': {
    display: 'flex',
    justifyContent: 'flex-start',
    alignContent: 'center',
    borderBottom: (t) => `1px solid ${t.palette.grey[300]}`,
    ':hover': {
      backgroundColor: (t) => t.palette.grey[300],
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
