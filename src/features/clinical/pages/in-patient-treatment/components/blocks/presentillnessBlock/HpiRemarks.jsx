import React from 'react';
import { Box } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { PatientHistoryBox } from 'src/features/clinical/styles';
import { handleHpiRemarks } from 'src/features/clinical/config/ClinicalSlice';

const HpiRemarks = () => {
  const dispatch = useDispatch();
  const { hpi_remarks, SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  const handleChange = (newValue) => {
    dispatch(handleHpiRemarks(newValue));
  };
  const disabledStatus = SingleAptClinicObj?.clinic_note_status === 'Finalize';

  return (
    <PatientHistoryBox>
      <Box className="body">
        <MuiTextField
          name="search"
          disabled={disabledStatus}
          label={t('HPI Notes')}
          rows="3"
          multiline={true}
          inputValue={hpi_remarks?.title}
          changehandler={(newValue) => handleChange(newValue)}
        />
      </Box>
    </PatientHistoryBox>
  );
};

export default HpiRemarks;
