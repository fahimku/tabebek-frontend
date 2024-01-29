import { Grid, MenuItem } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { handleSOPaymentStatus } from '../config/BillsPaymentSlice';
import { useLocation } from 'react-router-dom';

const SOTypeOfPayment = ({ control, watch }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buObj = logedinBusinessunitList[0];

  const viewOnly = state?.isView;
  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Type of Payment')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={6} lg={4}>
          <MuiTextField
            name="draft_number"
            label={t('Draft Payment No.')}
            readOnly={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6} lg={4}>
          <MuiSelect
            name="payment_type"
            label={t('Payment Type')}
            // readOnly={viewOnly}
            disabled={viewOnly}
            // defaultValue="Receive"
            changeHandler={(newValue) => {
              dispatch(handleSOPaymentStatus(true));
            }}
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
        <Grid item xs={12} lg={4}>
          <MuiTextField
            name="business_unit_id"
            label={t('Branch')}
            inputValue={buObj?.name}
            readOnly={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6} lg={4}>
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
        <Grid item xs={12} md={6} lg={4}>
          <MuiTextField
            name="receipt_time"
            label={t('Payment Time')}
            type="time"
            readOnly={!watch('show_time_date')}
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
        <Grid item xs={12} lg={4}>
          <MuiCheckBox
            name="show_time_date"
            label="Edit date and time?"
            disabled={viewOnly}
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
