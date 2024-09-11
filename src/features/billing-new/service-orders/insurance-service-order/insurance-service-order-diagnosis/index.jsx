import { Box, IconButton, Skeleton, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import MuiTextField from 'src/components/form/MuiTextField';
import { handleCheifComplaints } from 'src/features/clinical/config/ClinicalSlice';
import { PatientHistoryBox } from 'src/features/clinical/styles';
import { handleInsurancePresentComplaints } from '../config/ServiceOrderInsuranceSlice';
import InsuranceProvisionalDiagnosis from './InsuranceProvisionalDiagnosis';
import InsuranceDiagnosisSerAndPkgs from './InsuranceDiagnosisSerAndPkgs';

const InsuranceSoDiagnosis = () => {
  const dispatch = useDispatch();
  const { presentComplaintArr } = useSelector((state) => state.ServiceOrderInsuranceSlice);
  const [value, setValue] = useState('');

  const handleAdd = () => {
    const index = presentComplaintArr?.findIndex((item) => item?.chief_complaint === value);
    if (value !== '') {
      if (index === -1) {
        dispatch(handleInsurancePresentComplaints({ check: 'add', value }));
        setValue('');
      } else {
        toast.warn('already added');
      }
    } else {
      toast.warn('should not be empty');
    }
  };
  const handleRemove = (deleteItemIdx) => {
    dispatch(handleInsurancePresentComplaints({ check: 'remove', index: deleteItemIdx }));
  };

  return (
    <>
      <PatientHistoryBox>
        <Box className="head">{t('present_complaint')}</Box>

        <Box className="body" sx={{ maxWidth: '500px', width: '100%' }}>
          <MuiTextField
            name="search"
            label={t('Cheif Complaint')}
            inputValue={value}
            changehandler={(newValue) => setValue(newValue)}
          >
            <IconButton aria-label="icon" onClick={() => handleAdd()} edge="end">
              <AddIcon />
            </IconButton>
          </MuiTextField>
          {presentComplaintArr?.map((item, i) => (
            <Box
              sx={{
                bgcolor: '#eaecf1',
                display: 'flex',
                maxWidth: '800px',
                width: '100%',
                justifyContent: 'space-between',
                borderRadius: '0.3125rem',
                p: '.5rem',
                pb: '.2rem',
                my: '.2rem',
              }}
            >
              <Typography>{item?.chief_complaint}</Typography>
              <Box className="btnsStyle">
                {/* <IconButton>
                <EditIcon />
              </IconButton> */}
                <IconButton sx={{ marginTop: '-0.3125rem' }}>
                  <DeleteIcon onClick={() => handleRemove(i)} />
                </IconButton>
              </Box>
            </Box>
          ))}
        </Box>
      </PatientHistoryBox>
      <InsuranceProvisionalDiagnosis />
      <InsuranceDiagnosisSerAndPkgs />
    </>
  );
};

export default InsuranceSoDiagnosis;
