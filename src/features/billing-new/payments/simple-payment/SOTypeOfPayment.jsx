import { Grid, IconButton, MenuItem, Stack } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiTextField from 'src/components/form/MuiTextField';

import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import {
  handleAdvancePayment,
  handlePaymentGE,
  handlePaymentInv,
  handlePaymentReceiveTable,
  handleSOPaymentStatus,
} from '../config/BillsPaymentSlice';
import { useLocation, useParams } from 'react-router-dom';
import { GetRefundPayments, PaymentPendingInvoices } from '../config/BillsPaymentApi';

const SOTypeOfPayment = ({ control, setValue, watch }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const { id } = useParams();
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_date_time_payment } = roleHasPermissionList;
  console.log({ billing_date_time_payment: billing_date_time_payment?.add });
  const buObj = logedinBusinessunitList[0];

  const viewOnly = state?.isView;

  const handlePaymentType = (newValue) => {
    dispatch(handleSOPaymentStatus(true));
    setValue('receipt_amount', 0);
    if (watch('patient_id')?.id) {
      if (newValue === 'Receive') {
        dispatch(
          PaymentPendingInvoices({
            patient_id: watch('patient_id')?.id,
            customer_id: [],
          })
        );

        dispatch(
          handlePaymentReceiveTable({
            check: 'empty',
          })
        );
      } else if (newValue === 'Pay') {
        dispatch(GetRefundPayments(watch('patient_id')?.id));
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
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Type of Payment')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        {/* <Grid item xs={12} md={6}>
          <MuiTextField
            name="draft_number"
            label={t('Payment No.')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid> */}
        <Grid item xs={12} md={6}>
          <MuiSelect
            name="payment_type"
            label={t('Payment Type')}
            disabled={viewOnly || id || state?.invId}
            // defaultValue="Receive"
            changeHandler={(newValue) => handlePaymentType(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          >
            <MenuItem value="">Choose</MenuItem>
            {paymentTypeList?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="business_unit_id"
            label={t('Branch')}
            inputValue={buObj?.name}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid
          item
          xs={12}
          sx={{
            marginBottom: '7px',
          }}
        >
          <MuiCheckBox
            name="show_time_date"
            label="Edit date and time?"
            disabled={!billing_date_time_payment?.edit}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiDatePicker
            name="receipt_date"
            label={t('Payment Date')}
            readOnly={!watch('show_time_date')}
            inputFormat="dd-MM-yyyy"
            handleChange={() => {
              dispatch(handleSOPaymentStatus(true));
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="receipt_time"
            label={t('Payment Time')}
            type="time"
            disabled={!watch('show_time_date')}
            required={false}
            changehandler={() => {
              dispatch(handleSOPaymentStatus(true));
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default SOTypeOfPayment;

const paymentTypeList = ['Receive', 'Pay'];
