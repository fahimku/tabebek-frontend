import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
import React from 'react';
import { fNumber } from 'src/utils/formatNumber';
import MuiTextField from 'src/components/form/MuiTextField';
import { AccordionStyle, HeadTitle } from 'src/services/shared/sharedStyle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const ServiceOrderFooter = ({ tableData, totalObj, singleObjData, viewOnly }) => {
  const footerCalc = () => {
    var availed_sess = 0;
    var balance_sess = 0;
    var availed_amt = 0;
    var balance_amt = 0;
    tableData?.map((item) => {
      if (item?.type === 'Service') {
        var singlePrice = parseFloat(item?.net_amount) / parseFloat(item?.quantity);
        availed_sess += Number(item?.consume_quantity || 0) - Number(item?.credit_note_qty || 0);
        balance_sess +=
          item?.actual_quantity - Number(item?.consume_quantity || 0) + Number(item?.credit_note_qty || 0);
        availed_amt += availed_sess * singlePrice;
      } else {
        item?.services?.length > 0 &&
          item?.services?.map((innerItem) => {
            var singlePrice = parseFloat(innerItem?.net_amount) / parseFloat(innerItem?.quantity);
            availed_sess += Number(innerItem?.consume_quantity || 0) - Number(innerItem?.credit_note_qty || 0);
            balance_sess +=
              item?.actual_quantity -
              Number(innerItem?.consume_quantity || 0) +
              Number(innerItem?.credit_note_qty || 0);

            availed_amt += availed_sess * singlePrice || 0;
          });
      }
    });
    balance_amt = parseFloat(singleObjData?.grand_total) - availed_amt;
    return { availed_sess, balance_sess, availed_amt, balance_amt };
  };

  // useEffect(() => {
  //   tableData?.length > 0 && viewOnly && footerCalc();
  // }, [tableData]);

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField label="Gross Amount" disabled={true} inputValue={fNumber(totalObj?.gross_amount)} />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField label="Discount Amount" disabled={true} inputValue={fNumber(totalObj?.discount_amount)} />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField label="Total Before VAT" disabled={true} inputValue={fNumber(totalObj?.before_vat)} />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField label="Total VAT" disabled={true} inputValue={fNumber(totalObj?.vat)} />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField
            label="Citizen VAT Exemption"
            disabled={true}
            inputValue={fNumber(totalObj?.citizen_vat_exemption)}
          />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField label="Net Amount" disabled={true} inputValue={fNumber(totalObj?.net_amount)} />
        </Grid>

        {viewOnly && (
          <Grid item xs={12}>
            <AccordionStyle>
              <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                <HeadTitle>Package Details</HeadTitle>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField label="Paid Amount" disabled={true} inputValue={fNumber(singleObjData?.paid_total)} />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label="Outstanding Amount"
                      disabled={true}
                      inputValue={fNumber(singleObjData?.pending_total)}
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label="Availed Session"
                      disabled={true}
                      inputValue={footerCalc()?.availed_sess || 0}
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField label="Balance Session" disabled={true} inputValue={footerCalc()?.balance_sess} />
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
