import { Grid } from '@mui/material';
import React from 'react';
import { fNumber } from 'src/utils/formatNumber';
import MuiTextField from 'src/components/form/MuiTextField';
import { useSelector } from 'react-redux';
import { t } from 'i18next';

const CashCNFooter = () => {
  const { cnFooterObj, creditNoteData } = useSelector((state) => state.CreditNoteSlice);
  console.log({ cnFooterObj });

  return (
    <>
      <Grid item xs={12} md={4} lg={5} xl={7}></Grid>
      <Grid item xs={12} md={8} lg={7} xl={5}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={12} lg={6}>
            <MuiTextField label={t('gross_amount')} disabled={true} inputValue={fNumber(cnFooterObj?.gross_amount)} />
          </Grid>
          <Grid item xs={12} md={12} lg={6}>
            <MuiTextField
              label={t('discount_amount')}
              disabled={true}
              inputValue={fNumber(cnFooterObj?.discount_amount)}
            />
          </Grid>
          <Grid item xs={12} md={12} lg={6}>
            <MuiTextField label={t('total_before_vat')} disabled={true} inputValue={fNumber(cnFooterObj?.before_vat)} />
          </Grid>
          <Grid item xs={12} md={12} lg={6}>
            <MuiTextField label={t('tota_vat')} disabled={true} inputValue={fNumber(cnFooterObj?.vat)} />
          </Grid>
          <Grid item xs={12} md={12} lg={6}>
            <MuiTextField
              label={t('citizen_vat_exemption')}
              disabled={true}
              inputValue={fNumber(cnFooterObj?.citizen_vat_exemption)}
            />
          </Grid>
          <Grid item xs={12} md={12} lg={6}>
            <MuiTextField label={t('net_amount')} disabled={true} inputValue={fNumber(cnFooterObj?.net_amount)} />
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default CashCNFooter;
