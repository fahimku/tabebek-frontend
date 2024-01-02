import { Chip, Grid, Stack } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { HeadTitle, SubTitle, SubTitleBox, TitleValue, TitleWrapper } from 'src/services/shared/sharedStyle';

const CreditInvoiceAddress = ({ invoiceViewObj }) => {
  const statusColor = () => {
    var color = '';
    var bgColor = '';
    var statusType = invoiceViewObj?.invoice_status;
    switch (invoiceViewObj?.invoice_status) {
      case 'Overdue':
        color = 'rgb(183, 29, 24)';
        bgColor = 'rgba(255, 86, 48, 0.16)'; //red
        statusType = invoiceViewObj?.invoice_status;
        break;
      case 'Paid':
        color = 'rgb(17, 141, 87)';
        bgColor = 'rgba(34, 197, 94, 0.16)'; //green
        statusType = invoiceViewObj?.invoice_status;
        break;
      case 'Pending':
        color = 'rgb(183, 110, 0)';
        bgColor = 'rgba(255, 171, 0, 0.16)'; //yellow
        statusType = invoiceViewObj?.invoice_status;
        break;
      default:
        color = 'rgb(99, 115, 129)';
        bgColor = 'rgba(145, 158, 171, 0.16)'; //gray
        statusType = invoiceViewObj?.invoice_status;
    }

    return { color, bgColor, statusType };
  };

  return (
    <Grid container>
      <Grid item xs={12}>
        <TitleWrapper>
          <HeadTitle>{t('Address')}</HeadTitle>
          <Stack
            direction="row"
            spacing={1}
            sx={{
              '.MuiChip-root': {
                color: statusColor()?.color,
                backgroundColor: statusColor()?.bgColor,
                fontWeight: 600,
                borderRadius: '5px',
                height: '25px',
                '.MuiChip-label': {
                  paddingLeft: '7px',
                  paddingRight: '7px',
                },
              },
            }}
          >
            <Chip label={statusColor()?.statusType} />
          </Stack>
        </TitleWrapper>
      </Grid>
      <SubTitleBox item xs={12} sm={6} md={3} lg={2}>
        <SubTitle>{t('Name')}</SubTitle>
        <TitleValue>
          {`${invoiceViewObj?.patient_information?.first_name || ''} ${
            invoiceViewObj?.patient_information?.family_name || ''
          } ` || '-'}
        </TitleValue>
      </SubTitleBox>
      <SubTitleBox item xs={12} sm={6} md={3} lg={2}>
        <SubTitle>{t('MRN')}</SubTitle>
        <TitleValue>{invoiceViewObj?.patient_information?.patient_mrn || '-'}</TitleValue>
      </SubTitleBox>
      <SubTitleBox item xs={12} sm={6} md={3} lg={2}>
        <SubTitle>{t('id/iqama no')}</SubTitle>
        <TitleValue>{invoiceViewObj?.patient_information?.iqama_id_no || '-'}</TitleValue>
      </SubTitleBox>
      <SubTitleBox item xs={12} sm={6} md={3} lg={2}>
        <SubTitle>{t('Type')}</SubTitle>
        <TitleValue>{invoiceViewObj?.invoice_type || '-'}</TitleValue>
      </SubTitleBox>
      <SubTitleBox item xs={12} sm={6} md={3} lg={2}>
        <SubTitle>{t('Status')}</SubTitle>
        <TitleValue>{invoiceViewObj?.invoice_type || '-'}</TitleValue>
      </SubTitleBox>
      <SubTitleBox item xs={12} sm={6} md={3} lg={2}>
        <SubTitle>{t('created By')}</SubTitle>
        <TitleValue>{invoiceViewObj?.created_information?.name || '-'}</TitleValue>
      </SubTitleBox>
      <SubTitleBox item xs={12} sm={6} md={3} lg={2}>
        <SubTitle>{t('Doctor')}</SubTitle>
        <TitleValue>{invoiceViewObj?.staff_information?.name || '-'}</TitleValue>
      </SubTitleBox>
    </Grid>
  );
};

export default CreditInvoiceAddress;
