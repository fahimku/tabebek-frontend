import { Grid } from '@mui/material';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import SalesPatientCustomer from './SalesPatientCustomer';
import { handleSaleInvStatus, handleSalesInvTableData } from '../config/SalesInvoiceSlice';
import { useDispatch } from 'react-redux';

const SalesBranchDetails = ({ control, watch, setValue, errors }) => {
  const dispatch = useDispatch();
  const { reportBUList } = useSelector((state) => state.ReportsSlice);
  const { buUserList } = useSelector((state) => state.SalesInvoiceSlice);
  const { state } = useLocation();
  const viewOnly = state?.isView;

  const handleInvBUChange = (newValue) => {
    dispatch(handleSaleInvStatus(true));
    setValue('customer_id', null);
    setValue('business_unit_id', newValue);
    dispatch(
      handleSalesInvTableData({
        check: 'reset',
      })
    );
  };

  const handleChangeUser = (newValue) => {
    setValue('customer_id', newValue);
    dispatch(handleSaleInvStatus(true));
    dispatch(
      handleSalesInvTableData({
        check: 'reset',
      })
    );
    // dispatch(
    //   GetStaffWarehouse({
    //     customer_id: newValue ? newValue?.id : '',
    //     business_unit_id: watch('business_unit_id') ? watch('business_unit_id')?.id : '',
    //   })
    // )
    //   .unwrap()
    //   .then(({ data }) => {
    //     if (data.success) {
    //       const Twh = warehouseList.find((v) => Number(v?.id) === Number(data?.data?.room_id));
    //       setValue('set_target_warehouse', Twh || '');
    //     }
    //   });
    // if (id) {
    //   dispatch(
    //     handleMtReqActivityLogs({
    //       check: 'addUpdate',
    //       id: `User`,
    //       newLog: newValue?.name || 'N/A',
    //       updatedBy: userData?.name,
    //       prevValue: singleMtReq?.user_information?.name || ' N/A',
    //     })
    //   );
    // }
  };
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
        {watch('customer_id')?.company_type === 'Cash' && <SalesPatientCustomer watch={watch} setValue={setValue} />}
      </Grid>
    </>
  );
};

export default SalesBranchDetails;
