import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import { useSelector } from 'react-redux';
import { StyledTimeLine } from 'src/services/shared/sharedStyle';
import {
  Box,
  // IconButton, Typography
} from '@mui/material';
import { useDispatch } from 'react-redux';
import { GetApptLogs } from '../config/AddUpdateApptApi';
import { fSplitString } from 'src/utils/formatString';
// import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
// import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { fTimeString } from 'src/utils/formatTime';

const ApptLogs = () => {
  const dispatch = useDispatch();
  const { singleApptData, singleApptLogs } = useSelector((state) => state?.AddUpdateApptSlice);
  const [isArrow, setArrow] = useState(false);

  const reschdlFromInfo = singleApptData?.reschedule_from_information || null;
  const reschdlToInfo = singleApptData?.reschedule_to_information || null;

  useEffect(() => {
    if (singleApptData?.id) {
      dispatch(GetApptLogs(singleApptData?.id));
    }
  }, [singleApptData?.id]);

  const handleApptLogs = () => {
    if (!isArrow) {
      dispatch(GetApptLogs(singleApptData?.id));
    }
    setArrow(!isArrow);
  };

  return (
    <>
      {/* <Box sx={apptLogStyle}>
        <Typography component="p">Logs</Typography>
        {isArrow ? (
          <ArrowDropDownIcon onClick={() => handleApptLogs()} />
        ) : (
          <ArrowDropUpIcon onClick={() => handleApptLogs()} />
        )}
      </Box> */}
      {/* {isArrow && ( */}
      <Box sx={apptLogStyle}>
        <StyledTimeLine>
          {singleApptLogs?.map((item) => {
            var userName = `${item?.created_information?.name || ''}: ` || '';
            var msg = item?.message ? `${item?.message}: ` : '';
            var logDate = moment(item?.action_date).format('DD-MM-YYYY') + " " + "," + " ";
            var logTime = `${moment(item?.action_date).format('h:mm A')}.`;
            var logString = ``;

            if (item?.message === 'Appointment Created') {
              logString = `${userName} ${msg} with Appointment Id: ${item?.appointment_id}, ${logDate} ${logTime}  `;
            }

            if (item?.message === 'Invoice Created') {
              var invString = item?.invoice_number || item?.performa_number
                ? `Receipt No.: ${item?.performa_number || item?.invoice_number}`
                : `Draft No.: ${item?.draft_number}`
              logString = `${userName} ${item?.actual_type} ${msg} with ${invString}, ${logDate} ${logTime}  `;
            }

            if (item?.message === 'Receipt Created') {
              var reciptString = item?.draft_number
                ? `Draft No.: ${item?.draft_number}`
                : `Receipt No.: ${item?.receipt_number}`;
              logString = `${userName} ${msg} with ${reciptString}, ${logDate} ${logTime}  `;
            }

            if (item?.message === 'Bulk Created') {
              logString = `${userName} ${msg} ${logDate} ${logTime} `;
            }

            if (item?.message === 'Activity Log' && item?.properties) {
              var newString = ` Changed from `;

              Object.entries(item?.properties?.old).forEach(([key1, value1]) => {
                Object.entries(item?.properties?.attributes).forEach(([key2, value2]) => {
                  if (key1 === key2) {
                    newString += `${fSplitString(key1, '_')}: ${value1 || '" "'} to ${fSplitString(key2, '_')} :  ${value2 || '" "  , '
                      }   ,  `;
                  }
                });
              });



              logString = userName + " " + msg + " " + newString + " " + logDate + logTime;
            }
            if (item?.message === "Repeat Appointment Created") {
              logString = userName + " " + "Create Repeat Appointment , " + " " + logDate + logTime;
            }

            if (item?.message === 'Note Activity Log' && item?.properties) {
              const newNote = item?.properties?.attributes?.note;
              const oldNote = item?.properties?.old?.note;

              // Determine if we're dealing with an update or create
              const isUpdate = typeof oldNote !== 'undefined';

              // Construct the appropriate message
              const action = isUpdate
                ? `Updated the note from "${oldNote}" to "${newNote}"`
                : `Created a "${newNote}" Note`;

              logString = `${userName} ${action} , ${logDate} ${logTime}`;
            }

            return (
              <TimelineItem key={item?.id}>
                <TimelineSeparator>
                  <TimelineDot variant="outlined" color="primary" />
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent>{logString}</TimelineContent>
              </TimelineItem>
            );
          })}
          {reschdlFromInfo?.id && (
            <TimelineItem>
              <TimelineSeparator>
                <TimelineDot variant="outlined" color="primary" />
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent>
                {`Appointment Rescheduled From: Appointment ID: ${reschdlFromInfo?.appointment_number}, ${`${moment(reschdlFromInfo?.appointment_date).format('DD-MM-YYYY')}, `} ${fTimeString(reschdlFromInfo?.start_time)}.`}
              </TimelineContent>
            </TimelineItem>
          )}

          {reschdlToInfo?.id && (
            <TimelineItem>
              <TimelineSeparator>
                <TimelineDot variant="outlined" color="primary" />
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent>
                {`Appointment Rescheduled To: Appointment ID: ${reschdlToInfo?.appointment_number}, ${`${moment(reschdlToInfo?.appointment_date).format('DD-MM-YYYY')}, `} 
                ${fTimeString(reschdlToInfo?.start_time)}.`}
              </TimelineContent>
            </TimelineItem>
          )}
        </StyledTimeLine>
      </Box>
      {/* )} */}
    </>
  );
};

export default ApptLogs;

const apptLogStyle = {
  marginTop: '1rem',
  marginBottom: '1rem',
  // display: 'flex',
  // justifyContent: 'flex-start',
  // alignItems: 'center',
  // width: '100%',
  // marginTop: '1rem',
  // marginBottom: '1rem',
  // '.MuiSvgIcon-root': {
  //   ':hover': {
  //     fill: '#FF706F!important',
  //   },
  // },
};
