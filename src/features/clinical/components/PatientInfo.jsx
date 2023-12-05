import { Avatar, Collapse } from '@mui/material';
import { Box } from '@mui/system';
import { t } from 'i18next';
import React from 'react';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { SubTitle } from '../../../services/shared/sharedStyle';
import { PatientBasicInfo } from '../../patients/styles';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';

const PatientInfo = () => {
  const [isCollapse, setIsCollapse] = useState(false);
  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  return (
    <>
      <PatientBasicInfo justifyContent="space-between">
        <Box
          className="upperPart"
          onClick={() => setIsCollapse(!isCollapse)}
          // onMouseOver={() => setIsCollapse(!isCollapse)}
        >
          <Avatar
            src={
              SingleAptClinicObj?.gender === 'Male' ? '/assets/avatars/avatar_12.jpg' : '/assets/avatars/avatar_11.jpg'
            }
          />
          <Box className="wrapper">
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
          </Box>
          {isCollapse ? <ExpandLess /> : <ExpandMore />}
        </Box>
        <Collapse in={isCollapse}>
          <Box className="lowerPart">
            <Box className="wrapper">
              <SubTitle>
                <span>{t('DOB | Age')}</span> : {SingleAptClinicObj?.date_of_birth | SingleAptClinicObj?.age || '-'}
              </SubTitle>
            </Box>
            <Box className="wrapper">
              <SubTitle>
                <span>{t('Gender')}</span> : {SingleAptClinicObj?.gender || '-'}
              </SubTitle>
            </Box>
            <Box className="wrapper">
              <SubTitle>
                <span>{t('Nationality')}</span> : {SingleAptClinicObj?.country_name || '-'}
              </SubTitle>
            </Box>
            <Box className="wrapper">
              <SubTitle>
                <span>{t('Mobile Number')}</span> : {SingleAptClinicObj?.phone || '-'}
              </SubTitle>
            </Box>
            <Box className="wrapper">
              <SubTitle>
                <span>{SingleAptClinicObj?.id_type}</span> : {SingleAptClinicObj?.iqama_id_no || '-'}
              </SubTitle>
            </Box>
            <Box className="wrapper">
              <SubTitle>
                <span>{t('Visit Id')}</span> : {SingleAptClinicObj?.visit_id || '-'}
              </SubTitle>
            </Box>
            <Box className="wrapper">
              <SubTitle>
                <span>{t('Date & Time')}</span> :{' '}
                {SingleAptClinicObj?.appointment_date & SingleAptClinicObj?.start_time || '-'}
              </SubTitle>
            </Box>
            <Box className="wrapper">
              <SubTitle>
                <span>{t('Visit Type')}</span> : {SingleAptClinicObj?.visit_type || '-'}
              </SubTitle>
            </Box>
            <Box className="wrapper">
              <SubTitle>
                <span>{t('Referred By')}</span> : {SingleAptClinicObj?.referred_by || '-'}
              </SubTitle>
            </Box>
            {/* <Box className="wrapper">
            <SubTitle>{t("Insurance")}</SubTitle>
            <TitleValue>{SingleAptClinicObj?.patient_mrn || "-"}</TitleValue>
          </Box>
          <Box className="wrapper">
            <SubTitle>{t("Policy Name")}</SubTitle>
            <TitleValue>{SingleAptClinicObj?.patient_mrn || "-"}</TitleValue>
          </Box>
          <Box className="wrapper">
            <SubTitle>{t("Policy Number")}</SubTitle>
            <TitleValue>{SingleAptClinicObj?.patient_mrn || "-"}</TitleValue>
          </Box>
          <Box className="wrapper">
            <SubTitle>{t("class")}</SubTitle>
            <TitleValue>{SingleAptClinicObj?.patient_mrn || "-"}</TitleValue>
          </Box> */}
          </Box>
        </Collapse>
      </PatientBasicInfo>
    </>
  );
};

export default PatientInfo;
