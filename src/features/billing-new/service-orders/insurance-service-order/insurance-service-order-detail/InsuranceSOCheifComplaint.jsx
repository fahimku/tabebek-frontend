import { Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';

const InsuranceSOCheifComplaint = ({ control, watch, setValue }) => {
  const dispatch = useDispatch();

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
            type="textarea"
            placeholder="Write minimum 100 words..."
            multiline={true}
            rows={5}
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
