import React from 'react';
import InsertCommentIcon from '@mui/icons-material/InsertComment';
import { Box, IconButton, Typography } from '@mui/material';
// import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import Groups2Icon from '@mui/icons-material/Groups2';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import VideocamIcon from '@mui/icons-material/Videocam';
import MicIcon from '@mui/icons-material/Mic';
import TextsmsIcon from '@mui/icons-material/Textsms';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import DescriptionIcon from '@mui/icons-material/Description';
import ReceiptIcon from '@mui/icons-material/Receipt';

const ApptCard = ({ event }) => {
  // console.log(event, 'ASF');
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
      <p>{` ${event?.appt_status_information?.name || ''}: ${pName}, ${sType} `}</p>
    </Box>
  );

  return (
    <Box>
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
      </Box>
      <Box>
        {pString}
        <span
          style={{
            color: event?.patient_information?.gender === 'Male' ? '#49d364' : '#f33cc7',
          }}
        >
          {event?.patient_information?.gender || ''}
          {event?.comment && (
            <HtmlTooltip
              title={
                <Typography color="inherit" variant="caption">
                  {event?.comment}
                </Typography>
              }
            >
              <IconButton sx={msgStyle}>
                <InsertCommentIcon />
              </IconButton>
            </HtmlTooltip>
          )}
        </span>
        {/* {event?.comment && (
        <HtmlTooltip
          title={
            <Typography color="inherit" variant="caption">
              {event?.comment}
            </Typography>
          }
        >
          <Box sx={msgStyle}>
            <InsertCommentIcon />
          </Box>
        </HtmlTooltip>
      )} */}
      </Box>
    </Box>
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
