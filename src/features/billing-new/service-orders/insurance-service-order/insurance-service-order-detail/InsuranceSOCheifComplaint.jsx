import { Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { handleServiceOrderStatus } from '../../config/ServiceOrderSlice';

const InsuranceSOCheifComplaint = ({ control, watch, setValue }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('present_complaint')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12}>
          <MuiTextField
            name="cheifComplaint"
            label={t('Cheif Complaint')}
            disabled={viewOnly}
            type="textarea"
            placeholder="Write minimum 100 words..."
            multiline={true}
            rows={5}
            changehandler={() => {
              dispatch(handleServiceOrderStatus(true));
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default InsuranceSOCheifComplaint;
