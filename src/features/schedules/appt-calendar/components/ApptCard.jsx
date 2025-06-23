import React, { useState } from 'react';
import InsertCommentIcon from '@mui/icons-material/InsertComment';
import { Box, IconButton, ListItem, ListItemText, Typography } from '@mui/material';
import Groups2Icon from '@mui/icons-material/Groups2';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import VideocamIcon from '@mui/icons-material/Videocam';
import MicIcon from '@mui/icons-material/Mic';
import TextsmsIcon from '@mui/icons-material/Textsms';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import DescriptionIcon from '@mui/icons-material/Description';
import ReceiptIcon from '@mui/icons-material/Receipt';
import { Man, Woman } from '@mui/icons-material';
import AppointmentInformation from './AppointmentInformation';
import { useDispatch } from 'react-redux';

const ApptCard = ({ event }) => {
  console.log({ event });
  const [showModal, setShowModal] = useState(false);
  const pMRN = event?.patient_information?.patient_mrn || '';
  const fName = event?.patient_information?.first_name || '';
  const mName = event?.patient_information?.middle_name || '';
  const lName = event?.patient_information?.family_name || '';
  const pName = `${pMRN} - ${fName} ${mName} ${lName}`;
  const sType = event?.service_type_information?.id
    ? `${t('service_type')}: ${event?.service_type_information?.name || ''},`
    : '';
  const pString = (
    <Box sx={pStrStyle}>
      {event?.class_relation_id && <Groups2Icon sx={genderIconStyle} />}
      <p>{`Appt - ${event?.appointment_id} ,  ${event?.appt_status_information?.name || ''}: ${pName}, ${sType} `}</p>
      {event?.is_recurring_appt && (
        <HtmlTooltip
          title={
            <Typography color="inherit" variant="caption">
              Repeat appointment
            </Typography>
          }
        >
          <IconButton size="small">®</IconButton>
        </HtmlTooltip>
      )}
      <HtmlTooltip
        title={
          <Typography color="inherit" variant="caption">
            {event?.patient_information?.gender || ''}
          </Typography>
        }
      >
        <IconButton size="small">
          {event?.patient_information?.gender === 'Male' ? (
            <Man sx={{ color: '#49d364', fontSize: '1.5rem' }} />
          ) : (
            <Woman sx={{ color: '#f33cc7', fontSize: '1.5rem' }} />
          )}
        </IconButton>
      </HtmlTooltip>
    </Box>
  );

  return (
    <>
      <Box
        onMouseEnter={() => {
          setShowModal(true);
        }}
        onMouseLeave={() => {
          setShowModal(false);
        }}
      >
        <Box sx={iconsWrapper}>
          {event?.telehealth_status === 'Video' && (
            <IconButton>
              <VideocamIcon />
            </IconButton>
          )}
          {event?.telehealth_status === 'Audio' && (
            <IconButton>
              <MicIcon />
            </IconButton>
          )}
          <IconButton>
            <TextsmsIcon />
          </IconButton>
          <IconButton>
            <WhatsAppIcon />
          </IconButton>
          <IconButton>
            <DescriptionIcon />
          </IconButton>
          <IconButton>
            <ReceiptIcon />
          </IconButton>

          {event?.comment && (
            <HtmlTooltip
              title={
                <Typography color="inherit" variant="caption">
                  {event?.comment}
                </Typography>
              }
            >
              <IconButton>
                <InsertCommentIcon sx={{ fontSize: '1.25rem !important' }} />
              </IconButton>
            </HtmlTooltip>
          )}
        </Box>
        {showModal && <AppointmentInformation event={event} showModal={showModal} />}

        <Box>
          <Typography>{pString}</Typography>
          {event?.notes && (
            <>
              <Typography
                variant="h3"
                gutterBottom
                sx={{
                  fontSize: '1.3rem',
                }}
              >
                Notes:
              </Typography>
              <ListItem
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-start',
                  textAlign: 'left',
                  alignItems: 'flex-start',
                }}
              >
                {event?.notes?.length > 0 ? (
                  event?.notes?.map((item) => (
                    <ListItemText
                      primary={
                        <>
                          <Typography variant="h3">{item?.note || 'Not Available'}</Typography>
                          <br />
                        </>
                      }
                    />
                  ))
                ) : (
                  <Typography variant="h6">{'No Notes'}</Typography>
                )}
              </ListItem>
            </>
          )}
        </Box>
      </Box>
    </>
  );
};
export default ApptCard;
const msgStyle = {
  // display: 'flex',
  // alignItems: 'center',
  '.MuiSvgIcon-root': {
    fontSize: '1rem',
    marginLeft: '3px',
    fill: '#fff',
  },
};
const pStrStyle = {
  display: 'flex',
  alignItems: 'center',
  p: {
    fontSize: '12px',
    fontWeight: 'bold',
  },
};
const genderIconStyle = {
  fontSize: '1rem',
  color: '#fff !important',
  // marginLeft: '5px',
  marginRight: '5px',
};

const iconsWrapper = {
  display: 'flex',
  position: 'absolute',
  right: '0',
  top: '0',
  justifyContent: 'start',
  '.MuiIconButton-root': {
    padding: '1px',
  },
  '.MuiSvgIcon-root': {
    fontSize: '.8rem',
    // marginLeft: '3px',
    // fill: '#fff',
  },
};
