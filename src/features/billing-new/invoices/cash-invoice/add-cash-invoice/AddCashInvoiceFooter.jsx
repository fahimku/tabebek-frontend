import { Grid } from '@mui/material';
import React, { useEffect } from 'react';
import { fNumber } from 'src/utils/formatNumber';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch } from 'react-redux';
import { handleCashInvoiceStatus } from '../config/CashInvoiceSlice';
import { useSelector } from 'react-redux';
import ModesOfPayment from 'src/features/billing-new/components/ModesOfPayment';
import { useLocation } from 'react-router-dom';
import { getFixedAmount } from 'src/constants/helper';
import { t } from 'i18next';

const AddCashInvoiceFooter = ({ control, watch, setValue, handleAdded, handleReceiptAmt }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { splitPaymentJson } = useSelector((state) => state?.BillsPaymentSlice);
  const { ciAdvancePaymentsList, invFooterObj, SOInvData } = useSelector((state) => state.CashInvoiceSlice);
  const is_so_return = state?.inv_section === 'So Return' || SOInvData?.section === 'So Return';

  useEffect(() => {
    const newAdvance = ciAdvancePaymentsList.reduce((a, item) => a + parseFloat(item?.allocate_amount), 0);
    if (ciAdvancePaymentsList?.length > 0 && !viewOnly) {
      setValue('advance_amount', newAdvance || 0);
    }
    if (state?.section_type === 'Calendar' || state?.section_type === 'CalendarScreen') {
      setValue('receipt_amount', newAdvance > 0 ? 0 : Number(invFooterObj?.net_amount)?.toFixed(2));
    }
  }, [ciAdvancePaymentsList]);

  // const handleReceiptAmt = (newValue) => {
  //   var netAmt = Number(invFooterObj?.net_amount)?.toFixed(0);
  //   if (!newValue || newValue < 0) setValue('receipt_amount', 0);
  //   else {
  //     dispatch(handleCashInvoiceStatus(true));
  //     if (newValue >= netAmt) setValue('receipt_amount', netAmt);
  //     else setValue('receipt_amount', newValue);
  //   }
  // };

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
            <MuiTextField label={t('tota_vat')} disabled={true} inputValue={fNumber(invFooterObj?.vat)} />
          </Grid>
          <Grid item xs={12} md={12} lg={6}>
            <MuiTextField
              label={t('citizen_vat_exemption')}
              disabled={true}
              inputValue={fNumber(SOInvData?.vat_exemption_status ? invFooterObj?.citizen_vat_exemption : 0)}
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
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          {!is_so_return && (
            <>
              <Grid item xs={12} md={12} lg={6}>
                <MuiTextField
                  name="receipt_amount"
                  label={t('receipt_amt')}
                  type="number"
                  disabled={viewOnly}
                  // inputValue={Number(getFixedAmount(watch('receipt_amount'))).toString()}
                  changehandler={(newValue) => handleReceiptAmt(newValue)}
                  handleBlur={(newValue) => {
                    if (!newValue) setValue('receipt_amount', 0);
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              {!viewOnly && (
                <Grid item xs={12}>
                  <ModesOfPayment
                    tableData={splitPaymentJson}
                    viewOnly={viewOnly}
                    handleAdded={handleAdded}
                    parentWatch={watch}
                  />
                </Grid>
              )}
            </>
          )}
        </Grid>
      </Grid>
    </>
  );
};

export default AddCashInvoiceFooter;
