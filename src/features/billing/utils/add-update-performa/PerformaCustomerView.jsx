import { Grid } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { currencyFormate } from 'src/constants/helper';
import { HeadTitle, SubTitle, SubTitleBox, TitleValue, TitleWrapper } from 'src/services/shared/sharedStyle';

const PerformaCustomerView = ({ selectedCustomer }) => {
  return (
    <Grid
      container
      sx={{
        padding: '1rem',
        backgroundColor: 'rgb(244, 246, 248)',
        borderRadius: '5px',
      }}
    >
      <Grid item xs={12}>
        <TitleWrapper>
          <HeadTitle>{t('Customer Details')}</HeadTitle>
        </TitleWrapper>
      </Grid>
      <SubTitleBox item xs={6}>
        <SubTitle>{t('Code')}</SubTitle>
        <TitleValue>{selectedCustomer?.code || '-'}</TitleValue>
      </SubTitleBox>
      <SubTitleBox item xs={6}>
        <SubTitle>{t('Name')}</SubTitle>
        <TitleValue>{selectedCustomer?.name || '-'}</TitleValue>
      </SubTitleBox>
      <SubTitleBox item xs={6}>
        <SubTitle>{t('Type')}</SubTitle>
        <TitleValue>{selectedCustomer?.company_type || '-'}</TitleValue>
      </SubTitleBox>
    </Grid>
  );
};

export default PerformaCustomerView;
