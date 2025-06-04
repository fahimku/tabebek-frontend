import React, { useState, useEffect } from 'react';
import { Box, Grid } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { SingleAptClinicView } from '../../../../config/ClinicalApi';
import { StyledTimeLine } from '../../../../../../services/shared/sharedStyle';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import { getDateFormate } from 'src/constants/helper';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';

const Logs = ({ setIsDraft, disabledStatus }) => {
  const dispatch = useDispatch();
  const { pathname, state } = useLocation();
  const aptId = pathname?.split('/')[3];
  const {SingleAptClinicObj, activityLogs} = useSelector((state) => state.ClinicalSlice); 

  useEffect(() => {
      dispatch(SingleAptClinicView(aptId));
    }, []);

  return (
    <>
     <Grid item xs={12}>
      <HeadTitle sx={{ mb: 2 }}>{t('Logs')}</HeadTitle>
      <Box sx={{ height: '750px', overflowY: 'auto' }}>
        <StyledTimeLine>
          {SingleAptClinicObj && SingleAptClinicObj?.logs.length > 0 ?
            SingleAptClinicObj?.logs?.map((item, index) => {
              // console.log(item?.activity_logs);
              const activityLogJson = JSON.parse(item?.activity_log || null);
              var logDate = `${item?.process_date ? getDateFormate(new Date(item?.process_date)) : ''}, `;
              var logTime = `${item?.process_date ? new Date(item?.process_date).toLocaleTimeString() : ''}.`;
              return (
                <>
                  <TimelineItem key={index}>
                    <TimelineSeparator>
                      <TimelineDot variant="outlined" color="primary" />
                      <TimelineConnector />
                    </TimelineSeparator>
                    <Box>
                      <TimelineContent>
                          <b>{item?.message || "N/A"} </b>
                          by <b>{item?.user_information?.name || "N/A"} </b>
                          at
                          <b> {logDate} </b>
                          <b> {logTime} </b>
                        </TimelineContent>
                      {/* {activityLogJson && activityLogJson?.length > 0 ? (
                        activityLogJson?.map((ai) => {
                          var userName = item?.user_information?.name || "' '";
                          var type = ai?.id || "' '";
                          var prevValue = ai?.prevValue?.title ? ai?.prevValue?.title : ai?.prevValue;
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
                        })
                      ) : (
                        <TimelineContent>
                          <b>{item?.message} </b>
                          by <b>{item?.user_information?.name} </b>
                          at
                          <b> {logDate} </b>
                          <b> {logTime} </b>
                        </TimelineContent>
                      )} */}
                    </Box>
                  </TimelineItem>
                </>
              );
            })
          :
          <Box sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
          }}>
            There are no records to display
          </Box>
          }
        </StyledTimeLine>
      </Box>
      </Grid>
    </>
  );
};

export default Logs;
