import * as React from 'react';
import Timeline from '@mui/lab/Timeline';
import TimelineItem, { timelineItemClasses } from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import { useSelector } from 'react-redux';
import { Stack } from '@mui/material';
import { getDateFormate } from 'src/constants/helper';
import { useDispatch } from 'react-redux';
import { GetPatientAptLogs } from '../../config/PatientApi';
import { fSplitString } from 'src/utils/formatString';

const PatientApptActivityLogs = ({ selectedItem }) => {
  const dispatch = useDispatch();

  const [logData, setLogData] = React.useState([]);
  console.log(logData);

  React.useEffect(() => {
    dispatch(GetPatientAptLogs(selectedItem?.id))
      .unwrap()
      .then(({ data }) => {
        setLogData(data?.data);
      });
  }, []);

  return (
    <>
      <Timeline
        sx={{
          [`& .${timelineItemClasses.root}:before`]: {
            flex: 0,
            padding: 0,
          },
          '.MuiTimelineItem-root': {
            minHeight: '35px',
          },
          '.MuiTimelineContent-root': {
            fontSize: '14px',
            padding: '0px 16px',
          },
          '.MuiTimelineDot-root': {
            margin: '2px 0',
          },
        }}
      >
        {logData?.map((item) => {
          var userName = `${item?.user_information?.name || 'Rizwan Ullah'}: ` || '';
          var msg = item?.message ? `${item?.message}: ` : '';
          var logDate = `${getDateFormate(new Date(item?.action_date))}, `;
          var logTime = `${new Date(item?.action_date).toLocaleTimeString()}.`;
          var logString = ``;

          if (item?.message === 'Appointment Created') {
            logString = `${msg} with Appointment Id: ${item?.appointment_id}, ${logDate} ${logTime}`;
          }

          if (item?.message === 'Invoice Created') {
            var invString = item?.draft_number
              ? `Draft No.: ${item?.draft_number}`
              : `Receipt No.: ${item?.performa_number || item?.invoice_number}`;
            logString = `${item?.actual_type} ${msg} with ${invString}, ${logDate} ${logTime}`;
          }

          if (item?.message === 'Receipt Created') {
            var reciptString = item?.draft_number
              ? `Draft No.: ${item?.draft_number}`
              : `Receipt No.: ${item?.receipt_number}`;
            logString = `${msg} with ${reciptString}, ${logDate} ${logTime}`;
          }

          if (item?.message === 'Bulk Created') {
            logString = `${msg} ${logDate} ${logTime}`;
          }

          if (item?.message === 'Activity Log' && item?.properties) {
            var newString = `Changed from `;

            Object.entries(item?.properties?.old).forEach(([key1, value1]) => {
              Object.entries(item?.properties?.attributes).forEach(([key2, value2]) => {
                if (key1 === key2) {
                  newString += `${fSplitString(key1, '_')}: ${value1 || '" "'} to ${fSplitString(key2, '_')}: ${
                    value2 || '" "'
                  }`;
                }
              });
            });

            // logString = `${userName} ${msg} ${newString}, ${logDate} ${logTime}`;
            logString = `${msg} ${newString}, ${logDate} ${logTime}`;
          }

          return (
            <TimelineItem key={item?.id}>
              <TimelineSeparator>
                <TimelineDot variant="outlined" color="primary" />
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent>
                {logString}
                {/* <p>{`${logDate} ${logTime}`}</p> */}
              </TimelineContent>
            </TimelineItem>
          );
        })}
      </Timeline>
    </>
  );
};

export default PatientApptActivityLogs;
{
  //   var isComment = item?.comment ? `${item?.comment} ` : '';
  /* {isComment && (
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{
                      marginLeft: '1rem',
                      marginTop: '5px',
                      marginBottom: '5px',
                      width: '50%',
                      color: 'rgb(17, 141, 87)',
                      backgroundColor: 'rgba(34, 197, 94, 0.16)',
                      borderRadius: '5px',
                      padding: '5px',
                    }}
                  >
                    {isComment || ''}
                  </Stack>
                )} */
}
