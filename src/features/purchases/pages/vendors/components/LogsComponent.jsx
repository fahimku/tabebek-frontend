import * as React from 'react';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';

import { getDateFormate } from 'src/constants/helper';
import { StyledActivityComment, StyledTimeLine } from 'src/services/shared/sharedStyle';

const LogsComponent = ({ logsData }) => {
  return (
    <StyledTimeLine>
      {logsData?.map((item, index) => {
        let activityLogJson = null;

        try {
          // Safely parse activity_log
          activityLogJson = item?.activity_log ? JSON.parse(item.activity_log) : null;
        } catch (error) {
          console.error('Invalid JSON in activity_log:', item?.activity_log, error);
        }

        const userName = item?.user_information?.name || 'Unknown User';
        const msg = item?.message || '';
        const isComment = item?.comment || '';
        const logDate = item?.process_date ? getDateFormate(new Date(item.process_date)) : 'Unknown Date';
        const logTime = item?.process_date ? new Date(item.process_date).toLocaleTimeString() : 'Unknown Time';

        return (
          <React.Fragment key={index}>
            {/* Render activity log if valid */}
            {Array.isArray(activityLogJson) &&
              activityLogJson.map((activityItem, subIndex) => {
                if (!activityItem || typeof activityItem !== 'object') return null;

                return (
                  <TimelineItem key={`${item.id}-${subIndex}`}>
                    <TimelineSeparator>
                      <TimelineDot variant="outlined" color="primary" />
                      <TimelineConnector />
                    </TimelineSeparator>
                    <TimelineContent>
                      <b>{userName}</b> changed the value of
                      <b> {activityItem?.id || 'N/A'} </b>
                      from
                      <b> {activityItem?.prevValue || 'N/A'} </b>
                      to
                      <b> {activityItem?.newLog || 'N/A'} </b>
                      on
                      <b> {logDate} </b> at <b> {logTime} </b>.
                    </TimelineContent>
                  </TimelineItem>
                );
              })}

            {/* Render main log */}
            <TimelineItem key={item.id}>
              <TimelineSeparator>
                <TimelineDot variant="outlined" color="primary" />
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent>
                <b>{msg}</b> by <b>{userName}</b> at <b>{logDate}</b> <b>{logTime}</b>
                {isComment && (
                  <StyledActivityComment direction="row" spacing={1}>
                    {isComment}
                  </StyledActivityComment>
                )}
              </TimelineContent>
            </TimelineItem>
          </React.Fragment>
        );
      })}
    </StyledTimeLine>
  );
};

export default LogsComponent;
