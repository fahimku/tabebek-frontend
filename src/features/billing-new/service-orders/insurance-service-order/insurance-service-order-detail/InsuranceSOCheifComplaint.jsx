import { Grid, Paper, MenuItem, CircularProgress } from '@mui/material';
import { t } from 'i18next';
import React, { useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useParams } from 'react-router-dom';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import { debounce } from 'lodash';
import { FilterChiefComplaint } from '../config/ServiceOrderInsuranceApi';

const InsuranceSOCheifComplaint = ({ control, setValue }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { aprGLen, filterChiefComplaintData } = useSelector((state) => state.ServiceOrderInsuranceSlice);

  const [inputValue, setInputValue] = useState('');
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

  const handleInputChange = (newValue) => {
    setInputValue(newValue);
    dispatch(handleServiceOrderStatus(true));

    if (newValue.length > 2) {
      setShowSuggestions(true);
      setLoading(true); // ✅ Start Loading
      debouncedDispatch(newValue);
    } else {
      setShowSuggestions(false);
      setLoading(false); // ✅ Stop Loading when input is cleared
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setValue('cheifComplaint', suggestion?.chief_complaint);
    setInputValue(suggestion?.chief_complaint);
    setShowSuggestions(false);
  };

  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <TitleWrapper>
          <HeadTitle>{t('present_complaint')}</HeadTitle>
        </TitleWrapper>
      </Grid>
      <Grid item xs={12}>
        <div style={{ position: 'relative' }}>
          <MuiTextField
            name="cheifComplaint"
            label={t('Cheif Complaint')}
            disabled={viewOnly || (aprGLen === 0 && id)}
            type="textarea"
            placeholder="Write minimum 100 words..."
            multiline={true}
            value={inputValue}
            changehandler={handleInputChange}
            control={control}
            rules={{
              required: false,
              minLength: { value: 100, message: 'Please write at least 100 characters' },
            }}
            endAdornment={<CircularProgress size={24} />
            }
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
          )}
        </div>
      </Grid>
    </Grid>
  );
};

export default InsuranceSOCheifComplaint;
