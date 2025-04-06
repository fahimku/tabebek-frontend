import * as React from 'react';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';

import { getDateFormate } from 'src/constants/helper';
import { boxWrapper, StyledActivityComment, StyledTimeLine } from 'src/services/shared/sharedStyle';
import { json, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { PatientLogs } from '../../config/PatientApi';
import { Box, Button, IconButton } from '@mui/material';
import { ArrowDownward, ArrowUpward } from '@mui/icons-material';

const PatientActivityLogs = () => {
  const dispatch = useDispatch();
  const [logs, setLogs] = React.useState([]);
  const [showTopButton, setShowTopButton] = React.useState(false);
  const [showBottomButton, setShowDownButton] = React.useState(false);
  const timelineRef = React.useRef();
  const { id } = useParams();
  // const { logs } = useSelector((state) => state.PatientSlice);
  React.useEffect(() => {
    dispatch(PatientLogs(id))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setLogs(data?.data);
        }
      });
  }, []);
  const scrollToBottom = () => {
    if (timelineRef.current) {
      timelineRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  console.log({ logs });

  const handleScroll = () => {
    const scrollPosition = window.scrollY;
    const maxScroll = document.body.scrollHeight - window.innerHeight;

    setShowTopButton(scrollPosition > 200); // Show "Scroll to Top" button after scrolling down 200px
    setShowDownButton(scrollPosition < maxScroll - 200); // Show "Scroll to Bottom" button if not near the bottom
  };

  React.useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <Box sx={{ position: 'relative', overflowY: 'scroll', height: '100%' }} ref={timelineRef}>
      {showTopButton && (
        <IconButton
          color="primary"
          onClick={scrollToTop}
          sx={{
            position: 'fixed',
            bottom: 10,
            right: 5,
            zIndex: 999,
            width: 30,
            height: 30,
            borderRadius: '50%',
            bgcolor: (t) => t.palette.primary.main,
            color: 'white',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            ':hover': {
              bgcolor: (t) => t.palette.primary.light,
              color: 'white',
            },
          }}
        >
          <ArrowUpward fontSize="small" />
        </IconButton>
      )}

      {/* Scroll to Bottom Button */}
      {showBottomButton && (
        <IconButton
          color="primary"
          onClick={scrollToBottom}
          sx={{
            position: 'fixed',
            top: 70,
            right: 5,
            zIndex: 999,
            width: 30,
            height: 30,
            borderRadius: '50%',
            bgcolor: (t) => t.palette.primary.main,
            color: 'white',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            ':hover': {
              bgcolor: (t) => t.palette.primary.light,
              color: 'white',
            },
          }}
        >
          <ArrowDownward fontSize="small" />
        </IconButton>
      )}
      {logs.length > 0 && (
        <Box sx={boxWrapper}>
          <StyledTimeLine>
            {logs?.map((item, index) => {
              let activityLogJson = null;

              try {
                // Safely parse activity_logs
                activityLogJson =
                  item?.activity_logs !== 'null' && item?.activity_logs ? JSON.parse(item.activity_logs) : null;
              } catch (error) {
                console.error('Invalid JSON in activity_logs:', item?.activity_logs, error);
              }

              const userName = item?.user_information?.name || 'Unknown User';
              const msg = item?.message || '';
              const isComment = item?.comment || '';
              const logDate = item?.process_date ? getDateFormate(new Date(item.process_date)) : 'Unknown Date';
              const logTime = item?.process_date ? new Date(item.process_date).toLocaleTimeString() : 'Unknown Time';
              console.log('Activieyjson', activityLogJson);

              return (
                <React.Fragment key={index}>
                  {/* Render activity log if valid */}
                  {Array.isArray(activityLogJson) &&
                    activityLogJson.map((activityItem, subIndex) => {
                      if (!activityItem || typeof activityItem !== 'object') return null;
                      console.log(activityItem);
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
                            <b>
                              {' '}
                              {activityItem?.newLog?.id
                                ? activityItem?.newLog?.name
                                : activityItem?.newLog || 'N/A'}{' '}
                            </b>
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
        </Box>
      )}
    </Box>
  );
};

export default PatientActivityLogs;
