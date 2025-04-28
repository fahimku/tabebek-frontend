import React from 'react';
import { Box, Typography, Divider } from '@mui/material';
import { useSelector } from 'react-redux';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import { t } from 'i18next';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import GroupsIcon from '@mui/icons-material/Groups';
import PersonIcon from '@mui/icons-material/Person';
import Groups2Icon from '@mui/icons-material/Groups2';
import Person2Icon from '@mui/icons-material/Person2';
import { Language } from '@mui/icons-material';
import ClinicalNxtPrevAppt from './ClinicalNxtPrevAppt';
import { ageCalculator } from 'src/constants/helper';

export default function ClinicalPInfoCard() {
  const navigate = useNavigate();
  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);
  const dob = SingleAptClinicObj?.date_of_birth ? moment(SingleAptClinicObj?.date_of_birth).format('DD-MM-YYYY') : '';
  const prvApptObj = SingleAptClinicObj?.next_previous_appointment?.previous_appt || null;
  const nxtApptObj = SingleAptClinicObj?.next_previous_appointment?.next_appt || null;
  const { age } = ageCalculator(SingleAptClinicObj?.date_of_birth);

  const renderGenderIcon = () => {
    if (SingleAptClinicObj?.class_relation_id) {
      return SingleAptClinicObj?.gender === 'Male' ? (
        <GroupsIcon sx={{ ...genderIconStyle, color: '#49d364  !important' }} />
      ) : (
        <Groups2Icon sx={{ ...genderIconStyle, color: '#f33cc7 !important  ' }} />
      );
    }
    return SingleAptClinicObj?.gender === 'Male' ? (
      <PersonIcon sx={{ ...genderIconStyle, color: '#49d364 !important ' }} />
    ) : (
      <Person2Icon sx={{ ...genderIconStyle, color: '#f33cc7  !important ' }} />
    );
  };

  return (
    <Box sx={containerStyle}>
      <Box sx={{ p: 2 }}>
        <Box
          className="styledLink"
          onClick={() => navigate(`/patient/update/${SingleAptClinicObj?.id}`)}
          sx={{ mb: 1 }}
        >
          <Typography variant="h6" fontWeight="bold">
            {`${SingleAptClinicObj?.patient_mrn || ''} - ${SingleAptClinicObj?.name || ''}`}
          </Typography>
        </Box>

        {/* Country */}
        <InfoRow label="Country">
          {SingleAptClinicObj?.country_name && (
            <HtmlTooltip title={<Typography variant="caption">{SingleAptClinicObj?.country_name}</Typography>}>
              <Box sx={iconTextStyle}>
                <Language fontSize="small" />
                <Typography variant="body2" ml={0.5}>
                  {SingleAptClinicObj?.country_name}
                </Typography>
              </Box>
            </HtmlTooltip>
          )}
        </InfoRow>

        {/* Gender */}
        <InfoRow label="Gender">
          {SingleAptClinicObj?.gender && (
            <HtmlTooltip title={<Typography variant="caption">{SingleAptClinicObj?.gender}</Typography>}>
              <Box sx={iconTextStyle}>
                {renderGenderIcon()}
                <Typography variant="body2" ml={0.5}>
                  {SingleAptClinicObj?.gender}
                </Typography>
              </Box>
            </HtmlTooltip>
          )}
        </InfoRow>

        {/* Age */}
        <InfoRow label="Age">
          <Typography variant="body2">
            {`${age?.years || 0} Year, ${age?.month || 0} Month, ${age?.days || 0} days`}
          </Typography>
        </InfoRow>
        {/* Insurance company */}
        {SingleAptClinicObj?.patient_type === 'Insurance' && (
          <InfoRow label="Insurance Company">
            <Typography variant="p" fontWeight="bold" fontSize={14}>
              {SingleAptClinicObj?.patient_insurance_information?.insurance_name || ''}
            </Typography>
          </InfoRow>
        )}
        {/* Credit company */}
        {SingleAptClinicObj?.patient_type === 'Credit' && (
          <InfoRow label="Credit Company">
            <Typography variant="p" fontWeight="bold" fontSize={14}>
              {SingleAptClinicObj?.patient_credit_information?.credit_name || ''}
            </Typography>
          </InfoRow>
        )}
      </Box>

      <Divider />
      <ClinicalNxtPrevAppt nxtApptObj={nxtApptObj} prvApptObj={prvApptObj} />
    </Box>
  );
}

const InfoRow = ({ label, children }) => (
  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
    <Typography variant="body2" color="textSecondary">
      {label}
    </Typography>
    <Box sx={{ display: 'flex', alignItems: 'center' }}>{children}</Box>
  </Box>
);

const containerStyle = {
  width: '100%',
  borderRadius: 2,
  boxShadow: 3,
  bgcolor: 'white',
  display: 'flex',
  flexDirection: 'column',
  borderTop: '2px solid #007BFF',
  height: '100%',
};

const iconTextStyle = {
  display: 'flex',
  alignItems: 'center',
  color: 'text.secondary',
};

const genderIconStyle = {
  fontSize: '1.3rem',
  mr: 0.5,
};
