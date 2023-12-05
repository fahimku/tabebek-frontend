import { Grid } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { currencyFormate } from 'src/constants/helper';
import { HeadTitle, SubTitle, SubTitleBox, TitleValue, TitleWrapper } from 'src/services/shared/sharedStyle';

const DirectInvoiceView = ({ selectedPatient }) => {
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
        <TitleValue>{selectedPatient?.name?.split('|')[1] || '-'}</TitleValue>
      </SubTitleBox>
      <SubTitleBox item xs={6}>
        <SubTitle>{t('National Id')}</SubTitle>
        <TitleValue>{selectedPatient?.iqama_id_no || '-'}</TitleValue>
      </SubTitleBox>
      <SubTitleBox item xs={6}>
        <SubTitle>{t('Phone')}</SubTitle>
        <TitleValue>{selectedPatient?.phone || '-'}</TitleValue>
      </SubTitleBox>
      <SubTitleBox item xs={6}>
        <SubTitle>{t('Visit Type')}</SubTitle>
        <TitleValue>{selectedPatient?.visit_type || '-'}</TitleValue>
      </SubTitleBox>
      <SubTitleBox item xs={6}>
        <SubTitle>{t('Advance Balance')}</SubTitle>
        <TitleValue>{currencyFormate(selectedPatient?.advance_balance) || 0}</TitleValue>
      </SubTitleBox>
      <SubTitleBox item xs={6}>
        {/* pending amount -> outstanding amount */}
        <SubTitle>{t('Outstanding Amount')}</SubTitle>
        <TitleValue>{currencyFormate(selectedPatient?.due_balance) || 0}</TitleValue>
      </SubTitleBox>
    </Grid>
  );
};

export default DirectInvoiceView;
