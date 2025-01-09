import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { AccordionStyle, HeadTitle } from 'src/services/shared/sharedStyle';
import { fNumber } from 'src/utils/formatNumber';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { t } from 'i18next';

const InsuranceSOFooterCalc = () => {
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { insSOObj, insSOFooterObj, insPkgDetails } = useSelector((state) => state.ServiceOrderInsuranceSlice);
  return (
    <>
      <Grid item xs={12} lg={6} xl={8} />
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <MuiTextField label="Patient Share" disabled={true} inputValue={fNumber(insSOFooterObj?.co_insurance)} />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Patient VAT"
              disabled={true}
              inputValue={fNumber(insSOFooterObj?.vat_on_co_insurance)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Citizen VAT Exemption"
              disabled={true}
              inputValue={fNumber(insSOFooterObj?.citizen_vat_exemption)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Net Patient Share"
              disabled={true}
              inputValue={fNumber(insSOFooterObj?.co_insurance_with_vat)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Insurance Receivable"
              disabled={true}
              inputValue={fNumber(insSOFooterObj?.insurance_receivable)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="VAT on Insurance Receivable"
              disabled={true}
              inputValue={fNumber(insSOFooterObj?.vat_on_insurance_receivable)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Net Insurance Receivable"
              disabled={true}
              inputValue={fNumber(insSOFooterObj?.net_insurance_receivable)}
            />
          </Grid>
        </Grid>
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <MuiTextField label="Gross Amount" disabled={true} inputValue={fNumber(insSOFooterObj?.gross_amount)} />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Discount Amount"
              disabled={true}
              inputValue={fNumber(insSOFooterObj?.discount_amount)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Total Before VAT"
              disabled={true}
              inputValue={fNumber(insSOFooterObj?.net_before_vat)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField label="Total VAT" disabled={true} inputValue={fNumber(insSOFooterObj?.tax)} />
          </Grid>
        </Grid>
      </Grid>
      {viewOnly && (
        <>
          <Grid item xs={12} lg={6} xl={8} />
          <Grid item xs={12} lg={6} xl={4}>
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
                      inputValue={Number(insPkgDetails?.recPaid || 0)?.toFixed(2)}
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label={t('outstanding_amount')}
                      disabled={true}
                      inputValue={Number(insPkgDetails?.pendingTotal || 0)?.toFixed(2)}
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField label={t('patient_balance')} disabled={true} inputValue={insPkgDetails?.amtnew} />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label={t('availed_session')}
                      disabled={true}
                      inputValue={Number(insPkgDetails?.availed_sess || 0)?.toFixed(2) || 0}
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label={t('balance_session')}
                      disabled={true}
                      inputValue={
                        (insSOObj?.quantity - parseFloat(Number(insPkgDetails?.availed_sess)) || 0)?.toFixed(2) || 0
                      }
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label={t('availed_amount')}
                      disabled={true}
                      inputValue={Number(insPkgDetails?.availed_amt || 0)?.toFixed(2)}
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label={t('balance_amount')}
                      disabled={true}
                      inputValue={Number(insPkgDetails?.balance_amt || 0)?.toFixed(2)}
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

export default InsuranceSOFooterCalc;
