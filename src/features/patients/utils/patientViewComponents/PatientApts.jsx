import React, { useState } from 'react';
import { Avatar, Box, Divider, Grid, ToggleButton, Typography } from '@material-ui/core';
import { t } from 'i18next';
import MuiDialog from '../../../../components/form/MuiDialog';
import MuiToggle from '../../../../components/ui/MuiToggle';
import { AptCard, MedicalApprovalwrapper } from '../../styles';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const PatientApts = () => {
  const { PatientDetailObj } = useSelector((state) => state.PatientSlice);
  const { upcommintAppt, historyAppt } = PatientDetailObj;
  const [show, setShow] = useState('active');

  return (
    <>
      <AptCard>
        <Box className="titleWrapper">
          <Typography className="title">{t('Appointment')}</Typography>
          <Box>
            <MuiToggle>
              <ToggleButton value="active" onClick={() => setShow('active')}>
                {t('Upcoming Apt.')}
              </ToggleButton>
              <ToggleButton value="history" onClick={() => setShow('history')}>
                {t('History')}
              </ToggleButton>
            </MuiToggle>
          </Box>
        </Box>
        {show === 'active' ? (
          <Box className="ourterWrapper" sx={{ height: '9rem' }}>
            <Box className="listWrapper">
              {upcommintAppt?.map((item) => (
                <Box className="aptCard">
                  <Box className="textWrapper">
                    <Typography className="text1">appointment ID</Typography>
                    <Typography className="text2">({item?.appointment_id})</Typography>
                  </Box>
                  <Divider orientation="vertical" />
                  <Box className="textWrapper">
                    <Typography className="text1">Date</Typography>
                    <Typography className="text2">{item?.date}</Typography>
                  </Box>
                  <Box className="textWrapper">
                    <Typography className="text1">Time</Typography>
                    <Typography className="text2">{`${item?.start_time}-${item?.end_time}(${item?.duration})`}</Typography>
                  </Box>
                  <Divider orientation="vertical" />
                  <Box textAlign="center">
                    <Typography className="text2">practitioner</Typography>
                    <Typography className="text1">{item?.practitioner_name}</Typography>
                  </Box>
                  <Divider orientation="vertical" />
                  <Link to="#" className="see_more">
                    See more
                  </Link>
                </Box>
              ))}
            </Box>
          </Box>
        ) : (
          <Box className="ourterWrapper" sx={{ height: '9rem' }}>
            <Box className="listWrapper">
              {historyAppt?.map((item) => (
                <Box className="aptCard">
                  <Box className="textWrapper">
                    <Typography className="text1">appointment ID</Typography>
                    <Typography className="text2">{item?.appointment_id}</Typography>
                  </Box>
                  <Divider orientation="vertical" />
                  <Box className="textWrapper">
                    <Typography className="text1">Date</Typography>
                    <Typography className="text2">{item?.date}</Typography>
                  </Box>
                  <Box className="textWrapper">
                    <Typography className="text1">Time</Typography>
                    <Typography className="text2">{`${item?.start_time}-${item?.end_time}(${item?.duration})`}</Typography>
                  </Box>
                  <Divider orientation="vertical" />
                  <Box textAlign="center">
                    <Typography className="text2">practitioner</Typography>
                    <Typography className="text1">{item?.practitioner_name}</Typography>
                  </Box>
                  <Divider orientation="vertical" />
                  <Link to="#" className="see_more">
                    See more
                  </Link>
                </Box>
              ))}
            </Box>
          </Box>
        )}
      </AptCard>

      {show === 'invoice' && <></>}
    </>
  );
};

export default PatientApts;
