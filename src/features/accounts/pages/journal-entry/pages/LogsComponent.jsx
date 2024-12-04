// import * as React from 'react';
// import Timeline from '@mui/lab/Timeline';
// import TimelineItem, { timelineItemClasses } from '@mui/lab/TimelineItem';
// import TimelineSeparator from '@mui/lab/TimelineSeparator';
// import TimelineConnector from '@mui/lab/TimelineConnector';
// import TimelineContent from '@mui/lab/TimelineContent';
// import TimelineDot from '@mui/lab/TimelineDot';
// import { Stack, Typography } from '@mui/material';

// const LogsComponent = ({ data }) => {
//   return (
//     <Timeline
//       sx={{
//         [`& .${timelineItemClasses.root}:before`]: {
//           flex: 0,
//           padding: 0,
//         },
//         '.MuiTimelineItem-root': {
//           minHeight: '35px',
//         },
//         '.MuiTimelineContent-root': {
//           fontSize: '14px',
//           paddingLeft: '13px',
//           paddingTop: '0',
//           paddingBottom: '0',
//         },
//         '.MuiTimelineDot-root': {
//           margin: '2px 0',
//         },
//       }}
//     >
//       {data &&
//         data?.entry_log &&
//         data?.entry_log.length > 0 &&
//         data?.entry_log?.map((item) => {
//           return (
//             <TimelineItem key={item?.id}>
//               <TimelineSeparator>
//                 <TimelineDot variant="outlined" color="primary" />
//                 <TimelineConnector />
//               </TimelineSeparator>

//               <TimelineContent>
//                 <Typography component={'span'}>
//                   {item?.user_information?.name || ''} :{' '}
//                   <Typography component={'span'}>
//                     {' '}
//                     <Typography
//                       component={'span'}
//                       color={item?.message?.startsWith('D') ? 'rgb(168 168 168)' : 'rgb(17 141 120)'}
//                     >
//                       {' '}
//                       {item?.message?.startsWith('D') ? 'Draft' : 'Approved'}{' '}
//                     </Typography>
//                     {(item?.message?.startsWith('D')
//                       ? item?.message?.replace('Draft ', '')
//                       : item?.message?.replace('Approved ', '')) || ''}{' '}
//                     ,<Typography component={'span'}> {item?.process_date || ''} </Typography>{' '}
//                   </Typography>{' '}
//                 </Typography>
//                 {item?.comment && (
//                   <Stack
//                     direction="row"
//                     spacing={1}
//                     sx={{
//                       marginLeft: '1rem',
//                       marginTop: '5px',
//                       marginBottom: '5px',
//                       width: '50%',
//                       color: 'rgb(17, 141, 87)',
//                       backgroundColor: 'rgba(34, 197, 94, 0.16)',
//                       borderRadius: '5px',
//                       padding: '5px',
//                     }}
//                   >
//                     {item?.comment || ''}
//                   </Stack>
//                 )}
//               </TimelineContent>
//             </TimelineItem>
//           );
//         })}
//     </Timeline>
//   );
// };
// export default LogsComponent;

import * as React from 'react';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import { useSelector } from 'react-redux';
import { getDateFormate } from 'src/constants/helper';
import { StyledActivityComment, StyledTimeLine } from 'src/services/shared/sharedStyle';
import moment from 'moment';
import { Box } from '@mui/material';

const LogsComponent = ({ data }) => {
  var fDate = `${
    data?.patient_created?.created_at ? getDateFormate(new Date(data?.patient_created?.created_at)) : ''
  }, `;
  var fTime = `${
    data?.patient_created?.created_at ? new Date(data?.patient_created?.created_at).toLocaleTimeString() : ''
  }.`;

  console.log('data ::::', data);

  return (
    <StyledTimeLine>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot variant="outlined" color="primary" />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>{`Created By: ${data?.patient_created?.name} on ${fDate} ${fTime}`}</TimelineContent>
      </TimelineItem>

      {data?.entry_log?.length > 0 &&
        data?.entry_log?.map((item) => {
          const activityLogJson = JSON.parse(item?.activity_logs || null);
          var logDate = `${item?.created_at ? getDateFormate(new Date(item?.created_at)) : ''}, `;
          var logTime = `${item?.created_at ? new Date(item?.created_at).toLocaleTimeString() : ''}.`;

          return (
            <>
              <TimelineItem key={item?.id}>
                <TimelineSeparator>
                  <TimelineDot variant="outlined" color="primary" />
                  <TimelineConnector />
                </TimelineSeparator>
                <Box>
                  {activityLogJson?.length > 0 &&
                    activityLogJson?.map((ai) => {
                      var userName = ai?.updatedBy || "' '";
                      var type = ai?.id || "' '";
                      var prevValue = ai?.prevValue || "' '";
                      var msg = ai?.newLog || "' '";
                      return (
                        ai && (
                          <TimelineContent>
                            <b>{userName} </b>
                            changed value of <b> {type} </b>
                            from
                            <b> {prevValue} </b>
                            to
                            <b> {msg} </b>
                            at
                            <b> {logDate} </b>
                            <b> {logTime} </b>
                          </TimelineContent>
                        )
                      );
                    })}
                </Box>
              </TimelineItem>
            </>
          );
        })}
    </StyledTimeLine>
  );
};

export default LogsComponent;

// var activityString =
//   <b>{userName}</b> +
//   'changed value of ' +
//   <b>{type}</b> +
//   'from' +
//   <b>{prevValue}</b> +
//   'to' +
//   <b>{msg}</b> +
//   'at' +
//   <b>{logDate}</b> +
//   <b>{logTime}</b> +
//   '.';
