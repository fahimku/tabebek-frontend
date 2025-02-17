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
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import DoneIcon from '@mui/icons-material/Done';
import { toast } from 'react-toastify';
import { Email } from '@mui/icons-material';
import { SendEmailToPatient, ViewSingleAppt, WhatsAppPatientTemplate } from '../../config/AddUpdateApptApi';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';

const SendToPApptTemplateForm = ({ open, close, row , businessUnitId}) => {
  const dispatch = useDispatch();
  const { singleApptData } = useSelector((state) => state.AddUpdateApptSlice);  
 
  const [qrString, setQrString] = useState();
  const [isQr, setIsQr] = useState(false);
  const [isCopy, setIsCopy] = useState(false);

  const send_link = `${window.location.origin}/template-certificate#${row?.hash_id}`;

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
      .writeText(`${window.location.origin}/template-certificate#${row?.hash_id}`)
      .then(() => {
        toast.success('Link copied!');
        setIsCopy(true);
      })
      .catch((err) => {
        toast.warn('Unable to copy text to clipboard..!');
      });
  };

  const handleSendEmail = () => {
    const body = {
      business_unit_id: singleApptData?.business_unit_id || businessUnitId,
      patient_id: row?.patient_id,
      assessment_type: row?.template_information?.template_type,
      assessment_url: send_link,
    };
    dispatch(SendEmailToPatient(body));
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

            <IconButton onClick={() => handleCopyLink()}>{isCopy ? <DoneIcon /> : <ContentCopyIcon />}</IconButton>
            <IconButton
              onClick={() => {
                window.open(`/template-certificate#${row?.hash_id}`);
              }}
            >
              <OpenInNewIcon />
            </IconButton>
            <IconButton
              onClick={() => {
                console.log(row?.patient_information?.phone);
                if (window.location.origin === 'https://earthy.tabebek.com') { 
                  const phone = row?.patient_information?.phone;
                  const formattedPhone = phone.replace(/\s+/g, '');
                  const body = {
                    phone_num: formattedPhone,
                    form_url: send_link
                  }
                  dispatch(WhatsAppPatientTemplate(body))
                  setTimeout(() => {
                    window.open(
                      `https://api.whatsapp.com/send?phone=${row?.patient_information?.phone}&text=${encodeURIComponent(send_link)}`
                    );
                  },3000)
                } else {
                  window.open(
                    `https://api.whatsapp.com/send?phone=${row?.patient_information?.phone}&text=${encodeURIComponent(send_link)}`
                  );
                }
                  
              }}
            >
              <WhatsAppIcon />
            </IconButton>
            <IconButton onClick={handleSendEmail}>
              <Email />
            </IconButton>
          </ListItem>
        </List>
      </MuiSideModal>
    </>
  );
};

export default SendToPApptTemplateForm;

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
