import { Avatar, IconButton, Typography } from '@material-ui/core';
import { Box } from '@material-ui/system';
import { t } from 'i18next';
import React from 'react';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import { SubTitle, TitleValue } from '../../../../services/shared/sharedStyle';
import { PatientBasicInfo, PatientBox } from '../../styles';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { greenMale, volitWomen } from '../../../../constants/images';
// import Face2Icon from "@mui/icons-material/Face2";
// import FaceIcon from "@mui/icons-material/Face";

const BasicInfo = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { PatientDetailObj } = useSelector((state) => state.PatientSlice);
  return (
    <>
      <PatientBasicInfo height="13.4rem" justifyContent="flex-start">
        <Box className="upperPart">
          {/* {PatientDetailObj?.gender === "Male" ? <FaceIcon /> : <Face2Icon />} */}
          <Avatar src={PatientDetailObj?.gender === 'Male' ? greenMale : volitWomen} />
          <Box>
            <Typography className="name">{PatientDetailObj?.first_name}</Typography>
            <Typography className="mrn">{`${PatientDetailObj?.patient_mrn} (MRN)`}</Typography>
          </Box>
          {/* <IconButton className="editIcon" onClick={() => navigate(`/patient/update/${id}`)}>
            <BorderColorIcon />
          </IconButton> */}
        </Box>
        <Box className="lowerPart">
          <Box className="wrapper">
            <SubTitle>{PatientDetailObj?.id_type || '-'}</SubTitle>
            <TitleValue>{PatientDetailObj?.iqama_id_no || '-'}</TitleValue>
          </Box>
          <Box className="wrapper">
            <SubTitle>{t('DOB | Age')}</SubTitle>
            <TitleValue>{`${PatientDetailObj?.date_of_birth} | ${PatientDetailObj?.age}` || '-'}</TitleValue>
          </Box>
          {/* <Box className="wrapper">
            <SubTitle>{t("Age")}</SubTitle>
            <TitleValue>{PatientDetailObj?.age || "-"}</TitleValue>
          </Box> */}
          <Box className="wrapper">
            <SubTitle>{t('Gender')}</SubTitle>
            <TitleValue>{PatientDetailObj?.gender || '-'}</TitleValue>
          </Box>
          <Box className="wrapper">
            <SubTitle>{t('Nationality')}</SubTitle>
            <TitleValue>{PatientDetailObj?.country_name || '-'}</TitleValue>
          </Box>
          <Box className="wrapper">
            <SubTitle>{t('Mobile Number')}</SubTitle>
            <TitleValue>{PatientDetailObj?.phone || '-'}</TitleValue>
          </Box>
        </Box>
      </PatientBasicInfo>
    </>
  );
};

export default BasicInfo;
