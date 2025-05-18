import { CircularProgress, Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import { debounceFunc } from 'src/constants/helper';
import { GetRefundPayments, PaymentPatients, PaymentPendingInvoices } from '../config/BillsPaymentApi';
import { toast } from 'react-toastify';
import {
  handleAdvancePayment,
  handlePaymentGE,
  handlePaymentInv,
  handlePaymentReceiveTable,
  handleRefundArrs,
  handleSOPaymentStatus,
  handleSplitPaymentMode,
} from '../config/BillsPaymentSlice';
import { useLocation } from 'react-router-dom';
import Label from 'src/components/Label';
import { fPatientName } from 'src/utils/formatPatientName';

const PatientInfo = ({ watch, control, setValue }) => {
  const dispatch = useDispatch();
  const patientRef = useRef();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { singleSOPaymentObj, paymentPatientList } = useSelector((state) => state?.BillsPaymentSlice);

  const [loading, setLoading] = useState(false);

  //  call debounce callback for search
  const handlePatientSearch = React.useCallback(
    debounceFunc(() => {
      if (!watch('party_name')?.id) toast.warn('Please select pary first.');
      else if (patientRef.current) {
        setLoading(true);
        return dispatch(PaymentPatients(patientRef.current))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setLoading(false);
            }
          });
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
        )
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              const total = data?.data?.reduce((a, c) => a + parseFloat(c?.pending_amount), 0);
              if (data?.data?.length > 0) {
                setValue('receipt_amount', total);
                dispatch(
                  handlePaymentInv({
                    check: 'paymentInvCalc',
                    receiptAmt: total,
                  })
                );
              } else {
                setValue('receipt_amount', 0);
                dispatch(
                  handlePaymentInv({
                    check: 'paymentInvCalc',
                    receiptAmt: 0,
                  })
                );
              }
              // dispatch(
              //   handleSplitPaymentMode({
              //     check: 'update',
              //     name: 'amount',
              //     index: 0,
              //     newValue: total,
              //   })
              // );
            }
          });
      } else if (watch('payment_type') === 'Pay') {
        dispatch(GetRefundPayments(newValue?.id))
          .unwrap()
          .then(({ data }) => {
            const dObj = data?.data;
            if (data?.success) {
              // const { mainArr } = handleRefundArrs(
              //   dObj?.unallocate_receipt,
              //   dObj?.service_order_receipt,
              //   dObj?.credit_note_receipt
              // );
              const total = dObj?.reduce((a, c) => a + parseFloat(c?.unallocated_amount), 0);
              setValue('receipt_amount', total);
              dispatch(
                handlePaymentReceiveTable({
                  check: 'paymentRecvCalc',
                  receiptAmt: total > 0 ? total : 0,
                })
              );
            }
          });
        dispatch(
          handlePaymentInv({
            check: 'empty',
          })
        );
      }
    } else {
      dispatch(
        handlePaymentInv({
          check: 'empty',
        })
      );
      dispatch(handleAdvancePayment());
    }
    dispatch(
      handlePaymentGE({
        check: 'list',
        listArr: [],
      })
    );
  };

  return (
    <>
      <Grid item xs={12} md={6}>
        <MuiAutoComplete
          ref={patientRef}
          name="patient_id"
          // disabled={!watch('party_name')?.id}
          disabled={viewOnly || state?.invId}
          label={t('patient_name')}
          disableClearable={true}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionDisabled={(option) => option?.patient_settings?.in_active || false}
          placeholder={t('search_patient_by_placeholder')}
          list={paymentPatientList || []}
          getOptionLabel={(option) => fPatientName(option)}
          renderOption={(props, option, { inputValue }) => {
            return (
              <li {...props} key={option?.id}>
                <div>
                  <div>
                    {option?.patient_mrn} - {option?.first_name || ''} {option?.middle_name || ''}
                    {option?.family_name || ''}
                  </div>
                  <div>
                    {option?.iqama_id_no || ''} | {option?.phone || ''}
                    {option?.patient_settings?.in_active && (
                      <Label variant="outlined" color="error" className="lableStyle">
                        Inactive
                      </Label>
                    )}
                  </div>
                </div>
              </li>
            );
          }}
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
      <Grid item xs={12} md={6}>
        <MuiTextField disabled={true} label={t('National ID')} inputValue={watch('patient_id')?.iqama_id_no} />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          disabled={true}
          label={t('Country')}
          inputValue={watch('patient_id')?.country_information?.name || watch('patient_id')?.name}
        />
      </Grid>
      {/* <Grid item xs={12} md={6}>
        <MuiTextField disabled={true} label={t('Gender')} inputValue={watch('patient_id')?.gender} />
      </Grid> */}
      <Grid item xs={12} md={6}>
        <MuiTextField
          disabled={true}
          inputValue={(watch('patient_id')?.advance_amount || 0).toFixed(2)}
          label={t('Advance Amount')}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          disabled={true}
          inputValue={(watch('patient_id')?.due_amount || 0).toFixed(2) || 0}
          label={t('Due Amount')}
        />
      </Grid>
    </>
  );
};

export default PatientInfo;
