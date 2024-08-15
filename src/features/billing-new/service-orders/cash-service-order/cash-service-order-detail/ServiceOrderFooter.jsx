import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { AccordionStyle, HeadTitle } from 'src/services/shared/sharedStyle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';

const ServiceOrderFooter = ({ footerCalc }) => {
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { singleServiceOrderObj, footerTotalObj } = useSelector((state) => state.CashServiceOrderSlice);

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField
            label="Gross Amount"
            disabled={true}
            inputValue={Number(footerTotalObj?.gross_amount)?.toFixed(2)}
          />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField
            label="Discount Amount"
            disabled={true}
            inputValue={Number(footerTotalObj?.discount_amount)?.toFixed(2)}
          />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField
            label="Total Before VAT"
            disabled={true}
            inputValue={Number(footerTotalObj?.before_vat)?.toFixed(2)}
          />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField label="Total VAT" disabled={true} inputValue={Number(footerTotalObj?.vat)?.toFixed(2)} />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField
            label="Citizen VAT Exemption"
            disabled={true}
            inputValue={Number(footerTotalObj?.citizen_vat_exemption)?.toFixed(2)}
          />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField
            label="Net Amount"
            disabled={true}
            inputValue={Number(footerTotalObj?.net_amount)?.toFixed(2)}
          />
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
                      inputValue={Number(footerCalc?.recPaid)?.toFixed(2)}
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label="Outstanding Amount"
                      disabled={true}
                      inputValue={Number(footerCalc?.pendingTotal)?.toFixed(2)}
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField label="Patient Balance" disabled={true} inputValue={footerCalc?.amtnew} />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label="Availed Session"
                      disabled={true}
                      inputValue={Number(footerCalc?.availed_sess)?.toFixed(2) || 0}
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label="Balance Session"
                      disabled={true}
                      inputValue={
                        (singleServiceOrderObj?.quantity - parseFloat(Number(footerCalc?.availed_sess)))?.toFixed(2) ||
                        0
                      }
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label="Availed Amount"
                      disabled={true}
                      inputValue={Number(footerCalc?.availed_amt)?.toFixed(2)}
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label="Balance Amount"
                      disabled={true}
                      inputValue={Number(footerCalc?.balance_amt)?.toFixed(2)}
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
