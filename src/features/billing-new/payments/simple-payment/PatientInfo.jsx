import { CircularProgress, Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import { debounceFunc } from 'src/constants/helper';
import { GetSearchPatients } from 'src/features/billing/config/BillingApi';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { GetRefundPayments, PaymentPatients, PaymentPendingInvoices } from '../config/BillsPaymentApi';
import { toast } from 'react-toastify';
import { handlePaymentInv, handleSOPaymentStatus } from '../config/BillsPaymentSlice';

const PatientInfo = ({ watch, control }) => {
  const dispatch = useDispatch();
  const patientRef = useRef();
  const { singleSOPaymentObj, paymentPatientList } = useSelector((state) => state?.BillsPaymentSlice);

  const [loading, setLoading] = useState(false);

  //  call debounce callback for search
  const handlePatientSearch = React.useCallback(
    debounceFunc(() => {
      if (patientRef.current && watch('party_name')?.id) {
        setLoading(true);
        return dispatch(PaymentPatients(patientRef.current))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setLoading(false);
            }
          });
      } else {
        toast.warn('Please select pary first.');
      }
    }, 1000),
    []
  );

  const handlePatient = (newValue) => {
    dispatch(handleSOPaymentStatus(true));
    if (newValue) {
      if (watch('payment_type') === 'Receive') {
        dispatch(
          PaymentPendingInvoices({
            patient_id: newValue?.id,
            customer_id: [],
          })
        );
      } else {
        dispatch(GetRefundPayments(newValue?.id));
      }
    } else {
      dispatch(
        handlePaymentInv({
          check: 'empty',
        })
      );
    }
  };

  const handlePatientName = (option) =>
    option
      ? `${option?.patient_mrn || ''} ${option?.first_name || ''} ${option?.middle_name || ''} ${
          option?.family_name || ''
        }`
      : '';

  return (
    <>
      <Grid item xs={12} md={6} lg={4}>
        <MuiAutoComplete
          ref={patientRef}
          name="patient_id"
          // disabled={!watch('party_name')?.id}
          label={t('patient_name')}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          placeholder="Search patient by name/ MRN/ Phone/ ID"
          list={paymentPatientList || []}
          getOptionLabel={(option) => handlePatientName(option)}
          onInputChange={(newValue) => {
            patientRef.current = newValue;
          }}
          changehandler={(newValue) => handlePatient(newValue)}
          handleKeyDown={(e) => handlePatientSearch(e)}
          endIcon={loading && <CircularProgress color="inherit" size={20} />}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={4}>
        <MuiTextField readOnly={true} label={t('National ID')} inputValue={watch('patient_id')?.iqama_id_no} />
      </Grid>
      <Grid item xs={12} md={6} lg={4}>
        <MuiTextField
          readOnly={true}
          label={t('Country')}
          inputValue={watch('patient_id')?.country_information?.name}
        />
      </Grid>
      {/* <Grid item xs={12} md={6} lg={4}>
        <MuiTextField readOnly={true} label={t('Gender')} inputValue={watch('patient_id')?.gender} />
      </Grid> */}
      <Grid item xs={12} md={6} lg={4}>
        <MuiTextField readOnly={true} inputValue={watch('patient_id')?.advance_amount} label={t('Advance Amount')} />
      </Grid>
      <Grid item xs={12} md={6} lg={4}>
        <MuiTextField readOnly={true} inputValue={watch('patient_id')?.due_amount} label={t('Due Amount')} />
      </Grid>
    </>
  );
};

export default PatientInfo;
