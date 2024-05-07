import { Grid } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import ModesOfPayment from '../../components/ModesOfPayment';

const SOPaymentMode = ({ handleAdded }) => {
  const { state } = useLocation();
  const viewOnly = state?.isView;

  const { splitPaymentJson } = useSelector((state) => state?.BillsPaymentSlice);

  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <TitleWrapper>
          <HeadTitle>{t('Mode of Payment')}</HeadTitle>
        </TitleWrapper>
      </Grid>
      <Grid item xs={12}>
        <ModesOfPayment tableData={splitPaymentJson} viewOnly={viewOnly} handleAdded={handleAdded} />
      </Grid>
    </Grid>
  );
};

export default SOPaymentMode;
