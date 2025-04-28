import { Grid, MenuItem, Paper } from '@mui/material';
import { t } from 'i18next';
import React, { useCallback, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { handleCheifComplaints } from 'src/features/clinical/config/ClinicalSlice';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { debounce } from 'lodash';
import { FilterChiefComplaint } from 'src/features/billing-new/service-orders/insurance-service-order/config/ServiceOrderInsuranceApi';
import { toast } from 'react-toastify';

const AddCComplain = ({ setIsDraft, disabledStatus }) => {
  const dispatch = useDispatch();
  const wrapperRef = useRef(null); // Ref to track clicks outside the component
  const { filterChiefComplaintData } = useSelector((state) => state.ServiceOrderInsuranceSlice);
  const { chief_complaints } = useSelector((state) => state.ClinicalSlice);

  const [value, setValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loading, setLoading] = useState(false); // ✅ Handle Loading State

  const debouncedDispatch = useCallback(
    debounce(async (newValue) => {
      setLoading(true); // ✅ Start Loading
      await dispatch(FilterChiefComplaint({ search: newValue }));
      setLoading(false); // ✅ Stop Loading
    }, 500),
    [dispatch]
  );

  const handleSuggestionClick = (suggestion) => {
    dispatch(handleCheifComplaints(suggestion?.chief_complaint));
    setShowSuggestions(false);
  };

  const handleInputChange = (newValue) => {
    dispatch(handleCheifComplaints(newValue));
    // if (newValue?.length < 100) return toast.warn('Please write at least 100 characters');
    if (newValue?.length > 2) {
      setShowSuggestions(true);
      setLoading(true); // ✅ Start Loading
      debouncedDispatch(newValue);
    } else {
      setShowSuggestions(false);
      setLoading(false); // ✅ Stop Loading when input is cleared
    }
  };

  return (
    <>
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
            disabled={disabledStatus}
            type="textarea"
            placeholder="Write minimum 100 words..."
            multiline={true}
            loading={loading}
            clearIcon={true}
            inputValue={chief_complaints}
            changehandler={(newValue) => handleInputChange(newValue)}
            onBlur={() => setShowSuggestions(false)}
          />
          {showSuggestions && !loading && filterChiefComplaintData?.length > 0 && (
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
              {filterChiefComplaintData?.map((suggestion, index) => (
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
          )}
        </div>
      </Grid>
    </>
  );
};

export default AddCComplain;
