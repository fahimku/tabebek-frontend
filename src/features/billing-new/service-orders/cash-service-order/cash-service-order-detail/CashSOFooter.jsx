import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { AccordionStyle, HeadTitle } from 'src/services/shared/sharedStyle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { t } from 'i18next';
import ShowInfoIcon from 'src/components/ui/ShowInfoIcon';

const CashSOFooter = () => {
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { singleServiceOrderObj, footerTotalObj, cashPkgDetails } = useSelector((state) => state.CashServiceOrderSlice);
  const { soPatient } = useSelector((state) => state.ServiceOrderSlice);

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField
            label={t('gross_amount')}
            disabled={true}
            inputValue={Number(footerTotalObj?.gross_amount || 0)?.toFixed(2)}
          />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField
            label={t('discount_amount')}
            disabled={true}
            inputValue={Number(footerTotalObj?.discount_amount || 0)?.toFixed(2)}
          />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField
            label={t('total_before_vat')}
            disabled={true}
            inputValue={Number(footerTotalObj?.before_vat || 0)?.toFixed(2)}
          />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField
            label={t('tota_vat')}
            disabled={true}
            inputValue={Number(footerTotalObj?.vat || 0)?.toFixed(2)}
          />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField
            label={t('citizen_vat_exemption')}
            disabled={true}
            inputValue={soPatient?.patient_id?.id_type === "ID" ? Number(footerTotalObj?.vat || 0)?.toFixed(2) : Number(footerTotalObj?.citizen_vat_exemption || 0)?.toFixed(2)}
          />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField
            label={t('net_amount')}
            disabled={true}
            inputValue={Number(footerTotalObj?.net_amount || 0)?.toFixed(2)}
          />
        </Grid>

        {viewOnly && (
          <Grid item xs={12}>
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
                      inputValue={Number(cashPkgDetails?.recPaid || 0)?.toFixed(2)}
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label={t('outstanding_amount')}
                      disabled={true}
                      inputValue={Number(cashPkgDetails?.pendingTotal || 0)?.toFixed(2)}
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField label={t('patient_balance')} disabled={true} inputValue={cashPkgDetails?.amtnew} />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label={t('availed_session')}
                      disabled={true}
                      inputValue={Number(cashPkgDetails?.availed_sess || 0)?.toFixed(2) || 0}
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label={t('balance_session')}
                      readOnly={true}
                      inputValue={Number(cashPkgDetails?.balance_sess || 0)?.toFixed(2)}
                    >
                      {Number(cashPkgDetails?.creditNoteQty) > 0 && (
                        <ShowInfoIcon title={`Credit Note Issued: quantity=> ${cashPkgDetails?.creditNoteQty || 0}`} />
                      )}
                    </MuiTextField>
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label={t('availed_amount')}
                      disabled={true}
                      inputValue={Number(cashPkgDetails?.availed_amt || 0)?.toFixed(2)}
                    />
                  </Grid>
                  <Grid item xs={12} md={12} lg={6}>
                    <MuiTextField
                      label={t('balance_amount')}
                      disabled={true}
                      inputValue={Number(cashPkgDetails?.balance_amt || 0)?.toFixed(2)}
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

export default CashSOFooter;
