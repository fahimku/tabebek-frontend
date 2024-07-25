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
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import { useLocation } from 'react-router-dom';

const CustomerDetails = ({ control, watch }) => {
  const dispatch = useDispatch();
  const fetchData = useRef(false);
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { serviceOrderCustomerList, singleServiceOrderObj } = useSelector((state) => state.ServiceOrderSlice);
  const amendTo = singleServiceOrderObj?.ahmed_to_information;
  const amendFrom = singleServiceOrderObj?.ahmed_from_information;

  useEffect(() => {
    if (fetchData.current) return;
    fetchData.current = true;
    // dispatch(ServiceOrderCustomers());
  }, []);

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Customer')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="customer_id"
            label={t('Name')}
            disableClearable={true}
            disabled={viewOnly}
            list={serviceOrderCustomerList || []}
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
        <Grid item xs={12} md={6}>
          <MuiDatePicker
            name="delivery_date"
            label={t('Delivery Date')}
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
        <Grid item xs={12} marginBottom="6px">
          <MuiCheckBox
            name="show_time_date"
            disabled={viewOnly}
            label="Edit date and time?"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiDatePicker
            name="create_date"
            label={t('Date')}
            readOnly={!watch('show_time_date') || viewOnly}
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
        <Grid item xs={12} lg={6}>
          <MuiTextField
            name="create_time"
            label={t('Time')}
            type="time"
            disabled={!watch('show_time_date') || viewOnly}
            changehandler={() => {
              dispatch(handleServiceOrderStatus(true));
            }}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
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
        <Grid item xs={12} md={6}>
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
        {amendTo?.id && (
          <Grid item xs={12} lg={6}>
            {/* <Link to={amendTo?.order_number ? `/order` : `/asfsad`}>
            {amendTo?.order_number ? `Order - ${amendTo?.order_number}` : `DRFT - ${amendTo?.draft_number}`}
          </Link> */}
            <MuiTextField
              name="amend_to"
              label={t('Amended To')}
              inputValue={
                amendTo?.order_number ? `Order - ${amendTo?.order_number}` : `DRFT - ${amendTo?.draft_number}`
              }
              disabled={true}
            />
          </Grid>
        )}
        {amendFrom?.id && (
          <Grid item xs={12} lg={6}>
            <MuiTextField
              name="amend_from"
              label={t('Amended From')}
              inputValue={
                amendFrom?.order_number ? `Order - ${amendFrom?.order_number}` : `DRFT - ${amendFrom?.draft_number}`
              }
              disabled={true}
            />
          </Grid>
        )}
      </Grid>
    </>
  );
};

export default CustomerDetails;

const orderTypeList = ['Sales'];
