import { Grid } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';

const CustomerInfo = ({ watch }) => {
  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Customer Info')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={6} lg={4}>
          <MuiTextField readOnly={true} label={t('Name')} inputValue="Cash" />
        </Grid>
      </Grid>
    </>
  );
};

export default CustomerInfo;
