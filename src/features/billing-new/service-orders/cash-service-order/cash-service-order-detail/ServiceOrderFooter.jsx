import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
import React from 'react';
import { fNumber } from 'src/utils/formatNumber';
import MuiTextField from 'src/components/form/MuiTextField';
import { AccordionStyle, HeadTitle } from 'src/services/shared/sharedStyle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';

const ServiceOrderFooter = ({ tableData }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { singleServiceOrderObj, footerTotalObj } = useSelector((state) => state.CashServiceOrderSlice);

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
    balance_amt = parseFloat(singleServiceOrderObj?.grand_total) - availed_amt;
    return { availed_sess, availed_amt, balance_amt };
  };

  const outstandingCalc = () => {
    var pTotal = parseFloat(singleServiceOrderObj?.invoice_receipt||0);
    var netTotal = parseFloat(singleServiceOrderObj?.cash_so_information?.net_amount||0);

    var soRecipt= parseFloat(singleServiceOrderObj?.cash_so_information?.credit_applied)+parseFloat(singleServiceOrderObj?.cash_so_information?.receipt_amount)
    var recPaid = pTotal + soRecipt;
    var value1 = netTotal - recPaid;
    var pendingTotal = recPaid >= netTotal ? 0 : fNumber(value1);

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
        availed_amt += (parseFloat(item?.consume_quantity || 0) - parseFloat(item?.credit_note_qty || 0)) * singlePrice;
      } else {
        item?.services?.length > 0 &&
          item?.services?.map((innerItem) => {
            var singlePrice = parseFloat(innerItem?.net_amount) / parseFloat(innerItem?.quantity);
            availed_amt +=
              (parseFloat(innerItem?.consume_quantity) - parseFloat(innerItem?.credit_note_qty || 0)) * singlePrice;
          });
      }
    });
    var pValue = outstandingCalc()?.recPaid;
    console.log(pValue , availed_amt)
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
                    />
                  </Grid>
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
                      inputValue={singleServiceOrderObj?.quantity - parseFloat(footerCalc()?.availed_sess) || 0}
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
