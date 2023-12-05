import { Grid } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { currencyFormate } from 'src/constants/helper';
import { HeadTitle, SubTitle, SubTitleBox, TitleValue, TitleWrapper } from 'src/services/shared/sharedStyle';

const PatientViewOnReceipt = ({ viewObj, selectedCustomer }) => {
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
          <HeadTitle>{t('Patient Details')}</HeadTitle>
        </TitleWrapper>
      </Grid>
      <SubTitleBox item xs={6}>
        <SubTitle>{t('Patient Name')}</SubTitle>
        <TitleValue>{`${viewObj?.first_name || ''} ${viewObj?.family_name || ''}`}</TitleValue>
      </SubTitleBox>
      <SubTitleBox item xs={6}>
        <SubTitle>{t('National Id')}</SubTitle>
        <TitleValue>{viewObj?.iqama_id_no || '-'}</TitleValue>
      </SubTitleBox>
      <SubTitleBox item xs={6}>
        <SubTitle>{t('Phone')}</SubTitle>
        <TitleValue>{viewObj?.phone || '-'}</TitleValue>
      </SubTitleBox>
      <SubTitleBox item xs={6}>
        <SubTitle>{t('Visit Type')}</SubTitle>
        <TitleValue>{viewObj?.visit_type || '-'}</TitleValue>
      </SubTitleBox>
      <SubTitleBox item xs={6}>
        <SubTitle>{t('Advance Balance')}</SubTitle>
        <TitleValue>{currencyFormate(viewObj?.advance_balance) || 0}</TitleValue>
      </SubTitleBox>
      <SubTitleBox item xs={6}>
        {/* pending amount -> outstanding amount */}
        <SubTitle>{t('Outstanding Amount')}</SubTitle>
        <TitleValue
          sx={{
            color: 'red !important',
          }}
        >
          {currencyFormate(viewObj?.due_balance) || 0}
        </TitleValue>
      </SubTitleBox>
      {/* <Grid item xs={12}>
        <TitleWrapper>
          <HeadTitle>{t('Customer Detail')}</HeadTitle>
        </TitleWrapper>
      </Grid> */}
      {selectedCustomer && (
        <SubTitleBox item xs={6}>
          <SubTitle>{t('Company Name')}</SubTitle>
          <TitleValue>{selectedCustomer?.name || '-'}</TitleValue>
        </SubTitleBox>
      )}
    </Grid>
  );
};

export default PatientViewOnReceipt;
