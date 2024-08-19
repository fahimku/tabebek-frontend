import React from 'react';
import InsertCommentIcon from '@mui/icons-material/InsertComment';
import { Box, IconButton, Typography } from '@mui/material';
// import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import Groups2Icon from '@mui/icons-material/Groups2';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';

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
    <div>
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
    </div>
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
};
const genderIconStyle = {
  fontSize: '1rem',
  color: '#fff !important',
  // marginLeft: '5px',
  marginRight: '5px',
};
