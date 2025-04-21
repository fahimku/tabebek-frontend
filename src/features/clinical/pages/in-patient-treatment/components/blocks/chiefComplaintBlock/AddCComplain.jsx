import { Box, Grid, IconButton, MenuItem, Paper, Skeleton, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useRef, useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import MuiTextField from 'src/components/form/MuiTextField';
import { handleCheifComplaints } from 'src/features/clinical/config/ClinicalSlice';
import { PatientHistoryBox } from 'src/features/clinical/styles';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';

const AddCComplain = ({ loading, setIsDraft, disabledStatus }) => {
  const dispatch = useDispatch();
  const wrapperRef = useRef(null); // Ref to track clicks outside the component
  const { chief_complaints, SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  const [value, setValue] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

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
  const filterChiefComplaintData = [];

  const handleSuggestionClick = (suggestion) => {
    // setValue('cheifComplaint', suggestion?.chief_complaint);
    // setInputValue(suggestion?.chief_complaint);
    // setShowSuggestions(false);
  };

  const handleInputChange = (newValue) => {};
  return (
    <PatientHistoryBox>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('present_complaint')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12}>
          <div style={{ position: 'relative' }} ref={wrapperRef}>
            <MuiTextField
              name="cheifComplaint"
              label={t('Cheif Complaint')}
              // disabled={viewOnly || (aprGLen === 0 && id)}
              type="textarea"
              placeholder="Write minimum 100 words..."
              multiline={true}
              loading={loading}
              clearIcon={true}
              value={inputValue}
              changehandler={handleInputChange}
              // control={control}
              rules={{
                required: false,
                minLength: { value: 100, message: 'Please write at least 100 characters' },
              }}
              // onBlur={() => setShowSuggestions(false)}
            />

            {/* {showSuggestions && !loading && filterChiefComplaintData?.length > 0 && ( */}
            <Paper
              style={{
                position: 'absolute',
                zIndex: 2,
                width: '100%',
                maxHeight: 200,
                overflow: 'auto',
                marginTop: 4,
                boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
              }}
            >
              {filterChiefComplaintData.map((suggestion, index) => (
                <MenuItem
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  style={{
                    whiteSpace: 'pre-wrap',
                    padding: '8px 16px',
                    borderBottom: '1px solid #eee',
                  }}
                >
                  {suggestion?.chief_complaint}
                </MenuItem>
              ))}
            </Paper>
            {/* )} */}
          </div>
        </Grid>
      </Grid>
      {/* <Box className="head">{t('Present Complaint')}</Box>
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
                <IconButton disabled={disabledStatus}>
                  <DeleteIcon onClick={() => handleRemove(item?.chief_complaint)} />
                </IconButton>
              </Box>
            </Box>
          ))}
        </Box>
      )} */}
    </PatientHistoryBox>
  );
};

export default AddCComplain;
