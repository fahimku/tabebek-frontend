import { Grid } from '@mui/material';
import React, { useEffect } from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { t } from 'i18next';
import { fNumber } from 'src/utils/formatNumber';
import ModesOfPayment from 'src/features/billing-new/components/ModesOfPayment';

const InvCreditFooter = ({ control, watch, setValue, handleAdded, handleReceiptAmt }) => {
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { invFooterObj, SOInvData, ciAdvancePaymentsList } = useSelector((state) => state.CashInvoiceSlice);
  const { splitPaymentJson } = useSelector((state) => state?.BillsPaymentSlice);
  const is_so_return = state?.inv_section === 'So Return' || SOInvData?.section === 'So Return';

  useEffect(() => {
    const newAdvance = ciAdvancePaymentsList.reduce((a, item) => a + parseFloat(item?.allocate_amount), 0);
    if (ciAdvancePaymentsList?.length > 0 && !viewOnly) {
      setValue('advance_amount', newAdvance || 0);
    }
    if (state?.section_type === 'Calendar' || state?.section_type === 'CalendarScreen') {
      setValue('receipt_amount', newAdvance > 0 ? 0 : invFooterObj?.net_amount);
    }
  }, [ciAdvancePaymentsList]);
  console.log({ invFooterObj });

  return (
    <>
      <Grid item xs={12} md={4} lg={5} xl={7}></Grid>
      <Grid item xs={12} md={4} lg={3.5} xl={2.5}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <MuiTextField label="Patient Share" disabled={true} inputValue={fNumber(invFooterObj?.co_insurance || 0)} />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Patient VAT"
              disabled={true}
              inputValue={fNumber(invFooterObj?.vat_on_co_insurance || 0)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Citizen VAT Exemption"
              disabled={true}
              inputValue={Number(SOInvData?.vat_exemption_status ? invFooterObj?.citizen_vat_exemption : 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Net Patient Share"
              disabled={true}
              inputValue={Number(invFooterObj?.co_insurance_with_vat || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Credit Receivable"
              disabled={true}
              inputValue={Number(invFooterObj?.insurance_credit_receivable || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="VAT on Credit Receivable"
              disabled={true}
              inputValue={Number(invFooterObj?.vat_on_insurance_credit_receivable || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Citizen VAT Exemption on Credit Receivable"
              disabled={true}
              inputValue={Number(
                SOInvData?.vat_exemption_status ? invFooterObj?.citizen_vat_exemption_insurance_credit_receivable : 0
              )?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Net Credit Receivable"
              disabled={true}
              inputValue={Number(invFooterObj?.net_insurance_credit_receivable || 0)?.toFixed(2)}
            />
          </Grid>
        </Grid>
      </Grid>
      <Grid item xs={12} md={4} lg={3.5} xl={2.5}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <MuiTextField
              label="Gross Amount"
              disabled={true}
              inputValue={Number(invFooterObj?.gross_amount || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Discount Amount"
              disabled={true}
              inputValue={Number(invFooterObj?.discount_amount || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Total Before VAT"
              disabled={true}
              inputValue={Number(invFooterObj?.before_vat || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField label="Total VAT" disabled={true} inputValue={Number(invFooterObj?.vat || 0)?.toFixed(2)} />
          </Grid>
          <Grid item xs={12}>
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
              <Grid item xs={12}>
                <MuiTextField
                  name="receipt_amount"
                  label={t('receipt_amt')}
                  type="number"
                  disabled={viewOnly}
                  changehandler={(newValue) => handleReceiptAmt(newValue)}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
            </>
          )}
        </Grid>
      </Grid>
      <Grid item xs={12} md={4} lg={5} xl={7}></Grid>
      {!viewOnly && !is_so_return && (
        <Grid item xs={12} md={8} lg={7} xl={5}>
          <ModesOfPayment
            tableData={splitPaymentJson}
            viewOnly={viewOnly}
            handleAdded={handleAdded}
            parentWatch={watch}
          />
        </Grid>
      )}
    </>
  );
};

export default InvCreditFooter;
