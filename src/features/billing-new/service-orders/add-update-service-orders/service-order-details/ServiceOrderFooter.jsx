import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
import React, { useCallback, useState } from 'react';
import { fNumber } from 'src/utils/formatNumber';
import MuiTextField from 'src/components/form/MuiTextField';
import { AccordionStyle, HeadTitle } from 'src/services/shared/sharedStyle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const ServiceOrderFooter = ({ tableData, totalObj }) => {
  const [newFields, setNewFields] = useState({
    availed_session: 0,
    availed_session: 0,
    availed_amt: 0,
    balance_amt: 0,
  });
  const footerCalc = useCallback(() => {
    console.log(tableData);
    // setNewFields;
  }, [tableData]);

  tableData?.length > 0 && footerCalc();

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

        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle>Session Calc</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={2}>
                <Grid item xs={12} md={12} lg={6}>
                  <MuiTextField label="Paid Amount" disabled={true} inputValue={fNumber(totalObj?.paid_amount)} />
                </Grid>
                <Grid item xs={12} md={12} lg={6}>
                  <MuiTextField label="Outstanding Amount" disabled={true} inputValue={fNumber(totalObj?.net_amount)} />
                </Grid>
                <Grid item xs={12} md={12} lg={6}>
                  <MuiTextField label="Availed Session" disabled={true} inputValue={fNumber(totalObj?.net_amount)} />
                </Grid>
                <Grid item xs={12} md={12} lg={6}>
                  <MuiTextField label="Balance Session" disabled={true} inputValue={fNumber(totalObj?.net_amount)} />
                </Grid>
                <Grid item xs={12} md={12} lg={6}>
                  <MuiTextField label="Availed Amount" disabled={true} inputValue={fNumber(totalObj?.net_amount)} />
                </Grid>
                <Grid item xs={12} md={12} lg={6}>
                  <MuiTextField label="Balance Amount" disabled={true} inputValue={fNumber(totalObj?.net_amount)} />
                </Grid>
              </Grid>
            </AccordionDetails>
          </AccordionStyle>
        </Grid>
      </Grid>
    </>
  );
};

export default ServiceOrderFooter;
