import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
import React, { useEffect } from 'react';
import { fNumber } from 'src/utils/formatNumber';
import MuiTextField from 'src/components/form/MuiTextField';
import { AccordionStyle, HeadTitle } from 'src/services/shared/sharedStyle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useSelector } from 'react-redux';
import ModesOfPayment from 'src/features/billing-new/components/ModesOfPayment';
import { handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import { useDispatch } from 'react-redux';

const ServiceOrderFooter = ({ tableData, singleObjData, viewOnly, handleAdded, control, setValue, watch }) => {
  const dispatch = useDispatch();
  const { splitPaymentJson } = useSelector((state) => state?.BillsPaymentSlice);
  const { footerTotalObj, totalUnallocatedAmt } = useSelector((state) => state.ServiceOrderSlice);

  useEffect(() => {
    if (footerTotalObj?.net_amount > 0) {
      var netAmt =
        footerTotalObj?.net_amount > totalUnallocatedAmt > 0 ? footerTotalObj?.net_amount - totalUnallocatedAmt : 0;
      setValue('receipt_amount', netAmt);
    }
  }, [footerTotalObj?.net_amount, totalUnallocatedAmt]);

  const footerCalc = () => {
    var availed_amt = 0;
    var balance_amt = 0;
    var availed_sess = 0;
    tableData?.map((item) => {
      if (item?.type === 'Service') {
        var singlePrice = parseFloat(item?.net_amount) / parseFloat(item?.quantity);
        availed_sess += Number(item?.consume_quantity || 0) - Number(item?.credit_note_qty || 0);
        // availed_sess += parseFloat(item?.consume_quantity || 0);
        availed_amt += availed_sess * singlePrice;
      } else {
        item?.services?.length > 0 &&
          item?.services?.map((innerItem) => {
            var singlePrice = parseFloat(innerItem?.net_amount) / parseFloat(innerItem?.quantity);
            availed_sess += Number(innerItem?.consume_quantity || 0) - Number(innerItem?.credit_note_qty || 0);
            // availed_sess += parseFloat(innerItem?.consume_quantity || 0);
            availed_amt += availed_sess * singlePrice || 0;
          });
      }
    });
    balance_amt = parseFloat(singleObjData?.grand_total) - availed_amt;
    return { availed_sess, availed_amt, balance_amt };
  };

  const outstandingCalc = () => {
    var pTotal = 0;
    singleObjData?.invoice_amount?.map((i) => {
      pTotal += i?.receipt_amount;
    });

    var recPaid = pTotal + parseFloat(singleObjData?.paid_total);
    var value1 = parseFloat(singleObjData?.pending_total || 0) - pTotal;
    var pendingTotal = recPaid >= parseFloat(singleObjData?.pending_total || 0) ? 0 : fNumber(value1);

    return {
      pendingTotal,
      pTotal,
      recPaid,
    };
  };

  const patientBalanceCalc = () => {
    var availed_amt = 0;
    var amtnew = '';
    tableData?.map((item) => {
      if (item?.type === 'Service') {
        var singlePrice = parseFloat(item?.net_amount) / parseFloat(item?.quantity);
        availed_amt += (parseFloat(item?.invoice_qty || 0) - parseFloat(item?.credit_note_qty || 0)) * singlePrice;
      } else {
        item?.services?.length > 0 &&
          item?.services?.map((innerItem) => {
            var singlePrice = parseFloat(innerItem?.net_amount) / parseFloat(innerItem?.quantity);
            availed_amt +=
              (parseFloat(innerItem?.invoice_qty) - parseFloat(innerItem?.credit_note_qty || 0)) * singlePrice;
          });
      }
    });
    var pValue = outstandingCalc()?.recPaid;
    if (pValue >= availed_amt) {
      var pAmt = pValue - availed_amt;
      amtnew = pAmt > 0 ? `(${fNumber(pAmt)})` : '-';
    } else {
      var pAmt = parseFloat(availed_amt) - pValue;
      amtnew = pAmt > 0 ? `${fNumber(pAmt)}` : '-';
    }
    return {
      amtnew,
    };
  };

  const handleCashReceipt = (newValue) => {
    var val = newValue;
    if (val < 0) val = 0;
    else if (newValue <= footerTotalObj?.net_amount) val = newValue;
    else val = footerTotalObj?.net_amount;

    setValue('receipt_amount', val);
    dispatch(handleServiceOrderStatus(true));
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField label="Gross Amount" disabled={true} inputValue={fNumber(footerTotalObj?.gross_amount)} />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField label="Discount Amount" disabled={true} inputValue={fNumber(footerTotalObj?.discount_amount)} />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField label="Total Before VAT" disabled={true} inputValue={fNumber(footerTotalObj?.before_vat)} />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField label="Total VAT" disabled={true} inputValue={fNumber(footerTotalObj?.vat)} />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField
            label="Citizen VAT Exemption"
            disabled={true}
            inputValue={fNumber(footerTotalObj?.citizen_vat_exemption)}
          />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField label="Net Amount" disabled={true} inputValue={fNumber(footerTotalObj?.net_amount)} />
        </Grid>
        {/* <Grid item xs={12} md={12} lg={6}>
          <MuiTextField label="Advance Amount" disabled={true} inputValue={totalUnallocatedAmt} />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField
            name="receipt_amount"
            label="Receipt Amount"
            type="number"
            disabled={viewOnly || !footerTotalObj?.net_amount || footerTotalObj?.net_amount <= 0}
            inputValue={watch('receipt_amount')}
            changehandler={(newValue) => handleCashReceipt(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid> */}
        <Grid item xs={12}>
          <ModesOfPayment tableData={splitPaymentJson} viewOnly={viewOnly} handleAdded={handleAdded} />
        </Grid>

        {viewOnly && (
          <Grid item xs={12}>
            <AccordionStyle>
              <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                <HeadTitle>Package Details</HeadTitle>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <MuiTextField
                      label="Paid Amount"
                      disabled={true}
                      inputValue={fNumber(outstandingCalc()?.recPaid)}
                      // inputValue={fNumber(singleObjData?.paid_total)}
                    />
                  </Grid>
                  {/* <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label="Receipt Amount"
                      disabled={true}
                      inputValue={fNumber(outstandingCalc()?.pTotal)}
                    />
                  </Grid> */}
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label="Outstanding Amount"
                      disabled={true}
                      inputValue={fNumber(outstandingCalc()?.pendingTotal)}
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField label="Patient Balance" disabled={true} inputValue={patientBalanceCalc()?.amtnew} />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label="Availed Session"
                      disabled={true}
                      inputValue={footerCalc()?.availed_sess || 0}
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label="Balance Session"
                      disabled={true}
                      inputValue={singleObjData?.quantity - parseFloat(footerCalc()?.availed_sess) || 0}
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label="Availed Amount"
                      disabled={true}
                      inputValue={fNumber(footerCalc()?.availed_amt)}
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label="Balance Amount"
                      disabled={true}
                      inputValue={fNumber(footerCalc()?.balance_amt)}
                    />
                  </Grid>
                </Grid>
              </AccordionDetails>
            </AccordionStyle>
          </Grid>
        )}
      </Grid>
    </>
  );
};

export default ServiceOrderFooter;
