import { Grid } from '@mui/material';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { t } from 'i18next';
import { fNumber } from 'src/utils/formatNumber';

const PtInvCashFooter = () => {
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { invFooterObj, SOInvData } = useSelector((state) => state.CashInvoiceSlice);

  return (
    <>
      <Grid item xs={12} md={12} lg={6}>
        <MuiTextField label={t('gross_amount')} disabled={true} inputValue={fNumber(invFooterObj?.gross_amount)} />
      </Grid>
      <Grid item xs={12} md={12} lg={6}>
        <MuiTextField
          label={t('discount_amount')}
          disabled={true}
          inputValue={fNumber(invFooterObj?.discount_amount)}
        />
      </Grid>
      <Grid item xs={12} md={12} lg={6}>
        <MuiTextField label={t('total_before_vat')} disabled={true} inputValue={fNumber(invFooterObj?.before_vat)} />
      </Grid>
      <Grid item xs={12} md={12} lg={6}>
        <MuiTextField label={t('tota_vat')} disabled={true} inputValue={fNumber(invFooterObj?.tax)} />
      </Grid>
      <Grid item xs={12} md={12} lg={6}>
        <MuiTextField
          label={t('citizen_vat_exemption')}
          disabled={true}
          inputValue={fNumber(invFooterObj?.citizen_vat_exemption)}
        />
      </Grid>
      <Grid item xs={12} md={12} lg={6}>
        <MuiTextField
          label={t('net_amount')}
          disabled={true}
          inputValue={Number(invFooterObj?.net_amount)?.toFixed(2)}
        />
      </Grid>
    </>
  );
};

export default PtInvCashFooter;
