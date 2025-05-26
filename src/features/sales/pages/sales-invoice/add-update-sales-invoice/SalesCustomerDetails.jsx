import { Grid } from '@mui/material';
import { useDispatch } from 'react-redux';
import { t } from 'i18next';
import { useLocation, useParams } from 'react-router-dom';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiTextField from 'src/components/form/MuiTextField';
import CustomDatePickerFrmHok from 'src/components/form/ReactDatePicker/CustomDatePickerFrmHok';
import { handleSaleInvStatus, handleSalesInvTableData } from '../config/SalesInvoiceSlice';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { GetSalesBranchWarehouse } from '../config/SalesInvoiceApi';
import { useSelector } from 'react-redux';

const SalesCustomerDetails = ({ control, watch, errors }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { salesWarehousList } = useSelector((state) => state.SalesInvoiceSlice);

  const handleWarehouseOpen = () => {
    if (watch('business_unit_id')?.id && salesWarehousList?.length === 0) {
      dispatch(GetSalesBranchWarehouse(watch('business_unit_id')?.id));
    }
  };

  const handleInvDefaultWarehouse = (newValue) => {
    dispatch(handleSaleInvStatus(true));
    dispatch(
      handleSalesInvTableData({
        check: 'updateListWarehouse',
        value: newValue,
      })
    );
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6} marginBottom="6px">
          <MuiCheckBox
            name="show_time_date"
            disabled={viewOnly}
            label={t('edit_date_and_time')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} lg={6}>
          <CustomDatePickerFrmHok
            name="supply_date"
            label={t('Supply Date')}
            disabled={viewOnly}
            selected={watch('supply_date')}
            onChange={(newValue) => {
              dispatch(handleSaleInvStatus(true));
            }}
            errors={errors}
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} lg={6}>
          <CustomDatePickerFrmHok
            name={'invoice_date'}
            control={control}
            label="Date"
            disabled={!watch('show_time_date')}
            errors={errors}
            selected={watch('invoice_date')}
            onChange={(newValue) => {
              dispatch(handleSaleInvStatus(true));
            }}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} lg={6}>
          <MuiTextField
            name="invoice_time"
            label={t('time')}
            required={false}
            type="time"
            disabled={!watch('show_time_date')}
            onChange={(newValue) => {
              dispatch(handleSaleInvStatus(true));
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        {watch('customer_id')?.company_type === 'Cash' && (
          <Grid item xs={12} lg={6}>
            <MuiAutoComplete
              name="default_warehouse_id"
              label={t('Default Warehouse')}
              disabled={viewOnly}
              list={salesWarehousList || []}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => (option?.code ? `${option?.code || ''} - ${option?.name}` : '')}
              changehandler={(newValue) => handleInvDefaultWarehouse(newValue)}
              onOpen={() => handleWarehouseOpen()}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
        )}
      </Grid>
    </>
  );
};

export default SalesCustomerDetails;
