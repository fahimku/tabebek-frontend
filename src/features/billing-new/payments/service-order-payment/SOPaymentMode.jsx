import { Grid } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useDispatch } from 'react-redux';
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

{
  /* <Grid item xs={12} md={6}>
        <MuiAutoComplete
          name="payment_mode_id"
          label={t('Mode of Payment')}
          disabled={viewOnly}
          list={paymentModeList}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option.mode || ''}
          changehandler={(newValue) => {
            setValue('account_paid_to', {
              id: newValue?.id,
              account_type_id: '',
              account_code: newValue?.account_code,
              english_name: newValue?.english_name,
              arabic_name: '',
              enable_status: false,
              account_category_information: null,
            });
            dispatch(handleSOPaymentStatus(true));
          }}
          onOpen={() => handleModeOpen()}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          name="payment_transaction_id"
          label={t('Transaction ID')}
          disabled={viewOnly}
          changehandler={() => {
            dispatch(handleSOPaymentStatus(true));
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid> */
}
