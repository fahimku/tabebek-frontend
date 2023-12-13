import * as React from 'react';
import Timeline from '@mui/lab/Timeline';
import TimelineItem, { timelineItemClasses } from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import { Stack, Typography } from '@mui/material';

const LogsComponent = ({ data }) => {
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
      {data &&
        data?.entry_log &&
        data?.entry_log.length > 0 &&
        data?.entry_log?.map((item) => {
          // const userName = `${item?.user_information?.name}: `;
          // const msg = item?.message ? `${item?.message}, ` : '';
          // const isComment = item?.comment ? `${item?.comment} ` : '';
          // const logDate = `${getDateFormate(new Date(item?.process_date))}, `;
          // const logTime = `${new Date(item?.process_date).toLocaleTimeString()}.`;
          // const logString = `${userName} ${msg} ${logDate} ${logTime}`;
          console.log('item', item);
          return (
            <TimelineItem key={item?.id}>
              <TimelineSeparator>
                <TimelineDot variant="outlined" color="primary" />
                <TimelineConnector />
              </TimelineSeparator>

              <TimelineContent>
                <Typography component={'span'}>
                  {item?.user_information?.name || ''} :{' '}
                  <Typography component={'span'}>
                    {' '}
                    {item?.message || ''} , <Typography component={'span'}> {item?.process_date || ''} </Typography>{' '}
                  </Typography>{' '}
                </Typography>
                {item?.comment && (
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
                    {item?.comment || ''}
                  </Stack>
                )}
              </TimelineContent>
            </TimelineItem>
          );
        })}
    </Timeline>
  );
};
export default LogsComponent;
