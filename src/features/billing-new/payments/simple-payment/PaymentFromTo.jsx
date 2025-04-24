import { Grid } from '@mui/material';
import React, { useEffect } from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useLocation } from 'react-router-dom';
import PatientInfo from './PatientInfo';
import { useSelector } from 'react-redux';
import { handleSOPaymentStatus } from '../config/BillsPaymentSlice';
import { useDispatch } from 'react-redux';

const PaymentFromTo = ({ watch, control, setValue }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const { paymentCustomerList } = useSelector((state) => state?.BillsPaymentSlice);
  const viewOnly = state?.isView;

  useEffect(() => {
    setValue('party_name', paymentCustomerList[0]);
    setValue('account_paid_from', paymentCustomerList[0]?.cash_account_information);
    setValue('party_bank_account', paymentCustomerList[0]?.bank_account_number);
  }, [paymentCustomerList]);

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Payment From / To')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="party_type"
            label={t('Party Type')}
            disabled={viewOnly || state?.invId}
            disableClearable={true}
            list={partyTypeList}
            isOptionEqualToValue={(option, value) => option === value}
            getOptionLabel={(option) => {
              return option || partyTypeList[0] || '';
            }}
            //   value={vat}
            changehandler={(newValue) => dispatch(handleSOPaymentStatus(true))}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="party_name"
            label={t('Party')}
            disableClearable={true}
            disabled={viewOnly || state?.invId}
            list={paymentCustomerList}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.name || ''}
            changehandler={(newValue) => {
              if (newValue) {
                setValue('account_paid_from', newValue?.cash_account_information);
                setValue('party_bank_account', newValue?.bank_account_number);
              }
              dispatch(handleSOPaymentStatus(true));
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        {/* <Grid item xs={12} md={6}>
          <MuiTextField
            name="party_bank_account"
            label={t('Party Bank Account')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid> */}
        <PatientInfo watch={watch} control={control} setValue={setValue} />
      </Grid>
    </>
  );
};

export default PaymentFromTo;

const partyTypeList = ['Customer'];
// , 'Vendor', 'Employee'
