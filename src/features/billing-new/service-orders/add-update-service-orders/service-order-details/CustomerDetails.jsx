import { Grid, MenuItem } from '@mui/material';
import React, { useEffect, useRef } from 'react';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import { useDispatch } from 'react-redux';
import { t } from 'i18next';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useSelector } from 'react-redux';
import { ServiceOrderCustomers } from '../../config/ServiceOrderApi';

const CustomerDetails = ({ control, viewOnly }) => {
  const dispatch = useDispatch();
  const fetchData = useRef(false);
  const { serviceOrderCustomerList } = useSelector((state) => state.ServiceOrderSlice);

  useEffect(() => {
    if (fetchData.current) return;
    fetchData.current = true;
    dispatch(ServiceOrderCustomers());
  }, []);

  return (
    <>
      <Grid item xs={12}>
        <TitleWrapper>
          <HeadTitle>{t('Customer')}</HeadTitle>
        </TitleWrapper>
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="customer_id"
          label={t('Name')}
          disableClearable={true}
          disabled={viewOnly}
          list={serviceOrderCustomerList}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.name || ''}
          changehandler={(newValue) => {
            dispatch(handleServiceOrderStatus(true));
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiDatePicker
          name="date"
          label={t('Date')}
          readOnly={viewOnly}
          inputFormat="dd-MM-yyyy"
          handleChange={() => {
            dispatch(handleServiceOrderStatus(true));
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiTextField
          name="customer_purchase_order"
          label={t(`Customer's Purchase Order`)}
          disabled={viewOnly}
          changehandler={() => {
            dispatch(handleServiceOrderStatus(true));
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiSelect
          name="order_type"
          label={t('Order Type')}
          disabled={viewOnly}
          //  value={status} changeHandler={(newValue) => setStatus(newValue)}
          changeHandler={() => {
            dispatch(handleServiceOrderStatus(true));
          }}
          control={control}
          rules={{
            required: false,
          }}
        >
          <MenuItem value="">Choose</MenuItem>
          {orderTypeList?.map((item) => (
            <MenuItem value={item}>{item}</MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiDatePicker
          name="delivery_date"
          label={t('Delivery Date')}
          readOnly={viewOnly}
          inputFormat="dd-MM-yyyy"
          changeHandler={() => {
            dispatch(handleServiceOrderStatus(true));
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
    </>
  );
};

export default CustomerDetails;

const orderTypeList = ['Sales'];
