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

const PerformaActivityLogs = () => {
  const { singlePerformInvoice } = useSelector((state) => state.BillingSlice);
  // console.log(singlePerformInvoice);
  return (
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
          paddingLeft: '13px',
          paddingTop: '0',
          paddingBottom: '0',
        },
        '.MuiTimelineDot-root': {
          margin: '2px 0',
        },
      }}
    >
      {singlePerformInvoice?.invoice_log?.map((item) => {
        const activityLogJson = JSON.parse(item?.activity_log || null);
        var userName = `${item?.user_information?.name}: `;
        var msg = item?.message ? `${item?.message}, ` : '';
        var isComment = item?.comment ? `${item?.comment} ` : '';
        var logDate = `${getDateFormate(new Date(item?.process_date))}, `;
        var logTime = `${new Date(item?.process_date).toLocaleTimeString()}.`;
        var logString = `${userName} ${msg} ${logDate} ${logTime}`;
        return (
          <>
            {activityLogJson?.map((activityItem) => {
              var activityString = `${userName} ${activityItem || ''}.`;
              return (
                activityItem && (
                  <>
                    <TimelineItem key={item?.id}>
                      <TimelineSeparator>
                        <TimelineDot variant="outlined" color="primary" />
                        <TimelineConnector />
                      </TimelineSeparator>
                      <TimelineContent>{activityString}</TimelineContent>
                    </TimelineItem>
                  </>
                )
              );
            })}
            <TimelineItem key={item?.id}>
              <TimelineSeparator>
                <TimelineDot variant="outlined" color="primary" />
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent>
                {logString}

                {isComment && (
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
                )}
              </TimelineContent>
            </TimelineItem>
          </>
        );
      })}
    </Timeline>
  );
};
export default PerformaActivityLogs;
