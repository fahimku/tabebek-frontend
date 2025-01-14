import React, { useState } from 'react';
import InsertCommentIcon from '@mui/icons-material/InsertComment';
import { Box, Divider, IconButton, Typography } from '@mui/material';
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
import { Man, Woman } from '@mui/icons-material';
import MuiModal from 'src/components/ui/MuiModal';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import AppointmentInformation from './AppointmentInformation';
import ApptInfo from './ApptInfo';
import { useDispatch } from 'react-redux';
import { handleApptHoverCard } from '../../add-update-appt/config/AddUpdateApptSlice';

const ApptCard = ({ event }) => {
  const dispatch = useDispatch();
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
      <p>{` ${event?.appt_status_information?.name || ''}: ${pName}, ${sType} `}</p>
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
          console.log('ASFD');
          setShowModal(true);
          dispatch(
            handleApptHoverCard({
              isHover: true,
              newEvent: event,
            })
          );
        }}
        onMouseLeave={() => {
          setShowModal(false);
          // dispatch(
          //   handleApptHoverCard({
          //     isHover: false,
          //     newEvent: event,
          //   })
          // )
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
        <ApptInfo event={event} showModal={showModal} setShowModal={setShowModal} />
        {/* <AppointmentInformation event={event} showModal={showModal} /> */}

        <Box>
          {pString}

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
