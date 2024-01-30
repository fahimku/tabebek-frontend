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

const AddCComplain = ({ loading, setIsDraft }) => {
  const dispatch = useDispatch();
  const { chief_complaints, SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);
  const [value, setValue] = useState('');

  const handleAdd = () => {
    setIsDraft(true);
    const index = chief_complaints?.findIndex((item) => item?.chief_complaint === value);
    if (value !== '') {
      if (index === -1) {
        dispatch(handleCheifComplaints({ type: 'add', title: value }));
        setValue('');
      } else {
        toast.warn('already added');
      }
    } else {
      toast.warn('should not be empty');
    }
  };
  const handleRemove = (deleteItem) => {
    dispatch(handleCheifComplaints({ type: 'remove', title: deleteItem }));
  };
  const disabledStatus = SingleAptClinicObj?.clinic_note_status === 'Finalize';
  return (
    <PatientHistoryBox>
      <Box className="head">{t('Present Complaint')}</Box>
      {loading ? (
        <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
      ) : (
        <Box className="body">
          <MuiTextField
            name="search"
            disabled={disabledStatus}
            label={t('Cheif Complaint')}
            inputValue={value}
            changehandler={(newValue) => setValue(newValue)}
          >
            <IconButton disabled={disabledStatus} aria-label="icon" onClick={() => handleAdd()} edge="end">
              <AddIcon />
            </IconButton>
          </MuiTextField>
          {chief_complaints?.map((item) => (
            <Box className="listStyle">
              <Typography>{item?.chief_complaint}</Typography>
              <Box className="btnsStyle">
                {/* <IconButton>
                <EditIcon />
              </IconButton> */}
                <IconButton disabled={disabledStatus}>
                  <DeleteIcon onClick={() => handleRemove(item?.chief_complaint)} />
                </IconButton>
              </Box>
            </Box>
          ))}
        </Box>
      )}
    </PatientHistoryBox>
  );
};

export default AddCComplain;
