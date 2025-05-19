import { Grid } from '@mui/material';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import SalesPatientCustomer from './SalesPatientCustomer';

const SalesBranchDetails = ({ control, watch, errors }) => {
  const { reportBUList } = useSelector((state) => state.ReportsSlice);
  const { buUserList } = useSelector((state) => state.SalesInvoiceSlice);
  const { state } = useLocation();
  const viewOnly = state?.isView;
  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={6} md={6}>
          <MuiAutoComplete
            name="business_unit_id"
            label={t('branch')}
            disabled={viewOnly}
            disableClearable={true}
            list={reportBUList || []}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            value={watch('business_unit_id') || ''}
            getOptionLabel={(option) => option?.name || reportBUList[0]?.name || ''}
            changehandler={(newValue) => handleInvBUChange(newValue)}
            isRequired={false}
            control={control}
            rules={{
              required: false,
            }}
            placeholder={t('choose')}
          />
        </Grid>
        <Grid item xs={6} md={6}>
          <MuiAutoComplete
            name="customer_id"
            label={t('Customer')}
            disabled={viewOnly}
            list={buUserList || []}
            // onOpen={() => handleUseropen()}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            value={watch('customer_id') || ''}
            getOptionLabel={(option) => option?.customer_information?.name || ''}
            changehandler={(newValue) => handleChangeUser(newValue)}
            isRequired={false}
            control={control}
            rules={{
              required: false,
            }}
            placeholder={t('choose')}
          />
        </Grid>
        <SalesPatientCustomer />
      </Grid>
    </>
  );
};

export default SalesBranchDetails;
