import { useEffect } from 'react';
import { Grid } from '@mui/material';
import { t } from 'i18next';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import PtSimplePaymentTable from './PtSimplePaymentTable';
import { useDispatch } from 'react-redux';
import { useLocation, useParams } from 'react-router-dom';
import { ViewPayReceipt, ViewReceipt, ViewSoReceipt } from '../config/PatientServiceOrderApi';
import { useSelector } from 'react-redux';
import moment from 'moment';
import PtPayPaymentTable from './PtPayPaymentTable';
const PtViewSimplePayment = () => {
  const dispatch = useDispatch();
  const { viewSoPayment, viewPayPayment } = useSelector(({ PatientPaymentsSlice }) => PatientPaymentsSlice);
  const { id } = useParams();
  const { state } = useLocation();
  console.log('state', state);
  useEffect(() => {
    dispatch(
      state?.row?.section === 'Pay'
        ? ViewPayReceipt(state?.row?.id)
        : state?.row?.section === 'Receipt'
          ? ViewReceipt(state?.row?.id)
          : ViewSoReceipt(state?.row?.id)
    )
      .unwrap()
      .then(({ data }) => {});
  }, []);
  const data =
    state?.row?.section === 'Pay' ? viewPayPayment : state?.row?.section === 'Receipt' ? viewSoPayment : viewSoPayment;
  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>{t('Type of Payment')}</HeadTitle>
              </TitleWrapper>
            </Grid>

            <Grid item xs={12} md={6}>
              <MuiTextField name="payment_type" label={t('Payment Type')} inputValue={data?.type || ''} disabled />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="business_unit_id"
                label={t('Branch')}
                inputValue={data?.business_unit_information?.name || ''}
                disabled
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <MuiTextField
                inputValue={data?.create_date ? moment(data?.create_date).format('DD-MM-YYYY') : ''}
                label={t('Payment Date')}
                disabled
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                inputValue={data?.create_date ? moment(data?.create_date).format('hh:mm A') : ''}
                label={t('Payment Time')}
                disabled
              />
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12} md={6}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>{t('Payment Details')}</HeadTitle>
              </TitleWrapper>
            </Grid>

            <Grid item xs={12} md={6}>
              <MuiTextField
                name="patient_name"
                label={t('patient_name')}
                disabled
                inputValue={`${data?.patient_informations?.patient_name || ''} ${data?.patient_informations?.middle_name || ''} ${data?.patient_informations?.family_name || ''}`}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="national_id"
                label={t('national_id')}
                disabled
                inputValue={data?.patient_informations?.iqama_id_no || ''}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="country"
                label={t('country')}
                disabled
                inputValue={data?.patient_informations?.country_information?.name || ''}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="phone"
                label={t('phone')}
                disabled
                inputValue={data?.patient_informations?.phone || ''}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="advance_amount"
                label={t('advance_amount')}
                disabled
                inputValue={data?.patient_informations?.advance_amount || '0'}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="due_amount"
                label={t('due_amount')}
                disabled
                inputValue={data?.patient_informations?.due_amount || '0'}
              />
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Amount')}</HeadTitle>
          </TitleWrapper>

          {/* {(watch('payment_type') === 'Receive' || watch('payment_type') === '') && ( */}
          {/* )} */}
        </Grid>

        {state?.row?.section === 'Pay' && <PtPayPaymentTable data={data} />}
        {state?.row?.section === 'Service Order' && <PtSimplePaymentTable data={data} />}
        {state?.row?.section === 'Receipt' && <PtPayPaymentTable data={data} />}
      </Grid>
    </>
  );
};

// {watch('payment_type') !== '' && (
//   <Grid item xs={12}>
//     <TitleWrapper>
//       <HeadTitle>{t('Amount')}</HeadTitle>
//     </TitleWrapper>
//   </Grid>
// )}
// {(watch('payment_type') === 'Receive' || watch('payment_type') === '') && (
//   <SimplePaymentTable
//     tableData={paymentPendingInvoiceList}
//     control={control}
//     watch={watch}
//     setValue={setValue}
//   />
// )}
// {watch('payment_type') === 'Pay' && (
//   <RefundPaymentTable tableData={refundPaymentsList} control={control} watch={watch} setValue={setValue} />
// )}
// {watch('receipt_amount') > 0 && (
//   <>
//     <Grid item xs={12} md={6} lg={8} xl={9}></Grid>
//     <Grid item xs={12} md={6} lg={4} xl={3}>
//       <PaymentMode setValue={setValue} handleAdded={handleAdded} />
//     </Grid>
//   </>
// )}

export default PtViewSimplePayment;
