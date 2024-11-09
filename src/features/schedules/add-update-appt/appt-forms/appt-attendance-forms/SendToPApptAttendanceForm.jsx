import React, { useEffect } from 'react';
import List from '@mui/material/List';
import { t } from 'i18next';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import { Box, IconButton } from '@mui/material';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import { useState } from 'react';
import QRCode from 'react-qr-code';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import LinkIcon from '@mui/icons-material/Link';
import MuiSideModal from 'src/components/ui/MuiSideModal';

const SendToPApptAttendanceForm = ({ open, close, row }) => {
  const [qrString, setQrString] = useState();
  const [isQr, setIsQr] = useState(false);
  const [isCopy, setIsCopy] = useState(false);

  const send_link = `${window.location.origin}/attendance-certificate#${row?.hash_id}`;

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
      .writeText(`${window.location.origin}/attendance-certificate#${row?.hash_id}`)
      .then(() => {
        setIsCopy(true);
      })
      .catch((err) => {
        toast.warn('Unable to copy text to clipboard..!');
      });
  };

  return (
    <>
      <MuiSideModal open={open} close={close} title={t('Share')} width={40}>
        <List sx={sendFormStyle}>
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

export default SendToPApptAttendanceForm;

const sendFormStyle = {
  width: '100%',
  padding: '0 !important',
  '.MuiListItem-root': {
    display: 'flex',
    justifyContent: 'flex-start',
    alignContent: 'center',
    borderBottom: (t) => `1px solid ${t.palette.grey.light}`,
    ':hover': {
      backgroundColor: (t) => t.palette.grey.light,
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
