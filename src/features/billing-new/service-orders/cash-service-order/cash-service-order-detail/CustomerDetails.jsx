import { Grid, MenuItem } from '@mui/material';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import { useDispatch } from 'react-redux';
import { t } from 'i18next';
import MuiSelect from 'src/components/form/MuiSelect';
import { useSelector } from 'react-redux';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import { useLocation } from 'react-router-dom';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const CustomerDetails = ({ control, watch, setValue, amendTo, amendFrom }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { serviceOrderCustomerList } = useSelector((state) => state.ServiceOrderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);

  const { service_order_edit_date_time } = roleHasPermissionList;

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('customers')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="customer_id"
            label={t('Name')}
            disabled={true}
            inputValue={watch('customer_id')?.name || ''}
          />
          {/* <MuiAutoComplete
            name="customer_id"
            label={t('name')}
            disableClearable={true}
            disabled={viewOnly || true}
            list={serviceOrderCustomerList || []}
            getOptionLabel={(option) => option?.name || ''}
            changehandler={(newValue) => {
              dispatch(handleServiceOrderStatus(true));
            }}
            control={control}
            rules={{
              required: false,
            }}
          /> */}
        </Grid>
        <Grid item xs={12} md={6}>
          <CustomDatePicker
            label={t('delivery_date')}
            selected={watch('delivery_date')}
            disabled={viewOnly || !service_order_edit_date_time?.edit}
            onChange={(date) => {
              setValue('delivery_date', date);
              dispatch(handleServiceOrderStatus(true));
            }}
          />
        </Grid>
        <Grid item xs={12} md={6} marginBottom="6px">
          <MuiCheckBox
            name="show_time_date"
            disabled={viewOnly}
            label={`${t('edit_date_and_time')} ?`}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <CustomDatePicker
            label={t('Expiry Date')}
            selected={watch('expiry_date')}
            disabled={viewOnly}
            onChange={(date) => {
              setValue('expiry_date', date);
              dispatch(handleServiceOrderStatus(true));
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <CustomDatePicker
            label={t('date')}
            selected={watch('create_date')}
            disabled={!watch('show_time_date') || viewOnly}
            onChange={(date) => {
              setValue('create_date', date);
              dispatch(handleServiceOrderStatus(true));
            }}
          />
        </Grid>
        <Grid item xs={12} lg={6}>
          <MuiTextField
            name="create_time"
            label={t('time')}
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
            label={t(`customer_purchase_order`)}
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
            label={t('order_type')}
            disabled={viewOnly || true}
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
            <MuiTextField
              name="amend_to"
              label={t('amended_to')}
              inputValue={
                amendTo?.order_number
                  ? `${t('order')} - ${amendTo?.order_number}`
                  : `${t('drft')} - ${amendTo?.draft_number}`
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
                amendFrom?.order_number
                  ? `${t('order')} - ${amendFrom?.order_number}`
                  : `${t('drft')} - ${amendFrom?.draft_number}`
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

const orderTypeList = [t('sales')];

{
  /* <Link to={amendTo?.order_number ? `/order` : `/asfsad`}>
            {amendTo?.order_number ? `Order - ${amendTo?.order_number}` : `DRFT - ${amendTo?.draft_number}`}
          </Link> */
}
