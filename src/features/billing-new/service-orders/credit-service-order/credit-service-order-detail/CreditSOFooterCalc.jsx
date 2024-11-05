import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { t } from 'i18next';
import { AccordionStyle, HeadTitle } from 'src/services/shared/sharedStyle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const CreditSOFooterCalc = () => {
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { singleCreditSOObj, creditSOFooterObj, creditPkgDetails } = useSelector(
    (state) => state.CreditServiceOrderSlice
  );

  return (
    <>
      <Grid item xs={12} lg={6} xl={8} />
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <MuiTextField
              label="Patient Share with VAT"
              disabled={true}
              inputValue={Number(creditSOFooterObj?.co_insurance_with_vat || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Citizen VAT Exemption"
              disabled={true}
              inputValue={Number(creditSOFooterObj?.citizen_vat_exemption || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Net Patient Share"
              disabled={true}
              inputValue={Number(creditSOFooterObj?.net_amount || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Credit Receivable"
              disabled={true}
              inputValue={Number(creditSOFooterObj?.credit_receivable || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="VAT on Credit Receivable"
              disabled={true}
              inputValue={Number(creditSOFooterObj?.vat_on_credit_receivable || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Citizen VAT Exemption on Credit Receivable"
              disabled={true}
              inputValue={Number(creditSOFooterObj?.vat_exemption_credit_receivable || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Net Credit Receivable"
              disabled={true}
              inputValue={Number(creditSOFooterObj?.net_credit_receivable || 0)?.toFixed(2)}
            />
          </Grid>
        </Grid>
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <MuiTextField
              label="Gross Amount"
              disabled={true}
              inputValue={Number(creditSOFooterObj?.gross_amount || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Discount Amount"
              disabled={true}
              inputValue={Number(creditSOFooterObj?.discount_amount || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Total Before VAT"
              disabled={true}
              inputValue={Number(creditSOFooterObj?.net_before_vat || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Total VAT"
              disabled={true}
              inputValue={Number(creditSOFooterObj?.tax || 0)?.toFixed(2)}
            />
          </Grid>
        </Grid>
      </Grid>

      {viewOnly && (
        <>
          <Grid item xs={12} md={2} lg={5} xl={6} />
          <Grid item xs={12} md={10} lg={7} xl={6}>
            <AccordionStyle>
              <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                <HeadTitle>{t('package_details')}</HeadTitle>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <MuiTextField
                      label={t('paid_amount')}
                      disabled={true}
                      inputValue={Number(creditPkgDetails?.recPaid || 0)?.toFixed(2)}
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label={t('outstanding_amount')}
                      disabled={true}
                      inputValue={Number(creditPkgDetails?.pendingTotal || 0)?.toFixed(2)}
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField label={t('patient_balance')} disabled={true} inputValue={creditPkgDetails?.amtnew} />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label={t('availed_session')}
                      disabled={true}
                      inputValue={Number(creditPkgDetails?.availed_sess || 0)?.toFixed(2) || 0}
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label={t('balance_session')}
                      disabled={true}
                      inputValue={
                        (
                          singleCreditSOObj?.quantity - parseFloat(Number(creditPkgDetails?.availed_sess)) || 0
                        )?.toFixed(2) || 0
                      }
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label={t('availed_amount')}
                      disabled={true}
                      inputValue={Number(creditPkgDetails?.availed_amt || 0)?.toFixed(2)}
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label={t('balance_amount')}
                      disabled={true}
                      inputValue={Number(creditPkgDetails?.balance_amt || 0)?.toFixed(2)}
                    />
                  </Grid>
                </Grid>
              </AccordionDetails>
            </AccordionStyle>
          </Grid>
        </>
      )}
    </>
  );
};

export default CreditSOFooterCalc;
