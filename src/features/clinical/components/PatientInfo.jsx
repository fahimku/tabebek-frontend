import { Collapse, Grid, Typography } from '@mui/material';
import { Box } from '@mui/system';
import { t } from 'i18next';
import React from 'react';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { CollapseStyle, SubTitle } from '../../../services/shared/sharedStyle';
import { PatientBasicInfo } from '../../patients/styles';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import { getDateFormate } from 'src/constants/helper';
import moment from 'moment';
import { fTimeString } from 'src/utils/formatTime';

const PatientInfo = () => {
  const [isCollapse, setIsCollapse] = useState(false);
  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  // console.log({ SingleAptClinicObj });

  const dob = SingleAptClinicObj?.date_of_birth ? moment(SingleAptClinicObj?.date_of_birth).format('DD-MM-YYYY') : '';

  return (
    <>
      <PatientBasicInfo justifyContent="space-between">
        <Box
          className="upperPart"
          onClick={() => setIsCollapse(!isCollapse)}
          sx={{
            backgroundColor: 'rgb(244, 246, 248)',
          }}
        >
          <Grid container>
            <Grid item xs={12} sm={4} md={3}>
              <CollapseStyle>
                <Typography className="title">{t('Name')}:</Typography>
                <Typography
                  className="content"
                  sx={{
                    width: '100%',
                  }}
                >
                  {/* SingleAptClinicObj?.date_of_birth |  */}
                  {SingleAptClinicObj?.name || '-'}
                </Typography>
              </CollapseStyle>
            </Grid>
            <Grid item xs={12} sm={4} md={1}>
              <CollapseStyle>
                <Typography className="title">{t('MRN')}:</Typography>
                <Typography className="content">{SingleAptClinicObj?.patient_mrn || '-'}</Typography>
              </CollapseStyle>
            </Grid>
            <Grid item xs={12} sm={4} md={2}>
              <CollapseStyle>
                <Typography className="title">{t('Gender')}:</Typography>
                <Typography className="content">{SingleAptClinicObj?.gender || '-'}</Typography>
              </CollapseStyle>
            </Grid>
            <Grid item xs={12} sm={4} md={2}>
              <CollapseStyle>
                <Typography className="title">{t('Nationality')}:</Typography>
                <Typography className="content">{SingleAptClinicObj?.country_name || '-'}</Typography>
              </CollapseStyle>
            </Grid>
            <Grid item xs={12} sm={4} md={2}>
              <CollapseStyle>
                <Typography className="title">{t('Phone')}:</Typography>
                <Typography className="content">{SingleAptClinicObj?.phone || '-'}</Typography>
              </CollapseStyle>
            </Grid>
            <Grid item xs={12} sm={4} md={2} textAlign="right" position="absolute" right="10px">
              {isCollapse ? <ExpandLess /> : <ExpandMore />}
            </Grid>
          </Grid>
        </Box>
        <Collapse in={isCollapse}>
          <Grid
            container
            sx={{
              padding: '10px',
              // backgroundColor: 'rgb(244, 246, 248)',
            }}
          >
            <Grid item xs={12} sm={4} md={3}>
              <CollapseStyle>
                <Typography className="title">{t('DOB | Age')}:</Typography>
                <Typography className="content">{`${dob} | ${SingleAptClinicObj?.age}`}</Typography>
              </CollapseStyle>
            </Grid>

            <Grid item xs={12} sm={4} md={1}>
              <CollapseStyle>
                <Typography className="title">{t('Visit Id')}:</Typography>
                <Typography className="content">{SingleAptClinicObj?.visit_id || '-'}</Typography>
              </CollapseStyle>
            </Grid>

            <Grid item xs={12} sm={4} md={2}>
              <CollapseStyle>
                <Typography className="title">{SingleAptClinicObj?.id_type}:</Typography>
                <Typography className="content">{SingleAptClinicObj?.iqama_id_no || '-'}</Typography>
              </CollapseStyle>
            </Grid>

            <Grid item xs={12} sm={4} md={2}>
              <CollapseStyle>
                <Typography className="title">{t('Date & Time')}:</Typography>
                <Typography className="content">
                  {`${
                    SingleAptClinicObj?.appointment_date
                      ? moment(SingleAptClinicObj?.appointment_date).format('DD-MM-YYYY')
                      : ''
                  } ${SingleAptClinicObj?.start_time ? fTimeString(SingleAptClinicObj?.start_time) : ''}` || '-'}
                </Typography>
              </CollapseStyle>
            </Grid>

            <Grid item xs={12} sm={4} md={2}>
              <CollapseStyle>
                <Typography className="title">{t('Visit Type')}:</Typography>
                <Typography className="content">{SingleAptClinicObj?.visit_type || '-'}</Typography>
              </CollapseStyle>
            </Grid>
          </Grid>
        </Collapse>
      </PatientBasicInfo>
    </>
  );
};

export default PatientInfo;

{
  /* <Box className="wrapper">
              <SubTitle>
                <span>{t('Name')}</span>
                {`: ${SingleAptClinicObj?.name || 'Rizwan ullah'}`}
              </SubTitle>
            </Box>
            <Box className="wrapper">
              <SubTitle>
                <span>{t('MRN')}</span>
                {`: ${SingleAptClinicObj?.patient_mrn || '1232'}`}
              </SubTitle>
            </Box>
            <Box className="wrapper">
              <SubTitle>
                <span>{t('Gender')}</span>
                {`: ${SingleAptClinicObj?.gender || 'Female'}`}
              </SubTitle>
            </Box>
            <Box className="wrapper">
              <SubTitle>
                <span>{t('Nationality')}</span>
                {`: ${SingleAptClinicObj?.country_name || 'Pakistani'}`}
              </SubTitle>
            </Box>
            <Box className="wrapper">
              <SubTitle>
                <span>{t('Mobile Number')}</span>
                {`: ${SingleAptClinicObj?.phone || '+9237363233'}`}
              </SubTitle>
            </Box> */
}
