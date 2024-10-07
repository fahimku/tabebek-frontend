import { Grid } from '@mui/material';
import React from 'react';
import { fNumber } from 'src/utils/formatNumber';
import MuiTextField from 'src/components/form/MuiTextField';

import { useSelector } from 'react-redux';

import { t } from 'i18next';

const AddCashInvoiceFooter = ({ watch }) => {
  const { invFooterObj } = useSelector((state) => state.PatientInvoiceSlice);

  return (
    <>
      <Grid item xs={12} md={4} lg={5} xl={7}></Grid>
      <Grid item xs={12} md={8} lg={7} xl={5}>
        <Grid container spacing={2}>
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
            <MuiTextField
              label={t('total_before_vat')}
              disabled={true}
              inputValue={fNumber(invFooterObj?.before_vat)}
            />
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
          <Grid item xs={12} md={12} lg={6}>
            <MuiTextField
              name="advance_amount"
              label={t('advance_amt')}
              inputValue={fNumber(watch('advance_amount'))}
              disabled={true}
            />
          </Grid>
          <Grid item xs={12} md={12} lg={6}>
            <MuiTextField
              label={t('receipt_amount')}
              disabled={true}
              inputValue={Number(invFooterObj?.receipt_amount)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12} md={12} lg={6}>
            <MuiTextField
              label={t('pending_amount')}
              disabled={true}
              inputValue={Number(invFooterObj?.pending_amount)?.toFixed(2)}
            />
          </Grid>
          {/* <Grid item xs={12} md={12} lg={6}>
            <MuiTextField
              name="receipt_amount"
              label={t('receipt_amt')}
              type="number"
              disabled={true}
              // changehandler={(newValue) => handleReceiptAmt(newValue)}
            />
          </Grid> */}
          {/* {!is_so_return && ( */}
          {/* <> */}
          {/* {!viewOnly && (
                <Grid item xs={12}>
                  <ModesOfPayment tableData={splitPaymentJson} viewOnly={viewOnly} handleAdded={handleAdded} />
                </Grid>
              )} */}
          {/* </> */}
          {/* )} */}
        </Grid>
      </Grid>
    </>
  );
};

export default AddCashInvoiceFooter;
