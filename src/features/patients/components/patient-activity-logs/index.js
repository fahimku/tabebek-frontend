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
import { pWrapper } from '../AddUpdatePatient';

const PatientActivityLogs = () => {
  const { singlePatientView } = useSelector((state) => state.PatientSlice);
  var fDate = `${
    singlePatientView?.patient_created?.created_at
      ? getDateFormate(new Date(singlePatientView?.patient_created?.created_at))
      : ''
  }, `;
  var fTime = `${
    singlePatientView?.patient_created?.created_at
      ? new Date(singlePatientView?.patient_created?.created_at).toLocaleTimeString()
      : ''
  }.`;

  return (
    <>
      <Box sx={pWrapper}>
        <StyledTimeLine>
          <TimelineItem>
            <TimelineSeparator>
              <TimelineDot variant="outlined" color="primary" />
              <TimelineConnector />
            </TimelineSeparator>
            <TimelineContent>{`Created By: ${singlePatientView?.patient_created?.name} on ${fDate} ${fTime}`}</TimelineContent>
          </TimelineItem>
          {singlePatientView?.patient_log?.map((item) => {
            // console.log(item?.activity_logs);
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
      </Box>
    </>
  );
};

export default PatientActivityLogs;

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
