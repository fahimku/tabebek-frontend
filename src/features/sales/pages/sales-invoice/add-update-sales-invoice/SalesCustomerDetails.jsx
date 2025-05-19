import { Grid } from '@mui/material';
import { useDispatch } from 'react-redux';
import { t } from 'i18next';
import { useLocation, useParams } from 'react-router-dom';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiTextField from 'src/components/form/MuiTextField';
import CustomDatePickerFrmHok from 'src/components/form/ReactDatePicker/CustomDatePickerFrmHok';
import { handleSaleInvStatus } from '../config/SalesInvoiceSlice';

const SalesCustomerDetails = ({ control, watch, errors }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;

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
      </Grid>
    </>
  );
};

export default SalesCustomerDetails;
