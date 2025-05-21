import { Grid } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import { useSelector } from 'react-redux';
import { t } from 'i18next';

const SalesCashInvoiceFooter = () => {
  const { salesFooterObj } = useSelector((state) => state.SalesInvoiceSlice);

  return (
    <>
      <Grid item xs={12} md={4} lg={5} xl={7}></Grid>
      <Grid item xs={12} md={8} lg={7} xl={5}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={12} lg={6}>
            <MuiTextField
              label={t('gross_amount')}
              disabled={true}
              inputValue={Number(salesFooterObj?.gross_amount || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12} md={12} lg={6}>
            <MuiTextField
              label={t('discount_amount')}
              disabled={true}
              inputValue={Number(salesFooterObj?.discount_amount || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12} md={12} lg={6}>
            <MuiTextField
              label={t('total_before_vat')}
              disabled={true}
              inputValue={Number(salesFooterObj?.before_vat || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12} md={12} lg={6}>
            <MuiTextField
              label={t('tota_vat')}
              disabled={true}
              inputValue={Number(salesFooterObj?.vat || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12} md={12} lg={6}>
            <MuiTextField
              label={t('citizen_vat_exemption')}
              disabled={true}
              inputValue={Number(salesFooterObj?.citizen_vat_exemption || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12} md={12} lg={6}>
            <MuiTextField
              label={t('net_amount')}
              disabled={true}
              inputValue={Number(salesFooterObj?.net_amount || 0)?.toFixed(2)}
            />
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default SalesCashInvoiceFooter;
